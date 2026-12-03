import { provideHttpClient } from '@angular/common/http';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { RouterModule } from '@angular/router';
import { IonicModule } from '@ionic/angular/lazy';

import { HomePage } from './home.page';

describe('HomePage', () => {
  let component: HomePage;
  let fixture: ComponentFixture<HomePage>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [HomePage],
      imports: [IonicModule.forRoot(), RouterModule.forRoot([])],
      providers: [provideHttpClient()],
    }).compileComponents();

    fixture = TestBed.createComponent(HomePage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('deve criar a página', () => {
    expect(component).toBeTruthy();
  });

  it('não deve buscar livros automaticamente', () => {
    expect(component.jaBuscou).toBe(false);
    expect(component.livros.length).toBe(0);
    expect(component.carregando).toBe(false);
  });

  it('deve exibir o botão "Buscar Livros"', () => {
    expect(fixture.nativeElement.textContent).toContain('Buscar Livros');
  });
});
