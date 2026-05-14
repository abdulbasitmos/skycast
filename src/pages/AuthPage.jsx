import { useNavigate } from 'react-router-dom';
import AuthPage from '../components/AuthPage';

const AuthPageRoute = () => {
  const navigate = useNavigate();

  return (
    <AuthPage
      onBack={() => navigate('/')}
      onAuthSuccess={() => navigate('/home')}
    />
  );
};

export default AuthPageRoute;