/**
 * EXEMPLO BÁSICO DE WEB SCRAPING
 *
 * Este exemplo demonstra como extrair citações do site quotes.toscrape.com
 * um site feito especificamente para praticar web scraping.
 *
 * Conceitos abordados:
 * - Fazer requisições HTTP com Axios
 * - Parsear HTML com Cheerio
 * - Selecionar elementos com seletores CSS
 * - Extrair texto e atributos
 * - Salvar dados em JSON
 */

import axios from 'axios';
import * as cheerio from 'cheerio';
import { salvarJSON } from './utils';

interface Citacao {
  texto: string;
  autor: string;
  tags: string[];
}

async function scraperCitacoes() {
  try {
    console.log('🚀 Iniciando scraping de citações...\n');

    const url = 'https://quotes.toscrape.com/';
    console.log(`📡 Fazendo requisição para: ${url}`);

    const response = await axios.get(url);
    console.log(`✅ Status da resposta: ${response.status}`);

    const $ = cheerio.load(response.data);
    console.log('✅ HTML carregado com Cheerio\n');

    const citacoes: Citacao[] = [];

    $('.quote').each((index, elemento) => {
      const textoCompleto = $(elemento).find('.text').text();
      const texto = textoCompleto.replace(/[""]/g, '').trim();

      const autor = $(elemento).find('.author').text();

      const tags: string[] = [];
      $(elemento)
        .find('.tag')
        .each((i, tagElemento) => {
          tags.push($(tagElemento).text());
        });

      citacoes.push({ texto, autor, tags });

      console.log(`📝 Citação ${index + 1}:`);
      console.log(`   Autor: ${autor}`);
      console.log(`   Tags: ${tags.join(', ')}`);
      console.log(`   Texto: ${texto.substring(0, 60)}...\n`);
    });

    console.log(`\n✨ Total de citações coletadas: ${citacoes.length}`);

    salvarJSON(citacoes, 'citacoes');

    console.log('\n📊 Exemplo de dados coletados:');
    console.log(JSON.stringify(citacoes[0], null, 2));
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

scraperCitacoes();
