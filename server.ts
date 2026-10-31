import express from 'express';
import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';
import { GoogleGenAI } from '@google/genai';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = process.env.PORT || 3001;

app.use(express.json());

// Initialize Gemini SDK with User-Agent header as required
const apiKey = process.env.GEMINI_API_KEY;
let ai: GoogleGenAI | null = null;
if (apiKey) {
  ai = new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      },
    },
  });
}

// Fallback knowledgeable responses for botanical questions if API key is not present
const getFallbackResponse = (userPrompt: string): string => {
  const query = userPrompt.toLowerCase();
  if (query.includes('oil') || query.includes('xl')) {
    return "OJASWA XL Oil is a potent botanical formulation infused with traditional Ayurvedic revitalising herbs, sesame oil base, Bala, and Ashwagandha. Ritual: Dispense 4–6 drops and gently massage into targeted pulse points or skin in circular motions before resting. It is free from mineral oils, parabens, and synthetic additives.";
  }
  if (query.includes('capsule') || query.includes('capsules') || query.includes('gold capsules')) {
    return "OJASWA Gold Capsules feature authentic purified Shilajit, Swarna Bhasma (gold calx), standardized Ashwagandha extract (KSM-66), and Safed Musli. Dosage: Take 1 capsule twice daily with lukewarm milk or water after meals. Consult an Ayurvedic doctor if pregnant or on prescription medication.";
  }
  if (query.includes('powder') || query.includes('gold powder')) {
    return "OJASWA Gold Powder is an ancient Rasayana vitality blend containing Gokshura, Shatavari, Jaiphal, Akarkara, and Saffron. Ritual: Mix 1 leveled scoop (approx. 3–5g) into a glass of lukewarm milk or honey water each evening 30 minutes before sleep.";
  }
  if (query.includes('kit') || query.includes('combo') || query.includes('all three')) {
    return "The OJASWA Complete Vitality & Wellness Tri-System Kit combines all three harmonized formulations: OJASWA XL Oil for external nourishment, OJASWA Gold Capsules for daily internal vitality, and OJASWA Gold Powder for night-time rejuvenation. Together they support holistic Ojas (vital vigor and calm resilience).";
  }
  if (query.includes('side effect') || query.includes('safe') || query.includes('safety')) {
    return "All OJASWA formulations by Sidhi Enterprises are formulated according to classical Ayurvedic pharmacopoeia, manufactured in GMP & AYUSH-certified facilities, and third-party lab tested for heavy metals and purity. They are non-hormonal and natural. For individuals with chronic medical conditions, we always recommend consulting a qualified physician.";
  }
  if (query.includes('sidhi') || query.includes('brand') || query.includes('manufacturer')) {
    return "OJASWA is crafted and distributed exclusively by Sidhi Enterprises, dedicated to trust, unadulterated botanical sourcing, and premium Ayurvedic wellness with nationwide doorstep delivery across India.";
  }
  return "Namaste. I am your OJASWA Botanical Wellness Guide by Sidhi Enterprises. I can assist you with product ingredients, daily usage rituals for OJASWA XL Oil, Gold Capsules, or Gold Powder, and authenticity verification. How may I guide your wellness journey today?";
};

// Safe AI Product Information Chatbot Endpoint
app.post('/api/chat', async (req, res) => {
  try {
    const { message, history } = req.body;
    if (!message || typeof message !== 'string') {
      return res.status(400).json({ error: 'Message is required' });
    }

    if (ai) {
      try {
        const systemInstruction = `You are the authentic Ayurvedic & Botanical Wellness Advisor for OJASWA by Sidhi Enterprises.
Brand details:
- Sidhi Enterprises is the parent enterprise upholding Trust, Quality, and Wellness.
- Products:
  1. OJASWA XL Oil (External botanical massage oil with Bala, Ashwagandha, Sesame oil base)
  2. OJASWA Gold Capsules (Vitality capsules with Himalayan Shilajit, Swarna Bhasma, KSM-66 Ashwagandha, Safed Musli)
  3. OJASWA Gold Powder (Rasayana botanical powder with Gokshura, Shatavari, Kesar/Saffron, Jaiphal)
  4. The OJASWA Complete Wellness Kit (all three products synergistic routine)

Safety & Guidelines:
- Provide authentic, grounded, and respectful Ayurvedic information about herbs, ingredients, and daily usage rituals.
- NEVER claim to diagnose, cure, or treat severe clinical medical diseases or replace emergency medical care.
- If asked about pregnancy, severe cardiac conditions, or prescription interactions, always advise consulting a qualified Ayurvedic Vaidya or physician.
- Maintain a serene, elevated, warm Indian wellness tone (e.g. respectful greeting, clear dosing guidance, clean formatting).
- Keep answers concise (under 120 words unless deeper explanation is asked).`;

        const response = await ai.models.generateContent({
          model: 'gemini-3.8-flash',
          contents: [
            ...(Array.isArray(history) ? history.map((h: any) => ({
              role: h.role === 'user' ? 'user' : 'model',
              parts: [{ text: h.text || h.content || '' }]
            })) : []),
            { role: 'user', parts: [{ text: message }] }
          ],
          config: {
            systemInstruction,
            temperature: 0.7,
          },
        });

        const reply = response.text || getFallbackResponse(message);
        return res.json({ reply });
      } catch (geminiError: any) {
        console.warn('Gemini API call failed, using botanical fallback:', geminiError?.message);
        const fallback = getFallbackResponse(message);
        return res.json({ reply: fallback });
      }
    } else {
      const fallback = getFallbackResponse(message);
      return res.json({ reply: fallback });
    }
  } catch (error: any) {
    console.error('Chat endpoint error:', error);
    return res.status(500).json({ error: 'Internal server error' });
  }
});

// Order creation endpoint
app.post('/api/order', (req, res) => {
  try {
    const { items, customer, paymentMethod, total } = req.body;
    if (!items || !customer || !customer.phone) {
      return res.status(400).json({ error: 'Missing required order details' });
    }

    const orderId = `SE-OJ-${Math.floor(100000 + Math.random() * 900000)}`;
    const estimatedDelivery = new Date(Date.now() + 4 * 24 * 60 * 60 * 1000).toLocaleDateString('en-IN', {
      weekday: 'short',
      month: 'short',
      day: 'numeric',
    });

    return res.json({
      success: true,
      orderId,
      estimatedDelivery,
      paymentMethod,
      total,
      message: `Your order #${orderId} has been confirmed with Sidhi Enterprises. A confirmation SMS will be sent to ${customer.phone}.`,
    });
  } catch (error) {
    return res.status(500).json({ error: 'Failed to process order' });
  }
});

// Vite middleware in dev or static files in production
const isProduction = process.env.NODE_ENV === 'production';

async function startServer() {
  if (!isProduction) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    app.use(express.static(path.resolve(__dirname, 'dist')));
    app.get('*', (_req, res) => {
      res.sendFile(path.resolve(__dirname, 'dist', 'index.html'));
    });
  }

  app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
  });
}

startServer();
