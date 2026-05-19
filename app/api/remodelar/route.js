export async function POST(req) {
  const body = await req.json();

  const response = await fetch("https://openrouter.ai/api/v1/chat/completions", {
    method: "POST",
    headers: {
      "Authorization": `Bearer ${process.env.OPENROUTER_API_KEY}`,
      "Content-Type": "application/json",
      "HTTP-Referer": "http://localhost:3000",
      "X-Title": "Remodelador de Ofertas"
    },
    body: JSON.stringify({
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
          `
        },
        {
          role: "user",
          content: body.texto
        }
      ]
    })
  });

  const data = await response.json();

  return Response.json({
    resultado: data.choices?.[0]?.message?.content || "Erro"
  });
}