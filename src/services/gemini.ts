import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

export async function generateMockup(
  logoBase64: string,
  logoMimeType: string,
  productType: string,
  additionalPrompt: string
): Promise<string> {
  const prompt = `A professional, high-quality product photography shot of a ${productType}. The provided image is a logo that must be realistically printed or placed on the ${productType}. Make it look like a real product mockup. ${additionalPrompt}`;

  const response = await ai.models.generateContent({
    model: 'gemini-2.5-flash-image',
    contents: {
      parts: [
        {
          inlineData: {
            data: logoBase64.split(',')[1] || logoBase64, // Remove data URI prefix if present
            mimeType: logoMimeType,
          },
        },
        {
          text: prompt,
        },
      ],
    },
  });

  for (const part of response.candidates?.[0]?.content?.parts || []) {
    if (part.inlineData) {
      return `data:${part.inlineData.mimeType};base64,${part.inlineData.data}`;
    }
  }

  throw new Error("No image generated");
}

export async function editMockup(
  mockupBase64: string,
  editPrompt: string
): Promise<string> {
  const response = await ai.models.generateContent({
    model: 'gemini-2.5-flash-image',
    contents: {
      parts: [
        {
          inlineData: {
            data: mockupBase64.split(',')[1] || mockupBase64,
            mimeType: 'image/jpeg', // Assuming jpeg for generated images
          },
        },
        {
          text: editPrompt,
        },
      ],
    },
  });

  for (const part of response.candidates?.[0]?.content?.parts || []) {
    if (part.inlineData) {
      return `data:${part.inlineData.mimeType};base64,${part.inlineData.data}`;
    }
  }

  throw new Error("No image generated");
}
