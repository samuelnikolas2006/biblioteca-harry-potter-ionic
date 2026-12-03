/**
 * Livro retornado pela PotterAPI
 * (GET https://potterapi-fedeperin.vercel.app/en/books).
 */
export interface LivroApi {
  /** Número do livro na série. */
  number: number;

  /** Título do livro. */
  title: string;

  /** Título original. */
  originalTitle: string;

  /** Data de publicação em formato textual (ex.: "Jun 26, 1997"). */
  releaseDate: string;

  /** Descrição do livro. */
  description: string;

  /** Quantidade de páginas. */
  pages: number;

  /** URL da capa. */
  cover: string;
}

/**
 * Livro já tratado pela aplicação: além dos dados da API,
 * inclui o ano de publicação extraído de releaseDate.
 */
export interface Livro extends LivroApi {
  /** Ano de publicação (ex.: 1997). */
  ano: number;
}
