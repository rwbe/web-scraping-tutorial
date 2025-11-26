# 🕷️ Web scraping educacional com TypeScript

Este é um projeto educacional que demonstra os conceitos fundamentais de web scraping usando TypeScript, Axios e Cheerio.

## 📚 O que é Web scraping?

Web scraping é o processo de extrair dados de sites de forma automatizada. Este projeto mostra como:

- Fazer requisições HTTP para obter o HTML de uma página
- Parsear (analisar) o HTML para encontrar informações específicas
- Extrair dados como textos, links e atributos
- Organizar e salvar os dados coletados

## 🎯 Exemplos incluídos

### 1. Exemplo básico - Citações

**Arquivo:** `src/exemplo-basico.ts`

Faz scraping do site [Quotes to Scrape](https://quotes.toscrape.com/), que foi criado especificamente para praticar web scraping. Extrai:

- Texto das citações
- Nome dos autores
- Tags associadas

### 2. Exemplo de notícias - Hacker News

**Arquivo:** `src/exemplo-noticias.ts`

Faz scraping do [Hacker News](https://news.ycombinator.com/), coletando as notícias da primeira página:

- Título e link da notícia
- Número de pontos (upvotes)
- Autor do post
- Número de comentários

## 🚀 Como usar

### Pré-requisitos

- Node.js instalado (versão 18 ou superior)

### Instalação

1. Clone ou baixe este projeto

2. Instale as dependências:

```bash
npm install
```

### Executar os exemplos

#### Executar o exemplo básico (citações):

```bash
npm run exemplo-basico
```

#### Executar o exemplo de notícias:

```bash
npm run exemplo-noticias
```

#### Executar todos os exemplos:

```bash
npm run todos-exemplos
```

## 📁 Estrutura do projeto

```
web-scraping-tutorial/
├── src/
│   ├── exemplo-basico.ts      # Scraping de citações
│   ├── exemplo-noticias.ts    # Scraping do Hacker News
│   └── utils.ts               # Funções auxiliares
├── dados-coletados/            # Dados salvos em JSON (criado automaticamente)
├── .gitignore
├── LICENSE
├── package.json
├── tsconfig.json
└── README.md
```

## 🛠️ Tecnologias utilizadas

- **TypeScript**: Linguagem de programação com tipagem estática
- **Axios**: Biblioteca para fazer requisições HTTP
- **Cheerio**: Biblioteca para parsear e manipular HTML (similar ao jQuery)
- **Node.js**: Ambiente de execução JavaScript

## 📖 Conceitos importantes

### Seletores CSS

Os exemplos usam seletores CSS para encontrar elementos no HTML:

- `.quote` - seleciona elementos com a classe "quote"
- `.author` - seleciona elementos com a classe "author"
- `a` - seleciona tags de link
- `.titleline > a` - seleciona links diretos dentro de elementos com classe "titleline"

### Tratamento de erros

Os exemplos incluem tratamento de erros para lidar com:

- Falhas de rede
- Mudanças na estrutura do site
- Dados ausentes ou inesperados

### Boas práticas

- ✅ Respeite o `robots.txt` dos sites
- ✅ Não sobrecarregue servidores com muitas requisições
- ✅ Use delays entre requisições quando necessário
- ✅ Sempre trate possíveis erros

## 🎓 Aprendendo mais

### Como os scripts funcionam?

1. **Requisição HTTP**: Usamos Axios para buscar o HTML da página

   ```typescript
   const response = await axios.get(url);
   ```

2. **Parsing do HTML**: Cheerio transforma o HTML em uma estrutura que podemos navegar

   ```typescript
   const $ = cheerio.load(response.data);
   ```

3. **Seleção de elementos**: Usamos seletores CSS para encontrar o que queremos

   ```typescript
   $('.quote').each((index, elemento) => {
     // processar cada citação
   });
   ```

4. **Extração de dados**: Pegamos o texto, atributos ou outros dados dos elementos

   ```typescript
   const texto = $(elemento).find('.text').text();
   ```

5. **Salvamento**: Organizamos e salvamos os dados em JSON
   ```typescript
   fs.writeFileSync('dados.json', JSON.stringify(dados));
   ```

## ⚠️ Avisos importantes

- Este projeto é apenas para fins educacionais
- Sempre verifique os Termos de Serviço dos sites antes de fazer scraping
- Alguns sites podem bloquear scrapers ou exigir autenticação
- Respeite a propriedade intelectual e os dados pessoais

## 📝 Licença

MIT - Livre para uso educacional e pessoal

## 🔗 Recursos úteis

- [Documentação do Cheerio](https://cheerio.js.org/)
- [Documentação do Axios](https://axios-http.com/)
- [Seletores CSS - MDN](https://developer.mozilla.org/pt-BR/docs/Web/CSS/CSS_Selectors)
- [Quotes to Scrape](https://quotes.toscrape.com/) - Site para praticar scraping

---
