import { useMemo } from 'react';

// Context
import { useDaylightHomeContext } from 'daylight/client/home/context';

// Utilities
import { toLight, toSubsolar } from 'daylight/sun';

// Constants
import { PLACES } from 'daylight/constants';

const useTime = (context: (typeof PLACES)[number]['context']) => {
  const { now } = useDaylightHomeContext();
  const subsolar = useMemo(() => {
    return toSubsolar(now);
  }, [now]);
  const place = PLACES.find((each) => {
    return each.context === context;
  });

  if (!place) {
    return null;
  }

  return { light: toLight(place, subsolar), now, place };
};

export { useTime };
