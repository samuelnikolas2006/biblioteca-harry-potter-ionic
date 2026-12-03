import { ChangeDetectorRef, Component } from '@angular/core';

import { Livro } from '../models/livro';
import { LivrosService } from '../services/livros.service';

/**
 * Tela principal — listagem dos livros de Harry Potter.
 *
 * A consulta só acontece quando o usuário toca em "Buscar Livros".
 * Ao selecionar um item da lista, o card de detalhes é atualizado.
 */
@Component({
  selector: 'app-home',
  templateUrl: 'home.page.html',
  styleUrls: ['home.page.scss'],
  standalone: false,
})
export class HomePage {
  /** Livros retornados pela PotterAPI. */
  livros: Livro[] = [];

  /** Livro selecionado na listagem (null enquanto nenhum for tocado). */
  livroSelecionado: Livro | null = null;

  /** Indica que a requisição está em andamento. */
  carregando = false;

  /** Mensagem amigável de erro (vazia quando não há erro). */
  erro = '';

  /** Indica se o usuário já realizou ao menos uma busca. */
  jaBuscou = false;

  constructor(
    private readonly livrosService: LivrosService,
    private readonly cdr: ChangeDetectorRef
  ) {}

  /**
   * Dispara a consulta à PotterAPI (somente ao clicar no botão).
   */
  buscarLivros(): void {
    this.carregando = true;
    this.erro = '';
    this.livros = [];
    this.livroSelecionado = null;

    this.livrosService.buscarLivros().subscribe({
      next: (livros) => {
        this.livros = livros;
        this.carregando = false;
        this.jaBuscou = true;
        // Garante a atualização da tela quando a resposta chega da API.
        this.cdr.markForCheck();
      },
      error: (erro: Error) => {
        this.erro = erro.message;
        this.carregando = false;
        this.jaBuscou = true;
        this.cdr.markForCheck();
      },
    });
  }

  /**
   * Guarda o livro tocado para exibir o card de detalhes.
   */
  selecionarLivro(livro: Livro): void {
    this.livroSelecionado = livro;
  }

  /** Indica se o livro informado é o que está no card de detalhes. */
  estaSelecionado(livro: Livro): boolean {
    return this.livroSelecionado?.number === livro.number;
  }
}
