export const company = {
  name: 'GT Tecnologia e Serviços Ltda',
  cnpj: '46.112.388/0001-13',
  founded: '2022-04-22',
  street: 'Av. Portugal, 1148, Ed. Orion Business, sala C 2501/322, Setor Marista',
  city: 'Goiânia',
  state: 'GO',
  zip: '74150-030',
  linkedin: 'https://www.linkedin.com/in/tavaresgmg/',
  registry: 'https://solucoes.receita.fazenda.gov.br/servicos/cnpjreva/cnpjreva_solicitacao.asp',
  phone: '5562984610130',
  email: 'tavaresgmg@gmail.com',
  url: 'https://gtechgo.com/',
};
export const whatsapp = 'https://wa.me/' + company.phone;
export const phoneLabel = company.phone.replace(/^55(\d\d)(\d{5})(\d{4})$/, '($1) $2-$3');
export const devfest = 'https://github.com/tavaresgmg/devfest-cerrado-2026';
export const services = [
  {
    id: 'system',
    slug: 'sistemas-sob-medida',
    name: 'Sistemas sob medida',
    title: 'Desenvolvimento de sistemas sob medida',
    copy: 'Organize pedidos, estoque e atendimento em um só lugar.',
    intro:
      'Quando um pedido passa por vendas, estoque e financeiro, fica difícil acompanhar tudo em planilhas. Um sistema web pode reunir as etapas e mostrar quem precisa agir.',
    example: 'Do orçamento à entrega',
    flow: [
      [
        'Vendas',
        'O vendedor monta o orçamento e registra as condições aprovadas. Uma alteração de preço acima do limite vai para o gestor.',
      ],
      [
        'Operação',
        'Com a aprovação, o sistema reserva os itens disponíveis e separa os pedidos que dependem de reposição.',
      ],
      [
        'Gestão',
        'O painel mostra o que está parado, quem é responsável e há quanto tempo o pedido espera. Cada alteração fica no histórico.',
      ],
    ],
    question: 'Dá para aproveitar as planilhas que usamos?',
    answer:
      'Sim. Primeiro mapeamos as colunas, os dados duplicados e as fórmulas importantes. A migração pode começar com um lote de teste para a equipe conferir os totais antes da virada.',
    prompt: 'Quais setores participam de um pedido e onde ele costuma parar?',
    proof: 'Ver o caso do DevFest Cerrado',
    target: '/#devfest',
  },
  {
    id: 'app',
    slug: 'desenvolvimento-de-aplicativos',
    name: 'Aplicativos personalizados',
    title: 'Desenvolvimento de aplicativos para Android e iOS',
    copy: 'Crie um aplicativo para clientes, parceiros ou sua equipe.',
    intro:
      'Seu aplicativo pode ter perfis diferentes, agenda, reservas, pagamentos ou chat. A primeira versão começa pela tarefa que faz alguém voltar a usar o produto.',
    example: 'Como funciona uma reserva',
    flow: [
      [
        'Escolher',
        'O cliente encontra o serviço, filtra os horários e escolhe uma vaga. A equipe define as regras de disponibilidade.',
      ],
      [
        'Confirmar',
        'Antes de concluir, o servidor confere a vaga para evitar duas reservas no mesmo horário. O cliente recebe a confirmação.',
      ],
      [
        'Administrar',
        'A equipe acompanha a agenda, trata cancelamentos e libera horários para a lista de espera em um painel web.',
      ],
    ],
    question: 'Preciso começar pelas duas lojas?',
    answer:
      'Depende do seu público. Podemos validar o fluxo com um protótipo, uma versão web ou um grupo de teste. Se o projeto incluir publicação, combinamos as contas das lojas, os materiais e o acompanhamento da análise.',
    prompt: 'Quem vai usar o aplicativo e o que essa pessoa precisa conseguir fazer primeiro?',
    proof: 'Conhecer o aplicativo Viajadoras',
    target: 'https://viajadoras.com/',
  },
  {
    id: 'site',
    slug: 'criacao-de-sites',
    name: 'Criação de sites',
    title: 'Criação de sites profissionais e cardápios digitais',
    copy: 'Mostre seus serviços e receba pedidos pelo WhatsApp.',
    intro:
      'Quem chega pelo celular precisa entender o que você oferece, tirar uma dúvida e dar o próximo passo. Para um restaurante, isso pode começar no cardápio. Para uma empresa de serviços, em um orçamento.',
    example: 'Do Google ao WhatsApp',
    flow: [
      [
        'Encontrar',
        'Cada serviço tem um endereço próprio, título e descrição que ajudam o visitante a decidir se a página responde à sua busca.',
      ],
      [
        'Escolher',
        'O cliente consulta os detalhes e escolhe opções. Um cardápio pode calcular adicionais, tamanhos e o valor da entrega.',
      ],
      [
        'Conversar',
        'Uma mensagem pronta leva o pedido ou o serviço escolhido até o WhatsApp. O visitante revisa o texto antes de enviar.',
      ],
    ],
    question: 'Posso manter meu domínio e meu e-mail?',
    answer:
      'Em geral, sim. Antes da troca, verificamos os endereços que já recebem visitas e os registros usados pelo e-mail. Planejamos os redirecionamentos para preservar os links que você já divulga.',
    prompt: 'Qual serviço quer divulgar e que ação o visitante deve conseguir concluir?',
    proof: 'Testar os dois cardápios',
    target: '#exemplos',
  },
  {
    id: 'connect',
    slug: 'automacao-e-integracao-de-sistemas',
    name: 'Automações e integrações',
    title: 'Automação de processos e integração de sistemas',
    copy: 'Conecte ferramentas e reduza o trabalho manual.',
    intro:
      'Pedidos da loja virtual, contatos do WhatsApp e registros do financeiro podem seguir o mesmo fluxo. O primeiro passo é verificar quais ferramentas permitem a troca de dados.',
    example: 'Um pedido que entra só uma vez',
    flow: [
      [
        'Receber',
        'A loja avisa que o pagamento foi aprovado. A integração verifica o número do pedido e identifica se o aviso já chegou antes.',
      ],
      [
        'Registrar',
        'Os dados seguem para o sistema de gestão. Se ele estiver indisponível, o pedido aguarda uma nova tentativa.',
      ],
      [
        'Conferir',
        'A equipe vê os pedidos concluídos e os que precisam de revisão. Assim consegue corrigir uma divergência sem refazer o lote inteiro.',
      ],
    ],
    question: 'E se uma ferramenta não tiver integração pronta?',
    answer:
      'Verifico se há uma API oficial, importação de arquivos ou exportação agendada. Se ainda for necessária uma etapa manual, ela fica explícita na proposta.',
    prompt: 'Quais ferramentas você usa e que informação passa manualmente de uma para a outra?',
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
      'Se o sistema já funciona e falta uma integração, um relatório ou a correção de uma falha, podemos definir uma entrega só para essa necessidade.',
    example: 'Quando um relatório não fecha',
    flow: [
      [
        'Reproduzir',
        'Com um exemplo sem dados sensíveis, comparamos o total esperado com o que aparece no sistema e identificamos quando a diferença surge.',
      ],
      [
        'Corrigir',
        'Isolamos a causa, ajustamos a regra e testamos outros cenários, como estornos, descontos e viradas de mês.',
      ],
      [
        'Validar',
        'Você confere a versão de teste com a equipe. Combinamos a publicação e a conferência dos primeiros resultados.',
      ],
    ],
    question: 'Você trabalha com código feito por outra empresa?',
    answer:
      'Sim, depois de avaliar a tecnologia, as permissões e a documentação disponível. Se o diagnóstico precisar de uma etapa própria, combinamos o trabalho e o custo antes de começar.',
    prompt: 'O que acontece hoje, qual era o resultado esperado e desde quando o problema aparece?',
    proof: 'Ver as etapas de entrega e suporte',
    target: '/#processo',
  },
] as const;
export const serviceUrl = (slug: string) => '/servicos/' + slug + '/';
