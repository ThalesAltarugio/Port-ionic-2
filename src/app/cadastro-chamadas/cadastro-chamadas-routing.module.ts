import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { CadastroChamadasPage } from './cadastro-chamadas.page';

const routes: Routes = [
  {
    path: '',
    component: CadastroChamadasPage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class CadastroChamadasPageRoutingModule {}
