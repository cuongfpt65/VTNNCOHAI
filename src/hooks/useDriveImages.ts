import { useCallback, useEffect, useMemo, useState } from 'react';
import { fetchImages } from '../api/driveApi';
import type { DriveFile } from '../types/drive';

export const useDriveImages = () => {
    const [images, setImages] = useState<DriveFile[]>([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const [search, setSearch] = useState('');
    const [selected, setSelected] = useState<Set<string>>(new Set());

    useEffect(() => {
        const loadImages = async () => {
            setLoading(true);
            try {
                const data = await fetchImages();
                setImages(data);
            } catch (err) {
                setError('Failed to fetch images');
            } finally {
                setLoading(false);
            }
        };
        loadImages();
    }, []);

    const filteredImages = useMemo(() => {
        return images.filter(img => img.name.toLowerCase().includes(search.toLowerCase()));
    }, [images, search]);

    const toggleSelect = useCallback((id: string) => {
        setSelected(prev => {
            const newSet = new Set(prev);
            if (newSet.has(id)) {
                newSet.delete(id);
            } else {
                newSet.add(id);
            }
            return newSet;
        });
    }, []);

    const selectAll = useCallback(() => {
        setSelected(new Set(filteredImages.map(img => img.id)));
    }, [filteredImages]);

    const deselectAll = useCallback(() => {
        setSelected(new Set());
    }, []);

    return {
        images: filteredImages,
        loading,
        error,
        search,
        setSearch,
        selected,
        toggleSelect,
        selectAll,
        deselectAll,
    };
};
