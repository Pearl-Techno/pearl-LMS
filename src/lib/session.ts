
'use server'

import { cookies } from 'next/headers';
import { SignJWT, jwtVerify } from 'jose';
import type { JWTPayload } from 'jose';

const secretKey = new TextEncoder().encode(process.env.JWT_SECRET_KEY || 'your-secret-key-for-development');

// Types are embedded here to completely isolate this file from any other files in `src/lib`
// that might be connected to server-side database code, which was causing the Edge runtime error.
export type Employee = {
  id: string;
  name: string;
  email: string;
  phoneNumber: string;
  role: 'employee' | 'admin';
  avatarUrl: string;
  totalLeaveDays: number;
};

export type User = JWTPayload & {
  uid: string;
  email: string | null;
  displayName: string | null;
  photoURL: string | null;
  employeeDetails?: Employee;
};


export async function createSession(employee: Employee) {
    const expiresIn = 60 * 60 * 24 * 5 * 1000; // 5 days
    const expirationDate = new Date(Date.now() + expiresIn);

    const sessionPayload: User = {
        uid: employee.id,
        email: employee.email,
        displayName: employee.name,
        photoURL: employee.avatarUrl,
        employeeDetails: {
            ...employee,
        }
    };
    
    const sessionCookie = await new SignJWT(sessionPayload)
        .setProtectedHeader({ alg: 'HS256' })
        .setIssuedAt()
        .setExpirationTime('5d')
        .sign(secretKey);

    cookies().set('session', sessionCookie, { expires: expirationDate, httpOnly: true, secure: process.env.NODE_ENV === 'production', path: '/' });
}

export async function verifySession() {
  const cookie = cookies().get('session')?.value;
  if (!cookie) return null;
  try {
    const { payload } = await jwtVerify(cookie, secretKey, {
      algorithms: ['HS256'],
    });
    return payload as User;
  } catch (e) {
    console.error('Session verification failed:', e);
    return null;
  }
}

export async function deleteSession() {
    cookies().delete('session');
}
