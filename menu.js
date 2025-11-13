/**
 * Menu Interativo - Sistema de Tabela Hash
 * Implementa um menu com todas as operações solicitadas
 */

const readline = require('readline');
const TabelaHash = require('./TabelaHash.js');

// Cria interface para leitura de entrada
const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

// Cria uma instância da tabela hash
const tabela = new TabelaHash();

/**
 * Função auxiliar para fazer perguntas ao usuário
 */
function perguntar(questao) {
    return new Promise((resolve) => {
        rl.question(questao, (resposta) => {
            resolve(resposta);
        });
    });
}

/**
 * Exibe o menu principal
 */
function exibirMenu() {
    console.log('\n' + '='.repeat(50));
    console.log('        SISTEMA DE TABELA HASH - ALUNOS');
    console.log('='.repeat(50));
    console.log('1. Inserir novo Aluno');
    console.log('2. Buscar Aluno');
    console.log('3. Remover Aluno');
    console.log('4. Exibir Tabela Hash');
    console.log('5. Encerrar Sistema');
    console.log('='.repeat(50));
}

/**
 * Opção 1: Inserir novo Aluno
 */
async function inserirAluno() {
    console.log('\n--- INSERIR NOVO ALUNO ---\n');
    
    try {
        // Solicita matrícula
        const matriculaStr = await perguntar('Digite a matrícula do aluno (número inteiro): ');
        const matricula = parseInt(matriculaStr);
        
        if (isNaN(matricula) || !Number.isInteger(matricula)) {
            console.log('\n❌ Erro: A matrícula deve ser um número inteiro!');
            return;
        }
        
        // Computa o endereço usando a Função Hash ANTES da inserção
        const endereco = tabela.hash(matricula);
        console.log(`\n📍 Endereço calculado pela Função Hash: h(${matricula}) = ${matricula} mod 11 = ${endereco}`);
        
        // Verifica se a matrícula já existe
        const alunoExistente = tabela.buscar(matricula);
        if (alunoExistente !== null) {
            console.log(`\n❌ Erro: Já existe um aluno cadastrado com a matrícula ${matricula}!`);
            console.log(`   Aluno existente: ${alunoExistente.nome}, Idade: ${alunoExistente.idade}`);
            return;
        }
        
        // Solicita nome
        const nome = await perguntar('Digite o nome do aluno: ');
        if (!nome || nome.trim() === '') {
            console.log('\n❌ Erro: O nome não pode estar vazio!');
            return;
        }
        
        // Solicita idade
        const idadeStr = await perguntar('Digite a idade do aluno (número inteiro): ');
        const idade = parseInt(idadeStr);
        
        if (isNaN(idade) || !Number.isInteger(idade) || idade < 0) {
            console.log('\n❌ Erro: A idade deve ser um número inteiro não negativo!');
            return;
        }
        
        // Insere o aluno
        const resultado = tabela.inserir(matricula, nome.trim(), idade);
        
        if (resultado) {
            console.log('\n✅ Aluno inserido com sucesso!');
            console.log(`   Matrícula: ${matricula}`);
            console.log(`   Nome: ${nome.trim()}`);
            console.log(`   Idade: ${idade}`);
            console.log(`   Endereço na tabela: [${endereco}]`);
        } else {
            console.log('\n❌ Erro ao inserir aluno!');
        }
        
    } catch (error) {
        console.log(`\n❌ Erro: ${error.message}`);
    }
}

/**
 * Opção 2: Buscar Aluno
 */
async function buscarAluno() {
    console.log('\n--- BUSCAR ALUNO ---\n');
    
    try {
        // Solicita matrícula
        const matriculaStr = await perguntar('Digite a matrícula do aluno a ser buscado: ');
        const matricula = parseInt(matriculaStr);
        
        if (isNaN(matricula) || !Number.isInteger(matricula)) {
            console.log('\n❌ Erro: A matrícula deve ser um número inteiro!');
            return;
        }
        
        // Computa o endereço usando a Função Hash ANTES da busca
        const endereco = tabela.hash(matricula);
        console.log(`\n📍 Endereço calculado pela Função Hash: h(${matricula}) = ${matricula} mod 11 = ${endereco}`);
        
        // Busca o aluno
        const aluno = tabela.buscar(matricula);
        
        if (aluno !== null) {
            console.log('\n✅ Aluno encontrado!');
            console.log('   ' + '-'.repeat(40));
            console.log(`   Matrícula: ${aluno.matricula}`);
            console.log(`   Nome: ${aluno.nome}`);
            console.log(`   Idade: ${aluno.idade}`);
            console.log(`   Endereço na tabela: [${endereco}]`);
            console.log('   ' + '-'.repeat(40));
        } else {
            console.log(`\n❌ Aluno com matrícula ${matricula} não encontrado na tabela hash.`);
        }
        
    } catch (error) {
        console.log(`\n❌ Erro: ${error.message}`);
    }
}

