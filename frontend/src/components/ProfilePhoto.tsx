import { useState } from 'react';
import profilePlaceholder from '../assets/profile_placeholder.svg';

type ProfilePhotoProps = {
    className?: string;
    alt?: string;
};

const ProfilePhoto = ({ className = '', alt = 'Nicolas Andres Basilico' }: ProfilePhotoProps) => {
    const [src, setSrc] = useState('/profile.jpg');

    return (
        <img
            src={src}
            alt={alt}
            className={className}
            onError={() => {
                setSrc((current) => (current === profilePlaceholder ? current : profilePlaceholder));
            }}
        />
    );
};

export default ProfilePhoto;
