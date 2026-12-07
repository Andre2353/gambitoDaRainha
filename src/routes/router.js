import { useState } from 'react';
import { LoginScreen } from '../screens/LoginScreen';
import { HomeScreen } from '../screens/HomeScreen';
import { MenuScreen } from '../screens/MenuScreen';
import { DetailsProductScreen } from '../screens/DetailsProductScreen';

export const AppRouter = () => {
  const [currentRoute, setCurrentRoute] = useState('Login');
  const [previousRoute, setPreviousRoute] = useState('Home');
  const [produtoSelecionado, setProdutoSelecionado] = useState(null);

  const abrirDetalhes = (produto, origem) => {
    setProdutoSelecionado(produto);
    setPreviousRoute(origem);
    setCurrentRoute('Details');
  };

  if (currentRoute === 'Details') {
    return (
      <DetailsProductScreen
        produto={produtoSelecionado}
        onBack={() => setCurrentRoute(previousRoute)}
      />
    );
  }

  if (currentRoute === 'Home') {
    return (
      <HomeScreen
        onNavigateMenu={() => setCurrentRoute('Menu')}
        onOpenDetails={(produto) => abrirDetalhes(produto, 'Home')}
      />
    );
  }

  if (currentRoute === 'Menu') {
    return (
      <MenuScreen
        onNavigateHome={() => setCurrentRoute('Home')}
        onOpenDetails={(produto) => abrirDetalhes(produto, 'Menu')}
      />
    );
  }

  return <LoginScreen onNavigateHome={() => setCurrentRoute('Home')} />;
};
