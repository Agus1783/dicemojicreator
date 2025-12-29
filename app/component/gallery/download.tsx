'use client';

import React, { useState } from 'react';

interface Props {
  seed: string;
}

export default function DownloadAvatar({ seed }: Props) {
  const [loading, setLoading] = useState(false);

  const handleDownload = async () => {
    setLoading(true);
    const url = `https://api.dicebear.com/9.x/adventurer/svg?seed=${encodeURIComponent(seed)}`;

    try {
      const res = await fetch(url);
      if (!res.ok) throw new Error('Failed to fetch image');
      const blob = await res.blob();
      const ext = blob.type.includes('svg') ? 'svg' : (blob.type.split('/')[1] || 'png');
      const objectUrl = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = objectUrl;
      a.download = `${seed}-avatar.${ext}`;
      document.body.appendChild(a);
      a.click();
      a.remove();
      URL.revokeObjectURL(objectUrl);
    } catch (err) {
      console.error('Download failed', err);
      alert('Download failed — check console for details.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <button
      onClick={handleDownload}
      className="px-3 py-2 bg-green-500 text-white rounded-md hover:bg-green-600 disabled:opacity-60 cursor-pointer"
      type="button"
      disabled={loading}
    >
      {loading ? 'Downloading...' : 'Download'}
    </button>
  );
}