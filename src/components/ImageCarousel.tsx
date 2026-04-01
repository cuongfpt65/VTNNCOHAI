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
    }, [images]);

    const scroll = (direction: 'left' | 'right') => {
        if (scrollContainerRef.current) {
            const scrollAmount = 300;
            scrollContainerRef.current.scrollBy({
                left: direction === 'left' ? -scrollAmount : scrollAmount,
                behavior: 'smooth'
            });
        }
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
            )}

            {/* Carousel container */}
            <div
                ref={scrollContainerRef}
                className="flex gap-3 sm:gap-4 overflow-x-auto scrollbar-hide px-4"
                style={{ scrollBehavior: 'smooth' }}
            >                {images.map(image => {
                let longPressTimerRef: ReturnType<typeof setTimeout> | null = null;

                const handleMouseDown = () => {
                    longPressTimerRef = setTimeout(() => {
                        onPreview(image);
                    }, 2000);
                };

                const handleMouseUp = () => {
                    if (longPressTimerRef) {
                        clearTimeout(longPressTimerRef);
                        longPressTimerRef = null;
                    }
                };

                const handleTouchStart = () => {
                    longPressTimerRef = setTimeout(() => {
                        onPreview(image);
                    }, 2000);
                };

                const handleTouchEnd = () => {
                    if (longPressTimerRef) {
                        clearTimeout(longPressTimerRef);
                        longPressTimerRef = null;
                    }
                };

                return (
                    <div
                        key={image.id}
                        className={`flex-shrink-0 w-32 h-32 sm:w-40 sm:h-40 cursor-pointer group relative rounded-xl overflow-hidden transition-all duration-300 ${selected.has(image.id)
                            ? 'ring-4 sm:ring-5 ring-orange-500 shadow-lg'
                            : 'hover:shadow-lg'
                            }`}
                        onClick={() => onSelect(image.id)}
                        onMouseDown={handleMouseDown}
                        onMouseUp={handleMouseUp}
                        onMouseLeave={handleMouseUp}
                        onTouchStart={handleTouchStart}
                        onTouchEnd={handleTouchEnd}
                    >
                        {/* Image container */}
                        <div className="w-full h-full relative rounded-xl overflow-hidden bg-gray-200">
                            <img
                                src={getImageUrl(image.id)}
                                alt={image.name}
                                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                                loading="lazy"
                            />

                            {/* Overlay on hover */}
                            <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-all duration-300" />

                            {/* Checkbox - always visible when selected, on hover otherwise */}
                            <div className={`absolute inset-0 flex items-center justify-center transition-opacity duration-300 ${selected.has(image.id) ? 'opacity-100' : 'opacity-0 group-hover:opacity-100'
                                }`}>
                                <div
                                    className={`w-8 h-8 sm:w-10 sm:h-10 rounded-full border-3 transition-all flex items-center justify-center ${selected.has(image.id)
                                        ? 'bg-orange-500 border-orange-600 shadow-lg'
                                        : 'bg-white/90 border-gray-300'
                                        }`}
                                >
                                    {selected.has(image.id) && (
                                        <svg className="w-5 h-5 sm:w-6 sm:h-6 text-white" fill="currentColor" viewBox="0 0 20 20">
                                            <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                                        </svg>
                                    )}
                                </div>
                            </div>

                            {/* Image name tooltip */}
                            <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/90 via-black/50 to-transparent p-2 sm:p-3 text-white text-xs sm:text-sm font-medium truncate opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                                {image.name}
                            </div>                        </div>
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
