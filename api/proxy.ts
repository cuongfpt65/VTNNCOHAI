import { VercelRequest, VercelResponse } from '@vercel/node';
import axios from 'axios';

export default async function handler(req: VercelRequest, res: VercelResponse) {
    const { fileId } = req.query;

    if (!fileId) {
        return res.status(400).json({ error: 'fileId is required' });
    }

    try {
        const apiKey = process.env.VITE_API_KEY;
        const url = `https://www.googleapis.com/drive/v3/files/${fileId}?alt=media&key=${apiKey}`;

        const response = await axios.get(url, {
            responseType: 'arraybuffer',
            timeout: 30000,
        });

        res.setHeader('Content-Type', response.headers['content-type'] || 'image/jpeg');
        res.setHeader('Cache-Control', 'public, max-age=86400');
        res.send(response.data);
    } catch (error) {
        console.error('Proxy error:', error);
        res.status(500).json({ error: 'Failed to fetch file' });
    }
}
