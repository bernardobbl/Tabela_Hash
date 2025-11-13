/**
 * Estrutura de dados: Tabela Hash Encadeada
 * Implementação para armazenar informações de alunos de uma universidade
 * 
 * Características:
 * - Matrícula (chave de busca), nome e idade
 * - Função hash: h(chave) = chave mod M, onde M = 11
 * - Resolução de colisões: encadeamento (lista encadeada)
 */

/**
 * Classe que representa um nó da lista encadeada (Aluno)
 */
class Aluno {
    constructor(matricula, nome, idade) {
        this.matricula = matricula; // Chave de busca
        this.nome = nome;
        this.idade = idade;
        this.proximo = null; // Ponteiro para o próximo nó na lista encadeada
    }
}

/**
 * Classe que representa a Tabela Hash Encadeada
 */
class TabelaHash {
    constructor() {
        this.M = 11; // Tamanho da tabela hash
        this.tabela = new Array(this.M); // Array de listas encadeadas
        
        // Inicializa todas as posições com null
        for (let i = 0; i < this.M; i++) {
            this.tabela[i] = null;
        }
    }

    /**
     * Função hash: h(chave) = chave mod M
     * @param {number} matricula - A matrícula do aluno (chave)
     * @returns {number} - O índice na tabela hash
     */
    hash(matricula) {
        if (typeof matricula !== 'number' || !Number.isInteger(matricula)) {
            throw new Error('A matrícula deve ser um número inteiro');
        }
        return matricula % this.M;
    }

    /**
     * Insere um novo aluno na tabela hash
     * Em caso de colisão, insere no final da lista encadeada
     * @param {number} matricula - Matrícula do aluno
     * @param {string} nome - Nome do aluno
     * @param {number} idade - Idade do aluno
     * @returns {boolean} - true se inserido com sucesso, false se a matrícula já existe
     */
    inserir(matricula, nome, idade) {
        // Validação dos dados
        if (typeof matricula !== 'number' || !Number.isInteger(matricula)) {
            throw new Error('A matrícula deve ser um número inteiro');
        }
        if (typeof nome !== 'string' || nome.trim() === '') {
            throw new Error('O nome deve ser uma string não vazia');
        }
        if (typeof idade !== 'number' || !Number.isInteger(idade) || idade < 0) {
            throw new Error('A idade deve ser um número inteiro não negativo');
        }

        // Verifica se a matrícula já existe
        if (this.buscar(matricula) !== null) {
            return false; // Matrícula já existe
        }

        const indice = this.hash(matricula);
        const novoAluno = new Aluno(matricula, nome, idade);

        // Se a posição está vazia, insere diretamente
        if (this.tabela[indice] === null) {
            this.tabela[indice] = novoAluno;
        } else {
            // Caso contrário, percorre a lista até o final e insere lá
            let atual = this.tabela[indice];
            while (atual.proximo !== null) {
                atual = atual.proximo;
            }
            atual.proximo = novoAluno;
        }

        return true;
    }

    /**
     * Busca um aluno pela matrícula
     * @param {number} matricula - Matrícula do aluno a ser buscado
     * @returns {Aluno|null} - O aluno encontrado ou null se não encontrado
     */
    buscar(matricula) {
        if (typeof matricula !== 'number' || !Number.isInteger(matricula)) {
            throw new Error('A matrícula deve ser um número inteiro');
        }

        const indice = this.hash(matricula);
        let atual = this.tabela[indice];

        // Percorre a lista encadeada procurando a matrícula
        while (atual !== null) {
            if (atual.matricula === matricula) {
                return atual;
            }
            atual = atual.proximo;
        }

        return null; // Não encontrado
    }

    /**
     * Remove um aluno da tabela hash pela matrícula
     * @param {number} matricula - Matrícula do aluno a ser removido
     * @returns {boolean} - true se removido com sucesso, false se não encontrado
     */
    remover(matricula) {
        if (typeof matricula !== 'number' || !Number.isInteger(matricula)) {
            throw new Error('A matrícula deve ser um número inteiro');
        }

        const indice = this.hash(matricula);
        let atual = this.tabela[indice];

        // Se a lista está vazia
        if (atual === null) {
            return false;
        }

        // Se o primeiro nó é o que queremos remover
        if (atual.matricula === matricula) {
            this.tabela[indice] = atual.proximo;
            return true;
        }

        // Procura o nó a ser removido
        while (atual.proximo !== null) {
            if (atual.proximo.matricula === matricula) {
                atual.proximo = atual.proximo.proximo;
                return true;
            }
            atual = atual.proximo;
        }

        return false; // Não encontrado
    }

    /**
     * Exibe a tabela hash completa (para visualização/debug)
     */
    exibir() {
        console.log('\n=== TABELA HASH ===');
        for (let i = 0; i < this.M; i++) {
            let resultado = `[${i}]: `;
            let atual = this.tabela[i];
            
            if (atual === null) {
                resultado += 'vazio';
            } else {
                let elementos = [];
                while (atual !== null) {
                    elementos.push(`(${atual.matricula}, ${atual.nome}, ${atual.idade})`);
                    atual = atual.proximo;
                }
                resultado += elementos.join(' -> ');
            }
            
            console.log(resultado);
        }
        console.log('==================\n');
    }

    /**
     * Retorna todas as informações dos alunos armazenados
     * @returns {Array} - Array com todos os alunos
     */
    listarTodos() {
        const alunos = [];
        for (let i = 0; i < this.M; i++) {
            let atual = this.tabela[i];
            while (atual !== null) {
                alunos.push({
                    matricula: atual.matricula,
                    nome: atual.nome,
                    idade: atual.idade
                });
                atual = atual.proximo;
            }
        }
        return alunos;
    }
}

// Exporta a classe para uso em outros arquivos
if (typeof module !== 'undefined' && module.exports) {
    module.exports = TabelaHash;
}

