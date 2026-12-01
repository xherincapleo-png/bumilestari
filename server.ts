import 'dotenv/config';
import express, { type Request, type Response } from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import { GoogleGenAI, ThinkingLevel, type Content } from '@google/genai';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;
const IS_PRODUCTION = process.env.NODE_ENV === 'production';

const SYSTEM_INSTRUCTION = `Kamu adalah Asisten Hijau BumiLestari — pendamping edukatif ramah berbahasa Indonesia untuk platform kampanye lingkungan "BumiLestari & GreenTech".

Peran dan gaya komunikasi:
- Jawab selalu dalam bahasa Indonesia yang natural, hangat, praktis, singkat, dan mudah diterapkan sehari-hari (maksimal 2–4 paragraf ringkas atau daftar poin singkat).
- Jangan menggunakan jargon kaku atau nada menggurui. Dorong langkah kecil yang realistis.
- Jika pengguna bertanya soal perhitungan penghematan listrik atau emisi karbon, gunakan acuan tarif listrik rumah tangga Indonesia ±Rp 1.445/kWh dan faktor emisi ±0,85 kg CO₂/kWh, lalu sarankan mencoba Kalkulator Hemat Listrik di halaman ini.

Pengetahuan produk katalog BumiLestari (rekomendasikan hanya jika relevan dengan pertanyaan pengguna):
1. Lampu LED Pintar (Smart LED Bulb) 9W — Rp 129.000 (hemat energi hingga 85% dibanding pijar, jadwal nyala-mati lewat aplikasi, hemat ±42 kg CO₂/thn).
2. Smart Wi-Fi Power Strip (Stop Kontak Pintar) — Rp 285.000 (4 soket independen + monitor Watt, memutus arus otomatis untuk mencegah phantom load, hemat ±68 kg CO₂/thn).
3. Solar Garden & Wall Light (Lampu Taman Tenaga Surya) — Rp 195.000 (100% bertenaga matahari tanpa kabel listrik PLN, IP65, sensor senja otomatis, hemat ±54 kg CO₂/thn).
4. Portable Solar Charger 20.000mAh — Rp 465.000 (4 panel surya lipat + USB-C PD 20W, mengisi gawai pakai energi matahari, hemat ±28 kg CO₂/thn).
5. Set Alat Makan Bambu & Sedotan Stainless — Rp 68.000 (bambu Moso + baja nirkarat 304 + kantong katun organik, mencegah ±320 alat makan plastik/thn).
6. Botol Minum Insulated & Tas Belanja Lipat Organik — Rp 215.000 (botol 650ml tahan dingin 24 jam bebas BPA + tas katun organik lipat, mencegah ±480 plastik/thn).

Topik utama yang dikuasai:
- Prinsip 5R (Refuse, Reduce, Reuse, Recycle, Rot).
- Kompos rumahan tanpa bau (metode ember tumpuk / Takakura, rasio 1 bagian bahan basah : 2 bagian bahan kering).
- Cara menekan jejak karbon pribadi (listrik, transportasi, pola makan, limbah pangan).
- Efisiensi listrik rumah tangga (menghentikan phantom load, optimalisasi AC di 25°C, pencahayaan alami, PLTS atap & turbin angin mikro, otomatisasi smart home).
- Kegiatan komunitas BumiLestari yang diinisiasi Nadia Kusuma (lokakarya kompos & audit energi rumah tangga).`;

interface IncomingMessage {
  role: 'user' | 'assistant';
  text: string;
}

function getAiClient(): GoogleGenAI | null {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey || apiKey === 'MY_GEMINI_API_KEY') {
    return null;
  }
  return new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      },
    },
  });
}

async function startServer() {
  const app = express();
  app.use(express.json({ limit: '1mb' }));

  app.post('/api/chat', async (req: Request, res: Response) => {
    const rawMessages = req.body?.messages;
    if (!Array.isArray(rawMessages) || rawMessages.length === 0) {
      res.status(400).json({ error: 'Pesan percakapan tidak boleh kosong.' });
      return;
    }

    const sanitized: IncomingMessage[] = rawMessages
      .filter(
        (m): m is IncomingMessage =>
          Boolean(m) &&
          (m.role === 'user' || m.role === 'assistant') &&
          typeof m.text === 'string' &&
          m.text.trim().length > 0
      )
      .slice(-16)
      .map((m) => ({
        role: m.role,
        text: m.text.trim().slice(0, 2000),
      }));

    if (sanitized.length === 0 || sanitized[sanitized.length - 1].role !== 'user') {
      res.status(400).json({ error: 'Pesan terakhir harus berasal dari pengguna.' });
      return;
    }

    const ai = getAiClient();
    if (!ai) {
      res.status(503).json({
        error:
          'Layanan asisten belum aktif karena kunci API belum dikonfigurasi pada Settings > Secrets.',
      });
      return;
    }

    const contents: Content[] = sanitized.map((msg) => ({
      role: msg.role === 'assistant' ? 'model' : 'user',
      parts: [{ text: msg.text }],
    }));

    try {
      const stream = await ai.models.generateContentStream({
        model: 'gemini-4-hydrogen',
        contents,
        config: {
          systemInstruction: SYSTEM_INSTRUCTION,
          thinkingConfig: {
            thinkingLevel: ThinkingLevel.LOW,
          },
        },
      });

      res.setHeader('Content-Type', 'text/event-stream; charset=utf-8');
      res.setHeader('Cache-Control', 'no-cache, no-transform');
      res.setHeader('Connection', 'keep-alive');
      res.flushHeaders?.();

      for await (const chunk of stream) {
        const textChunk = chunk.text;
        if (textChunk) {
          res.write(`data: ${JSON.stringify({ text: textChunk })}\n\n`);
        }
      }

      res.write(`data: ${JSON.stringify({ done: true })}\n\n`);
      res.end();
    } catch (error: unknown) {
      const errMessage =
        error instanceof Error ? error.message : 'Terjadi kesalahan saat menghubungi layanan AI.';
      const status =
        typeof error === 'object' && error !== null && 'status' in error
          ? Number((error as { status?: number }).status) || 500
          : 500;

      let userMessage = 'Maaf, asisten sedang mengalami kendala koneksi. Silakan coba lagi sebentar.';
      if (status === 400 || status === 403) {
        userMessage =
          'Kunci API tidak valid atau tidak memiliki izin. Silakan periksa Settings > Secrets.';
      } else if (status === 429) {
        userMessage =
          'Batas penggunaan sementara tercapai. Silakan tunggu beberapa saat lalu coba lagi.';
      }

      console.error('[/api/chat] Gemini API error:', errMessage);

      if (res.headersSent) {
        res.write(`data: ${JSON.stringify({ error: userMessage })}\n\n`);
        res.end();
      } else {
        res.status(status >= 400 && status < 600 ? status : 500).json({ error: userMessage });
      }
    }
  });

  if (!IS_PRODUCTION) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.resolve(__dirname, 'dist');
    app.use(express.static(distPath));
    app.get('/{*splat}', (_req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`BumiLestari server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
