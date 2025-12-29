'use client';

import React, { useState } from 'react'
import FormInput from './input'
import Link from 'next/link'

const AvatarGenerator: React.FC = () => {
    const [currentAvatar, setCurrentAvatar] = useState<{ url: string, name: string } | null>(null);

    const downloadAvatar = async () => {
        if (!currentAvatar) return;
        try {
        const res = await fetch(currentAvatar.url);
        if (!res.ok) throw new Error('Failed to fetch avatar');
        const blob = await res.blob();
        const ext = blob.type.includes('svg') ? 'svg' : (blob.type.split('/')[1] || 'png');
        const objectUrl = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = objectUrl;
        a.download = `${currentAvatar.name ?? 'avatar'}-avatar.${ext}`;
        document.body.appendChild(a);
        a.click();
        a.remove();
        URL.revokeObjectURL(objectUrl);
        } catch (err) {
        console.error('Download failed', err);
        }
    };

    return (
        <div className="flex flex-col items-center gap-4">
            <FormInput onAvatarChange={setCurrentAvatar} />
            <div className='flex gap-4'>
                {currentAvatar && (
                    <button
                        onClick={downloadAvatar}
                        className="px-6 py-2 bg-green-500 text-white rounded-md hover:bg-green-600 focus:outline-none focus:ring-2 focus:ring-green-500 cursor-pointer"
                    >
                        Download Avatar
                    </button>
                )}
                <Link
                    href="/gallery"
                    className="px-6 py-2 bg-blue-500 text-white rounded-md hover:bg-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-500 text-center"
                >
                    Gallery Avatar
                </Link>
            </div>
        </div>
    );
}

export default AvatarGenerator