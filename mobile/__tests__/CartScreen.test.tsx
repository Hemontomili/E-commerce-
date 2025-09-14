import React from 'react';
import renderer from 'react-test-renderer';
import CartScreen from '../src/screens/CartScreen';

jest.mock('../src/store/useCartStore', () => ({
  useCartStore: () => ({ items: [], load: jest.fn(), setQuantity: jest.fn(), removeItem: jest.fn() }),
}));

it('renders CartScreen', () => {
  const tree = renderer.create(<CartScreen />).toJSON();
  expect(tree).toBeTruthy();
});

