import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';

import { LivroApi } from '../models/livro';
import { LivrosService } from './livros.service';

describe('LivrosService', () => {
  let service: LivrosService;
  let httpMock: HttpTestingController;

  const livroExemplo: LivroApi = {
    number: 1,
    title: "Harry Potter and the Sorcerer's Stone",
    originalTitle: "Harry Potter and the Philosopher's Stone",
    releaseDate: 'Jun 26, 1997',
    description: 'Descrição do livro',
    pages: 223,
    cover: 'https://exemplo/capa.jpg',
  };

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideHttpClient(), provideHttpClientTesting()],
    });
    service = TestBed.inject(LivrosService);
    httpMock = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    httpMock.verify();
  });

  it('deve extrair o ano de uma data textual', () => {
    expect(service.extrairAno('Jun 26, 1997')).toBe(1997);
    expect(service.extrairAno('1998')).toBe(1998);
  });

  it('deve consultar a PotterAPI e acrescentar o ano aos livros', () => {
    service.buscarLivros().subscribe((livros) => {
      expect(livros.length).toBe(1);
      expect(livros[0].ano).toBe(1997);
      expect(livros[0].title).toBe("Harry Potter and the Sorcerer's Stone");
    });

    const requisicao = httpMock.expectOne('https://potterapi-fedeperin.vercel.app/en/books');
    expect(requisicao.request.method).toBe('GET');
    requisicao.flush([livroExemplo]);
  });

  it('deve retornar uma mensagem amigável em caso de falha', () => {
    service.buscarLivros().subscribe({
      next: () => {
        throw new Error('deveria ter falhado');
      },
      error: (erro: Error) => {
        expect(erro.message).toContain('Não foi possível carregar os livros');
      },
    });

    const requisicao = httpMock.expectOne('https://potterapi-fedeperin.vercel.app/en/books');
    requisicao.flush('erro', { status: 500, statusText: 'Server Error' });
  });
});
