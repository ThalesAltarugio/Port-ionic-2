import { Component } from '@angular/core';
import { NavController } from '@ionic/angular';
import { ChamadosService } from '../services/chamados.service';

@Component({
  selector: 'app-detalhe-chamados',
  templateUrl: './detalhe-chamados.page.html',
  styleUrls: ['./detalhe-chamados.page.scss'],
  standalone: false,
})
export class DetalheChamadosPage {

  // Chamado selecionado para exibição
  chamado: any = null;

  constructor(
    private chamadosService: ChamadosService,
    private navCtrl: NavController
  ) { }

  // Carrega o chamado selecionado do service
  ionViewWillEnter() {
    this.chamado = this.chamadosService.chamadoSelecionado;

    // Se não houver chamado selecionado, volta para a lista
    if (!this.chamado) {
      this.navCtrl.navigateBack('/listar-chamados');
    }
  }

  // Navega para a tela de atualização de status
  atualizarStatus() {
    this.navCtrl.navigateForward('/atualizacao-status');
  }

  // Retorna a cor de acordo com a prioridade
  getCorPrioridade(prioridade: string): string {
    switch (prioridade) {
      case 'Baixa': return 'success';
      case 'Média': return 'warning';
      case 'Alta': return 'danger';
      case 'Urgente': return 'dark';
      default: return 'medium';
    }
  }

  // Retorna a cor de acordo com o status
  getCorStatus(status: string): string {
    switch (status) {
      case 'Aberto': return 'primary';
      case 'Em atendimento': return 'warning';
      case 'Concluído': return 'success';
      case 'Cancelado': return 'danger';
      default: return 'medium';
    }
  }

  // Volta para a lista de chamados
  voltar() {
    this.navCtrl.navigateBack('/listar-chamados');
  }
}
