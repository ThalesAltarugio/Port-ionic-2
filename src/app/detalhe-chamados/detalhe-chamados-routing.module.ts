import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { DetalheChamadosPage } from './detalhe-chamados.page';

const routes: Routes = [
  {
    path: '',
    component: DetalheChamadosPage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class DetalheChamadosPageRoutingModule {}
