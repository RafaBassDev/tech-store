
# Tech Store | Entregável 03

Projeto acadêmico desenvolvido para a disciplina de
Desenvolvimento de Interfaces e Dinâmicas Reativas,
do curso de Análise e Desenvolvimento de Sistemas
da Universidade CEUMA.

## Objetivo

Aplicar os conceitos de gerenciamento de estados,
interatividade, imutabilidade, manipulação de eventos
e validação de formulários utilizando React.

## Tecnologias utilizadas

- React
- TypeScript
- Vite
- CSS3
- ESLint
- Git e GitHub

## Funcionalidades

- Contador interativo com incremento, decremento e reset.
- Listagem dinâmica de produtos.
- Adição e remoção de produtos no carrinho.
- Controle da quantidade de cada produto.
- Cálculo automático do valor total.
- Limpeza do carrinho.
- Validação de formulário.
- Feedback visual de sucesso e erro.
- Interface responsiva.

## Conceitos aplicados

- Componentes funcionais.
- Hook useState.
- Renderização condicional.
- Manipulação de eventos.
- Formulários controlados.
- Métodos map, filter, find e reduce.
- Spread operator.
- Imutabilidade dos estados.

## Reflexão sobre imutabilidade

No React, a imutabilidade é importante para garantir
que as alterações de estado sejam identificadas
corretamente e que a interface seja atualizada
de maneira previsível.

Durante o desenvolvimento do carrinho, utilizei o
spread operator para criar novos arrays e objetos,
em vez de modificar diretamente os estados existentes.

Também utilizei os métodos map e filter para atualizar
quantidades e remover produtos, preservando os dados
originais.

Essa abordagem tornou o gerenciamento de estados mais
organizado, facilitando a manutenção do código e
reduzindo possíveis comportamentos inesperados.

## Como executar o projeto

Clone o repositório ou baixe os arquivos do projeto.

No terminal, execute:

    npm install

Em seguida:

    npm run dev

Acesse o endereço informado pelo Vite no terminal.

## Verificação de código

    npm run lint

## Build de produção

    npm run build

## Observação

O carrinho de compras é uma simulação acadêmica,
sem processamento real de pagamentos.

## Autor

Rafael Santos

Análise e Desenvolvimento de Sistemas — Universidade CEUMA

2026