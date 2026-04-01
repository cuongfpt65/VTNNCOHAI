import { useEffect, useState } from 'react';

interface SearchBarProps {
    onSearch: (query: string) => void;
}

export const SearchBar = ({ onSearch }: SearchBarProps) => {
    const [query, setQuery] = useState('');
    const [isFocused, setIsFocused] = useState(false);

    useEffect(() => {
        const timer = setTimeout(() => {
            onSearch(query);
        }, 300);
        return () => clearTimeout(timer);
    }, [query, onSearch]);

    const handleSearch = (e: React.FormEvent) => {
        e.preventDefault();
        onSearch(query);
    };

    const clearSearch = () => {
        setQuery('');
        onSearch('');
    };

    return (
        <form onSubmit={handleSearch} className="w-full">
            {/* Enhanced Google-style search box */}
            <div className="relative">
                <div className={`absolute left-4 top-1/2 transform -translate-y-1/2 transition-all duration-300 ${isFocused ? 'text-blue-500 scale-110' : 'text-gray-400'
                    }`}>
                    <svg className="w-5 h-5 sm:w-6 sm:h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                    </svg>
                </div>

                <input
                    type="text"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    onFocus={() => setIsFocused(true)}
                    onBlur={() => setIsFocused(false)}
                    placeholder="Tìm kiếm ảnh..."
                    className={`w-full pl-12 pr-12 py-3 sm:py-4 text-base sm:text-lg font-medium bg-white rounded-full border-2 transition-all duration-300 ${isFocused
                            ? 'border-blue-500 shadow-xl ring-4 ring-blue-100'
                            : 'border-gray-200 shadow-md hover:shadow-lg hover:border-gray-300'
                        }`}
                />

                {/* Clear button */}
                {query && (
                    <button
                        type="button"
                        onClick={clearSearch}
                        className="absolute right-4 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600 transition-colors duration-200"
                        aria-label="Clear search"
                    >
                        <svg className="w-5 h-5 sm:w-6 sm:h-6" fill="currentColor" viewBox="0 0 24 24">
                            <path d="M19 6.41L17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12 19 6.41z" />
                        </svg>
                    </button>
                )}
            </div>

            {/* Suggestions or Help Text */}
            {!query && (
                <p className="text-xs sm:text-sm text-gray-500 mt-3 text-center">
                    💡 Gợi ý: Tìm kiếm theo tên, ngày, hoặc loại tệp
                </p>
            )}
        </form>
    );
};
