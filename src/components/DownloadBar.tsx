interface DownloadBarProps {
    selectedCount: number;
    total: number;
    onSelectAll: () => void;
    onDeselectAll: () => void;
    onDownload: () => void;
}

export const DownloadBar = ({ selectedCount, total, onSelectAll, onDeselectAll, onDownload }: DownloadBarProps) => {
    return (
        <div className="sticky top-0 bg-gradient-to-r from-blue-600 to-blue-700 shadow-lg p-3 sm:p-4 z-10">
            <div className="flex flex-col sm:flex-row items-center justify-between gap-3">
                <div className="text-white font-semibold text-sm sm:text-base flex items-center">
                    <span className="inline-block mr-2">📁</span>
                    {selectedCount} of {total} selected
                </div>
                <div className="flex flex-wrap gap-2 justify-center sm:justify-end w-full sm:w-auto">
                    <button
                        onClick={onSelectAll}
                        className="flex-1 sm:flex-none px-3 sm:px-4 py-2 bg-white text-blue-600 font-medium rounded-lg hover:bg-blue-50 transition-colors text-xs sm:text-sm"
                    >
                        ✓ All
                    </button>
                    <button
                        onClick={onDeselectAll}
                        className="flex-1 sm:flex-none px-3 sm:px-4 py-2 bg-white bg-opacity-20 text-white font-medium rounded-lg hover:bg-opacity-30 transition-colors text-xs sm:text-sm"
                    >
                        ✕ None
                    </button>
                    <button
                        onClick={onDownload}
                        disabled={selectedCount === 0}
                        className="flex-1 sm:flex-none px-3 sm:px-4 py-2 bg-green-500 text-white font-medium rounded-lg hover:bg-green-600 disabled:opacity-50 disabled:cursor-not-allowed transition-colors text-xs sm:text-sm"
                    >
                        ⬇ Download
                    </button>
                </div>
            </div>
        </div>
    );
};
