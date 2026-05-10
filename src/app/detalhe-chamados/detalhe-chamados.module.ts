import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { DetalheChamadosPageRoutingModule } from './detalhe-chamados-routing.module';

import { DetalheChamadosPage } from './detalhe-chamados.page';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    DetalheChamadosPageRoutingModule
  ],
  declarations: [DetalheChamadosPage]
})
export class DetalheChamadosPageModule {}
