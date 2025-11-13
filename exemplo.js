/**
 * Exemplo de uso da Tabela Hash Encadeada
 * Demonstra as operações básicas: inserção, busca e remoção
 */

// Importa a classe TabelaHash (se estiver usando Node.js)
// Se estiver usando no navegador, comente a linha abaixo
// const TabelaHash = require('./TabelaHash.js');

// Se estiver usando no navegador, descomente e ajuste o caminho:
// <script src="TabelaHash.js"></script>

// Cria uma nova tabela hash
const tabela = new TabelaHash();

console.log('=== EXEMPLO DE USO DA TABELA HASH ENCADEADA ===\n');

// Inserindo alunos
console.log('1. Inserindo alunos na tabela hash...\n');

tabela.inserir(1001, 'João Silva', 20);
tabela.inserir(1002, 'Maria Santos', 22);
tabela.inserir(1003, 'Pedro Oliveira', 21);
tabela.inserir(1012, 'Ana Costa', 19); // Colisão com 1001 (ambos mod 11 = 1)
tabela.inserir(1016, 'Carlos Souza', 23); // Colisão com 1005 (ambos mod 11 = 5)
tabela.inserir(1005, 'Julia Lima', 20);
tabela.inserir(1017, 'Lucas Pereira', 22); // Colisão com 1006 (ambos mod 11 = 6)
tabela.inserir(1006, 'Fernanda Rocha', 21);
tabela.inserir(1007, 'Rafael Alves', 19);

console.log('Alunos inseridos com sucesso!\n');

// Exibindo a tabela hash
console.log('2. Estado atual da tabela hash:');
tabela.exibir();

// Buscando alunos
console.log('3. Buscando alunos por matrícula...\n');

const aluno1 = tabela.buscar(1001);
if (aluno1) {
    console.log(`Aluno encontrado: Matrícula ${aluno1.matricula}, Nome: ${aluno1.nome}, Idade: ${aluno1.idade}`);
} else {
    console.log('Aluno não encontrado');
}

const aluno2 = tabela.buscar(1012);
if (aluno2) {
    console.log(`Aluno encontrado: Matrícula ${aluno2.matricula}, Nome: ${aluno2.nome}, Idade: ${aluno2.idade}`);
} else {
    console.log('Aluno não encontrado');
}

const aluno3 = tabela.buscar(9999);
if (aluno3) {
    console.log(`Aluno encontrado: Matrícula ${aluno3.matricula}, Nome: ${aluno3.nome}, Idade: ${aluno3.idade}`);
} else {
    console.log('Aluno com matrícula 9999 não encontrado');
}

console.log('\n');

// Tentando inserir matrícula duplicada
console.log('4. Tentando inserir matrícula duplicada...\n');
const resultado = tabela.inserir(1001, 'João Duplicado', 25);
if (!resultado) {
    console.log('Erro: Matrícula 1001 já existe na tabela!\n');
}

// Removendo um aluno
console.log('5. Removendo aluno com matrícula 1003...\n');
const removido = tabela.remover(1003);
if (removido) {
    console.log('Aluno removido com sucesso!\n');
} else {
    console.log('Aluno não encontrado para remoção\n');
}

// Exibindo a tabela após remoção
console.log('6. Estado da tabela após remoção:');
tabela.exibir();

// Listando todos os alunos
console.log('7. Listando todos os alunos cadastrados:\n');
const todosAlunos = tabela.listarTodos();
todosAlunos.forEach(aluno => {
    console.log(`Matrícula: ${aluno.matricula}, Nome: ${aluno.nome}, Idade: ${aluno.idade}`);
});

console.log('\n=== FIM DO EXEMPLO ===');

