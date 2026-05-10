import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { CadastroTecnicosPage } from './cadastro-tecnicos.page';

const routes: Routes = [
  {
    path: '',
    component: CadastroTecnicosPage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class CadastroTecnicosPageRoutingModule {}
