import { useState } from 'react';
import { Result } from 'antd';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faBook } from '@fortawesome/free-solid-svg-icons';

import ContentPanel from '../components/core/layout/ContentPanel';

const Home = () => {
  const [loading] = useState(false);

  return (
    <ContentPanel title="Welcome to Diary Works!" loading={loading}>
      <Result
        icon={<FontAwesomeIcon icon={faBook} size="4x" className="text-primary" />}
        title="Welcome to Diary Works!"
        subTitle="Navigate to the Diary page from the sidebar to manage your expenses."
      />
    </ContentPanel>
  );
};

export default Home;
