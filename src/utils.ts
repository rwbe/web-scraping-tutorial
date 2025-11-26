import fs from 'fs';
import path from 'path';

/**
 * Função auxiliar para salvar dados em arquivo JSON
 * @param dados - Os dados a serem salvos
 * @param nomeArquivo - Nome do arquivo (sem extensão)
 */
export function salvarJSON(dados: any, nomeArquivo: string): void {
  const pastaDestino = path.join(process.cwd(), 'dados-coletados');

  if (!fs.existsSync(pastaDestino)) {
    fs.mkdirSync(pastaDestino, { recursive: true });
  }

  const caminhoArquivo = path.join(pastaDestino, `${nomeArquivo}.json`);
  fs.writeFileSync(caminhoArquivo, JSON.stringify(dados, null, 2), 'utf-8');

  console.log(`✅ Dados salvos em: ${caminhoArquivo}`);
}

/**
 * Função para adicionar um delay entre requisições
 * Importante para não sobrecarregar o servidor
 * @param ms - Tempo em milissegundos
 */
export function delay(ms: number): Promise<void> {
  return new Promise(resolve => setTimeout(resolve, ms));
}

/**
 * Função para exibir progresso no console
 */
export function mostrarProgresso(atual: number, total: number, mensagem: string): void {
  console.log(`[${atual}/${total}] ${mensagem}`);
}
