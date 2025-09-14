import React from 'react';
import renderer from 'react-test-renderer';
import ProductDetailScreen from '../src/screens/ProductDetailScreen';

jest.mock('@react-navigation/native', () => ({
  useRoute: () => ({ params: { productId: 'prod_1' } }),
}));

jest.mock('firebase/firestore', () => ({
  doc: jest.fn(),
  getDoc: jest.fn(async () => ({ id: 'prod_1', data: () => ({ title: 'P1', price: 100 }) })),
}));

jest.mock('../src/store/useCartStore', () => ({ useCartStore: () => ({ addItem: jest.fn() }) }));

it('renders ProductDetailScreen', async () => {
  const tree = renderer.create(<ProductDetailScreen />);
  expect(tree.toJSON()).toBeTruthy();
});

