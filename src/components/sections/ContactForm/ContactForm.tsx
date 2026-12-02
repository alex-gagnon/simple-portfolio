import React, { useEffect, useRef, useState } from 'react';
import {
    Box,
    Button,
    CircularProgress,
    Grid,
    Paper,
    TextField,
    ToggleButton,
    ToggleButtonGroup,
    Typography,
} from '@mui/material';
import { colors, mist, tealAlpha } from '../../../styles/tokens';
import { primaryButtonSx } from '../../../styles/shared';

const FORMSPARK_URL = (import.meta.env.VITE_FORMSPARK_URL as string) || 'https://submit-form.com/not-configured';

/** Readable on the dark background (MUI's default error red is too dark here). */
const ERROR_COLOR = '#f87171';

const fieldSx = {
    '& .MuiOutlinedInput-root': {
        color: colors.text,
        backgroundColor: 'rgba(255,255,255,0.03)',
        '& fieldset': { borderColor: mist(0.4) },
        '&:hover fieldset': { borderColor: mist(0.6) },
        '&.Mui-focused fieldset': { borderColor: colors.teal },
        '&.Mui-error fieldset': { borderColor: ERROR_COLOR },
    },
    '& .MuiInputLabel-root': { color: mist(0.7) },
    '& .MuiInputLabel-root.Mui-focused': { color: colors.teal },
    '& .MuiInputLabel-root.Mui-error': { color: ERROR_COLOR },
    '& .MuiFormHelperText-root': { color: mist(0.7), fontSize: '0.85rem', mx: 0.5 },
    '& .MuiFormHelperText-root.Mui-error': { color: ERROR_COLOR },
};

interface Fields {
    name: string;
    email: string;
    message: string;
}
type FieldName = keyof Fields;
type FieldErrors = Partial<Record<FieldName, string>>;
const emptyFields: Fields = { name: '', email: '', message: '' };
/** Checked in this order, so focus goes to the first invalid field as it appears on screen. */
const FIELD_ORDER: FieldName[] = ['name', 'email', 'message'];
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/** The problem with one field's value, or undefined when it's fine. */
const fieldError = (field: FieldName, value: string): string | undefined => {
    if (field === 'name' && !value.trim()) return 'Name is required.';
    if (field === 'email' && !EMAIL_RE.test(value.trim())) return 'A valid email address is required.';
    if (field === 'message') {
        if (!value.trim()) return 'Message is required.';
        if (value.length > 2000) return 'Message must be 2000 characters or fewer.';
    }
    return undefined;
};

/** Shown after sending, and when sending fails. */
export const SUCCESS_MESSAGE = "Thanks for reaching out. I'll get back to you soon.";
/** Website inquiries get Alex's reply-time commitment. */
export const WEBSITE_SUCCESS_MESSAGE = "Thanks for reaching out. I'll reply within one business day.";
export const ERROR_MESSAGE = 'Something went wrong. Try emailing admin@alex-gagnon.com directly.';
/** Prompt under the message field when no topic (or one without its own prompt) is chosen. */
export const DEFAULT_MESSAGE_PROMPT = 'A few lines about what you have in mind is plenty.';

/** Sent with each submission so inquiries can be sorted in Formspark. */
export const CONTACT_TOPICS = [
    {
        value: 'Engineering',
        label: 'A role or engineering work',
        prompt: 'What role or problem are you working on?',
    },
    {
        value: 'Website',
        label: 'A website for my business',
        prompt: 'What does your business do, and what should the site help with?',
    },
    { value: 'Other', label: 'Something else', prompt: DEFAULT_MESSAGE_PROMPT },
] as const;
export type ContactTopic = (typeof CONTACT_TOPICS)[number]['value'];

interface ContactFormProps {
    defaultTopic?: ContactTopic;
}

