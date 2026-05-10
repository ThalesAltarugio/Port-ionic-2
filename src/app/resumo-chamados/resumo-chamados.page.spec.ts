import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ResumoChamadosPage } from './resumo-chamados.page';

describe('ResumoChamadosPage', () => {
  let component: ResumoChamadosPage;
  let fixture: ComponentFixture<ResumoChamadosPage>;

  beforeEach(() => {
    fixture = TestBed.createComponent(ResumoChamadosPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
