import React from 'react';

// Routes
import { Navigate, Route, Routes } from 'design/router';

// Partials
import { DaylightProvider } from './context';
import { Home } from './home';

const Daylight: React.FunctionComponent = () => {
  return (
    <DaylightProvider>
      <Routes>
        {Home}
        <Route path='*' element={<Navigate replace to='..' />} />
      </Routes>
    </DaylightProvider>
  );
};

export { Daylight };
