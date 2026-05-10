import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { CadastroChamadasPageRoutingModule } from './cadastro-chamadas-routing.module';

import { CadastroChamadasPage } from './cadastro-chamadas.page';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    CadastroChamadasPageRoutingModule
  ],
  declarations: [CadastroChamadasPage]
})
export class CadastroChamadasPageModule {}
