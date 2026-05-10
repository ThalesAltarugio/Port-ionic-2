import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { CadastroTecnicosPageRoutingModule } from './cadastro-tecnicos-routing.module';

import { CadastroTecnicosPage } from './cadastro-tecnicos.page';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    CadastroTecnicosPageRoutingModule
  ],
  declarations: [CadastroTecnicosPage]
})
export class CadastroTecnicosPageModule {}
