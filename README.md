# Projeto Tabela Hash Encadeada

Implementação de uma Tabela Hash Encadeada em JavaScript para armazenar informações de alunos de uma universidade.

## Características

- **Estrutura de Dados**: Tabela Hash com resolução de colisões por encadeamento (lista encadeada)
- **Dados do Aluno**: Matrícula (chave de busca), Nome e Idade
- **Função Hash**: `h(chave) = chave mod M`, onde `M = 11` (tamanho da tabela)
- **Resolução de Colisões**: Quando ocorre colisão, o novo aluno é inserido no **final** da lista encadeada

## Arquivos do Projeto

- **`TabelaHash.js`**: Implementação principal da classe TabelaHash
- **`menu.js`**: Menu interativo completo com todas as operações (RECOMENDADO)
- **`exemplo.js`**: Exemplo de uso da tabela hash (pode ser executado com Node.js)
- **`index.html`**: Interface web interativa para testar a tabela hash

## Como Usar

### Menu Interativo (Recomendado para uso completo)

Execute o menu interativo que implementa todas as funcionalidades solicitadas:

```bash
node menu.js
```

O menu oferece as seguintes opções:
1. **Inserir novo Aluno** - Solicita matrícula, nome e idade. Não permite matrículas duplicadas. Mostra o endereço calculado pela função hash antes da inserção.
2. **Buscar Aluno** - Busca por matrícula. Mostra o endereço calculado pela função hash antes da busca.
3. **Remover Aluno** - Remove por matrícula. Mostra o endereço calculado pela função hash antes da remoção.
4. **Exibir Tabela Hash** - Mostra a estrutura completa da tabela hash.
5. **Encerrar Sistema** - Encerra o programa.

**Características do Menu:**
- ✅ Validação de entrada (matrícula e idade devem ser números inteiros)
- ✅ Impede cadastro de matrículas duplicadas
- ✅ Mostra o cálculo do endereço pela função hash antes de cada operação (Inserir, Buscar, Remover)
- ✅ Interface amigável com mensagens claras de sucesso/erro

### No Navegador (Interface Web)

Você tem duas opções para usar a interface web:

#### Opção 1: Abrir diretamente (Mais Simples)
```bash
# No macOS/Linux:
open index.html

# Ou simplesmente navegue até a pasta e dê duplo clique no arquivo index.html
```

#### Opção 2: Usar servidor HTTP local (Recomendado)
```bash
# Usando o script criado:
./servidor.sh

# Ou manualmente com Python:
python3 -m http.server 8000
# Depois acesse: http://localhost:8000
```

Depois de abrir no navegador:
1. Use a interface para inserir, buscar e remover alunos
2. Visualize a estrutura da tabela hash em tempo real
3. Veja o cálculo do endereço pela função hash em cada operação

### Exemplo Simples

```bash
node exemplo.js
```

### Uso Programático

```javascript
// Criar uma nova tabela hash
const tabela = new TabelaHash();

// Inserir alunos
tabela.inserir(1001, 'João Silva', 20);
tabela.inserir(1002, 'Maria Santos', 22);
tabela.inserir(1012, 'Ana Costa', 19); // Colisão com 1001 (ambos mod 11 = 1)

// Buscar aluno
const aluno = tabela.buscar(1001);
if (aluno) {
    console.log(`Encontrado: ${aluno.nome}`);
}

// Remover aluno
tabela.remover(1001);

// Exibir tabela completa
tabela.exibir();

// Listar todos os alunos
const todos = tabela.listarTodos();
```

## Métodos Disponíveis

### `inserir(matricula, nome, idade)`
Insere um novo aluno na tabela hash. Retorna `true` se inserido com sucesso, `false` se a matrícula já existe.

### `buscar(matricula)`
Busca um aluno pela matrícula. Retorna o objeto `Aluno` se encontrado, ou `null` se não encontrado.

### `remover(matricula)`
Remove um aluno da tabela hash pela matrícula. Retorna `true` se removido com sucesso, `false` se não encontrado.

### `exibir()`
Exibe a estrutura completa da tabela hash no console (para debug/visualização).

### `listarTodos()`
Retorna um array com todos os alunos cadastrados na tabela.

### `hash(matricula)`
Calcula o índice na tabela hash usando a função `h(chave) = chave mod 11`.

## Exemplo de Colisão

Quando múltiplas matrículas geram o mesmo índice (colisão), elas são armazenadas em uma lista encadeada:

- Matrícula 1001 → `1001 mod 11 = 1`
- Matrícula 1012 → `1012 mod 11 = 1` (colisão!)

Ambas ficam na posição [1] da tabela, em uma lista encadeada: `1001 -> 1012`

## Observações Importantes

- Todas as matrículas devem ser **números inteiros**
- Durante a inserção, em caso de colisão, o novo aluno é inserido no **final** da lista encadeada
- A implementação é feita do zero, sem uso de bibliotecas prontas de Tabela Hash

## Estrutura Interna

A tabela hash é um array de tamanho 11, onde cada posição pode conter:
- `null` (posição vazia)
- Um ponteiro para o primeiro nó de uma lista encadeada de alunos

Cada nó (Aluno) contém:
- `matricula`: número inteiro (chave)
- `nome`: string
- `idade`: número inteiro
- `proximo`: ponteiro para o próximo nó na lista (ou `null` se for o último)

