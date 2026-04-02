import { useEffect, useState } from 'react';
import { normalizeImageName } from '../utils/nameFormatter';

interface SearchBarProps {
    onSearch: (query: string) => void;
    allImages?: Array<{ id: string; name: string }>;
}

export const SearchBar = ({ onSearch, allImages = [] }: SearchBarProps) => {
    const [query, setQuery] = useState('');
    const [isFocused, setIsFocused] = useState(false);
    const [suggestions, setSuggestions] = useState<string[]>([]);    useEffect(() => {
        const timer = setTimeout(() => {
            onSearch(query);
        }, 300);
        return () => clearTimeout(timer);
    }, [query, onSearch]);

    // Cập nhật gợi ý khi query hoặc images thay đổi
    useEffect(() => {
        if (query.trim() && isFocused) {
            const normalizedImages = allImages.map(img => normalizeImageName(img.name));
            const filtered = normalizedImages
                .filter((name, index, self) => self.indexOf(name) === index) // Remove duplicates
                .filter(name => name.toLowerCase().includes(query.toLowerCase()))
                .slice(0, 5); // Limit to 5 suggestions
            setSuggestions(filtered);
        } else {
            setSuggestions([]);
        }
    }, [query, isFocused, allImages]);

    const handleSearch = (e: React.FormEvent) => {
        e.preventDefault();
        onSearch(query);
    };

    const handleSuggestionClick = (suggestion: string) => {
        setQuery(suggestion);
        setSuggestions([]);
        onSearch(suggestion);
    };

    const clearSearch = () => {
        setQuery('');
        setSuggestions([]);
        onSearch('');
    };    return (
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
                    onBlur={() => setTimeout(() => setSuggestions([]), 200)}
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

                {/* Suggestions Dropdown */}
                {suggestions.length > 0 && (
                    <div className="absolute top-full left-0 right-0 mt-2 bg-white rounded-xl border-2 border-blue-200 shadow-xl z-50">
                        {suggestions.map((suggestion, index) => (
                            <button
                                key={index}
                                type="button"
                                onClick={() => handleSuggestionClick(suggestion)}
                                className="w-full px-4 py-2 text-left text-sm sm:text-base hover:bg-blue-50 transition-colors first:rounded-t-lg last:rounded-b-lg border-b border-gray-100 last:border-b-0"
                            >
                                <span className="text-gray-600">🔍</span>
                                <span className="ml-2 font-medium text-gray-800">{suggestion}</span>
                            </button>
                        ))}
                    </div>
                )}
            </div>

            {/* Suggestions or Help Text */}
            {!query && (
                <p className="text-xs sm:text-sm text-gray-500 mt-3 text-center">
                    💡 Gợi ý: Tìm kiếm theo tên (ví dụ: "ram do" thay vì "ram-do")
                </p>
            )}
        </form>
    );
};
