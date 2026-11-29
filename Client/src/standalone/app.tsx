import React from 'react';

// API
import { Provider } from 'api/client';

// Routes
import { Route, Router } from 'design/router';

// Hooks
import { useResponsive } from 'design/hooks';

// Experiment
import { Daylight } from 'daylight/client';

import { Header } from './header';
import { Session } from './session';

const Standalone: React.FunctionComponent = () => {
  useResponsive();

  return (
    <Session>
      <Provider>
        <Header />
        <Router>
          <Route path='/*' element={<Daylight />} />
        </Router>
      </Provider>
    </Session>
  );
};

export { Standalone };
