import { Component } from '@angular/core';
import { NavController } from '@ionic/angular';
import { ChamadosService } from '../services/chamados.service';

@Component({
  selector: 'app-resumo-chamados',
  templateUrl: './resumo-chamados.page.html',
  styleUrls: ['./resumo-chamados.page.scss'],
  standalone: false,
})
export class ResumoChamadosPage {

  // Totais por status
  totalAbertos: number = 0;
  totalEmAtendimento: number = 0;
  totalConcluidos: number = 0;
  totalCancelados: number = 0;

  // Totais por prioridade
  totalBaixa: number = 0;
  totalMedia: number = 0;
  totalAlta: number = 0;
  totalUrgente: number = 0;

  // Total geral
  totalChamados: number = 0;

  // Total de técnicos
  totalTecnicos: number = 0;
  totalTecnicosAtivos: number = 0;

  constructor(
    private chamadosService: ChamadosService,
    private navCtrl: NavController
  ) { }

  // Calcula os totais toda vez que a tela é exibida
  ionViewWillEnter() {
    this.calcularResumo();
  }

  // Calcula todos os totais com base nos arrays do service
  calcularResumo() {
    // Total geral
    this.totalChamados = this.chamadosService.totalChamados();

    // Totais por status
    this.totalAbertos = this.chamadosService.contarPorStatus('Aberto');
    this.totalEmAtendimento = this.chamadosService.contarPorStatus('Em atendimento');
    this.totalConcluidos = this.chamadosService.contarPorStatus('Concluído');
    this.totalCancelados = this.chamadosService.contarPorStatus('Cancelado');

    // Totais por prioridade
    this.totalBaixa = this.chamadosService.contarPorPrioridade('Baixa');
    this.totalMedia = this.chamadosService.contarPorPrioridade('Média');
    this.totalAlta = this.chamadosService.contarPorPrioridade('Alta');
    this.totalUrgente = this.chamadosService.contarPorPrioridade('Urgente');

    // Totais de técnicos
    this.totalTecnicos = this.chamadosService.listarTecnicos().length;
    this.totalTecnicosAtivos = this.chamadosService.listarTecnicosAtivos().length;
  }

  // Volta para o menu
  voltar() {
    this.navCtrl.navigateBack('/menu');
  }
}
