import { useEffect, useState } from 'react';
import { useRouter } from 'next/router';
import Link from 'next/link';
import { auth } from '@appdeploy/client';
import SiteLayout from '../components/SiteLayout';

export default function RegisterPage() {
    const router = useRouter();
    const [checking, setChecking] = useState(true);
    const [busy, setBusy] = useState(false);
    const [message, setMessage] = useState('');

    useEffect(() => {
        let active = true;
        auth.getUser().then(user => {
            if (!active) return;
            if (user) router.replace('/onboarding/');
            else setChecking(false);
        }).catch(() => {
            if (active) setChecking(false);
        });
        return () => { active = false; };
    }, [router]);

    async function createAccount() {
        setBusy(true);
        setMessage('');
        try {
            await auth.signInWithRedirect();
        } catch (err) {
            setMessage(err instanceof Error ? err.message : 'Account registration could not start. Please try again.');
            setBusy(false);
        }
    }

    return (
        <SiteLayout>
            <section className="auth-page">
                <div className="auth-panel">
                    <div className="eyebrow"><span /> NEW MEMBER REGISTRATION</div>
                    <h1>Create your<br /><em>account.</em></h1>
                    <p>Start with secure account registration. After verification, you will complete your departmental profile and request the correct access category.</p>
                    {checking ? <div className="loading-note">Checking your account session…</div> : (
                        <button className="button button-dark auth-button" onClick={createAccount} disabled={busy}>
                            {busy ? 'Opening secure registration…' : 'Continue to create account'} <span>↗</span>
                        </button>
                    )}
                    {message && <p className="form-error" role="alert">{message}</p>}
                    <small className="privacy-note">The secure registration screen is provided by the platform. Once your account is created, STATSPHERE will guide you to profile setup.</small>
                    <Link className="subtle-link" href="/login/">Already have an account? Sign in</Link>
                </div>
                <div className="auth-aside">
                    <span>STATSPHERE / JOIN THE COMMUNITY</span>
                    <div className="aside-symbol">01</div>
                    <h2>Your journey<br />starts here.</h2>
                    <p>One account connects you to your academic community.</p>
                </div>
            </section>
        </SiteLayout>
    );
}
