import React from "react";
import Link from "next/link";
import DownloadAvatar from "../../component/gallery/download";

type Props = {
  params: {
    slug: string;
  } | Promise<{slug: string}>;
};

const DetailAvatar = async({ params }: Props) => {
  const { slug } = await params;
  const avatarUrl = `https://api.dicebear.com/9.x/adventurer/svg?seed=${encodeURIComponent(slug)}`;

  return (
    <main className="min-h-screen flex items-center justify-center">
      <section className="heroCard" style={{ maxWidth: 520, textAlign: "center" }}>
        <h1 className="hTitle" style={{ marginBottom: 8 }}>
          Detail Avatar: {slug}
        </h1>

        <div
          style={{
            display: "inline-block",
            background: "var(--card, #f0f0f0)",
            padding: 26,
            borderRadius: 20,
            boxShadow: "0 8px 30px rgba(2,6,23,0.4)",
            border: "1px solid rgba(255,255,255,0.03)",
          }}
        >
          <img
            src={avatarUrl}
            alt={slug}
            width={320}
            height={320}
            style={{
              display: "block",
              borderRadius: 20,
              objectFit: "cover",
            }}
          />
        </div>

        <div style={{ marginTop: 18, display: "flex", justifyContent: "center", gap: 12, width: "100%" }}>
            <DownloadAvatar seed={slug} />
            <Link href="/gallery" className="btn btnGhost">Back To Gallery</Link>
            <Link href="/" className="btn btnPrimary">Home</Link>
        </div>
      </section>
    </main>
  );
};

export default DetailAvatar;