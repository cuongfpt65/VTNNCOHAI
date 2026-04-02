import { useRef, useState } from 'react';
import { getImageUrl } from '../api/driveApi';
import type { DriveFile } from '../types/drive';

interface PreviewModalProps {
    image: DriveFile | null;
    onClose: () => void;
}

export const PreviewModal = ({ image, onClose }: PreviewModalProps) => {
    const [zoom, setZoom] = useState(1);
    const [touchDistance, setTouchDistance] = useState(0);
    const [lastZoom, setLastZoom] = useState(1);
    const [pan, setPan] = useState({ x: 0, y: 0 });
    const [isPanning, setIsPanning] = useState(false);
    const [panStart, setPanStart] = useState({ x: 0, y: 0 });
    const imageRef = useRef<HTMLImageElement>(null);
    const containerRef = useRef<HTMLDivElement>(null);

    const MIN_ZOOM = 0.5;
    const MAX_ZOOM = 3;

    if (!image) return null;

    const handleZoomIn = () => {
        setZoom(prev => Math.min(prev + 0.2, MAX_ZOOM));
    };

    const handleZoomOut = () => {
        setZoom(prev => Math.max(prev - 0.2, MIN_ZOOM));
    }; const handleResetZoom = () => {
        setZoom(1);
        setPan({ x: 0, y: 0 });
    };

    // Calculate distance between two touch points
    const getDistance = (touch1: React.Touch, touch2: React.Touch) => {
        const dx = touch1.clientX - touch2.clientX;
        const dy = touch1.clientY - touch2.clientY;
        return Math.sqrt(dx * dx + dy * dy);
    };

    // Mouse/Touch drag handlers for panning
    const handleMouseDown = (e: React.MouseEvent) => {
        if (zoom > 1) {
            setIsPanning(true);
            setPanStart({ x: e.clientX - pan.x, y: e.clientY - pan.y });
        }
    };

    const handleMouseMove = (e: React.MouseEvent) => {
        if (isPanning && zoom > 1) {
            e.preventDefault();
            const newX = e.clientX - panStart.x;
            const newY = e.clientY - panStart.y;

            // Calculate limits based on zoomed image size
            const containerWidth = containerRef.current?.clientWidth || 0;
            const containerHeight = containerRef.current?.clientHeight || 0;
            const maxPanX = (containerWidth * zoom - containerWidth) / 2;
            const maxPanY = (containerHeight * zoom - containerHeight) / 2;

            setPan({
                x: Math.max(-maxPanX, Math.min(maxPanX, newX)),
                y: Math.max(-maxPanY, Math.min(maxPanY, newY))
            });
        }
    };

    const handleMouseUp = () => {
        setIsPanning(false);
    };

    const handleMouseLeave = () => {
        setIsPanning(false);
    };

    // Single touch pan (one finger)
    const handleTouchStart = (e: React.TouchEvent) => {
        if (e.touches.length === 1 && zoom > 1) {
            // Single touch - panning
            setIsPanning(true);
            setPanStart({
                x: e.touches[0].clientX - pan.x,
                y: e.touches[0].clientY - pan.y
            });
        } else if (e.touches.length === 2) {
            // Two touch - pinch zoom
            setIsPanning(false);
            e.stopPropagation();
            const distance = getDistance(e.touches[0], e.touches[1]);
            setTouchDistance(distance);
            setLastZoom(zoom);
        }
    };

    const handleTouchMove = (e: React.TouchEvent) => {
        if (e.touches.length === 1 && isPanning && zoom > 1) {
            // Single touch pan
            e.preventDefault();
            const newX = e.touches[0].clientX - panStart.x;
            const newY = e.touches[0].clientY - panStart.y;

            // Calculate limits
            const containerWidth = containerRef.current?.clientWidth || 0;
            const containerHeight = containerRef.current?.clientHeight || 0;
            const maxPanX = (containerWidth * zoom - containerWidth) / 2;
            const maxPanY = (containerHeight * zoom - containerHeight) / 2;

            setPan({
                x: Math.max(-maxPanX, Math.min(maxPanX, newX)),
                y: Math.max(-maxPanY, Math.min(maxPanY, newY))
            });
        } else if (e.touches.length === 2) {
            // Two touch pinch zoom
            e.stopPropagation();
            const distance = getDistance(e.touches[0], e.touches[1]);
            if (touchDistance > 0) {
                const factor = distance / touchDistance;
                const newZoom = Math.max(MIN_ZOOM, Math.min(MAX_ZOOM, lastZoom * factor));
                setZoom(newZoom);
            }
        }
    }; const handleTouchEnd = (e: React.TouchEvent) => {
        if (e.touches.length < 2) {
            setTouchDistance(0);
            setLastZoom(zoom);
        }
        if (e.touches.length === 0) {
            setIsPanning(false);
        }
    }; return (
        <div
            className="fixed inset-0 bg-black bg-opacity-75 flex flex-col items-center justify-center z-50"
            onClick={onClose}
            onMouseMove={handleMouseMove}
            onMouseUp={handleMouseUp}
            onMouseLeave={handleMouseLeave}
        >
            {/* Zoom controls */}
            <div className="absolute top-4 left-4 sm:left-8 flex gap-2 z-10">
                <button
                    onClick={(e) => {
                        e.stopPropagation();
                        handleZoomOut();
                    }}
                    className="bg-white hover:bg-gray-200 text-gray-900 px-3 py-2 rounded-lg font-semibold transition-all shadow-lg"
                    title="Thu nhỏ (−)"
                >
                    −
                </button>
                <button
                    onClick={(e) => {
                        e.stopPropagation();
                        handleResetZoom();
                    }}
                    className="bg-white hover:bg-gray-200 text-gray-900 px-3 py-2 rounded-lg font-semibold transition-all shadow-lg"
                    title="Reset zoom"
                >
                    100%
                </button>
                <button
                    onClick={(e) => {
                        e.stopPropagation();
                        handleZoomIn();
                    }}
                    className="bg-white hover:bg-gray-200 text-gray-900 px-3 py-2 rounded-lg font-semibold transition-all shadow-lg"
                    title="Phóng to (+)"
                >
                    +
                </button>
            </div>

            {/* Close button */}
            <button
                onClick={onClose}
                className="absolute top-4 right-4 text-white text-2xl bg-black bg-opacity-50 rounded-full w-10 h-10 flex items-center justify-center hover:bg-opacity-75 transition-all z-10"
            >
                ×
            </button>

            {/* Image container with pan support */}
            <div
                ref={containerRef}
                className="relative flex items-center justify-center w-full h-full p-4 overflow-hidden"
                style={{ cursor: zoom > 1 ? 'grab' : 'default' }}
                onMouseDown={handleMouseDown}
            >
                <img
                    ref={imageRef}
                    src={getImageUrl(image.id)}
                    alt={image.name}
                    className="object-contain rounded-lg shadow-2xl select-none"
                    style={{
                        transform: `translate(${pan.x}px, ${pan.y}px) scale(${zoom})`,
                        transition: isPanning ? 'none' : 'transform 0.2s ease-in-out',
                        maxWidth: 'calc(100% / var(--zoom, 1))',
                        touchAction: 'none',
                    } as any}
                    onClick={(e) => e.stopPropagation()}
                    onTouchStart={handleTouchStart}
                    onTouchMove={handleTouchMove}
                    onTouchEnd={handleTouchEnd}
                    draggable={false}
                />
            </div>

            {/* Zoom level indicator */}
            <div className="absolute bottom-4 right-4 bg-black bg-opacity-60 text-white px-3 py-2 rounded-lg text-sm">
                {Math.round(zoom * 100)}%
            </div>
        </div>
    );
};
