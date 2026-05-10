import { Component } from '@angular/core';
import { NavController, AlertController, ToastController } from '@ionic/angular';
import { ChamadosService } from '../services/chamados.service';

@Component({
  selector: 'app-cadastro-tecnicos',
  templateUrl: './cadastro-tecnicos.page.html',
  styleUrls: ['./cadastro-tecnicos.page.scss'],
  standalone: false,
})
export class CadastroTecnicosPage {

  // Campos do formulário de cadastro de técnico
  nome: string = '';
  especialidade: string = '';
  contato: string = '';
  situacao: string = 'Ativo';

  // Opções de especialidade
  especialidades: string[] = [
    'Hardware',
    'Software',
    'Rede',
    'Impressora',
    'Sistema interno',
    'Outros'
  ];

  // Opções de situação
  situacoes: string[] = ['Ativo', 'Inativo'];

  constructor(
    private chamadosService: ChamadosService,
    private navCtrl: NavController,
    private alertCtrl: AlertController,
    private toastCtrl: ToastController
  ) { }

  // Método para cadastrar o técnico
  async cadastrar() {
    // Validações obrigatórias
    if (!this.nome.trim()) {
      this.mostrarAlerta('Campo obrigatório', 'Informe o nome do técnico.');
      return;
    }
    if (!this.especialidade) {
      this.mostrarAlerta('Campo obrigatório', 'Selecione a especialidade.');
      return;
    }
    if (!this.contato.trim()) {
      this.mostrarAlerta('Campo obrigatório', 'Informe o contato do técnico.');
      return;
    }

    // Cria o objeto do técnico
    const novoTecnico = {
      id: 0,
      nome: this.nome,
      especialidade: this.especialidade,
      contato: this.contato,
      situacao: this.situacao
    };

    // Adiciona ao array via service
    this.chamadosService.adicionarTecnico(novoTecnico);

    // Exibe mensagem de sucesso
    const toast = await this.toastCtrl.create({
      message: 'Técnico cadastrado com sucesso!',
      duration: 2000,
      position: 'bottom',
      color: 'success',
      icon: 'checkmark-circle-outline'
    });
    await toast.present();

    // Navega para a lista de técnicos
    this.navCtrl.navigateForward('/lista-tecnicos');
  }

  // Exibe alerta de validação
  async mostrarAlerta(titulo: string, mensagem: string) {
    const alert = await this.alertCtrl.create({
      header: titulo,
      message: mensagem,
      buttons: ['OK']
    });
    await alert.present();
  }

  // Volta para o menu
  voltar() {
    this.navCtrl.navigateBack('/menu');
  }
}