/**
 * Opção 3: Remover Aluno
 */
async function removerAluno() {
    console.log('\n--- REMOVER ALUNO ---\n');
    
    try {
        // Solicita matrícula
        const matriculaStr = await perguntar('Digite a matrícula do aluno a ser removido: ');
        const matricula = parseInt(matriculaStr);
        
        if (isNaN(matricula) || !Number.isInteger(matricula)) {
            console.log('\n❌ Erro: A matrícula deve ser um número inteiro!');
            return;
        }
        
        // Computa o endereço usando a Função Hash ANTES da remoção
        const endereco = tabela.hash(matricula);
        console.log(`\n📍 Endereço calculado pela Função Hash: h(${matricula}) = ${matricula} mod 11 = ${endereco}`);
        
        // Busca o aluno antes de remover (para mostrar informações)
        const aluno = tabela.buscar(matricula);
        
        if (aluno === null) {
            console.log(`\n❌ Aluno com matrícula ${matricula} não encontrado na tabela hash.`);
            return;
        }
        
        // Confirma a remoção
        console.log(`\nAluno encontrado: ${aluno.nome} (Idade: ${aluno.idade})`);
        const confirmacao = await perguntar('Deseja realmente remover este aluno? (s/n): ');
        
        if (confirmacao.toLowerCase() !== 's' && confirmacao.toLowerCase() !== 'sim') {
            console.log('\n❌ Remoção cancelada pelo usuário.');
            return;
        }
        
        // Remove o aluno
        const resultado = tabela.remover(matricula);
        
        if (resultado) {
            console.log('\n✅ Aluno removido com sucesso!');
            console.log(`   Matrícula removida: ${matricula}`);
            console.log(`   Endereço na tabela: [${endereco}]`);
        } else {
            console.log('\n❌ Erro ao remover aluno!');
        }
        
    } catch (error) {
        console.log(`\n❌ Erro: ${error.message}`);
    }
}

/**
 * Opção 4: Exibir Tabela Hash
 */
function exibirTabela() {
    console.log('\n--- TABELA HASH COMPLETA ---\n');
    tabela.exibir();
    console.log('Total de alunos cadastrados: ' + tabela.listarTodos().length);
}

/**
 * Opção 5: Encerrar Sistema
 */
function encerrarSistema() {
    console.log('\n' + '='.repeat(50));
    console.log('        SISTEMA ENCERRADO');
    console.log('='.repeat(50));
    console.log('Obrigado por usar o Sistema de Tabela Hash!');
    console.log('='.repeat(50) + '\n');
    rl.close();
    process.exit(0);
}

/**
 * Processa a opção escolhida pelo usuário
 */
async function processarOpcao(opcao) {
    switch (opcao) {
        case '1':
            await inserirAluno();
            break;
        case '2':
            await buscarAluno();
            break;
        case '3':
            await removerAluno();
            break;
        case '4':
            exibirTabela();
            break;
        case '5':
            encerrarSistema();
            break;
        default:
            console.log('\n❌ Opção inválida! Por favor, escolha uma opção de 1 a 5.');
    }
}

/**
 * Função principal - Loop do menu
 */
async function main() {
    console.log('\n' + '='.repeat(50));
    console.log('   BEM-VINDO AO SISTEMA DE TABELA HASH');
    console.log('='.repeat(50));
    
    while (true) {
        exibirMenu();
        const opcao = await perguntar('\nEscolha uma opção (1-5): ');
        await processarOpcao(opcao.trim());
        
        // Pausa antes de mostrar o menu novamente
        if (opcao !== '5') {
            await perguntar('\nPressione ENTER para continuar...');
        }
    }
}

// Inicia o programa
main().catch((error) => {
    console.error('\n❌ Erro fatal:', error);
    rl.close();
    process.exit(1);
});

