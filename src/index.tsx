import React from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter, Route, Routes } from 'react-router';
import './index.css';
import { Contact, Home, WebDesign } from './pages';
import Portfolio from './Portfolio';
import { HOME_SECTION_IDS } from './constants/nav';

const container = document.getElementById('root') as HTMLElement;
const root = createRoot(container);

root.render(
    <React.StrictMode>
        <BrowserRouter>
            <Routes>
                <Route path="/" element={<Portfolio />}>
                    <Route index element={<Home />} />
                    {HOME_SECTION_IDS.map((id) => (
                        <Route key={id} path={id} element={<Home />} />
                    ))}
                    <Route path="web-design" element={<WebDesign />} />
                    <Route path="contact" element={<Contact />} />
                </Route>
            </Routes>
        </BrowserRouter>
    </React.StrictMode>,
);
