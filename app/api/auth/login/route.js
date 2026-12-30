import { userService } from '@/src/service/userService';
import { clear, hit } from '@/src/core/rateLimit';
import { NextResponse } from 'next/server';

const reply = (message, status, headers) => NextResponse.json({ message }, { status, headers });

export async function POST(request) {
    let body;
    try {
        body = await request.json();
    } catch {
        return reply('Invalid request', 400);
    }

    // Only plain strings: an object here could smuggle in a MongoDB operator such as {"$gt": ""}.
    const { email, password } = body ?? {};
    if (typeof email !== 'string' || typeof password !== 'string' || !email.trim() || !password) {
        return reply('Email and password are required', 400);
    }
    if (email.length > 254 || password.length > 128) {
        return reply('Invalid email or password', 401);
    }

    const address = request.headers.get('x-real-ip')
        || request.headers.get('x-forwarded-for')?.split(',')[0].trim()
        || 'unknown';
    const ipKey = `ip:${address}`;
    const emailKey = `email:${email.trim().toLowerCase()}`;
    const wait = Math.max(hit(ipKey, 10), hit(emailKey, 30));
    if (wait) {
        return reply('Too many attempts. Please try again later.', 429, { 'Retry-After': String(wait) });
    }

    try {
        const token = await userService.login(email, password);
        if (!token) return reply('Invalid email or password', 401);

        clear(ipKey);
        clear(emailKey);

        const response = reply('Login successful', 200);
        response.cookies.set('token', token, {
            httpOnly: true,
            secure: process.env.NODE_ENV === 'production',
            sameSite: 'strict',
            path: '/',
            maxAge: 86400 // 24 hours
        });
        return response;
    } catch (error) {
        // Details stay in the server log.
        console.error('Login error:', error);
        return reply('Something went wrong. Please try again.', 500);
    }
}
