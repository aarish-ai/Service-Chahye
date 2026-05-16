import { geminiModel } from '../config/gemini.js';

export class IntentAgent {
  async process(userInput) {
    const prompt = `
You are an intent extraction agent for a Pakistani service booking system.

User input (may be in Urdu, Roman Urdu, or English): "${userInput}"

Extract and return ONLY a JSON object with:
{
  "serviceType": "the service needed (e.g., AC technician, plumber, electrician)",
  "location": "the area/sector (e.g., G-13, F-7, Johar Town)",
  "timePreference": "when they need it (e.g., tomorrow morning, today evening, next week)",
  "rawInput": "original user input",
  "detectedLanguage": "urdu/roman_urdu/english",
  "confidence": 0.0-1.0
}

Examples:
Input: "Mujhe kal subah G-13 mein AC technician chahiye"
Output: {"serviceType": "AC technician", "location": "G-13", "timePreference": "tomorrow morning", "rawInput": "...", "detectedLanguage": "roman_urdu", "confidence": 0.95}

Input: "I need a plumber in F-7 today"
Output: {"serviceType": "plumber", "location": "F-7", "timePreference": "today", "rawInput": "...", "detectedLanguage": "english", "confidence": 0.98}

Return ONLY valid JSON, no other text.
`;

    const result = await geminiModel.generateContent(prompt);
    const response = result.response.text().trim();
    
    // Parse JSON from Gemini response
    const jsonMatch = response.match(/\{[\s\S]*\}/);
    if (!jsonMatch) {
      throw new Error('Failed to parse intent from user input');
    }

    return JSON.parse(jsonMatch[0]);
  }
}
