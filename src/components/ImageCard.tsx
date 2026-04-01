import { useRef, useState } from 'react';
import { getImageUrl } from '../api/driveApi';
import type { DriveFile } from '../types/drive';

interface ImageCardProps {
    image: DriveFile;
    isSelected: boolean;
    onSelect: () => void;
    onLongPress: () => void;
}

export const ImageCard = ({ image, isSelected, onSelect, onLongPress }: ImageCardProps) => {
    const [imageError, setImageError] = useState(false);
    const longPressTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

    const handleImageError = () => {
        setImageError(true);
        console.error(`Failed to load image: ${image.id}`);
    };

    const handleMouseDown = () => {
        longPressTimerRef.current = setTimeout(() => {
            onLongPress();
        }, 2000);
    };

    const handleMouseUp = () => {
        if (longPressTimerRef.current) {
            clearTimeout(longPressTimerRef.current);
            longPressTimerRef.current = null;
        }
    };

    const handleTouchStart = () => {
        longPressTimerRef.current = setTimeout(() => {
            onLongPress();
        }, 2000);
    };

    const handleTouchEnd = () => {
        if (longPressTimerRef.current) {
            clearTimeout(longPressTimerRef.current);
            longPressTimerRef.current = null;
        }
    }; return (
        <div
            className={`relative group cursor-pointer rounded-lg overflow-hidden transition-all duration-200 ${isSelected
                ? 'ring-3 ring-blue-500 shadow-lg scale-95'
                : 'shadow-md hover:shadow-lg hover:scale-105'
                }`}
            onClick={onSelect}
            onMouseDown={handleMouseDown}
            onMouseUp={handleMouseUp}
            onMouseLeave={handleMouseUp}
            onTouchStart={handleTouchStart}
            onTouchEnd={handleTouchEnd}
        >
            {!imageError ? (
                <img
                    src={getImageUrl(image.id)}
                    alt={image.name}
                    loading="lazy"
                    className="w-full h-20 sm:h-24 md:h-20 lg:h-24 object-cover"
                    onError={handleImageError}
                />
            ) : (
                <div className="w-full h-20 sm:h-24 md:h-20 lg:h-24 bg-gray-200 flex items-center justify-center">
                    <span className="text-gray-400 text-2xl">🖼️</span>
                </div>
            )}
            <div
                className={`absolute inset-0 transition-all duration-200 flex items-center justify-center ${isSelected
                    ? 'bg-blue-500 bg-opacity-40'
                    : 'bg-black bg-opacity-0 group-hover:bg-opacity-30'
                    }`}
            >
                {isSelected && (
                    <div className="bg-blue-500 text-white rounded-full w-6 h-6 flex items-center justify-center font-bold text-sm">
                        ✓
                    </div>
                )}
            </div>
        </div>
    );
};
