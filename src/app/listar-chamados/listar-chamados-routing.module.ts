import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { ListarChamadosPage } from './listar-chamados.page';

const routes: Routes = [
  {
    path: '',
    component: ListarChamadosPage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class ListarChamadosPageRoutingModule {}
