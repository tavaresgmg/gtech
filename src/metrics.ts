const posthogKey = 'phc_zKAGrFsWNsegBfZhVv5YR5CbQsRrze9jS7AMUDdgAP3o';
const googleId = import.meta.env.PUBLIC_GA_ID || 'G-SW9WYN24MH';
const preference = 'gtech:metricas:v1';
const banner = document.querySelector<HTMLElement>('#metrics')!;
const controls = document.querySelectorAll<HTMLButtonElement>('[data-preferences]');
const canonical = document.querySelector<HTMLLinkElement>('link[rel="canonical"]')?.href;
const live = location.hostname === 'gtechgo.com' && canonical === location.origin + location.pathname;
let allowed = false;
let stopPosthog: (() => void) | undefined;
let posthogEvent: ((name: string, props: Record<string, string>) => void) | undefined;

function gtag(..._args: unknown[]) {
  const w = window as Window & { dataLayer?: unknown[] };
  (w.dataLayer ??= []).push(arguments);
}

function start() {
  if (allowed || !live) return;
  allowed = true;
  const page = location.origin + location.pathname;
  const referrer = document.referrer ? new URL(document.referrer).origin : '';
  const query = new URLSearchParams(location.search);
  const campaign: Record<string, string> = {};
  for (const name of ['source', 'medium', 'campaign']) {
    const value = query.get('utm_' + name);
    if (value && /^[a-z0-9._-]{1,64}$/i.test(value)) campaign[name] = value;
  }
  // O Google pode ler a URL do navegador mesmo com page_location definido.
  // Conserve a seleção do formulário e âncoras internas, sem parâmetros livres.
  const safe = new URL(page);
  const service = query.get('servico');
  if (service && ['site', 'system', 'app', 'connect', 'edit'].includes(service))
    safe.searchParams.set('servico', service);
  if (document.getElementById(location.hash.slice(1))) safe.hash = location.hash;
  if (safe.href !== location.href) history.replaceState(history.state, '', safe);
  const external = referrer && referrer !== location.origin ? new URL(referrer).hostname : '';
  let source = campaign.source || external || 'direto';
  try {
    if (!campaign.source && referrer === location.origin)
      source = sessionStorage.getItem('gtech:origem') || 'interno';
    sessionStorage.setItem('gtech:origem', source);
  } catch {}
  const props = { origem: source, pagina: location.pathname };
  if (googleId) {
    gtag('consent', 'default', {
      analytics_storage: 'granted',
      ad_storage: 'denied',
      ad_user_data: 'denied',
      ad_personalization: 'denied',
    });
    const context = {
      page_location: page,
      page_referrer: referrer,
      ...(campaign.source && { campaign_source: campaign.source }),
      ...(campaign.medium && { campaign_medium: campaign.medium }),
      ...(campaign.campaign && { campaign_name: campaign.campaign }),
      ...props,
    };
    // A tag pode disparar uma visita automática assim que processa o comando js.
    gtag('set', { send_page_view: false, ...context });
    gtag('js', new Date());
    gtag('config', googleId, {
      allow_google_signals: false,
      allow_ad_personalization_signals: false,
      send_page_view: false,
      ...context,
    });
    gtag('event', 'page_view', context);
    const tag = document.createElement('script');
    tag.async = true;
    tag.src = 'https://www.googletagmanager.com/gtag/js?id=' + googleId;
    document.head.append(tag);
  }
  const queue: [string, Record<string, string>][] = [];
  posthogEvent = (name, details) => {
    if (queue.length < 20) queue.push([name, details]);
  };
  import('posthog-js')
    .then(({ default: ph }) => {
      if (!allowed) return;
      ph.init(posthogKey, {
        api_host: 'https://us.i.posthog.com',
        ui_host: 'https://us.posthog.com',
        persistence: 'localStorage',
        person_profiles: 'never',
        autocapture: {
          dom_event_allowlist: ['click'],
          element_allowlist: ['a', 'button'],
          css_selector_ignorelist: ['form', '#metrics', '[data-preferences]'],
          element_attribute_ignorelist: ['href', 'value'],
          capture_value_css_selector_allowlist: [],
          capture_copied_text: false,
        },
        mask_all_text: true,
        mask_all_element_attributes: true,
        rageclick: false,
        capture_dead_clicks: false,
        capture_pageview: false,
        capture_pageleave: true,
        capture_heatmaps: true,
        capture_performance: false,
        disable_session_recording: true,
        disable_surveys: true,
        advanced_disable_feature_flags: true,
        disable_external_dependency_loading: true,
        save_campaign_params: false,
        save_referrer: false,
        mask_personal_data_properties: true,
        disable_capture_url_hashes: true,
        get_current_url: () => page,
        before_send: (event) => {
          if (!event || !allowed) return null;
          const p = event.properties;
          // O destino do WhatsApp pode conter uma mensagem pronta.
          delete p.$external_click_url;
          p.$current_url = page;
          p.$referrer = referrer;
          p.$referring_domain = referrer ? new URL(referrer).hostname : '$direct';
          for (const key of Object.keys(p)) {
            if (typeof p[key] === 'string' && /^https?:/.test(p[key]))
              p[key] = p[key].split(/[?#]/)[0];
          }
          if (p.$heatmap_data) p.$heatmap_data = { [page]: Object.values(p.$heatmap_data).flat() };
          return event;
        },
      });
      ph.register(props);
      ph.capture(
        '$pageview',
        Object.fromEntries(Object.entries(campaign).map(([k, v]) => ['utm_' + k, v])),
      );
      posthogEvent = (name, details) => ph.capture(name, details);
      for (const [name, details] of queue) posthogEvent(name, details);
      stopPosthog = () => ph.opt_out_capturing();
    })
    .catch(() => {
      /* Bloqueadores de métricas não interferem no contato. */
    });
}

function track(name: string, details: Record<string, string> = {}) {
  if (!allowed) return;
  if (googleId) gtag('event', name, details);
  posthogEvent?.(name, details);
}
document.addEventListener('click', (e) => {
  const link = e.target instanceof Element && e.target.closest('a');
  if (!link) return;
  if (link.hostname === 'wa.me')
    track('whatsapp_click', { posicao: link.closest('header') ? 'menu' : 'pagina' });
  else if (link.protocol === 'mailto:') track('email_click');
  else if (link.hash === '#contato') track('orcamento_click');
  else if (link.hostname === 'www.linkedin.com') track('linkedin_click');
});
document.querySelector('form[data-greeting]')?.addEventListener('submit', () => {
  const service = document.querySelector<HTMLSelectElement>('#topic')?.value;
  track('whatsapp_click', { posicao: 'formulario', servico: service || 'a_definir' });
});

function stop() {
  allowed = false;
  if (googleId) {
    Reflect.set(window, 'ga-disable-' + googleId, true);
    gtag('consent', 'update', { analytics_storage: 'denied' });
  }
  stopPosthog?.();
  for (const cookie of document.cookie.split(';')) {
    const name = cookie.split('=')[0].trim();
    if (name === '_ga' || name.startsWith('_ga_')) {
      for (const domain of ['', '; Domain=gtechgo.com'])
        document.cookie = name + '=;Max-Age=0;Path=/' + domain;
    }
  }
  try {
    sessionStorage.removeItem('gtech:origem');
    for (const store of [localStorage, sessionStorage]) {
      for (const key of Object.keys(store)) if (key.includes(posthogKey)) store.removeItem(key);
    }
  } catch {}
  location.reload();
}

let choice: string | null = null;
try {
  choice = localStorage.getItem(preference);
} catch {}
if (choice === 'yes') start();
else if (choice !== 'no' && location.pathname !== '/privacidade/') banner.hidden = false;
for (const button of controls) {
  button.hidden = false;
  button.addEventListener('click', () => {
    banner.hidden = false;
    banner.querySelector('button')?.focus({ preventScroll: true });
  });
}
banner.querySelectorAll<HTMLButtonElement>('[data-choice]').forEach((button) => {
  button.addEventListener('click', () => {
    banner.hidden = true;
    choice = button.dataset.choice!;
    try {
      localStorage.setItem(preference, choice);
    } catch {}
    if (choice === 'yes') start();
    else if (allowed) stop();
  });
});
window.addEventListener('storage', (event) => {
  if (event.key === preference && event.newValue !== 'yes' && allowed) stop();
});
