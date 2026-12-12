export interface Usuario {
  id: number;
  nome: string;
  email: string;
  telefone: string;
  coordenada_x: number;
  coordenada_y: number;
}

// os campos numéricos ficam como texto enquanto são digitados
export interface UsuarioForm {
  id?: number | null;
  nome: string;
  email: string;
  telefone: string;
  coordenada_x: number | string;
  coordenada_y: number | string;
}

export type Ponto = Pick<Usuario, 'nome' | 'coordenada_x' | 'coordenada_y'>;