export const ContactForm = ({ defaultTopic }: ContactFormProps = {}) => {
    const [topic, setTopic] = useState<ContactTopic | null>(defaultTopic ?? null);
    const messagePrompt = CONTACT_TOPICS.find((t) => t.value === topic)?.prompt ?? DEFAULT_MESSAGE_PROMPT;
    const [fields, setFields] = useState<Fields>(emptyFields);
    const [submitting, setSubmitting] = useState(false);
    /** The topic the message was sent with, once it has been sent. */
    const [sentTopic, setSentTopic] = useState<ContactTopic | null | undefined>(undefined);
    const submitted = sentTopic !== undefined;
    const [error, setError] = useState<string | null>(null);
    const [fieldErrors, setFieldErrors] = useState<FieldErrors>({});
    // Spam trap: real people never see or fill this; Formspark rejects submissions where it's set.
    const [honeypot, setHoneypot] = useState('');
    const nameRef = useRef<HTMLInputElement>(null);
    const emailRef = useRef<HTMLInputElement>(null);
    const messageRef = useRef<HTMLTextAreaElement>(null);
    const successHeadingRef = useRef<HTMLHeadingElement>(null);

    // Move focus to the confirmation, so keyboard and screen reader users land on it (the form is gone).
    useEffect(() => {
        if (submitted) successHeadingRef.current?.focus();
    }, [submitted]);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        const name = e.target.name as FieldName;
        const { value } = e.target;
        setFields((prev) => ({ ...prev, [name]: value }));
        // Once a field has been flagged, clear its error as soon as it's fixed.
        if (fieldErrors[name]) setFieldErrors((prev) => ({ ...prev, [name]: fieldError(name, value) }));
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        const errors: FieldErrors = {};
        for (const field of FIELD_ORDER) {
            const message = fieldError(field, fields[field]);
            if (message) errors[field] = message;
        }
        const firstInvalid = FIELD_ORDER.find((field) => errors[field]);
        setFieldErrors(errors);
        setError(null);
        if (firstInvalid) {
            const refs = { name: nameRef, email: emailRef, message: messageRef };
            refs[firstInvalid].current?.focus();
            return;
        }
        setSubmitting(true);
        try {
            const res = await fetch(FORMSPARK_URL, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
                body: JSON.stringify({ ...fields, ...(topic && { topic }), _honeypot: honeypot }),
            });
            if (!res.ok) throw new Error('Submission failed');
            setSentTopic(topic);
        } catch (err) {
            console.error('ContactForm submission error:', err);
            setError(ERROR_MESSAGE);
        } finally {
            setSubmitting(false);
        }
    };

    if (submitted) {
        return (
            // A status region, so screen readers announce the confirmation. Not <output>, which may only
            // hold inline content, not the heading and paragraphs here.
            <Paper
                // oxlint-disable-next-line jsx-a11y/prefer-tag-over-role
                role="status"
                data-testid="contact-success"
                sx={{
                    p: 4,
                    backgroundColor: tealAlpha(0.08),
                    backdropFilter: 'blur(12px)',
                    border: `1px solid ${tealAlpha(0.3)}`,
                    borderRadius: 2,
                    textAlign: 'center',
                }}
            >
                <Typography aria-hidden="true" sx={{ color: colors.teal, fontSize: '1.5rem', mb: 1 }}>
                    ✓
                </Typography>
                <Typography
                    ref={successHeadingRef}
                    tabIndex={-1}
                    variant="h2"
                    sx={{ color: colors.text, fontWeight: 600, fontSize: '1rem', mb: 1, outline: 'none' }}
                >
                    Message sent!
                </Typography>
                <Typography sx={{ color: mist(0.65), fontSize: '0.9rem' }}>
                    {sentTopic === 'Website' ? WEBSITE_SUCCESS_MESSAGE : SUCCESS_MESSAGE}
                </Typography>
            </Paper>
        );
    }

    return (
        <Paper
            component="form"
            onSubmit={handleSubmit}
            noValidate
            sx={{
                p: { xs: 3, md: 4 },
                backgroundColor: 'rgba(255,255,255,0.04)',
                backdropFilter: 'blur(12px)',
                border: '1px solid rgba(255,255,255,0.07)',
                borderRadius: 2,
                boxShadow: '0 4px 24px rgba(0,0,0,0.3)',
                display: 'flex',
                flexDirection: 'column',
                gap: 2.5,
            }}
        >
            <input
                type="text"
                name="_honeypot"
                style={{ display: 'none' }}
                tabIndex={-1}
                autoComplete="off"
                aria-hidden="true"
                value={honeypot}
                onChange={(e) => setHoneypot(e.target.value)}
            />
            <Box>
                <Typography id="contact-topic-label" sx={{ color: mist(0.85), fontSize: '0.95rem', mb: 1 }}>
                    What's this about?
                </Typography>
                <ToggleButtonGroup
                    exclusive
                    value={topic}
                    onChange={(_, value: ContactTopic | null) => setTopic(value)}
                    aria-labelledby="contact-topic-label"
                    sx={{
                        flexWrap: 'wrap',
                        gap: 1,
                        '& .MuiToggleButtonGroup-grouped': {
                            border: `1px solid ${mist(0.4)} !important`,
                            borderRadius: '999px !important',
                            m: 0,
                        },
                    }}
                >
                    {CONTACT_TOPICS.map(({ value, label }) => (
                        <ToggleButton
                            key={value}
                            value={value}
                            size="small"
                            sx={{
                                color: mist(0.85),
                                px: 2,
                                '&.Mui-selected, &.Mui-selected:hover': {
                                    color: colors.ink,
                                    backgroundColor: colors.teal,
                                    borderColor: `${colors.teal} !important`,
                                },
                            }}
                        >
                            {label}
                        </ToggleButton>
                    ))}
                </ToggleButtonGroup>
            </Box>
            <Grid container spacing={2}>
                <Grid size={{ xs: 12, sm: 6 }}>
                    <TextField
                        fullWidth
                        id="contact-name"
                        label="Name"
                        name="name"
                        autoComplete="name"
                        required
                        value={fields.name}
                        onChange={handleChange}
                        inputRef={nameRef}
                        error={!!fieldErrors.name}
                        helperText={fieldErrors.name}
                        sx={fieldSx}
                    />
                </Grid>
                <Grid size={{ xs: 12, sm: 6 }}>
                    <TextField
                        fullWidth
                        id="contact-email"
                        label="Email"
                        name="email"
                        type="email"
                        autoComplete="email"
                        required
                        value={fields.email}
                        onChange={handleChange}
                        inputRef={emailRef}
                        error={!!fieldErrors.email}
                        helperText={fieldErrors.email}
                        sx={fieldSx}
                    />
                </Grid>
            </Grid>
            <TextField
                fullWidth
                id="contact-message"
                label="Message"
                name="message"
                required
                multiline
                rows={5}
                value={fields.message}
                onChange={handleChange}
                inputRef={messageRef}
                error={!!fieldErrors.message}
                // The prompt stays visible before the field is focused (a placeholder hides behind the label).
                helperText={fieldErrors.message ?? messagePrompt}
                sx={fieldSx}
            />
            {error && (
                <Typography role="alert" sx={{ color: ERROR_COLOR, fontSize: '0.85rem' }}>
                    {error}
                </Typography>
            )}
            <Button
                type="submit"
                variant="contained"
                disableElevation
                disabled={submitting}
                sx={{
                    ...primaryButtonSx,
                    alignSelf: 'flex-start',
                    px: 4,
                    '&.Mui-disabled': { backgroundColor: tealAlpha(0.3), color: colors.ink },
                }}
            >
                {submitting ? <CircularProgress size={20} sx={{ color: colors.ink }} /> : 'Send message'}
            </Button>
        </Paper>
    );
};
