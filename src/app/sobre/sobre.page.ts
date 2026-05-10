import { Component } from '@angular/core';
import { NavController } from '@ionic/angular';

@Component({
  selector: 'app-sobre',
  templateUrl: './sobre.page.html',
  styleUrls: ['./sobre.page.scss'],
  standalone: false,
})
export class SobrePage {

  // Informações do aplicativo
  appInfo = {
    nome: 'Controle de Chamados Técnicos',
    versao: '1.0.0',
    aluno: 'Aluno - Claretiano',
    disciplina: 'Desenvolvimento Mobile',
    objetivo: 'Aplicativo para controle de chamados técnicos, permitindo cadastro, listagem, acompanhamento e atualização de chamados, utilizando arrays para armazenamento temporário de dados.',
    tecnologias: [
      { nome: 'Ionic Framework', icone: 'logo-ionic' },
      { nome: 'Angular', icone: 'logo-angular' },
      { nome: 'TypeScript', icone: 'code-slash-outline' },
      { nome: 'SCSS', icone: 'color-palette-outline' },
      { nome: 'Capacitor', icone: 'phone-portrait-outline' }
    ]
  };

  constructor(private navCtrl: NavController) { }

  // Volta para o menu
  voltar() {
    this.navCtrl.navigateBack('/menu');
  }
}
