import { Component } from '@angular/core';
import { NavController, ToastController } from '@ionic/angular';
import { ChamadosService } from '../services/chamados.service';

@Component({
  selector: 'app-atualizacao-status',
  templateUrl: './atualizacao-status.page.html',
  styleUrls: ['./atualizacao-status.page.scss'],
  standalone: false,
})
export class AtualizacaoStatusPage {

  // Chamado selecionado para atualização
  chamado: any = null;

  // Campos do formulário
  novoStatus: string = '';
  observacao: string = '';

  // Opções de status disponíveis
  statusOptions: string[] = ['Aberto', 'Em atendimento', 'Concluído', 'Cancelado'];

  constructor(
    private chamadosService: ChamadosService,
    private navCtrl: NavController,
    private toastCtrl: ToastController
  ) { }

  // Carrega o chamado selecionado e preenche os campos
  ionViewWillEnter() {
    this.chamado = this.chamadosService.chamadoSelecionado;

    if (this.chamado) {
      this.novoStatus = this.chamado.status;
      this.observacao = this.chamado.observacao || '';
    } else {
      this.navCtrl.navigateBack('/listar-chamados');
    }
  }

  // Atualiza o status do chamado
  async salvar() {
    if (this.chamado) {
      this.chamadosService.atualizarStatus(
        this.chamado.id,
        this.novoStatus,
        this.observacao
      );

      const toast = await this.toastCtrl.create({
        message: 'Status atualizado com sucesso!',
        duration: 2000,
        position: 'bottom',
        color: 'success',
        icon: 'checkmark-circle-outline'
      });
      await toast.present();

      // Volta para os detalhes do chamado
      this.navCtrl.navigateBack('/detalhe-chamados');
    }
  }

  // Volta para os detalhes
  voltar() {
    this.navCtrl.navigateBack('/detalhe-chamados');
  }
}
