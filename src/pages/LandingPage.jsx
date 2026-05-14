import { useNavigate } from 'react-router-dom';
import LandingPage from '../components/LandingPage';

const LandingPageRoute = () => {
  const navigate = useNavigate();

  return (
    <LandingPage
      onGetStarted={() => navigate('/auth')}
      onAbout={() => navigate('/about')}
    />
  );
};

export default LandingPageRoute;