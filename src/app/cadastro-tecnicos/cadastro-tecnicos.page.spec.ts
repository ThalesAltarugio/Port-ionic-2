import { ComponentFixture, TestBed } from '@angular/core/testing';
import { CadastroTecnicosPage } from './cadastro-tecnicos.page';

describe('CadastroTecnicosPage', () => {
  let component: CadastroTecnicosPage;
  let fixture: ComponentFixture<CadastroTecnicosPage>;

  beforeEach(() => {
    fixture = TestBed.createComponent(CadastroTecnicosPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
