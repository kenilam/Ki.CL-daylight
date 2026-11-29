import React, { PropsWithChildren, useState } from 'react';

import { OrbProvider } from 'daylight/context';
import { toNearestHere } from 'daylight/nearest';

import { useTurn } from './use-turn';

const NO_PLACES = [] as const;

const PreviewProvider: React.FunctionComponent<
  PropsWithChildren<{ motion?: boolean }>
> = ({ children, motion = false }) => {
  const [date] = useState(() => {
    return new Date();
  });
  const [here] = useState(() => {
    return toNearestHere(date);
  });
  const centre = useTurn({ motion, start: here });

  return (
    <OrbProvider
      active={-1}
      centre={centre}
      date={date}
      drop={0}
      places={NO_PLACES}
    >
      {children}
    </OrbProvider>
  );
};

export { PreviewProvider };
