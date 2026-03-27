## Atividade 2 - O Ingresso Inteligente

Projeto desenvolvido em Angular para a disciplina de *Interfaces Ricas* do curso de Análise e desenvolvimento de sistemas.

### Descrição da Atividade

Você está desenvolvendo a tela de checkout de um único ingresso VIP para a Angular Conf 2026. Sua missão é orquestrar a comunicação bidirecional e a captura de eventos de tela entre o componente da Página (Pai) e o componente do Card do Ingresso (Filho).

O Desafio:

    Capturar o que o usuário digita no teclado usando a variável nativa $event.
    Sincronizar a quantidade de ingressos selecionados entre o Filho e o Pai usando a API model().
    Emitir um alerta de ação do Filho para o Pai utilizando a função output().

---

#### Requisitos Técnicos:

**O Componente Filho (TicketItemComponent)**
  - O componente deve receber o nome do evento utilizando a função input.required`<string>`().
  - A quantidade de ingressos deve ser gerenciada pela função reativa model(), inicializada com o valor 
    - Crie dois botões ("+" e "-") que atualizam esse valor usando o método .update().
  - Crie um botão "Solicitar Cancelamento". Ao ser clicado, ele deve emitir um aviso para o componente pai através de um output().
  - Adicione um campo `<input>` para um Cupom de Desconto. Use o evento ao pressionar a tecla enter para disparar um método no TypeScript. Esse método deve receber o $event, extrair o valor digitado no HTML e exibir um alert() na tela dizendo "Buscando cupom: [VALOR]".

**O Componente Pai (CheckoutComponent)**

  - Importe o TicketItemComponent e declare-o em seu template.
  - Crie dois Signals: qtd = signal(1) e mensagemStatus = signal('Aguardando finalização...').
  - No HTML, chame a tag do seu componente filho. Ligue o Signal qtd à entrada do filho utilizando a sintaxe de associação bidirecional.
  - Utilize o Event Binding para escutar a emissão de cancelamento disparada pelo filho. Quando escutar esse evento, altere o valor de mensagemStatus para "O usuário solicitou o cancelamento da compra!".
  - Logo abaixo do componente filho, exiba o mensagemStatus() e calcule o valor total multiplicando a quantidade de ingressos por R$ 150.