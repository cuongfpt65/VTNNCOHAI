import { useState } from 'react';
import { DownloadBar } from '../components/DownloadBar';
import { ImageCarousel } from '../components/ImageCarousel';
import { Loader } from '../components/Loader';
import { PreviewModal } from '../components/PreviewModal';
import { SearchBar } from '../components/SearchBar';
import { useDriveImages } from '../hooks/useDriveImages';
import type { DriveFile } from '../types/drive';
import { downloadImages } from '../utils/download';

export const Home = () => {
    const { images, allImages, loading, error, setSearch, selected, toggleSelect, selectAll, deselectAll } = useDriveImages();
    const [previewImage, setPreviewImage] = useState<DriveFile | null>(null);

    const handleDownload = () => {
        const selectedFiles = images.filter(img => selected.has(img.id));
        downloadImages(selectedFiles);
    };

    const handlePreview = (image: DriveFile) => {
        setPreviewImage(image);
    };

    const handleClosePreview = () => {
        setPreviewImage(null);
    };

    if (loading) return <Loader />;

    if (error) return (
        <div className="min-h-screen bg-gray-50 flex items-center justify-center px-4">
            <div className="text-center max-w-sm">
                <div className="text-red-500 text-6xl mb-4">⚠️</div>
                <h2 className="text-2xl font-semibold text-gray-900 mb-2">Đã xảy ra lỗi</h2>
                <p className="text-gray-600">{error}</p>
            </div>        </div>
    );

    return (
        <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50 flex flex-col">
            {/* Preview Modal */}
            <PreviewModal image={previewImage} onClose={handleClosePreview} />
            {/* Fixed Download Bar */}
            <DownloadBar
                selectedCount={selected.size}
                total={images.length}
                onSelectAll={selectAll}
                onDeselectAll={deselectAll}
                onDownload={handleDownload}
            />            {/* Main Content */}
            <div className="flex-1 flex flex-col items-center mt-24 sm:mt-28 pt-8 sm:pt-12 pb-12 px-4 sm:px-6 lg:px-8">

                {/* Header Section */}
                <div className="w-full max-w-2xl text-center mb-10 sm:mb-12 lg:mb-16 animate-fade-in">

                    {/* Icon with Animation */}
                    <div className="mx-auto inline-flex items-center justify-center w-16 h-16 sm:w-20 sm:h-20 bg-gradient-to-br from-blue-500 via-indigo-500 to-purple-500 rounded-3xl mb-6 shadow-2xl hover:shadow-3xl transform hover:scale-110 transition-all duration-300">
                        <span className="text-white text-4xl sm:text-5xl drop-shadow-lg">☁️</span>
                    </div>                    {/* Title */}
                    <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-gray-900 mb-3 leading-tight">
                        <span className="bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
                            CO HAI
                        </span>
                        <br />
                        <span className="text-gray-900">SOURCE IMAGE</span>
                    </h1>                    {/* Subtitle */}
                    <p className="text-base sm:text-lg text-gray-600 px-2 max-w-xl mx-auto leading-relaxed">
                        Nhập tên thuốc mà bạn cần. Lưu ý: nhập không dấu
                    </p>                    {/* Search Bar */}
                    <div className="mt-8 sm:mt-10 max-w-md mx-auto w-full">
                        <SearchBar onSearch={setSearch} allImages={allImages} />
                    </div>
                </div>

                {/* Gallery Section */}
                <div className="w-full max-w-7xl mx-auto">
                    {images.length === 0 ? (
                        <div className="text-center py-16 sm:py-24">
                            <div className="inline-flex items-center justify-center w-24 h-24 bg-gray-100 rounded-3xl mb-6">
                                <span className="text-5xl sm:text-6xl">📭</span>
                            </div>
                            <h3 className="text-xl sm:text-2xl font-semibold text-gray-800 mb-3">Không tìm thấy ảnh nào</h3>
                            <p className="text-gray-500 max-w-sm mx-auto text-sm sm:text-base">
                                Hãy thử từ khóa khác hoặc kiểm tra kết nối Google Drive của bạn
                            </p>
                        </div>
                    ) : (
                        <>
                            {/* Results Header */}
                            <div className="flex items-center justify-between mb-6 px-1">
                                <div>
                                    <p className="text-sm sm:text-base font-medium text-gray-600">
                                        Tìm thấy <span className="font-bold text-blue-600">{images.length}</span> ảnh
                                    </p>
                                </div>
                                {selected.size > 0 && (
                                    <div className="inline-flex items-center gap-2 bg-blue-100 px-3 sm:px-4 py-2 rounded-full">
                                        <span className="text-xs sm:text-sm font-semibold text-blue-700">
                                            ✓ Đã chọn {selected.size}
                                        </span>
                                    </div>
                                )}
                            </div>

                            {/* Image Grid */}
                            <ImageCarousel
                                images={images}
                                selected={selected}
                                onSelect={toggleSelect}
                                onPreview={handlePreview}
                            />
                        </>
                    )}
                </div>
            </div>

            {/* Footer */}
            <div className="py-6 sm:py-8 text-center border-t border-gray-200 bg-white/50 backdrop-blur-sm">
                <p className="text-xs sm:text-sm text-gray-500">
                    🚀 Google Drive Search • Designed for all devices
                </p>
            </div>
        </div>
    );
};