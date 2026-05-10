import { Component } from '@angular/core';
import { NavController, AlertController, ToastController } from '@ionic/angular';
import { ChamadosService } from '../services/chamados.service';

@Component({
  selector: 'app-lista-tecnicos',
  templateUrl: './lista-tecnicos.page.html',
  styleUrls: ['./lista-tecnicos.page.scss'],
  standalone: false,
})
export class ListaTecnicosPage {

  // Lista de técnicos obtida do service
  tecnicos: any[] = [];

  constructor(
    private chamadosService: ChamadosService,
    private navCtrl: NavController,
    private alertCtrl: AlertController,
    private toastCtrl: ToastController
  ) { }

  // Atualiza a lista toda vez que a tela é exibida
  ionViewWillEnter() {
    this.tecnicos = this.chamadosService.listarTecnicos();
  }

  // Exclui um técnico com confirmação
  async excluir(tecnico: any) {
    const alert = await this.alertCtrl.create({
      header: 'Confirmar Exclusão',
      message: `Deseja realmente excluir o técnico "${tecnico.nome}"?`,
      buttons: [
        { text: 'Cancelar', role: 'cancel' },
        {
          text: 'Excluir',
          role: 'destructive',
          handler: async () => {
            this.chamadosService.excluirTecnico(tecnico.id);
            this.tecnicos = this.chamadosService.listarTecnicos();

            const toast = await this.toastCtrl.create({
              message: 'Técnico excluído com sucesso!',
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

  // Retorna a cor do badge de situação
  getCorSituacao(situacao: string): string {
    return situacao === 'Ativo' ? 'success' : 'medium';
  }

  // Volta para o menu
  voltar() {
    this.navCtrl.navigateBack('/menu');
  }
}
