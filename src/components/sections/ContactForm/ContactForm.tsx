import React, { useState } from 'react';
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

const FORMSPARK_URL = (import.meta.env.VITE_FORMSPARK_URL as string) || 'https://submit-form.com/not-configured';

const fieldSx = {
    '& .MuiOutlinedInput-root': {
        color: colors.text,
        backgroundColor: 'rgba(255,255,255,0.03)',
        '& fieldset': { borderColor: mist(0.4) },
        '&:hover fieldset': { borderColor: mist(0.6) },
        '&.Mui-focused fieldset': { borderColor: colors.teal },
    },
    '& .MuiInputLabel-root': { color: mist(0.7) },
    '& .MuiInputLabel-root.Mui-focused': { color: colors.teal },
};

interface Fields {
    name: string;
    email: string;
    message: string;
}
type FieldName = keyof Fields;
const emptyFields: Fields = { name: '', email: '', message: '' };

/** Sent with each submission so inquiries can be sorted in Formspark. */
export const CONTACT_TOPICS = [
    { value: 'Engineering', label: 'A role or engineering work', placeholder: '' },
    {
        value: 'Website',
        label: 'A website for my business',
        placeholder: 'What does your business do, and what should the site help with?',
    },
    { value: 'Other', label: 'Something else', placeholder: '' },
] as const;
export type ContactTopic = (typeof CONTACT_TOPICS)[number]['value'];

interface ContactFormProps {
    defaultTopic?: ContactTopic;
}

export const ContactForm = ({ defaultTopic }: ContactFormProps = {}) => {
    const [topic, setTopic] = useState<ContactTopic | null>(defaultTopic ?? null);
    const messagePlaceholder = CONTACT_TOPICS.find((t) => t.value === topic)?.placeholder || undefined;
    const [fields, setFields] = useState<Fields>(emptyFields);
    const [submitting, setSubmitting] = useState(false);
    const [submitted, setSubmitted] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const [errorField, setErrorField] = useState<FieldName | null>(null);
    // Spam trap: real people never see or fill this; Formspark rejects submissions where it's set.
    const [honeypot, setHoneypot] = useState('');

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
        setFields((prev) => ({ ...prev, [e.target.name]: e.target.value }));

    const validate = (): { field: FieldName; message: string } | null => {
        if (!fields.name.trim()) return { field: 'name', message: 'Name is required.' };
        const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRe.test(fields.email.trim()))
            return { field: 'email', message: 'A valid email address is required.' };
        if (!fields.message.trim()) return { field: 'message', message: 'Message is required.' };
        if (fields.message.length > 2000)
            return { field: 'message', message: 'Message must be 2000 characters or fewer.' };
        return null;
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        const validationError = validate();
        if (validationError) {
            setError(validationError.message);
            setErrorField(validationError.field);
            return;
        }
        setSubmitting(true);
        setError(null);
        setErrorField(null);
        try {
            const res = await fetch(FORMSPARK_URL, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
                body: JSON.stringify({ ...fields, ...(topic && { topic }), _honeypot: honeypot }),
            });
            if (!res.ok) throw new Error('Submission failed');
            setSubmitted(true);
        } catch (err) {
            console.error('ContactForm submission error:', err);
            setError('Something went wrong — try emailing admin@alex-gagnon.com directly.');
        } finally {
            setSubmitting(false);
        }
    };

    if (submitted) {
        return (
            <Paper
                sx={{
                    p: 4,
                    backgroundColor: tealAlpha(0.08),
                    backdropFilter: 'blur(12px)',
                    border: `1px solid ${tealAlpha(0.3)}`,
                    borderRadius: 2,
                    textAlign: 'center',
                }}
            >
                <Typography sx={{ color: colors.teal, fontSize: '1.5rem', mb: 1 }}>✓</Typography>
                <Typography sx={{ color: colors.text, fontWeight: 600, mb: 1 }}>Message sent!</Typography>
                <Typography sx={{ color: mist(0.65), fontSize: '0.9rem' }}>
                    Thanks for reaching out — I'll get back to you soon.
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
                                textTransform: 'none',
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
                        label="Name"
                        name="name"
                        required
                        value={fields.name}
                        onChange={handleChange}
                        error={errorField === 'name'}
                        sx={fieldSx}
                    />
                </Grid>
                <Grid size={{ xs: 12, sm: 6 }}>
                    <TextField
                        fullWidth
                        label="Email"
                        name="email"
                        type="email"
                        required
                        value={fields.email}
                        onChange={handleChange}
                        error={errorField === 'email'}
                        sx={fieldSx}
                    />
                </Grid>
            </Grid>
            <TextField
                fullWidth
                label="Message"
                name="message"
                placeholder={messagePlaceholder}
                required
                multiline
                rows={5}
                value={fields.message}
                onChange={handleChange}
                error={errorField === 'message'}
                sx={fieldSx}
            />
            {error && (
                <Typography role="alert" sx={{ color: '#f87171', fontSize: '0.85rem' }}>
                    {error}
                </Typography>
            )}
            <Button
                type="submit"
                variant="outlined"
                disabled={submitting}
                sx={{
                    alignSelf: 'flex-start',
                    color: colors.teal,
                    borderColor: colors.teal,
                    fontWeight: 600,
                    textTransform: 'none',
                    fontSize: '1rem',
                    px: 4,
                    '&:hover': { backgroundColor: tealAlpha(0.1), borderColor: colors.teal },
                    '&.Mui-disabled': { borderColor: tealAlpha(0.3), color: tealAlpha(0.4) },
                }}
            >
                {submitting ? <CircularProgress size={20} sx={{ color: colors.teal }} /> : 'Send message'}
            </Button>
        </Paper>
    );
};
