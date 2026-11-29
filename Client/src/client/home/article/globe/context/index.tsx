import React, { PropsWithChildren } from 'react';

// Routes
import { useNavigate } from 'design/router';

// Context
import { useDaylightContext } from 'daylight/client/context';
import { useDaylightHomeContext } from 'daylight/client/home/context';

// Partials
import { OrbProvider } from 'daylight/context';

// Utilities
import { toNearestTo } from 'daylight/nearest';
import { setGradient } from 'daylight/client/home/article/globe/gradient';

// Constants
import { PLACES } from 'daylight/constants';

const GlobeProvider: React.FunctionComponent<PropsWithChildren> = ({
  children,
}) => {
  const { active, article, now } = useDaylightHomeContext();
  const navigate = useNavigate();
  const { toPath } = useDaylightContext();

  return (
    <OrbProvider
      active={active}
      centre={PLACES[active]}
      date={now}
      /* Let go of the globe and it settles on the nearest place. */
      onDrop={(facing) => {
        const place = toNearestTo(facing);

        navigate(toPath(place));

        return place;
      }}
      /* The title's colour follows the globe as it turns, not the place open. */
      onFace={(facing) => {
        return article.current && setGradient(article.current, facing, now);
      }}
      onPick={(place) => {
        return navigate(toPath(PLACES[place]));
      }}
      places={PLACES}
    >
      {children}
    </OrbProvider>
  );
};

export { GlobeProvider };
