import { getImageUrl } from '../api/driveApi';
import type { DriveFile } from '../types/drive';

interface ImageCardProps {
    image: DriveFile;
    isSelected: boolean;
    onSelect: () => void;
}

export const ImageCard = ({ image, isSelected, onSelect }: ImageCardProps) => {
    return (
        <div
            className={`relative group cursor-pointer rounded-lg overflow-hidden transition-all duration-200 ${isSelected
                    ? 'ring-3 ring-blue-500 shadow-lg scale-95'
                    : 'shadow-md hover:shadow-lg hover:scale-105'
                }`}
            onClick={onSelect}
        >
            <img
                src={getImageUrl(image.id)}
                alt={image.name}
                loading="lazy"
                className="w-full h-20 sm:h-24 md:h-20 lg:h-24 object-cover"
            />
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
