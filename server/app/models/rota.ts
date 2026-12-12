import type { Ponto } from '../types';

const EMPRESA: Ponto = { nome: 'empresa', coordenada_x: 0, coordenada_y: 0 };

// distância euclidiana
const calcularDistancia = (a: Ponto, b: Ponto) =>
    Math.hypot(b.coordenada_x - a.coordenada_x, b.coordenada_y - a.coordenada_y);

// vizinho mais próximo: sai da empresa, visita todos e volta
export const calcular_melhor_rota = (usuarios: Ponto[]): Ponto[] => {
    const rota: Ponto[] = [];
    const pendentes = [...usuarios];
    let atual = EMPRESA;

    while (pendentes.length > 0) {
        let indice = 0;
        for (let i = 1; i < pendentes.length; i++) {
            if (calcularDistancia(atual, pendentes[i]) < calcularDistancia(atual, pendentes[indice])) {
                indice = i;
            }
        }
        [atual] = pendentes.splice(indice, 1);
        rota.push(atual);
    }

    return [...rota, EMPRESA];
};
