import { useEffect, useRef, useState } from 'react';
import { getImageUrl } from '../api/driveApi';
import type { DriveFile } from '../types/drive';

interface ImageCarouselProps {
    images: DriveFile[];
    selected: Set<string>;
    onSelect: (id: string) => void;
    onPreview: (image: DriveFile) => void;
}

export const ImageCarousel = ({ images, selected, onSelect, onPreview }: ImageCarouselProps) => {
    const scrollContainerRef = useRef<HTMLDivElement>(null);
    const [canScrollLeft, setCanScrollLeft] = useState(false);
    const [canScrollRight, setCanScrollRight] = useState(true);
    const [loadedImages, setLoadedImages] = useState<Set<string>>(new Set());

    const checkScroll = () => {
        if (scrollContainerRef.current) {
            const { scrollLeft, scrollWidth, clientWidth } = scrollContainerRef.current;
            setCanScrollLeft(scrollLeft > 0);
            setCanScrollRight(scrollLeft < scrollWidth - clientWidth - 10);
        }
    };

    useEffect(() => {
        checkScroll();
        const container = scrollContainerRef.current;
        if (container) {
            container.addEventListener('scroll', checkScroll);
            window.addEventListener('resize', checkScroll);
            return () => {
                container.removeEventListener('scroll', checkScroll);
                window.removeEventListener('resize', checkScroll);
            };
        }
    }, [images]); const scroll = (direction: 'left' | 'right') => {
        if (scrollContainerRef.current) {
            const scrollAmount = 300;
            scrollContainerRef.current.scrollBy({
                left: direction === 'left' ? -scrollAmount : scrollAmount,
                behavior: 'smooth'
            });
        }
    };

    const handleImageLoad = (imageId: string) => {
        setLoadedImages(prev => new Set(prev).add(imageId));
    };

    if (images.length === 0) {
        return (
            <div className="text-center py-16 sm:py-24">
                <div className="text-6xl mb-4">🖼️</div>
                <p className="text-gray-500 text-lg">No images found</p>
            </div>
        );
    }

    return (
        <div className="relative w-full">
            {/* Scroll buttons */}
            {canScrollLeft && (
                <button
                    onClick={() => scroll('left')}
                    className="absolute -left-4 sm:-left-6 top-1/2 -translate-y-1/2 z-10 bg-white hover:bg-gray-100 text-gray-900 p-3 sm:p-4 rounded-full shadow-lg transition-all hover:scale-110 border-2 border-gray-300"
                    aria-label="Scroll left"
                >
                    <svg className="w-5 h-5 sm:w-6 sm:h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                    </svg>
                </button>
            )}
            {canScrollRight && (
                <button
                    onClick={() => scroll('right')}
                    className="absolute -right-4 sm:-right-6 top-1/2 -translate-y-1/2 z-10 bg-white hover:bg-gray-100 text-gray-900 p-3 sm:p-4 rounded-full shadow-lg transition-all hover:scale-110 border-2 border-gray-300"
                    aria-label="Scroll right"
                >
                    <svg className="w-5 h-5 sm:w-6 sm:h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                </button>
            )}            {/* Carousel container */}
            <div
                ref={scrollContainerRef}
                className="flex gap-3 sm:gap-4 overflow-x-auto scrollbar-hide px-4"
                style={{ scrollBehavior: 'smooth' }}
            >
                {images.map(image => {
                    return (<div
                        key={image.id}
                        className={`flex-shrink-0 w-32 h-32 sm:w-40 sm:h-40 group relative rounded-xl overflow-hidden transition-all duration-300 ${selected.has(image.id)
                            ? 'ring-4 sm:ring-5 ring-orange-500 shadow-lg'
                            : 'hover:shadow-lg'
                            }`}
                    >                            {/* Image container */}
                        <div
                            className={`w-full h-full relative rounded-xl overflow-hidden cursor-pointer flex items-center justify-center transition-colors duration-300 ${loadedImages.has(image.id) ? 'bg-transparent' : 'bg-white'}`}
                            onClick={() => onPreview(image)}
                        >
                            <img
                                src={getImageUrl(image.id)}
                                alt={image.name}
                                className="w-full h-full object-contain group-hover:scale-110 transition-transform duration-300"
                                loading="lazy"
                                onLoad={() => handleImageLoad(image.id)}
                            />

                            {/* Overlay on hover */}
                            <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-all duration-300" />

                            {/* Checkbox button - top right corner */}
                            <button
                                onClick={(e) => {
                                    e.stopPropagation();
                                    onSelect(image.id);
                                }}
                                className="absolute top-2 sm:top-3 right-2 sm:right-3 z-20 transition-all"
                                aria-label={selected.has(image.id) ? 'Unselect image' : 'Select image'}
                            >
                                <div
                                    className={`w-7 h-7 sm:w-8 sm:h-8 rounded-full border-2 transition-all flex items-center justify-center ${selected.has(image.id)
                                        ? 'bg-orange-500 border-orange-600 shadow-lg'
                                        : 'bg-white/80 border-gray-300 hover:bg-white'
                                        }`}
                                >
                                    {selected.has(image.id) && (
                                        <svg className="w-4 h-4 sm:w-5 sm:h-5 text-white" fill="currentColor" viewBox="0 0 20 20">
                                            <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                                        </svg>
                                    )}
                                </div>
                            </button>

                            {/* Image name tooltip */}
                            <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/90 via-black/50 to-transparent p-2 sm:p-3 text-white text-xs sm:text-sm font-medium truncate opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                                {image.name}
                            </div>
                        </div>
                    </div>
                    );
                })}
            </div>

            <style>{`
                .scrollbar-hide {
                    -ms-overflow-style: none;
                    scrollbar-width: none;
                }
                .scrollbar-hide::-webkit-scrollbar {
                    display: none;
                }
            `}</style>
        </div>
    );
};
