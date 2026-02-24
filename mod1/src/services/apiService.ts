import axios from 'axios';

const GROQ_API_URL = 'https://api.groq.com/openai/v1/chat/completions';
// In dev the Vite proxy rewrites /api/sheets → the Apps Script exec endpoint to avoid CORS.
// In production (single-file build) the browser can call the real URL directly since Apps Script
// supports cross-origin reads with no auth.
const APPS_SCRIPT_URL =
  import.meta.env.DEV
    ? '/api/sheets'
    : 'https://script.google.com/macros/s/AKfycbyiO5XV56cdpLLsFBGD49rddgVXK8JU52TqjildnUWaRbMhkYrIthhWQL-o7GXIiwAzkg/exec';

export interface Inquiry {
  id: string;
  number: string;
  inquiry: string;
  response: string;
  status: 'resolved' | 'pending' | 'escalated';
}

// Raw shape from the Google Apps Script endpoint
interface RawEntry {
  number: number | string;
  inquiries: string;
  responses: string;
}

function cleanText(text: string): string {
  if (typeof text !== 'string') return '';
  return text.replace(/[{}]/g, '').trim();
}

async function analyzeStatusWithGroq(inquiry: string, response: string): Promise<Inquiry['status']> {
  const apiKey = import.meta.env.VITE_GROK_API_KEY;
  if (!apiKey || !inquiry.trim() || !response.trim()) {
    return !response || response.trim() === '' ? 'pending' : 'resolved';
  }

  try {
    const res = await axios.post(
      GROQ_API_URL,
      {
        model: 'llama-3.3-70b-versatile',
        messages: [
          {
            role: 'system',
            content:
              'Analyze the following customer service interaction at NexusOps. ' +
              'Categorize the status into ONLY one of these three: "resolved", "escalated", or "pending". ' +
              '\n\nCriteria:' +
              '\n- "resolved": The inquiry is fully answered, the problem is solved, or the customer is satisfied.' +
              '\n- "escalated": The interaction mentions a "human agent", "specialist", "manager", "support team", "transferring", or "escalating".' +
              '\n- "pending": The agent is "looking into it", "checking", "waiting for info", or the interaction is ongoing without a final answer yet.' +
              '\n\nImportant: Respond with ONLY the single word: "resolved", "escalated", or "pending".'
          },
          {
            role: 'user',
            content: `Inquiry: ${inquiry}\nResponse: ${response}`
          },
        ],
        temperature: 0.1,
        max_tokens: 10,
      },
      {
        headers: {
          Authorization: `Bearer ${apiKey}`,
          'Content-Type': 'application/json',
        },
      }
    );

    const result = res.data.choices[0].message.content.toLowerCase().trim();
    if (result.includes('escalated')) return 'escalated';
    if (result.includes('pending')) return 'pending';
    if (result.includes('resolved')) return 'resolved';

    // Default fallback based on response content if Groq returned something else
    return response.toLowerCase().includes('looking into') || response.toLowerCase().includes('wait')
      ? 'pending'
      : 'resolved';
  } catch (error) {
    console.error('Error analyzing status with Groq:', error);
    return 'resolved';
  }
}

export const fetchSheetData = async (): Promise<Inquiry[]> => {
  try {
    const res = await axios.get<RawEntry[]>(APPS_SCRIPT_URL);
    const rows: RawEntry[] = Array.isArray(res.data) ? res.data : [];

    const inquiriesPromises = rows.map(async (row, index) => {
      const inquiryText = cleanText(String(row.inquiries ?? ''));
      const responseText = cleanText(String(row.responses ?? ''));

      let status: Inquiry['status'] = 'pending';
      if (inquiryText && responseText) {
        status = await analyzeStatusWithGroq(inquiryText, responseText);
      }

      return {
        id: String(index + 1),
        number: String(row.number),
        inquiry: inquiryText,
        response: responseText,
        status,
      };
    });

    return Promise.all(inquiriesPromises);
  } catch (error) {
    console.error('Error fetching Apps Script data:', error);
    return [];
  }
};

export const generateGroqResponse = async (inquiry: string): Promise<string> => {
  const apiKey = import.meta.env.VITE_GROK_API_KEY;

  if (!apiKey) {
    console.warn('Groq API Key missing. Simulating AI response.');
    await new Promise((resolve) => setTimeout(resolve, 1200));
    return `Simulated AI response for: "${inquiry}". Our team is looking into this right away.`;
  }

  const response = await axios.post(
    GROQ_API_URL,
    {
      model: 'llama-3.3-70b-versatile',
      messages: [
        {
          role: 'system',
          content:
            'You are a professional customer service agent for NexusOps, an e-commerce fashion brand. ' +
            'Provide concise, helpful, empathetic responses to customer inquiries in 2-3 sentences. ' +
            'Do not mention internal systems or AI. Respond as a human support agent would.',
        },
        { role: 'user', content: inquiry },
      ],
      temperature: 0.7,
      max_tokens: 300,
      stream: false,
    },
    {
      headers: {
        Authorization: `Bearer ${apiKey}`,
        'Content-Type': 'application/json',
      },
    }
  );

  return response.data.choices[0].message.content;
};
