import OpenAI from "openai";

const client = new OpenAI({
  baseURL: "https://openrouter.ai/api/v1",
  apiKey: process.env.OPENROUTER_API_KEY,
  defaultHeaders: {
    "HTTP-Referer": "http://localhost:3000",
    "X-Title": "Remodelador de Ofertas",
  },
});

export async function POST(req) {
  try {
    const body = await req.json();

    const completion = await client.chat.completions.create({
      model: "openai/gpt-4o-mini",
      messages: [
        {
          role: "system",
          content: `
Você é um assistente especializado em remodelar ofertas.

Organize o texto neste formato:

# Título

Descrição remodelada

💰 Valor: valor

🔗 Link:
link
          `,
        },
        {
          role: "user",
          content: body.texto,
        },
      ],
    });

    return Response.json({
      resultado: completion.choices[0].message.content,
    });

  } catch (error) {
    console.log(error);

    return Response.json({
      resultado: "Erro ao gerar oferta.",
    });
  }
}