import { useState } from 'react';
import Link from 'next/link';
import { auth } from '@appdeploy/client';
import SiteLayout from '../components/SiteLayout';

export default function LoginPage() {
    const [busy, setBusy] = useState(false);
    const [message, setMessage] = useState('');

    async function continueToAccount() {
        setBusy(true);
        setMessage('');
        try {
            await auth.signInWithRedirect();
        } catch (err) {
            setMessage(err instanceof Error ? err.message : 'Secure sign-in could not start. Please try again.');
            setBusy(false);
        }
    }

    return (
        <SiteLayout>
            <section className="auth-page">
                <div className="auth-panel">
                    <div className="eyebrow"><span /> SECURE DEPARTMENTAL ACCESS</div>
                    <h1>Welcome to your<br /><em>STATSPHERE.</em></h1>
                    <p>Sign in to your existing account, or create a new account to begin your departmental profile setup.</p>
                    <button className="button button-dark auth-button" onClick={continueToAccount} disabled={busy}>
                        {busy ? 'Opening secure account access…' : 'Sign in to your account'} <span>↗</span>
                    </button>
                    {message && <p className="form-error" role="alert">{message}</p>}
                    <div className="auth-divider"><span>NEW TO THE DEPARTMENT PORTAL?</span></div>
                    <Link className="button button-accent auth-button" href="/register/">Create a STATSPHERE account <span>↗</span></Link>
                    <small className="privacy-note">New users complete secure account registration first, then submit their departmental profile for verification. Students, lecturers and staff do not receive verified privileges until approved.</small>
                </div>
                <div className="auth-aside">
                    <span>STATSPHERE / PORTAL</span>
                    <div className="aside-symbol">S<sup>∑</sup></div>
                    <h2>One academic home.<br />A place to belong.</h2>
                    <p>Learning, research and community — connected.</p>
                </div>
            </section>
        </SiteLayout>
    );
}
