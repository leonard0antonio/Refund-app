### 🌟 Introdução

* **Nome do Projeto:** Refund 🧾
* **Evento ou Contexto:** Desenvolvido como parte dos desafios práticos da formação da **Rocketseat**, focado no gerenciamento de fluxos de dados e manipulação intensiva do DOM.
* **Objetivo Principal:** Criar um sistema de controle de reembolsos que permite ao usuário cadastrar despesas, categorizá-las e acompanhar o total de gastos de forma organizada.
* **Detalhes Relevantes:** O projeto simula uma ferramenta de uso corporativo ou pessoal para prestação de contas, sendo um excelente exercício para trabalhar com a criação dinâmica de elementos e cálculos matemáticos em tempo real no navegador.

---

### 🚀 Principais Funcionalidades

O projeto funciona como um dashboard de despesas interativo:

1.  **Cadastro de Despesa:** O usuário insere o nome da despesa, seleciona a categoria (como Hospedagem, Transporte ou Alimentação) e o valor.
2.  **Lista Dinâmica:** Cada nova despesa é adicionada instantaneamente a uma lista visual, incluindo um ícone correspondente à categoria escolhida.
3.  **Contador e Totalizador:** A interface exibe o número total de despesas cadastradas e soma automaticamente os valores, atualizando o montante total exibido no rodapé.
4.  **Remoção de Itens:** É possível excluir despesas individualmente da lista, o que dispara a atualização automática dos contadores e do valor total.
5.  **Formatação Automática:** O sistema aplica máscaras monetárias para que o usuário veja os valores formatados no padrão de moeda local enquanto interage.

---

### 🛠️ Tecnologias Utilizadas

* **HTML5:** Estrutura semântica para o formulário de entrada e a tabela de listagem de reembolsos. 🏗️
* **CSS3:** Design focado em dashboards profissionais, utilizando ícones e estilos para diferenciar as categorias de gastos. 🎨
* **JavaScript (Vanilla):** Lógica principal para captura de dados, criação de novos elementos HTML via código e gerenciamento do estado da lista. 🧠
* **Lucide Icons / Ícones Customizados:** Utilizados para identificar visualmente cada tipo de despesa na lista. 🖼️

---

### 📸 Aparência do Projeto

![Demo da aplicação](demo.png)


### 📚 Lições Aprendidas

O desenvolvimento deste projeto consolidou habilidades importantes:
* **CRUD em Memória:** Entendimento de como criar, ler e deletar itens de uma lista sem a necessidade imediata de um banco de dados externo.
* **Propagação de Eventos:** Gerenciamento de cliques em botões de remoção que são criados dinamicamente via JavaScript.
* **Lógica de Acumuladores:** Uso de métodos para percorrer arrays ou elementos da lista e realizar somas complexas de valores monetários.
* **UX/UI Interativa:** A importância de fornecer feedback imediato (atualização de totais) para cada ação do usuário.


### 🏁 Conclusão

O projeto **Refund** é uma aplicação prática que demonstra o poder do JavaScript puro para criar ferramentas de produtividade robustas. O desafio de manter a interface em sincronia com os dados inseridos foi superado com sucesso, resultando em uma aplicação fluida que reflete um fluxo de trabalho real de gestão financeira. ✨
