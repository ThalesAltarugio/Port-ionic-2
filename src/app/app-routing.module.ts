import { NgModule } from '@angular/core';
import { PreloadAllModules, RouterModule, Routes } from '@angular/router';

const routes: Routes = [
  {
    path: '',
    redirectTo: 'login',
    pathMatch: 'full'
  },
  {
    path: 'home',
    loadChildren: () => import('./home/home.module').then( m => m.HomePageModule)
  },
  {
    path: 'login',
    loadChildren: () => import('./login/login.module').then( m => m.LoginPageModule)
  },
  {
    path: 'menu',
    loadChildren: () => import('./menu/menu.module').then( m => m.MenuPageModule)
  },
  {
    path: 'cadastro-chamadas',
    loadChildren: () => import('./cadastro-chamadas/cadastro-chamadas.module').then( m => m.CadastroChamadasPageModule)
  },
  {
    path: 'listar-chamados',
    loadChildren: () => import('./listar-chamados/listar-chamados.module').then( m => m.ListarChamadosPageModule)
  },
  {
    path: 'detalhe-chamados',
    loadChildren: () => import('./detalhe-chamados/detalhe-chamados.module').then( m => m.DetalheChamadosPageModule)
  },
  {
    path: 'atualizacao-status',
    loadChildren: () => import('./atualizacao-status/atualizacao-status.module').then( m => m.AtualizacaoStatusPageModule)
  },
  {
    path: 'cadastro-tecnicos',
    loadChildren: () => import('./cadastro-tecnicos/cadastro-tecnicos.module').then( m => m.CadastroTecnicosPageModule)
  },
  {
    path: 'lista-tecnicos',
    loadChildren: () => import('./lista-tecnicos/lista-tecnicos.module').then( m => m.ListaTecnicosPageModule)
  },
  {
    path: 'resumo-chamados',
    loadChildren: () => import('./resumo-chamados/resumo-chamados.module').then( m => m.ResumoChamadosPageModule)
  },
  {
    path: 'sobre',
    loadChildren: () => import('./sobre/sobre.module').then( m => m.SobrePageModule)
  },
];

@NgModule({
  imports: [
    RouterModule.forRoot(routes, { preloadingStrategy: PreloadAllModules })
  ],
  exports: [RouterModule]
})
export class AppRoutingModule { }
