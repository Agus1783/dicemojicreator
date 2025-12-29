import React from "react";
import styles from "./galleryPage.module.css";
import Link from "next/link";
import DownloadAvatar from "../component/gallery/download";

interface Avatar {
    id: number,
    url: string,
    seed: string
} 

const getAvatars = async(): Promise<Avatar[]> => {
    const amount = 20
    const avatars: Avatar[] = []
    const seeds = [
        'alice', 'bob', 'charlie', 'diana', 'eve', 'frank', 'grace', 'henry',
        'iris', 'jack', 'kate', 'liam', 'mia', 'noah', 'olivia', 'peter',
        'quinn', 'rachel', 'steve', 'tina'
    ];

    for (let i = 0; i < amount; i++) {
        const seed = seeds[i]

        const url = `https://api.dicebear.com/9.x/adventurer/svg?seed=${seed}`;
        avatars.push({
            id: i,
            seed: seed,
            url
        });
    }

    return avatars;
}

const Gallery = async() => {
    const avatars = await getAvatars();

    return (
        <div className={styles.main}>
            <header className={styles.header}>
                <h1 className={styles.title}>Gallery Page</h1>
                <nav className={styles.nav}>
                    <Link href={'/'} className={styles.homeLink}>Home</Link>
                </nav>
            </header>

            <div className={styles.column}>
            {avatars.map((avatar) => (
                <div key={avatar.seed} style={{ textDecoration: 'none', color: 'black'}}>
                    <Link href={`/blog/${avatar.seed}`} className={styles.cardLink}>
                    <div className={styles.imgAvatar}>
                        <img 
                            src={avatar.url}
                            alt={`Avatar: ${avatar.seed}`}
                            width={100}
                            height={100}
                            className={styles.avatarImg}
                        />
                        <p className={styles.seedText}>{avatar.seed}</p>
                    </div>
                    </Link>
                    <div style={{ display: 'flex', justifyContent: 'center', gap: 8, marginTop: 8 }}>
                        <DownloadAvatar seed={avatar.seed} />
                    </div>
                </div>
            ))}
            </div>
        </div>
    );
}

export default Gallery;