import type { DriveFile } from '../types/drive';
import { ImageCard } from './ImageCard';

interface ImageGridProps {
    images: DriveFile[];
    selected: Set<string>;
    onSelect: (id: string) => void;
    onPreview: (image: DriveFile) => void;
}

export const ImageGrid = ({ images, selected, onSelect, onPreview }: ImageGridProps) => {
    return (
        <div className="grid grid-cols-2 xs:grid-cols-3 sm:grid-cols-4 md:grid-cols-5 lg:grid-cols-6 xl:grid-cols-8 gap-2 sm:gap-3">
            {images.map(image => (
                <ImageCard
                    key={image.id}
                    image={image}
                    isSelected={selected.has(image.id)}
                    onSelect={() => onSelect(image.id)}
                    onLongPress={() => onPreview(image)}
                />
            ))}
        </div>
    );
};
