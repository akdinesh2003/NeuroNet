
"use client";
import { useEffect } from 'react';
import { useRouter } from 'next/navigation';

// This page is a redirect to the main game page to maintain a single-page architecture.
export default function LevelsRedirect() {
    const router = useRouter();
    useEffect(() => {
        router.replace('/game');
    }, [router]);

    return (
        <div className="flex flex-col min-h-screen items-center justify-center">
            <p className="text-accent">Redirecting to game...</p>
        </div>
    );
}
