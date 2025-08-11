// setupTests.js
global.localStorage = {
  getItem: jest.fn().mockReturnValue('fake-token'), // Simula un valor de token
  setItem: jest.fn(),
  removeItem: jest.fn(),
};
