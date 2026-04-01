import axios from 'axios';
import { API_KEY, FOLDER_ID } from '../config/env';
import type { DriveFile } from '../types/drive';

export const fetchImages = async (): Promise<DriveFile[]> => {
    const url = `https://www.googleapis.com/drive/v3/files?q='${FOLDER_ID}'+in+parents+and+mimeType+contains+'image/'&fields=files(id,name)&key=${API_KEY}`;
    const response = await axios.get(url);
    return response.data.files;
};

export const getImageUrl = (fileId: string): string => {
    return `https://lh3.googleusercontent.com/d/${fileId}`;
};

export const downloadImageBlob = async (fileId: string): Promise<Blob> => {
    const url = `https://www.googleapis.com/drive/v3/files/${fileId}?alt=media&key=${API_KEY}`;
    const response = await axios.get(url, {
        responseType: 'blob'
    });
    return response.data;
};
