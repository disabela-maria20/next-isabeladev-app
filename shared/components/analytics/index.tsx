'use client';

import { useEffect } from 'react';

import { getLinkEvent, trackEvent } from '@/shared/utils/gtm';

/**
 * Escuta os cliques em links do site e envia o evento correspondente para o
 * dataLayer. Para identificar a seção, use `data-track-location` no link ou em
 * qualquer elemento acima dele.
 */
export default function ClickTracker() {
  useEffect(() => {
    const handleClick = (event: MouseEvent) => {
      if (!(event.target instanceof Element)) {
        return;
      }

      const link = event.target.closest('a');
      const linkEvent = link && getLinkEvent(link);

      if (linkEvent) {
        trackEvent(linkEvent);
      }
    };

    document.addEventListener('click', handleClick, { capture: true });

    return () => {
      document.removeEventListener('click', handleClick, { capture: true });
    };
  }, []);

  return null;
}
