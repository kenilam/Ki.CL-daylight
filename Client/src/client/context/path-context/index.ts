import { useCallback } from 'react';

// Routes
import { useLocation, useParams, type LinkProps } from 'design/router';

// Constants
import { toSlug, type Place } from 'daylight/constants';

const usePathContext = () => {
  const { pathname } = useLocation();
  const { '*': rest = '' } = useParams();
  const base = pathname
    .slice(0, pathname.length - rest.length)
    .replace(/\/$/, '');

  const toPath = useCallback(
    (place: Pick<Place, 'context'>): LinkProps['to'] => {
      return `${base}/${toSlug(place)}`;
    },
    [base]
  );

  return { toPath };
};

export { usePathContext };
