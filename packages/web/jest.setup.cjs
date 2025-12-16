// Jest setup file
// Aquí puedes configurar mocks globales, variables de entorno, etc.

// Polyfills para Next.js API Routes
const { TextEncoder, TextDecoder } = require('util');
global.TextEncoder = TextEncoder;
global.TextDecoder = TextDecoder;

// Polyfill de ReadableStream para undici
if (typeof globalThis.ReadableStream === 'undefined') {
  const { ReadableStream } = require('stream/web');
  globalThis.ReadableStream = ReadableStream;
}

// Polyfill de undici para Request/Response (usado por Next.js)
const { Request, Response, Headers } = require('undici');
globalThis.Request = Request;
globalThis.Response = Response;
globalThis.Headers = Headers;

// Mock de localStorage
const localStorageMock = {
  getItem: jest.fn(),
  setItem: jest.fn(),
  removeItem: jest.fn(),
  clear: jest.fn(),
};
global.localStorage = localStorageMock;

// Mock de window
if (typeof window !== 'undefined') {
  Object.defineProperty(window, 'localStorage', {
    value: localStorageMock,
  });
}

// Mock de fetch global
global.fetch = jest.fn();

// Limpiar mocks antes de cada test
beforeEach(() => {
  jest.clearAllMocks();
  localStorageMock.getItem.mockClear();
  localStorageMock.setItem.mockClear();
  localStorageMock.removeItem.mockClear();
  localStorageMock.clear.mockClear();
});

