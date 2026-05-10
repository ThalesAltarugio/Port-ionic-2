import { Component } from '@angular/core';
import { NavController } from '@ionic/angular';
import { AlertController } from '@ionic/angular';

@Component({
  selector: 'app-login',
  templateUrl: './login.page.html',
  styleUrls: ['./login.page.scss'],
  standalone: false,
})
export class LoginPage {

  // Campos do formulário de login
  usuario: string = '';
  senha: string = '';

  constructor(
    private navCtrl: NavController,
    private alertCtrl: AlertController
  ) { }

  // Método para realizar o login
  async login() {
    // Validação: ambos os campos devem estar preenchidos
    if (!this.usuario.trim() || !this.senha.trim()) {
      const alert = await this.alertCtrl.create({
        header: 'Erro de Login',
        message: 'Por favor, preencha o usuário e a senha para acessar o sistema.',
        buttons: ['OK']
      });
      await alert.present();
      return;
    }

    // Se ambos estiverem preenchidos, navega para o menu principal
    this.navCtrl.navigateRoot('/menu');
  }
}
