import React, { useState, useEffect } from 'react';
import { AuthProvider } from './context/AuthContext';
import { CartProvider } from './context/CartContext';
import Navbar from './components/Navbar';
import Login from './components/Login';
import Register from './components/Register';
import Products from './pages/Products';
import Cart from './components/Cart';
import Checkout from './pages/Checkout';
import { getCurrentPath, subscribe } from './utils/navigation';
import './App.css';

function App() {
  const [currentPath, setCurrentPath] = useState(getCurrentPath());

  useEffect(() => {
    const unsubscribe = subscribe((path) => {
      setCurrentPath(path);
    });
    return unsubscribe;
  }, []);

  const renderPage = () => {
    switch (currentPath) {
      case '/':
        return <Products />;
      case '/login':
        return <Login />;
      case '/register':
        return <Register />;
      case '/cart':
        return <Cart />;
      case '/checkout':
        return <Checkout />;
      default:
        return <Products />;
    }
  };

  return (
    <AuthProvider>
      <CartProvider>
        <div className="App min-h-screen bg-gray-50">
          <Navbar />
          {renderPage()}
        </div>
      </CartProvider>
    </AuthProvider>
  );
}

export default App;
