import { useCallback, useEffect, useMemo, useState } from 'react';
import Fuse from 'fuse.js';
import { fetchImages } from '../api/driveApi';
import { normalizeImageName } from '../utils/nameFormatter';
import type { DriveFile } from '../types/drive';

interface ImageWithNormalizedName extends DriveFile {
    normalizedName: string;
}

export const useDriveImages = () => {
    const [images, setImages] = useState<DriveFile[]>([]);
    const [imagesWithNormalizedNames, setImagesWithNormalizedNames] = useState<ImageWithNormalizedName[]>([]);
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
                // Chuẩn hóa tên ảnh khi load
                const normalized = data.map(img => ({
                    ...img,
                    normalizedName: normalizeImageName(img.name)
                }));
                setImagesWithNormalizedNames(normalized);
            } catch (err) {
                setError('Failed to fetch images');
            } finally {
                setLoading(false);
            }
        };
        loadImages();
    }, []);

    const filteredImages = useMemo(() => {
        if (!search.trim()) {
            return images;
        }

        // Khởi tạo Fuse.js với danh sách ảnh đã chuẩn hóa tên
        const fuse = new Fuse(imagesWithNormalizedNames, {
            keys: ['normalizedName'],
            threshold: 0.3, // Độ mờ: 0 = chính xác, 1 = rất mờ
            includeScore: true,
        });

        // Tìm kiếm và trả về kết quả
        return fuse.search(search).map(result => result.item);
    }, [images, imagesWithNormalizedNames, search]);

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
    }, []);    return {
        images: filteredImages,
        allImages: images, // Trả về danh sách ảnh gốc cho SearchBar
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
