import { Component } from '@angular/core';
import { NavController, AlertController, ToastController } from '@ionic/angular';
import { ChamadosService } from '../services/chamados.service';

@Component({
  selector: 'app-listar-chamados',
  templateUrl: './listar-chamados.page.html',
  styleUrls: ['./listar-chamados.page.scss'],
  standalone: false,
})
export class ListarChamadosPage {

  // Lista de chamados obtida do service
  chamados: any[] = [];

  constructor(
    private chamadosService: ChamadosService,
    private navCtrl: NavController,
    private alertCtrl: AlertController,
    private toastCtrl: ToastController
  ) { }

  // Atualiza a lista toda vez que a tela é exibida
  ionViewWillEnter() {
    this.chamados = this.chamadosService.listarChamados();
  }

  // Navega para a tela de detalhes do chamado selecionado
  verDetalhes(chamado: any) {
    this.chamadosService.chamadoSelecionado = chamado;
    this.navCtrl.navigateForward('/detalhe-chamados');
  }

  // Exclui um chamado com confirmação
  async excluir(chamado: any) {
    const alert = await this.alertCtrl.create({
      header: 'Confirmar Exclusão',
      message: `Deseja realmente excluir o chamado "${chamado.titulo}"?`,
      buttons: [
        { text: 'Cancelar', role: 'cancel' },
        {
          text: 'Excluir',
          role: 'destructive',
          handler: async () => {
            this.chamadosService.excluirChamado(chamado.id);
            this.chamados = this.chamadosService.listarChamados();

            const toast = await this.toastCtrl.create({
              message: 'Chamado excluído com sucesso!',
              duration: 2000,
              position: 'bottom',
              color: 'danger',
              icon: 'trash-outline'
            });
            await toast.present();
          }
        }
      ]
    });
    await alert.present();
  }

  // Retorna a cor do badge de acordo com a prioridade
  getCorPrioridade(prioridade: string): string {
    switch (prioridade) {
      case 'Baixa': return 'success';
      case 'Média': return 'warning';
      case 'Alta': return 'danger';
      case 'Urgente': return 'dark';
      default: return 'medium';
    }
  }

  // Retorna a cor do badge de acordo com o status
  getCorStatus(status: string): string {
    switch (status) {
      case 'Aberto': return 'primary';
      case 'Em atendimento': return 'warning';
      case 'Concluído': return 'success';
      case 'Cancelado': return 'danger';
      default: return 'medium';
    }
  }

  // Volta para o menu
  voltar() {
    this.navCtrl.navigateBack('/menu');
  }
}
