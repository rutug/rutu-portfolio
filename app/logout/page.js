"use client";

import { useEffect, useState } from 'react';

export default function Logout() {
    const [failed, setFailed] = useState(false);

    useEffect(() => {
        fetch('/api/auth/logout', { method: 'POST' })
            .then((res) => {
                if (!res.ok) throw new Error('Logout failed');
                localStorage.removeItem('loggedIn');
                localStorage.removeItem('token'); // Left over from older versions
                window.location.href = '/';
            })
            .catch(() => setFailed(true));
    }, []);

    return (
        <div className="min-h-screen flex items-center justify-center px-4 text-center text-white">
            <p role="status">{failed ? "Couldn't log you out. Check your connection and reload this page." : 'Logging out...'}</p>
        </div>
    );
}
