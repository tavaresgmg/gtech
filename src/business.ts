export const company = {
  name: 'GT Tecnologia e Serviços Ltda',
  cnpj: '46.112.388/0001-13',
  founded: '2022-04-22',
  street: 'Av. Portugal, 1148, Ed. Orion Business, sala C 2501/322, Setor Marista',
  city: 'Goiânia',
  state: 'GO',
  zip: '74150-030',
  linkedin: 'https://www.linkedin.com/in/tavaresgmg/',
  phone: '5562984610130',
  email: 'tavaresgmg@gmail.com',
  url: 'https://gtechgo.com/',
};
export const greeting = 'Oi, Guilherme! Vi o site da GTech e queria conversar sobre um projeto.';
export const whatsapp = 'https://wa.me/' + company.phone;
export const phoneLabel = company.phone.replace(/^55(\d\d)(\d{5})(\d{4})$/, '($1) $2-$3');
export const devfest = 'https://github.com/tavaresgmg/devfest-cerrado-2026';
export const services = [
  {
    id: 'system',
    slug: 'sistemas-sob-medida',
    name: 'Sistemas sob medida',
    title: 'Desenvolvimento de sistemas sob medida',
    copy: 'Troque planilhas dispersas por um controle de pedidos e estoque.',
    intro:
      'Vendas promete um prazo e só depois descobre que falta estoque? Desenvolvo sistemas de gestão que mostram a cada equipe o que falta para entregar um pedido.',
    example: 'Um pedido, da cotação à entrega',
    flow: [
      [
        'Orçamento',
        'O vendedor consulta o estoque antes de combinar a entrega. Quando o desconto passa do limite, o gerente recebe uma solicitação de aprovação.',
      ],
      [
        'Separação',
        'Com o pedido aprovado, o sistema reserva os itens disponíveis. Se faltar uma peça, a equipe de compras vê qual pedido depende dela.',
      ],
      [
        'Expedição',
        'Quem despacha registra a saída. Na próxima ligação do cliente, o atendimento consulta o histórico e informa o que já saiu e o que ficou pendente.',
      ],
    ],
    faq: [
      [
        'Quando vale trocar o Excel por um sistema?',
        'Se uma pessoa atualiza a planilha e todos conseguem trabalhar com ela, talvez baste melhorar as fórmulas. Um sistema começa a fazer sentido quando várias pessoas alteram o mesmo pedido, precisam de permissões diferentes ou gastam tempo descobrindo qual versão está certa.',
      ],
      [
        'Já tenho um sistema de gestão. Preciso trocar tudo?',
        'Podemos manter o sistema atual e criar só a parte que falta, como um portal para representantes ou um painel que reúna várias filiais. Antes da proposta, verifico como o sistema permite consultar e atualizar os dados.',
      ],
      [
        'Como levar os dados das planilhas para o sistema novo?',
        'Primeiro identificamos as colunas, fórmulas e regras importantes. Depois importamos uma amostra e comparamos saldos, pedidos em aberto e totais. A equipe confere o resultado antes de combinarmos a migração completa.',
      ],
    ],
    prompt: 'Qual tarefa você quer tirar da planilha?',
    hint: 'Conte quem atualiza os dados e o que costuma dar errado. Para começar, um exemplo fictício já ajuda.',
    proof: 'Ver o sistema de reservas do DevFest',
    target: '/#devfest',
  },
  {
    id: 'app',
    slug: 'desenvolvimento-de-aplicativos',
    name: 'Aplicativos personalizados',
    title: 'Desenvolvimento de aplicativos para Android e iOS',
    copy: 'Leve agendamentos, reservas ou tarefas de campo para o celular.',
    intro:
      'Quer criar um aplicativo para seus clientes ou sua equipe? Ajudo a escolher o que entra na primeira versão, do agendamento de aulas ao registro de visitas em campo.',
    example: 'Como um aluno reserva uma aula',
    flow: [
      [
        'Escolha do horário',
        'O aluno abre o app, escolhe a unidade e vê as turmas com vagas. A academia define os horários e o limite de pessoas em cada sala.',
      ],
      [
        'Última vaga',
        'Se duas pessoas pedirem a última vaga ao mesmo tempo, o sistema confirma uma reserva e oferece à outra pessoa a opção de entrar na fila.',
      ],
      [
        'Cancelamento',
        'Quando alguém desiste, o próximo da fila recebe um aviso. A recepção acompanha as confirmações pelo painel da academia.',
      ],
    ],
    faq: [
      [
        'Preciso de um aplicativo ou de um site que funcione no celular?',
        'Para consultar preços ou pedir um orçamento de vez em quando, abrir um link pode ser suficiente. Se o cliente volta toda semana, precisa receber avisos ou trabalhar sem internet, vale avaliar um aplicativo.',
      ],
      [
        'Quanto custa criar um aplicativo do zero?',
        'O orçamento depende das tarefas de cada pessoa e dos sistemas que o app precisa consultar. Uma agenda simples é diferente de uma agenda com pagamento, cancelamento e repasse para vários profissionais. Podemos separar o essencial para o lançamento das melhorias seguintes.',
      ],
      [
        'Como funciona a publicação na Google Play e na App Store?',
        'Se a publicação fizer parte do projeto, definimos quem administra as contas, preparamos as versões de teste e reunimos os textos, imagens e informações solicitadas. Cada loja analisa o aplicativo antes de liberá-lo.',
      ],
    ],
    prompt: 'O que alguém deve conseguir fazer no seu app?',
    hint: 'Descreva uma situação de uso. Pode ser tão simples quanto reservar uma aula e receber um lembrete.',
    proof: 'Conhecer o aplicativo Viajadoras',
    target: 'https://viajadoras.com/',
  },
  {
    id: 'site',
    slug: 'criacao-de-sites',
    name: 'Criação de sites',
    title: 'Criação de sites profissionais e cardápios digitais',
    copy: 'Apresente seus serviços e receba pedidos pelo WhatsApp.',
    intro:
      'Crio sites para empresas e profissionais autônomos. Pelo celular, o visitante pode conhecer seus serviços, pedir um orçamento ou montar um pedido pelo WhatsApp.',
    example: 'Do primeiro clique ao orçamento',
    flow: [
      [
        'Serviço e região',
        'Quem procura instalação de ar-condicionado encontra uma página com os tipos de aparelho atendidos, as cidades cobertas e o que está incluído na instalação.',
      ],
      [
        'Detalhes do pedido',
        'O visitante escolhe o tipo de aparelho e informa quantos ambientes precisa climatizar. Se ainda não souber a potência ideal, pode pedir orientação.',
      ],
      [
        'Contato no WhatsApp',
        'O site organiza as escolhas em uma mensagem. O visitante confere e envia. O instalador recebe os detalhes para avaliar se precisa marcar uma visita.',
      ],
    ],
    faq: [
      [
        'Já tenho Instagram. Para que serve um site?',
        'Um site reúne em um endereço seu portfólio, os serviços, as regiões atendidas e as respostas que você costuma repetir pelo WhatsApp. Você pode divulgar o link na bio, em anúncios e em propostas comerciais.',
      ],
      [
        'Quanto custa fazer um site para minha empresa?',
        'Uma página para divulgar um serviço e captar orçamentos costuma exigir menos trabalho que um catálogo com filtros ou um cardápio com adicionais. Para estimar, verifico quantas páginas são necessárias, quais fotos e textos você já tem e quem vai atualizar o conteúdo.',
      ],
      [
        'O site pode aparecer no Google?',
        'Organizo as páginas com títulos claros, textos sobre o que você oferece e links entre serviços relacionados. O Google decide quais páginas exibir e em que posição. Depois da publicação, o Search Console ajuda a identificar as buscas que geram visitas.',
      ],
      [
        'Posso manter meu domínio e o e-mail da empresa?',
        'Em geral, sim. Antes de trocar o site, verifico os endereços que já recebem visitas e os registros do domínio usados pelo e-mail. Se alguma página mudar de endereço, planejamos o redirecionamento.',
      ],
    ],
    prompt: 'O que você gostaria de receber pelo site?',
    hint: 'Conte o que sua empresa vende e se quer receber pedidos, agendamentos ou solicitações de orçamento.',
    proof: 'Testar os dois cardápios',
    target: '#exemplos',
  },
  {
    id: 'connect',
    slug: 'automacao-e-integracao-de-sistemas',
    name: 'Automações e integrações',
    title: 'Automação de processos e integração de sistemas',
    copy: 'Faça os dados circularem entre a loja, o financeiro e o estoque.',
    intro:
      'Sua equipe copia pedidos da loja virtual para o sistema de gestão? Desenvolvo integrações para registrar vendas, atualizar estoque e sinalizar divergências.',
    example: 'Uma venda sem digitar o pedido duas vezes',
    flow: [
      [
        'Pagamento aprovado',
        'A loja avisa que o pagamento foi confirmado. A integração consulta o número do pedido para evitar que o mesmo aviso gere duas vendas.',
      ],
      [
        'Estoque atualizado',
        'O sistema de gestão registra a venda e atualiza o estoque. Se ele estiver fora do ar, a integração guarda o pedido para tentar de novo.',
      ],
      [
        'Pendências visíveis',
        'Se o código de um produto estiver errado, o responsável recebe um aviso. Ele pode corrigir o cadastro e reenviar só aquele pedido.',
      ],
    ],
    faq: [
      [
        'Como saber se dois sistemas podem ser integrados?',
        'Começo pelos nomes das ferramentas, pelo plano contratado e pela informação que precisa passar de uma para a outra. Verifico se existe uma conexão pronta ou uma API, que é o canal oferecido pelo fornecedor para a troca de dados.',
      ],
      [
        'Dá para automatizar uma rotina que usa planilhas?',
        'Sim, se for possível ler e atualizar os dados com segurança. Por exemplo, um processo diário pode comparar o arquivo de recebimentos do banco com as vendas e separar os valores que precisam de conferência.',
      ],
      [
        'E se uma das ferramentas não tiver API?',
        'Verifico se ela permite importar e exportar arquivos, como uma planilha de pedidos. Em alguns casos, uma atualização diária atende à necessidade. Se a equipe precisar de estoque em tempo real, avaliamos outro caminho antes de fechar a proposta.',
      ],
    ],
    prompt: 'Onde sua equipe digita a mesma informação duas vezes?',
    hint: 'Diga quais ferramentas vocês usam, que dado precisa passar de uma para a outra e com que frequência.',
    proof: 'Ver a simulação do PixNoZap',
    target: '/#pixnozap',
  },
  {
    id: 'edit',
    slug: 'manutencao-de-software',
    name: 'Projetos pontuais',
    title: 'Manutenção de software e melhorias em sistemas existentes',
    copy: 'Corrija uma falha ou adicione uma função ao sistema atual.',
    intro:
      'Seu sistema parou de emitir um relatório ou precisa de uma função nova? Avalio o código existente e proponho uma entrega pontual com critérios de teste.',
    example: 'O relatório de vendas não bate com o caixa',
    flow: [
      [
        'Localizar a diferença',
        'Com uma venda de exemplo, comparo os valores do pedido, do pagamento e do relatório. A diferença aparece quando há um estorno no dia seguinte.',
      ],
      [
        'Ajustar a regra',
        'A equipe confirma em qual data o estorno deve aparecer. Ajusto o cálculo e testo vendas com desconto, devoluções parciais e viradas de mês.',
      ],
      [
        'Conferir o fechamento',
        'O financeiro valida um período já encerrado na versão de teste. Combinamos a publicação e conferimos o primeiro fechamento após a mudança.',
      ],
    ],
    faq: [
      [
        'Você consegue dar manutenção em um sistema feito por outra empresa?',
        'Posso avaliar o projeto se você tiver autorização para fazer alterações. Verifico a tecnologia, a documentação e o acesso ao código. Se o sistema pertencer a um fornecedor que restringe mudanças, podemos investigar as configurações e integrações disponíveis.',
      ],
      [
        'Posso contratar uma correção sem mensalidade?',
        'Sim. Podemos combinar uma entrega específica e definir como conferir se ela resolveu o problema. Se for preciso investigar a causa antes de estimar a correção, combinamos o custo dessa análise primeiro.',
      ],
      [
        'Preciso parar o sistema para fazer a atualização?',
        'Depende da mudança. Avalio se é possível testar em uma cópia e publicar sem interromper o uso. Se for necessária uma pausa, combinamos o horário, o plano de retorno à versão anterior e quem vai validar o resultado.',
      ],
    ],
    prompt: 'O que deveria acontecer e o que acontece hoje?',
    hint: 'Descreva o passo em que o problema aparece. Evite enviar senhas, documentos ou dados de clientes.',
    proof: 'Ver as etapas de entrega e suporte',
    target: '/#processo',
  },
] as const;
export const serviceUrl = (slug: string) => '/servicos/' + slug + '/';
