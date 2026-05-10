import { Component } from '@angular/core';
import { NavController } from '@ionic/angular';
import { ChamadosService } from '../services/chamados.service';

@Component({
  selector: 'app-menu',
  templateUrl: './menu.page.html',
  styleUrls: ['./menu.page.scss'],
  standalone: false,
})
export class MenuPage {

  // Itens do menu com ícone, título, descrição e rota
  menuItems = [
    {
      titulo: 'Novo Chamado',
      descricao: 'Registrar novo chamado técnico',
      icone: 'add-circle-outline',
      rota: '/cadastro-chamadas',
      cor: '#4A6FA5'
    },
    {
      titulo: 'Chamados',
      descricao: 'Visualizar chamados cadastrados',
      icone: 'layers-outline',
      rota: '/listar-chamados',
      cor: '#4aaa74'
    },
    {
      titulo: 'Novo Técnico',
      descricao: 'Registrar novo técnico',
      icone: 'person-add-outline',
      rota: '/cadastro-tecnicos',
      cor: '#c49a2a'
    },
    {
      titulo: 'Equipe',
      descricao: 'Visualizar técnicos cadastrados',
      icone: 'people-outline',
      rota: '/lista-tecnicos',
      cor: '#7a77ab'
    },
    {
      titulo: 'Relatório',
      descricao: 'Totais e estatísticas dos chamados',
      icone: 'bar-chart-outline',
      rota: '/resumo-chamados',
      cor: '#c0392b'
    },
    {
      titulo: 'Sobre',
      descricao: 'Informações do sistema',
      icone: 'information-circle-outline',
      rota: '/sobre',
      cor: '#888899'
    }
  ];

  totalAbertos: number = 0;
  totalAtendimento: number = 0;
  totalConcluidos: number = 0;

  constructor(
    private navCtrl: NavController,
    private chamadosService: ChamadosService
  ) { }

  ionViewWillEnter() {
    this.totalAbertos = this.chamadosService.contarPorStatus('Aberto');
    this.totalAtendimento = this.chamadosService.contarPorStatus('Em atendimento');
    this.totalConcluidos = this.chamadosService.contarPorStatus('Concluído');
  }

  // Navega para a rota informada
  navegarPara(rota: string) {
    this.navCtrl.navigateForward(rota);
  }

  // Volta para a tela de login (sair)
  sair() {
    this.navCtrl.navigateRoot('/login');
  }
}
