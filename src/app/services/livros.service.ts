import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable, catchError, map, timeout, throwError } from 'rxjs';

import { Livro, LivroApi } from '../models/livro';

/**
 * Serviço responsável por centralizar a comunicação com a PotterAPI.
 *
 * O componente da página apenas chama buscarLivros() e recebe um
 * Observable com a lista já tratada (incluindo o ano de publicação).
 */
@Injectable({
  providedIn: 'root',
})
export class LivrosService {
  /** Endpoint de livros em inglês. */
  private readonly urlLivros = 'https://potterapi-fedeperin.vercel.app/en/books';

  /** Tempo máximo de espera por uma resposta da API (em milissegundos). */
  private readonly tempoLimite = 15000;

  private readonly mensagemErro =
    'Não foi possível carregar os livros. Verifique sua conexão com a internet e tente novamente.';

  constructor(private readonly http: HttpClient) {}

  /**
   * Busca todos os livros da saga e acrescenta o ano de publicação.
   */
  buscarLivros(): Observable<Livro[]> {
    return this.http.get<LivroApi[]>(this.urlLivros).pipe(
      timeout(this.tempoLimite),
      map((livros) =>
        livros.map((livro) => ({
          ...livro,
          ano: this.extrairAno(livro.releaseDate),
        }))
      ),
      catchError(() => throwError(() => new Error(this.mensagemErro)))
    );
  }

  /**
   * Extrai o ano de uma data textual.
   *
   * Ex.: "Jun 26, 1997" -> 1997.
   * Caso o formato mude, tenta localizar um ano de quatro dígitos no texto.
   */
  extrairAno(dataPublicacao: string): number {
    const data = new Date(dataPublicacao);

    if (!isNaN(data.getFullYear())) {
      return data.getFullYear();
    }

    const anoEncontrado = dataPublicacao.match(/\d{4}/);
    return anoEncontrado ? Number(anoEncontrado[0]) : 0;
  }
}
