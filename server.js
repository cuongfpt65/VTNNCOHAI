import axios from 'axios';
import cors from 'cors';
import dotenv from 'dotenv';
import express from 'express';

dotenv.config();

const app = express();
app.use(cors());

const PORT = 3001;

// Proxy endpoint for Google Drive
app.get('/api/proxy', async (req, res) => {
    const { fileId } = req.query;

    if (!fileId) {
        return res.status(400).json({ error: 'fileId is required' });
    }

    try {
        // Use drive.google.com endpoint to download files
        const url = `https://drive.google.com/uc?export=download&id=${fileId}`;
        const response = await axios.get(url, {
            responseType: 'stream',
            timeout: 30000,
        });

        res.setHeader('Content-Type', response.headers['content-type'] || 'application/octet-stream');
        res.setHeader('Cache-Control', 'public, max-age=86400');
        res.setHeader('Access-Control-Allow-Origin', '*');

        response.data.pipe(res);
    } catch (error) {
        console.error('Proxy error:', error.message);
        res.status(500).json({ error: 'Failed to fetch file' });
    }
});

app.listen(PORT, () => {
    console.log(`✓ API proxy server running on http://localhost:${PORT}`);
});