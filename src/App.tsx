import { useState } from 'react';
import AuthPage from './pages/AuthPage';
import Portfolio from './pages/Portfolio';

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  if (!isLoggedIn) {
    return <AuthPage onLogin={() => setIsLoggedIn(true)} />;
  }

  return <Portfolio />;
}

export default App;
