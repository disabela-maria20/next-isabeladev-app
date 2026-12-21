export type DataLayerEvent =
  | {
      contact_method: 'email' | 'phone';
      event: 'contact_click';
      link_location: string;
    }
  | { event: 'cta_contact'; link_location: string }
  | { event: 'cv_download'; link_location: string }
  | { event: 'menu_click'; menu_item: string }
  | { event: 'project_click'; link_location: string; project_name: string }
  | { event: 'skill_open'; skill_name: string }
  | {
      event: 'social_click';
      link_location: string;
      social_network: 'github' | 'linkedin';
    };

export function trackEvent(data: DataLayerEvent) {
  if (typeof window === 'undefined') {
    return;
  }

  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push(data);
}

function getSocialNetwork(hostname: string) {
  if (/(^|\.)linkedin\.com$/.test(hostname)) return 'linkedin';
  if (/(^|\.)github\.com$/.test(hostname)) return 'github';

  return null;
}

/** Descobre qual evento um link deve enviar, ou `null` se não for rastreado. */
export function getLinkEvent(link: HTMLAnchorElement): DataLayerEvent | null {
  const { trackMenu, trackProject } = link.dataset;

  const link_location =
    link.closest<HTMLElement>('[data-track-location]')?.dataset.trackLocation ??
    'other';

  if (trackMenu) {
    return { event: 'menu_click', menu_item: trackMenu };
  }

  if (trackProject) {
    return {
      event: 'project_click',
      link_location,
      project_name: trackProject,
    };
  }

  if (link.protocol === 'tel:') {
    return { contact_method: 'phone', event: 'contact_click', link_location };
  }

  if (link.protocol === 'mailto:') {
    return { contact_method: 'email', event: 'contact_click', link_location };
  }

  if (link.pathname === '/cv.pdf') {
    return { event: 'cv_download', link_location };
  }

  if (link.host === window.location.host && link.pathname === '/contato') {
    return { event: 'cta_contact', link_location };
  }

  const social_network = getSocialNetwork(link.hostname);

  if (social_network) {
    return { event: 'social_click', link_location, social_network };
  }

  return null;
}
