import React from 'react';

import { Orb } from 'daylight/context';

import { PreviewProvider } from './context';

/** The globe with no places marked. With `motion`, it turns. */
const Preview: React.FunctionComponent<
  Pick<React.ComponentProps<typeof PreviewProvider>, 'motion'>
> = ({ motion }) => {
  return (
    <PreviewProvider motion={motion}>
      <Orb />
    </PreviewProvider>
  );
};

export { Preview };
