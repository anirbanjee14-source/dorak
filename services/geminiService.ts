import { GoogleGenAI } from "@google/genai";
import type { AspectRatio } from '../types';

const generateSingleImage = async (
  prompt: string,
  aspectRatio: AspectRatio,
  ai: GoogleGenAI
): Promise<string> => {
    const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash-image',
        contents: {
            parts: [{ text: prompt }],
        },
        config: {
            imageConfig: {
                aspectRatio: aspectRatio,
            },
        },
    });

    if (response.candidates && response.candidates[0].content.parts) {
        for (const part of response.candidates[0].content.parts) {
            if (part.inlineData) {
                const base64EncodeString: string = part.inlineData.data;
                return `data:image/png;base64,${base64EncodeString}`;
            }
        }
    }
    throw new Error('No image data found in a response.');
}


export const generateImages = async (
  prompt: string,
  aspectRatio: AspectRatio,
  quantity: number
): Promise<string[]> => {
    // A new instance must be created before each call to ensure the latest API key is used.
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
    
    try {
        const imagePromises: Promise<string>[] = [];
        for (let i = 0; i < quantity; i++) {
            imagePromises.push(generateSingleImage(prompt, aspectRatio, ai));
        }

        const imageUrls = await Promise.all(imagePromises);
        return imageUrls;

    } catch (error) {
        console.error('Error generating image:', error);
        if (error instanceof Error && error.message.includes('API key')) {
            throw new Error('API key is invalid or missing. Please check your configuration.');
        }
        throw new Error('Failed to generate image. Please try again.');
    }
};