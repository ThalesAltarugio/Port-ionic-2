import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { ListarChamadosPageRoutingModule } from './listar-chamados-routing.module';

import { ListarChamadosPage } from './listar-chamados.page';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    ListarChamadosPageRoutingModule
  ],
  declarations: [ListarChamadosPage]
})
export class ListarChamadosPageModule {}
