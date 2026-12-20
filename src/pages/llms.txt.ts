import { company, services, serviceUrl, whatsapp } from '../business';

export function GET() {
  const lines = [
    '# GTech',
    '',
    '> Guilherme Tavares é engenheiro de software e fundador da GTech, em Goiânia, Goiás. Atende empresas e profissionais de todo o Brasil, de melhorias pontuais ao desenvolvimento e suporte de produtos completos.',
    '',
    '## Serviços',
    '',
    ...services.map(
      (s) => '- [' + s.title + '](' + new URL(serviceUrl(s.slug), company.url).href + ') — ' + s.copy,
    ),
    '',
    '## Projetos e contato',
    '',
    '- [Projetos e exemplos](' + company.url + '#projetos)',
    '- [Trajetória de Guilherme Tavares](' + company.url + 'sobre/)',
    '- [Pedir orçamento](' + company.url + '#contato)',
    '- [WhatsApp da GTech](' + whatsapp + ')',
    '- E-mail comercial de Guilherme — ' + company.email,
  ];
  return new Response(lines.join('\n') + '\n', {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
}
