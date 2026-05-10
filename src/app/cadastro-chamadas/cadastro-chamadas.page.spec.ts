import { ComponentFixture, TestBed } from '@angular/core/testing';
import { CadastroChamadasPage } from './cadastro-chamadas.page';

describe('CadastroChamadasPage', () => {
  let component: CadastroChamadasPage;
  let fixture: ComponentFixture<CadastroChamadasPage>;

  beforeEach(() => {
    fixture = TestBed.createComponent(CadastroChamadasPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
