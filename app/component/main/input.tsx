'use client';

import React, { useEffect, useState } from 'react';

interface FormInputProps {
    onAvatarChange: (avatar: {url: string, name: string} | null) => void;
}

const FormInput: React.FC<FormInputProps> = ({ onAvatarChange }) => {
    const [input, setInput] = useState<string>('');
    const [mounted, setMounted] = useState(false);
    // const [searchQuery, setSearchQuery] = useState<string>('');

    useEffect(() => {
        setMounted(true);
    }, []);

    const handleInput = (event: React.ChangeEvent<HTMLInputElement>) => {
        const value = event.target.value;
        setInput(value);

        
        const newValue = value;
            
        // Generate avatar immediately when input changes
        if (value.trim()) {
            const url = `https://api.dicebear.com/9.x/adventurer/svg?seed=${encodeURIComponent(value.trim())}`;
            onAvatarChange({ url, name: value.trim() });
        } else {
            onAvatarChange(null);
        }
    }

    if (!mounted) {
        return null
    }

    return (
        <>
            <div className="flex flex-col items-center gap-4">
                <div className="flex flex-col items-center gap-2 mt-4">
                    <label htmlFor="search" className="text-sm font-medium">Input avatars</label>
                    <input
                        id="avatar-input"
                        type="text"
                        value={input}
                        onChange={handleInput}
                        placeholder="e.g. Sakura"
                        className="px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                {/* {searchQuery && <p className="text-sm text-gray-500">Search: {searchQuery}</p>} */}
                </div>
                {input.trim() && (
                    <div className="mt-4">
                        <img
                            src={`https://api.dicebear.com/9.x/adventurer/svg?seed=${encodeURIComponent(input.trim())}`}
                            alt={`Avatar for ${input}`}
                            className="w-32 h-32 rounded-full border-2 border-gray-300"
                        />
                        <p className="mt-2 text-center text-gray-600">{input}</p>
                    </div>
                )}
            </div>
        </>
    )
}

export default FormInput;