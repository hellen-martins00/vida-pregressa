export interface Concurso {
    id?: number;
    nome: string;
    descricao: string;
    data_inicio: Date;
    data_termino: Date;
    status: string;
    banca: string;
    data_alteracao?: Date;
  }
  