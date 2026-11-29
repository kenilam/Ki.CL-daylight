import React from 'react';

// Libraries
import classNames from 'classnames';

// Components
import { Heading, Layout, Text } from 'design/components';

// Hooks
import { useTranslation } from 'design/hooks';

// Partials
import { Back } from 'daylight/client/back';

// Styles
import './styles.scss';

// Constants
import { CLASS_NAME as VIEW } from 'daylight/constants';

const CLASS_NAME = `${VIEW}__words`;

/**
 * The page's header, over the drawing: the way back, the title and a line
 * about it. The title's colour reads custom properties the page sets as the
 * globe turns; see globe/gradient.ts.
 */
const Words: React.FunctionComponent = () => {
  const { t } = useTranslation('daylight');

  return (
    <Layout
      alignContent='start'
      autoFlow='row'
      gap='narrow'
      justifyItems='start'
    >
      <header
        className={classNames(
          CLASS_NAME,
          'kicl-inline-size-full',
          'kicl-margin-inline-auto',
          'kicl-max-inline-size-columns-12',
          'kicl-padding-block-frame',
          'kicl-padding-inline-frame',
          'kicl-pointer-events-none',
          'kicl-position-relative'
        )}
      >
        <Back />
        <Heading
          className={classNames(
            `${CLASS_NAME}__title`,
            'kicl-background-clip-text'
          )}
          dense
          is='h1'
          lookLike='display'
        >
          {t('experiment')}
        </Heading>
        <Text className={`${CLASS_NAME}__description`} is='p'>
          {t('description')}
        </Text>
      </header>
    </Layout>
  );
};

export { Words };
