import React from 'react';
import renderer from 'react-test-renderer';
import HomeScreen from '../src/screens/HomeScreen';

jest.mock('firebase/firestore', () => ({
  collection: jest.fn(),
  getDocs: jest.fn(async () => ({ docs: [] })),
  limit: jest.fn(),
  orderBy: jest.fn(),
  query: jest.fn(),
}));

it('renders HomeScreen', () => {
  const tree = renderer.create(<HomeScreen />).toJSON();
  expect(tree).toBeTruthy();
});

