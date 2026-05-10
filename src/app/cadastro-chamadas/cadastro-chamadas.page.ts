import { Component, OnInit } from '@angular/core';
import { NavController, AlertController, ToastController } from '@ionic/angular';
import { ChamadosService } from '../services/chamados.service';

@Component({
  selector: 'app-cadastro-chamadas',
  templateUrl: './cadastro-chamadas.page.html',
  styleUrls: ['./cadastro-chamadas.page.scss'],
  standalone: false,
})
export class CadastroChamadasPage implements OnInit {

  // Campos do formulário de cadastro de chamado
  solicitante: string = '';
  setor: string = '';
  titulo: string = '';
  descricao: string = '';
  prioridade: string = '';
  dataAbertura: string = '';
  tecnico: string = '';
  status: string = 'Aberto';

  // Lista de técnicos ativos para seleção
  tecnicosAtivos: any[] = [];

  // Opções de prioridade
  prioridades: string[] = ['Baixa', 'Média', 'Alta', 'Urgente'];

  // Opções de status
  statusOptions: string[] = ['Aberto', 'Em atendimento', 'Concluído', 'Cancelado'];

  constructor(
    private chamadosService: ChamadosService,
    private navCtrl: NavController,
    private alertCtrl: AlertController,
    private toastCtrl: ToastController
  ) { }

  ngOnInit() {
    // Define a data de abertura como a data atual
    this.dataAbertura = new Date().toISOString().split('T')[0];
  }

  // Recarrega a lista de técnicos toda vez que a tela é exibida
  ionViewWillEnter() {
    this.tecnicosAtivos = this.chamadosService.listarTecnicosAtivos();
  }

  // Método para cadastrar o chamado
  async cadastrar() {
    // Validações obrigatórias
    if (!this.solicitante.trim()) {
      this.mostrarAlerta('Campo obrigatório', 'Informe o nome do solicitante.');
      return;
    }
    if (!this.titulo.trim()) {
      this.mostrarAlerta('Campo obrigatório', 'Informe o título do chamado.');
      return;
    }
    if (!this.descricao.trim()) {
      this.mostrarAlerta('Campo obrigatório', 'Informe a descrição do problema.');
      return;
    }
    if (!this.prioridade) {
      this.mostrarAlerta('Campo obrigatório', 'Selecione a prioridade.');
      return;
    }
    if (!this.tecnico) {
      this.mostrarAlerta('Campo obrigatório', 'Selecione o técnico responsável.');
      return;
    }

    // Cria o objeto do chamado
    const novoChamado = {
      id: 0,
      solicitante: this.solicitante,
      setor: this.setor,
      titulo: this.titulo,
      descricao: this.descricao,
      prioridade: this.prioridade,
      dataAbertura: this.dataAbertura,
      tecnico: this.tecnico,
      status: this.status,
      observacao: ''
    };

    // Adiciona ao array via service
    this.chamadosService.adicionarChamado(novoChamado);

    // Exibe mensagem de sucesso
    const toast = await this.toastCtrl.create({
      message: 'Chamado cadastrado com sucesso!',
      duration: 2000,
      position: 'bottom',
      color: 'success',
      icon: 'checkmark-circle-outline'
    });
    await toast.present();

    // Navega para a lista de chamados
    this.navCtrl.navigateForward('/listar-chamados');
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
