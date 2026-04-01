interface DownloadBarProps {
    selectedCount: number;
    total: number;
    onSelectAll: () => void;
    onDeselectAll: () => void;
    onDownload: () => void;
}

export const DownloadBar = ({ selectedCount, total, onSelectAll, onDeselectAll, onDownload }: DownloadBarProps) => {
    return (
        <div className={`fixed top-0 left-0 right-0 z-40 bg-white border-b border-gray-200 transition-all duration-300 shadow-md hover:shadow-lg ${selectedCount > 0 ? 'py-5 sm:py-6' : 'py-3 sm:py-4'
            }`}>
            <div className="flex flex-col sm:flex-row items-center justify-between gap-4 sm:gap-8 max-w-7xl mx-auto px-4">
                {/* Logo/Avatar - Left side */}
                <div className="flex items-center gap-3">
                    <img
                        src="/src/assets/avt.jpg"
                        alt="VTNN CÔ HAI"
                        className="w-10 h-10 sm:w-12 sm:h-12 rounded-full object-cover border-2 border-blue-500 shadow-md"
                    />
                    <div className="hidden sm:block">
                        <h1 className="text-lg sm:text-xl font-bold text-gray-900 leading-none">VTNN CÔ HAI</h1>
                        <p className="text-xs text-gray-500">Quản lý ảnh</p>
                    </div>
                </div>

                {/* Counter - centered */}
                <div className={`text-center transition-all duration-300 ${selectedCount > 0 ? 'scale-100' : 'scale-95'}`}>
                    <p className={`font-bold transition-all duration-300 ${selectedCount > 0
                        ? 'text-3xl sm:text-4xl text-blue-600'
                        : 'text-xl sm:text-2xl text-gray-400'
                        }`}>
                        {selectedCount}
                    </p>
                    <p className="text-xs sm:text-sm text-gray-600 mt-1">
                        / {total} ảnh
                    </p>
                </div>

                {/* Divider - only show on desktop */}
                {selectedCount > 0 && (
                    <div className="hidden sm:block h-12 w-px bg-gradient-to-b from-transparent via-gray-300 to-transparent"></div>
                )}                {/* Actions - centered */}
                <div className="flex flex-wrap gap-2 sm:gap-3 justify-center w-full sm:w-auto">
                    {selectedCount > 0 && (
                        <button
                            onClick={onDeselectAll}
                            className="px-4 sm:px-6 py-2.5 sm:py-3 bg-gray-100 hover:bg-gray-200 text-gray-700 font-semibold rounded-lg shadow-sm hover:shadow-md transition-all duration-300 text-xs sm:text-sm whitespace-nowrap"
                            title="Bỏ chọn tất cả ảnh"
                        >
                            ✕ Bỏ chọn
                        </button>
                    )}

                    <button
                        onClick={onSelectAll}
                        className={`px-4 sm:px-6 py-2.5 sm:py-3 font-semibold rounded-lg shadow-sm hover:shadow-md transition-all duration-300 text-xs sm:text-sm whitespace-nowrap ${selectedCount === total
                            ? 'bg-blue-600 hover:bg-blue-700 text-white'
                            : 'bg-blue-500 hover:bg-blue-600 text-white'
                            }`}
                        title={selectedCount === total ? 'Đã chọn tất cả' : 'Chọn tất cả ảnh'}
                    >
                        ✓ Chọn tất cả ({total})
                    </button>

                    <button
                        onClick={onDownload}
                        disabled={selectedCount === 0}
                        className={`px-4 sm:px-6 py-2.5 sm:py-3 font-semibold rounded-lg shadow-sm transition-all duration-300 text-xs sm:text-sm whitespace-nowrap flex items-center gap-2 ${selectedCount === 0
                            ? 'bg-gray-200 text-gray-400 cursor-not-allowed opacity-50'
                            : 'bg-green-500 hover:bg-green-600 text-white hover:shadow-lg hover:scale-105 active:scale-95'
                            }`}
                        title={selectedCount === 0 ? 'Chọn ít nhất 1 ảnh để tải' : `Tải ${selectedCount} ảnh`}
                    >
                        <svg className="w-4 h-4 sm:w-5 sm:h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                        </svg>
                        <span>Tải ({selectedCount})</span>
                    </button>
                </div>
            </div>
        </div>
    );
};
