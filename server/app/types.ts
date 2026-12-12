export interface Usuario {
    id?: number;
    nome: string;
    email: string;
    telefone: string;
    coordenada_x: number;
    coordenada_y: number;
    ativo?: boolean;
}

export type Ponto = Pick<Usuario, 'nome' | 'coordenada_x' | 'coordenada_y'>;

export interface Filtro {
    nome?: unknown;
    email?: unknown;
    telefone?: unknown;
}

export type Callback<T> = (err: Error | null, dados?: T) => void;

export class NaoEncontrado extends Error {}
