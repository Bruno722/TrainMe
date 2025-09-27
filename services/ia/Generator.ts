
import { AnswerType } from '@/models';
import { GoogleGenAI } from '@google/genai';
 
export async function generateWorkout( workout: string ) {
  const ai = new GoogleGenAI({
    apiKey: process.env.EXPO_PUBLIC_GEMINI_API_KEY,
  });
  const tools = [
    {
      googleSearch: {
      }
    },
  ];
  const config = {
    thinkingConfig: {
      thinkingBudget: -1,
    },
    tools,
    systemInstruction: [
      {
        text: `Estou criando um app onde o usuário digita qual grupo muscular ou atividade ele vai treinar na academia.
              Leve em consideração o nível de experiência do usuário (iniciante, intermediário, avançado).
              Gere um treino adequado para o perfil do usuário, com exercícios, séries e repetições.
              Retorne SOMENTE um JSON válido, seguindo exatamente esta estrutura:  
              {
                "motivacao": "frase curta motivacional",
                "treino": [
                  { "exercicio": "Supino reto", "series": 4, "repeticoes": 10 },
                  { "exercicio": "Crucifixo", "series": 3, "repeticoes": 12 }
                ]
              }`,
      }
    ]
  };

  const model = 'gemini-2.5-flash-lite';
  const contents = [
    {
      role: 'user',
      parts: [
        {
          text: workout,
        },
      ],
    },
  ];

 try {
  const response = await ai.models.generateContent({ model, config, contents });
  const result = response?.candidates?.[0]?.content?.parts?.[0]?.text;

  console.log('IA response:', result);

  // Remove caracteres indesejados e parseia o JSON
  const cleaned = result
    ?.replace(/```json|```/g, '') // remove ```json e ```
    .trim();

  return JSON.parse(cleaned ?? "{}") as AnswerType;
} catch {
  return { motivacao: "deu ruim no generator.", treino: [] };
}

}

