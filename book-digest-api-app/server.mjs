import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const app = express();
const port = process.env.PORT || 3000;

if (!process.env.PERPLEXITY_API_KEY) {
  console.warn('PERPLEXITY_API_KEY is not set. API requests will fail until it is configured.');
}

app.use(express.json({ limit: '1mb' }));
app.use(express.static(__dirname));

app.post('/api/generate', async (req, res) => {
  try {
    const { prompt, model, strictQuotes } = req.body || {};
    if (!prompt) return res.status(400).json({ error: 'Prompt is required.' });

    const systemContent = strictQuotes
      ? 'You are an expert literary analyst and executive summarizer. Never fabricate quotes from books and avoid reproducing copyrighted text verbatim unless the content is public domain or supplied directly. When the prompt asks for quotes, provide precise paraphrases and explain their significance instead.'
      : 'You are an expert literary analyst and executive summarizer. Follow the user prompt exactly. When direct copyrighted quotation is not appropriate or unavailable, clearly paraphrase instead of fabricating quotes.';

    const response = await fetch('https://api.perplexity.ai/chat/completions', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${process.env.PERPLEXITY_API_KEY}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        model: model || 'sonar-pro',
        messages: [
          { role: 'system', content: systemContent },
          { role: 'user', content: prompt }
        ],
        temperature: 0.2
      })
    });

    const data = await response.json();
    if (!response.ok) {
      return res.status(response.status).json({ error: data?.error?.message || 'Perplexity request failed.' });
    }

    const output = data?.choices?.[0]?.message?.content || '';
    res.json({ output });
  } catch (error) {
    res.status(500).json({ error: error?.message || 'Perplexity request failed.' });
  }
});

// Exported so Vercel's @vercel/node builder can invoke this Express app
// directly as a serverless request handler.
export default app;

if (!process.env.VERCEL) {
  app.listen(port, () => {
    console.log(`Book Digest API App running at http://localhost:${port}`);
  });
}
