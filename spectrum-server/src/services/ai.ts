import Anthropic from '@anthropic-ai/sdk';
import dotenv from 'dotenv';

dotenv.config();

const anthropic = process.env.ANTHROPIC_API_KEY
    ? new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY })
    : null;

/** AI-generated clarification suggestions keyed by normalised client message text. Falls back to "default". */
const AI_CLARIFICATIONS: Record<string, string[]> = {
    "address change new place": [
        "Are you updating your registered address to a new residence?",
        "Would you like help with the address change form?",
        "Is this for your mailing address or residential address?",
    ],
    "help housing": [
        "Are you looking to apply for a new flat or inquiring about an existing application?",
        "Would you like information about housing grants and eligibility?",
        "Are you experiencing an issue with your current housing arrangement?",
    ],
    "default": [
        "Could you tell me more about what you need help with?",
        "Are you inquiring about an existing case or starting a new request?",
        "Would you like me to look up specific information for you?",
    ],
};

export class AiService {
    static async getClarifications(text: string): Promise<string[]> {
        if (!text) return [];

        // Try Online API
        if (anthropic) {
            try {
                const response = await anthropic.messages.create({
                    model: "claude-3-haiku-20240307",
                    max_tokens: 150,
                    system: "You are a helpful government service officer assistant. The user is a client who may be using limited vocabulary. Your goal is to suggest 3 distinct, professional clarification questions the officer could ask to understand the client's intent better. Output ONLY a JSON array of strings, e.g. [\"Question 1?\", \"Question 2?\", \"Question 3?\"].",
                    messages: [{ role: "user", content: `Client said: "${text}"` }]
                });

                const content = response.content[0].type === 'text' ? response.content[0].text : '';
                const parsed = JSON.parse(content);
                if (Array.isArray(parsed)) return parsed.slice(0, 3);
            } catch (error) {
                console.error("AI API Error (falling back to offline):", error);
            }
        }

        // Offline / Fallback Logic
        const normalized = text.toLowerCase();

        // Simple keyword matching for fallback
        if (normalized.includes("address") || normalized.includes("place")) {
            return AI_CLARIFICATIONS["address change new place"];
        }
        if (normalized.includes("housing") || normalized.includes("flat") || normalized.includes("apply")) {
            return AI_CLARIFICATIONS["help housing"];
        }

        return AI_CLARIFICATIONS["default"];
    }
}
