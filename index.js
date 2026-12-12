import express from 'express';
import cors from 'cors';
import { GoogleGenAI } from '@google/genai';

const app = express();
const port = process.env.PORT || 3000;

// Izinkan request dari frontend statik kamu
app.use(cors());
app.use(express.json());

// SDK otomatis membaca environment variable bernama GEMINI_API_KEY
const ai = new GoogleGenAI();

app.post('/api/chat', async (req, res) => {
  try {
    const { prompt } = req.body;

    if (!prompt) {
      return res.status(400).json({ error: 'Prompt tidak boleh kosong' });
    }

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
    });

    res.json({ reply: response.text });
  } catch (error) {
    console.error('Error saat memanggil Gemini:', error);
    res.status(500).json({ error: 'Gagal memproses permintaan ke Gemini' });
  }
});

app.listen(port, () => {
  console.log(`Server berjalan di port ${port}`);
});
