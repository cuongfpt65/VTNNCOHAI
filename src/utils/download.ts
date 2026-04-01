import { saveAs } from 'file-saver';
import { downloadImageBlob } from '../api/driveApi';
import { type DriveFile } from '../types/drive';

export const downloadImages = async (files: DriveFile[]) => {
    for (let i = 0; i < files.length; i++) {
        const file = files[i];
        const blob = await downloadImageBlob(file.id);
        saveAs(blob, file.name);

        // Delay 500ms giữa các lần tải để tránh quá tải
        if (i < files.length - 1) {
            await new Promise(resolve => setTimeout(resolve, 500));
        }
    }
};
