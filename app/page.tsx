"use client";

import { useState } from "react";

export default function Home() {
  const [texto, setTexto] = useState("");
  const [resultado, setResultado] = useState("");
  const [carregando, setCarregando] = useState(false);
  const [copiado, setCopiado] = useState(false);

  // FUNÇÃO CORRIGIDA
  async function garimparOferta() {
    if (!texto.trim()) {
      alert("Por favor, cole um texto.");
      return;
    }

    setCarregando(true);
    setResultado("");

    setTimeout(() => {
      let textoOriginal = texto.trim();
      let tituloFormatado = "";
      let descricaoFormatada = textoOriginal;
      let valorFormatado = "💰 A partir de: [valor não encontrado]";
      let linkFormatado = "🔗 Link para compra:\n[link não encontrado]";

      // 1. Extrair LINK
      const urlRegex = /(https?:\/\/[^\s]+)/g;
      const matchLink = textoOriginal.match(urlRegex);
      if (matchLink && matchLink.length > 0) {
        linkFormatado = `🔗 Link para compra:\n${matchLink[0]}`;
        descricaoFormatada = descricaoFormatada.replace(urlRegex, '').trim();
      }
      
      // 2. Extrair VALOR
      const valorRegex = /R\$\s?(\d{1,3}(?:\.\d{3})*,\d{2})/g;
      const matchesValor = descricaoFormatada.match(valorRegex);
      if (matchesValor && matchesValor.length > 0) {
        // Pega apenas o número "21,99" ou "1.234,56"
        const valoresLimpos = matchesValor.map(match => {
         const numeroStr = match.match(/(\d{1,3}(?:\.\d{3})*,\d{2})/)?.[1];

if (!numeroStr) return 0;
          // Converte "1.234,56" para 1234.56 e "21,99" para 21.99
          return parseFloat(numeroStr.replace('.', '').replace(',', '.'));
        });
        const menorValor = Math.min(...valoresLimpos);
        valorFormatado = `💰 A partir de: R$${menorValor.toFixed(2).replace('.', ',')}`;
        descricaoFormatada = descricaoFormatada.replace(valorRegex, '').replace(/ - /g, ' ').trim();
      }

      // 3. Gerar TÍTULO com um asterisco
      const palavrasChave = descricaoFormatada.split(' ').slice(0, 5);
      tituloFormatado = `*${palavrasChave.join(' ')}*`;

      // 4. Montar o resultado final
      const resultadoFinal = `${tituloFormatado}

${descricaoFormatada}

${valorFormatado}

${linkFormatado}`;

      setResultado(resultadoFinal);
      setCarregando(false);
    }, 1500);
  }

  async function copiarTexto() {
    if (!resultado) return;
    await navigator.clipboard.writeText(resultado);
    setCopiado(true);
    setTimeout(() => setCopiado(false), 2000);
  }

  return (
    <main className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-6">
      <div className="max-w-3xl mx-auto">
        <header className="text-center mb-10">
          <h1 className="text-5xl font-bold text-indigo-700 mb-2">Garimpei</h1>
          <p className="text-gray-600 text-lg">Transforme textos bagunçados em ofertas prontas para vender.</p>
        </header>

        <div className="bg-white rounded-2xl shadow-xl p-6 md:p-8">
          <label className="block text-gray-700 font-semibold mb-2">Cole seu texto de venda aqui:</label>
          <textarea
            rows={8}
            value={texto}
            onChange={(e) => setTexto(e.target.value)}
            placeholder="Ex: O pessoal blz? to vendendo meu curso..."
            className="w-full p-4 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-indigo-500 resize-none"
          />
          <div className="mt-5 flex justify-center">
            <button
              onClick={garimparOferta}
              disabled={carregando}
              className="bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-3 px-8 rounded-full transition-all duration-300 hover:scale-105 disabled:opacity-50"
            >
              {carregando ? "Garimpando..." : "Garimpar Oferta"}
            </button>
          </div>

          {resultado && (
            <section className="mt-8">
              <hr className="mb-6" />
              <div className="flex justify-between items-center mb-4">
                <h2 className="text-2xl font-semibold text-gray-800">Oferta Garimpada:</h2>
                <button
                  onClick={copiarTexto}
                  className={`text-white font-bold py-2 px-5 rounded-full text-sm transition-all duration-300 ${
                    copiado ? "bg-gray-400" : "bg-green-500 hover:bg-green-600"
                  }`}
                >
                  {copiado ? "Copiado!" : "Copiar"}
                </button>
              </div>
              <div className="bg-gray-50 p-5 rounded-xl border border-gray-200">
                <pre className="whitespace-pre-wrap text-gray-700">{resultado}</pre>
              </div>
            </section>
          )}
        </div>

        <footer className="text-center mt-10 text-gray-500 text-sm">
          <p>Garimpei © 2026</p>
        </footer>
      </div>
    </main>
  );
}
