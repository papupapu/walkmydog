// jest.setup.js - global test setup (CommonJS for babel compatibility)
require('@testing-library/jest-native');

// Silence console.warn/error in tests unless explicitly testing them
const originalWarn = console.warn;
const originalError = console.error;

beforeAll(() => {
  console.warn = (...args) => {
    if (args[0]?.includes?.('act(')) return; // suppress act warnings
    originalWarn.apply(console, args);
  };
  console.error = (...args) => {
    if (args[0]?.includes?.('act(')) return;
    originalError.apply(console, args);
  };
});

afterAll(() => {
  console.warn = originalWarn;
  console.error = originalError;
});

// Mock for expo-router
jest.mock('expo-router', () => ({
  useRouter: () => ({
    push: jest.fn(),
    replace: jest.fn(),
    back: jest.fn(),
  }),
  useLocalSearchParams: () => ({}),
  Link: ({ children, ...props }) => {
    const React = require('react');
    const { TouchableOpacity } = require('react-native');
    return React.createElement(TouchableOpacity, { ...props, testID: 'expo-router-link' }, children);
  },
  Stack: ({ children }) => children,
  Tabs: ({ children }) => children,
}));

// Make jest globally available
global.jest = jest;