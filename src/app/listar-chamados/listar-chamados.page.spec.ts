import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ListarChamadosPage } from './listar-chamados.page';

describe('ListarChamadosPage', () => {
  let component: ListarChamadosPage;
  let fixture: ComponentFixture<ListarChamadosPage>;

  beforeEach(() => {
    fixture = TestBed.createComponent(ListarChamadosPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
