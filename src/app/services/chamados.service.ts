import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class ChamadosService {

  // Array para armazenar os chamados
  chamados: any[] = [];

  // Array para armazenar os técnicos
  tecnicos: any[] = [];

  // Controle de IDs auto-incrementais
  private proximoIdChamado: number = 1;
  private proximoIdTecnico: number = 1;

  // Variável para armazenar o chamado selecionado para visualização de detalhes
  chamadoSelecionado: any = null;

  constructor() { }

  // ==================== MÉTODOS DE CHAMADOS ====================

  // Adiciona um novo chamado ao array
  adicionarChamado(chamado: any) {
    chamado.id = this.proximoIdChamado++;
    this.chamados.push(chamado);
  }

  // Retorna a lista de todos os chamados
  listarChamados() {
    return this.chamados;
  }

  // Busca um chamado pelo ID
  buscarChamadoPorId(id: number) {
    return this.chamados.find(c => c.id === id);
  }

  // Exclui um chamado pelo ID
  excluirChamado(id: number) {
    this.chamados = this.chamados.filter(c => c.id !== id);
  }

  // Atualiza o status e a observação de um chamado
  atualizarStatus(id: number, status: string, observacao: string) {
    const chamado = this.chamados.find(c => c.id === id);
    if (chamado) {
      chamado.status = status;
      chamado.observacao = observacao;
    }
  }

  // ==================== MÉTODOS DE TÉCNICOS ====================

  // Adiciona um novo técnico ao array
  adicionarTecnico(tecnico: any) {
    tecnico.id = this.proximoIdTecnico++;
    this.tecnicos.push(tecnico);
  }

  // Retorna a lista de todos os técnicos
  listarTecnicos() {
    return this.tecnicos;
  }

  // Exclui um técnico pelo ID
  excluirTecnico(id: number) {
    this.tecnicos = this.tecnicos.filter(t => t.id !== id);
  }

  // Retorna apenas os técnicos ativos (para seleção no cadastro de chamado)
  listarTecnicosAtivos() {
    return this.tecnicos.filter(t => t.situacao === 'Ativo');
  }

  // ==================== MÉTODOS DE RESUMO ====================

  // Conta chamados por status
  contarPorStatus(status: string): number {
    return this.chamados.filter(c => c.status === status).length;
  }

  // Conta chamados por prioridade
  contarPorPrioridade(prioridade: string): number {
    return this.chamados.filter(c => c.prioridade === prioridade).length;
  }

  // Retorna o total de chamados
  totalChamados(): number {
    return this.chamados.length;
  }
}
