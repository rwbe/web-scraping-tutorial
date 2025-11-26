/**
 * EXEMPLO DE SCRAPING DE NOTÍCIAS
 *
 * Este exemplo mostra como fazer scraping do Hacker News,
 * um dos sites de tecnologia mais populares.
 *
 * Conceitos abordados:
 * - Trabalhar com estruturas HTML mais complexas
 * - Extrair múltiplos atributos (título, link, pontos, comentários)
 * - Tratar dados ausentes ou opcionais
 * - Organizar dados estruturados
 */

import axios from 'axios';
import * as cheerio from 'cheerio';
import { salvarJSON } from './utils';

interface Noticia {
  posicao: number;
  titulo: string;
  link: string;
  pontos: number;
  autor: string;
  comentarios: number;
}

async function scraperHackerNews() {
  try {
    console.log('🚀 Iniciando scraping do Hacker News...\n');

    const url = 'https://news.ycombinator.com/';
    console.log(`📡 Fazendo requisição para: ${url}`);

    const response = await axios.get(url);
    console.log(`✅ Status da resposta: ${response.status}`);

    const $ = cheerio.load(response.data);
    console.log('✅ HTML carregado com Cheerio\n');

    const noticias: Noticia[] = [];

    $('.athing').each((index, elemento) => {
      const posicao = index + 1;

      const tituloElemento = $(elemento).find('.titleline > a').first();
      const titulo = tituloElemento.text().trim();
      const link = tituloElemento.attr('href') || '';

      const subtext = $(elemento).next().find('.subtext');

      let pontos = 0;
      let autor = 'Não disponível';
      let comentarios = 0;

      if (subtext.length > 0) {
        const pontosTexto = subtext.find('.score').text();
        pontos = pontosTexto ? parseInt(pontosTexto.replace(/\D+/g, '')) : 0;

        autor = subtext.find('.hnuser').text() || 'Não disponível';

        const linksSubtext = subtext.find('a');
        linksSubtext.each((i, link) => {
          const textoLink = $(link).text();
          if (textoLink.includes('comment') || textoLink.includes('discuss')) {
            comentarios = parseInt(textoLink.replace(/\D/g, '')) || 0;
          }
        });
      }

      noticias.push({
        posicao,
        titulo,
        link,
        pontos,
        autor,
        comentarios,
      });

      if (index < 5) {
        console.log(`📰 Notícia ${posicao}:`);
        console.log(`   Título: ${titulo}`);
        console.log(`   Pontos: ${pontos} | Comentários: ${comentarios}`);
        console.log(`   Autor: ${autor}\n`);
      }
    });

    console.log(`\n✨ Total de notícias coletadas: ${noticias.length}`);

    const top10 = noticias.slice(0, 10);
    salvarJSON(top10, 'hacker-news-top10');

    console.log('\n📊 Top 3 notícias:');
    top10.slice(0, 3).forEach(noticia => {
      console.log(`${noticia.posicao}. ${noticia.titulo} (${noticia.pontos} pontos)`);
    });
  } catch (erro) {
    console.error('❌ Erro durante o scraping:', erro);

    if (axios.isAxiosError(erro)) {
      console.error('Detalhes do erro HTTP:', {
        status: erro.response?.status,
        mensagem: erro.message,
      });
    }
  }
}

scraperHackerNews();
