import express from 'express';
import { fileURLToPath } from 'url';
import path from 'path';
import { createServer as createViteServer } from 'vite';
import { GoogleGenAI } from '@google/genai';
import dotenv from 'dotenv';

dotenv.config();

const __dirname = path.dirname(fileURLToPath(import.meta.url));

async function startServer() {
  const app = express();
  const port = process.env.PORT || 3000;

  app.use(express.json());

  // Initialize Gemini AI if key is present
  const apiKey = process.env.GEMINI_API_KEY;
  const ai = apiKey ? new GoogleGenAI({ apiKey }) : null;

  // API Endpoint for AI Market Assistant / Valuer
  app.post('/api/ai-assist', async (req, res) => {
    try {
      const { prompt, category, itemDetails } = req.body;
      if (!ai) {
        return res.status(500).json({ error: 'Gemini API key not configured on server.' });
      }

      const systemInstruction = `You are NexAI, the expert professional valuation and recommendation assistant for NEXBAZAAR marketplace (India's premier Amazon + OLX inspired marketplace for Property, Products, Construction, Services, and Digital Services). Provide concise, professional market advice, price estimations in INR, verification tips, and negotiation insights.`;

      const userPrompt = prompt || `Valuate and give professional market insights for this ${category || 'item'}: ${JSON.stringify(itemDetails || {})}`;

      const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: userPrompt,
        config: {
          systemInstruction,
          temperature: 0.7,
        }
      });

      res.json({ success: true, result: response.text });
    } catch (error: any) {
      console.error('AI Assist error:', error);
      res.status(500).json({ success: false, error: error.message || 'AI generation failed' });
    }
  });

  // Vite middleware setup for development
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.resolve(__dirname, 'dist');
    app.use(express.static(distPath));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(Number(port), '0.0.0.0', () => {
    console.log(`NEXBAZAAR server running at http://0.0.0.0:${port}`);
  });
}

startServer();
