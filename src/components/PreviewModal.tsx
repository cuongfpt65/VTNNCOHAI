import { getImageUrl } from '../api/driveApi';
import type { DriveFile } from '../types/drive';

interface PreviewModalProps {
    image: DriveFile | null;
    onClose: () => void;
}

export const PreviewModal = ({ image, onClose }: PreviewModalProps) => {
    if (!image) return null;

    return (
        <div className="fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center z-50" onClick={onClose}>
            <div className="relative max-w-4xl max-h-full p-4">
                <img
                    src={getImageUrl(image.id)}
                    alt={image.name}
                    className="max-w-full max-h-full object-contain rounded-lg"
                    onClick={(e) => e.stopPropagation()}
                />
                <button
                    onClick={onClose}
                    className="absolute top-2 right-2 text-white text-2xl bg-black bg-opacity-50 rounded-full w-10 h-10 flex items-center justify-center hover:bg-opacity-75"
                >
                    ×
                </button>
            </div>
        </div>
    );
};
