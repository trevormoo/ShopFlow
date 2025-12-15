// Mock product data
const MOCK_PRODUCTS = [
  {
    id: 1,
    name: 'Wireless Headphones',
    price: 79.99,
    image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400',
    description: 'Premium wireless headphones with noise cancellation',
  },
  {
    id: 2,
    name: 'Smart Watch',
    price: 199.99,
    image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400',
    description: 'Track your fitness and stay connected',
  },
  {
    id: 3,
    name: 'Laptop Backpack',
    price: 49.99,
    image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=400',
    description: 'Durable backpack with laptop compartment',
  },
  {
    id: 4,
    name: 'USB-C Cable',
    price: 12.99,
    image: 'https://images.unsplash.com/photo-1585509913857-21296cd2d2f7?w=400',
    description: 'Fast charging USB-C cable',
  },
  {
    id: 5,
    name: 'Phone Case',
    price: 24.99,
    image: 'https://images.unsplash.com/photo-1601593346740-925612772716?w=400',
    description: 'Protective silicone phone case',
  },
  {
    id: 6,
    name: 'Bluetooth Speaker',
    price: 59.99,
    image: 'https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=400',
    description: 'Portable speaker with rich sound',
  },
  {
    id: 7,
    name: 'Wireless Mouse',
    price: 34.99,
    image: 'https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=400',
    description: 'Ergonomic wireless mouse',
  },
  {
    id: 8,
    name: 'Desk Lamp',
    price: 44.99,
    image: 'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=400',
    description: 'LED desk lamp with adjustable brightness',
  },
];

// Simulate API delay
const delay = (ms) => new Promise(resolve => setTimeout(resolve, ms));

export const fetchProductsAPI = async () => {
  await delay(800); // Simulate network delay
  return {
    data: MOCK_PRODUCTS,
    status: 'success',
  };
};

export const loginAPI = async (email, password) => {
  await delay(1000);

  // Mock validation
  if (email && password.length >= 6) {
    return {
      user: {
        id: 1,
        name: 'John Doe',
        email,
      },
      token: 'mock-jwt-token-' + Date.now(),
      status: 'success',
    };
  }

  throw new Error('Invalid credentials');
};

export const signupAPI = async (name, email, password) => {
  await delay(1000);

  // Mock validation
  if (name && email && password.length >= 6) {
    return {
      user: {
        id: Date.now(),
        name,
        email,
      },
      token: 'mock-jwt-token-' + Date.now(),
      status: 'success',
    };
  }

  throw new Error('Invalid data');
};
