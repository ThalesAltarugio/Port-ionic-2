import { ComponentFixture, TestBed } from '@angular/core/testing';
import { DetalheChamadosPage } from './detalhe-chamados.page';

describe('DetalheChamadosPage', () => {
  let component: DetalheChamadosPage;
  let fixture: ComponentFixture<DetalheChamadosPage>;

  beforeEach(() => {
    fixture = TestBed.createComponent(DetalheChamadosPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
