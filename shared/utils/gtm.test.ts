import { getLinkEvent, trackEvent } from './gtm';

function createLink(html: string) {
  document.body.innerHTML = html;

  return document.querySelector('a') as HTMLAnchorElement;
}

describe('getLinkEvent', () => {
  it.each([
    ['tel:+5511955905953', { contact_method: 'phone', event: 'contact_click' }],
    [
      'mailto:dev@isabelamribeiro.com.br',
      { contact_method: 'email', event: 'contact_click' },
    ],
    ['/cv.pdf', { event: 'cv_download' }],
    ['/contato', { event: 'cta_contact' }],
    [
      'https://linkedin.com/in/isabela-maria-ribeiro',
      { event: 'social_click', social_network: 'linkedin' },
    ],
    [
      'https://github.com/disabela-maria20',
      { event: 'social_click', social_network: 'github' },
    ],
  ])('deve identificar o link %s', (href, expected) => {
    const link = createLink(
      `<section data-track-location="home_hero"><a href="${href}">Link</a></section>`,
    );

    expect(getLinkEvent(link)).toEqual({
      ...expected,
      link_location: 'home_hero',
    });
  });

  it('deve identificar o clique em um projeto', () => {
    const link = createLink(
      '<a data-track-location="projects_gallery" data-track-project="Vibezz" href="https://vibezz.com/">Vibezz</a>',
    );

    expect(getLinkEvent(link)).toEqual({
      event: 'project_click',
      link_location: 'projects_gallery',
      project_name: 'Vibezz',
    });
  });

  it('deve tratar o link de contato do menu como menu_click', () => {
    const link = createLink(
      '<a data-track-menu="Contato" href="/contato">Contato</a>',
    );

    expect(getLinkEvent(link)).toEqual({
      event: 'menu_click',
      menu_item: 'Contato',
    });
  });

  it('deve ignorar links que não são rastreados', () => {
    expect(getLinkEvent(createLink('<a href="/sobre">Sobre</a>'))).toBeNull();
  });
});

describe('trackEvent', () => {
  it('deve criar o dataLayer e adicionar o evento', () => {
    window.dataLayer = undefined;

    trackEvent({ event: 'skill_open', skill_name: 'Front-End' });

    expect(window.dataLayer).toEqual([
      { event: 'skill_open', skill_name: 'Front-End' },
    ]);
  });
});
