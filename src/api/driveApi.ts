import axios from 'axios';
import { API_KEY, FOLDER_ID } from '../config/env';
import type { DriveFile } from '../types/drive';

export const fetchImages = async (): Promise<DriveFile[]> => {
    const url = `https://www.googleapis.com/drive/v3/files?q='${FOLDER_ID}'+in+parents+and+mimeType+contains+'image/'&fields=files(id,name,webContentLink)&key=${API_KEY}`;
    const response = await axios.get(url);
    return response.data.files || [];
};

export const getImageUrl = (fileId: string): string => {
    // Use server proxy to bypass CORS
    return `/api/proxy?fileId=${fileId}`;
};

export const downloadImageBlob = async (fileId: string): Promise<Blob> => {
    try {
        // Use server proxy to bypass CORS
        const response = await axios.get(`/api/proxy?fileId=${fileId}`, {
            responseType: 'blob'
        });
        return response.data;
    } catch (error) {
        console.error('Download error:', error);
        throw error;
    }
};
