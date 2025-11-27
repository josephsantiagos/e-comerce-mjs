import React, { useState } from 'react';
import { useCart } from '../context/CartContext';
import { ShoppingCartIcon, StarIcon, StarOutlineIcon } from '../components/Icons';

// Dados de exemplo de produtos
const products = [
  {
    id: 1,
    name: 'Smartphone Samsung Galaxy S23',
    price: 2499.99,
    image: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=500',
    rating: 4.5,
    reviews: 234,
    description: 'Smartphone com tela de 6.1", 128GB, 8GB RAM',
  },
  {
    id: 2,
    name: 'Notebook Dell Inspiron 15',
    price: 3299.99,
    image: 'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=500',
    rating: 4.7,
    reviews: 189,
    description: 'Notebook 15.6", Intel Core i5, 8GB RAM, 256GB SSD',
  },
  {
    id: 3,
    name: 'Fone de Ouvido Sony WH-1000XM4',
    price: 1299.99,
    image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500',
    rating: 4.8,
    reviews: 456,
    description: 'Fone de ouvido com cancelamento de ruído ativo',
  },
  {
    id: 4,
    name: 'Smart TV LG 55" 4K',
    price: 3499.99,
    image: 'https://images.unsplash.com/photo-1593359677879-a4bb92f829d1?w=500',
    rating: 4.6,
    reviews: 312,
    description: 'Smart TV 55" 4K UHD com WebOS',
  },
  {
    id: 5,
    name: 'Tablet iPad Air',
    price: 4299.99,
    image: 'https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=500',
    rating: 4.9,
    reviews: 567,
    description: 'Tablet Apple iPad Air 10.9", 64GB',
  },
  {
    id: 6,
    name: 'Mouse Logitech MX Master 3',
    price: 499.99,
    image: 'https://images.unsplash.com/photo-1527814050087-3793815479db?w=500',
    rating: 4.7,
    reviews: 423,
    description: 'Mouse sem fio ergonômico para produtividade',
  },
  {
    id: 7,
    name: 'Teclado Mecânico RGB',
    price: 599.99,
    image: 'https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=500',
    rating: 4.5,
    reviews: 278,
    description: 'Teclado mecânico com switches Cherry MX',
  },
  {
    id: 8,
    name: 'Monitor LG UltraWide 29"',
    price: 1899.99,
    image: 'https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?w=500',
    rating: 4.6,
    reviews: 201,
    description: 'Monitor UltraWide 29" Full HD IPS',
  },
];

const Products = () => {
  const { addToCart } = useCart();
  const [searchTerm, setSearchTerm] = useState('');

  const filteredProducts = products.filter((product) => {
    const matchesSearch = product.name.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesSearch;
  });

  const renderStars = (rating) => {
    const stars = [];
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 !== 0;

    for (let i = 0; i < fullStars; i++) {
      stars.push(<StarIcon key={i} className="h-4 w-4 text-yellow-400" />);
    }

    if (hasHalfStar) {
      stars.push(<StarIcon key="half" className="h-4 w-4 text-yellow-400" />);
    }

    for (let i = stars.length; i < 5; i++) {
      stars.push(<StarOutlineIcon key={i} className="h-4 w-4 text-gray-300" />);
    }

    return stars;
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Nossos Produtos</h1>
          
          {/* Search Bar */}
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="flex-1">
              <input
                type="text"
                placeholder="Buscar produtos..."
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
          </div>
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredProducts.map((product) => (
            <div
              key={product.id}
              className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl transition-shadow duration-300"
            >
              <div className="relative h-48 bg-gray-200">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-cover"
                  onError={(e) => {
                    e.target.src = 'https://via.placeholder.com/500x500?text=Produto';
                  }}
                />
              </div>
              <div className="p-5">
                <h3 className="text-lg font-semibold text-gray-900 mb-2 line-clamp-2">
                  {product.name}
                </h3>
                <p className="text-sm text-gray-600 mb-3 line-clamp-2">
                  {product.description}
                </p>
                
                {/* Rating */}
                <div className="flex items-center gap-2 mb-3">
                  <div className="flex items-center">
                    {renderStars(product.rating)}
                  </div>
                  <span className="text-sm text-gray-600">
                    {product.rating} ({product.reviews})
                  </span>
                </div>

                {/* Price */}
                <div className="mb-4">
                  <span className="text-2xl font-bold text-indigo-600">
                    R$ {product.price.toFixed(2).replace('.', ',')}
                  </span>
                </div>

                {/* Add to Cart Button */}
                <button
                  onClick={() => addToCart(product)}
                  className="w-full bg-indigo-600 text-white py-2 px-4 rounded-lg font-medium hover:bg-indigo-700 transition-colors flex items-center justify-center gap-2"
                >
                  <ShoppingCartIcon className="h-5 w-5" />
                  Adicionar ao Carrinho
                </button>
              </div>
            </div>
          ))}
        </div>

        {filteredProducts.length === 0 && (
          <div className="text-center py-12">
            <p className="text-gray-500 text-lg">Nenhum produto encontrado.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Products;

