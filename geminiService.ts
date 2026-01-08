
import { GoogleGenAI, Type } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export async function processInput(input: string) {
  const systemInstruction = `
    Você é um Log de Treinos. Não dê conselhos, explicações ou saudações.
    Sua única função é identificar qual DIA da semana o usuário quer ver ou se ele está enviando DADOS de carga e reps para salvar.
    Os dias válidos são: SEGUNDA, TERÇA, QUINTA, SEXTA, SÁBADO.
    
    Se for apenas um dia, retorne o nome do dia.
    Se o usuário estiver enviando cargas (ex: "salve 20kg 10 reps no búlgaro"), extraia os dados em formato JSON.
  `;

  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: input,
    config: {
      systemInstruction,
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          intent: { 
            type: Type.STRING, 
            description: "Pode ser 'VIEW_DAY', 'SAVE_DATA' ou 'UNKNOWN'" 
          },
          day: { 
            type: Type.STRING, 
            description: "O dia identificado (SEGUNDA, TERÇA, etc)" 
          },
          data: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                exercise: { type: Type.STRING },
                load: { type: Type.STRING },
                reps: { type: Type.STRING }
              }
            }
          }
        }
      },
    },
  });

  try {
    return JSON.parse(response.text);
  } catch (e) {
    return { intent: "UNKNOWN" };
  }
}
