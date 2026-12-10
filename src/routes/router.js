import { useState } from 'react';
import { LoginScreen } from '../screens/LoginScreen';
import { HomeScreen } from '../screens/HomeScreen';
import { MenuScreen } from '../screens/MenuScreen';
import { DetailsProductScreen } from '../screens/DetailsProductScreen';
import { CartScreen } from '../screens/CartScreen';
import { OrdersScreen } from '../screens/OrdersScreen';

export const AppRouter = () => {
  const [currentRoute, setCurrentRoute] = useState('Login');
  const [previousRoute, setPreviousRoute] = useState('Home');
  const [produtoSelecionado, setProdutoSelecionado] = useState(null);

  const abrirDetalhes = (produto, origem) => {
    setProdutoSelecionado(produto);
    setPreviousRoute(origem);
    setCurrentRoute('Details');
  };

  const abrirSacola = (origem) => {
    setPreviousRoute(origem);
    setCurrentRoute('Cart');
  };

  if (currentRoute === 'Orders') {
    return (
      <OrdersScreen
        onNavigateHome={() => setCurrentRoute('Home')}
        onNavigateMenu={() => setCurrentRoute('Menu')}
        onNavigateCart={() => abrirSacola('Orders')}
      />
    );
  }

  if (currentRoute === 'Cart') {
    return (
      <CartScreen
        onBack={() => setCurrentRoute(previousRoute)}
        onFinishOrder={() => setCurrentRoute('Orders')}
      />
    );
  }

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
        onNavigateCart={() => abrirSacola('Home')}
        onNavigateOrders={() => setCurrentRoute('Orders')}
        onOpenDetails={(produto) => abrirDetalhes(produto, 'Home')}
      />
    );
  }

  if (currentRoute === 'Menu') {
    return (
      <MenuScreen
        onNavigateHome={() => setCurrentRoute('Home')}
        onNavigateCart={() => abrirSacola('Menu')}
        onNavigateOrders={() => setCurrentRoute('Orders')}
        onOpenDetails={(produto) => abrirDetalhes(produto, 'Menu')}
      />
    );
  }

  return <LoginScreen onNavigateHome={() => setCurrentRoute('Home')} />;
};
