import { VertexAI } from '@google-cloud/vertexai';

const vertexAI = new VertexAI({
  project: process.env.PROJECT_ID,
  location: 'us-central1'
});

export const geminiModel = vertexAI.preview.getGenerativeModel({
  model: 'gemini-1.5-pro',
  generationConfig: {
    temperature: 0.3,
    topP: 0.8,
    maxOutputTokens: 1024
  }
});
