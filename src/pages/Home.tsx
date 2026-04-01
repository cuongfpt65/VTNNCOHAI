import { DownloadBar } from '../components/DownloadBar';
import { ImageGrid } from '../components/ImageGrid';
import { Loader } from '../components/Loader';
import { SearchBar } from '../components/SearchBar';
import { useDriveImages } from '../hooks/useDriveImages';
import { downloadImages } from '../utils/download';

export const Home = () => {
    const { images, loading, error, setSearch, selected, toggleSelect, selectAll, deselectAll } = useDriveImages();

    const handleDownload = () => {
        const selectedFiles = images.filter(img => selected.has(img.id));
        downloadImages(selectedFiles);
    };

    if (loading) return <Loader />;

    if (error) return <div className="text-center text-red-500 p-4">{error}</div>; return (
        <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white">
            <DownloadBar
                selectedCount={selected.size}
                total={images.length}
                onSelectAll={selectAll}
                onDeselectAll={deselectAll}
                onDownload={handleDownload}
            />
            <div className="container mx-auto px-3 sm:px-4 py-4 sm:py-6 max-w-7xl">
                <div className="mb-6">
                    <h1 className="text-2xl sm:text-3xl font-bold text-gray-800 mb-3">Search Drive</h1>
                    <SearchBar onSearch={setSearch} />
                </div>
                {images.length === 0 ? (
                    <div className="text-center text-gray-400 p-8 sm:p-12">
                        <div className="text-4xl mb-3">🖼️</div>
                        <p className="text-sm sm:text-base">No images found</p>
                    </div>
                ) : (
                    <ImageGrid
                        images={images}
                        selected={selected}
                        onSelect={toggleSelect}
                    />
                )}
            </div>
        </div>
    );
};
