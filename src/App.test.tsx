// src/App.test.tsx
import { render } from '@testing-library/react';
import App from './App';

test('Appコンポーネントがクラッシュせずにレンダリングされること', () => {
  render(<App />);
});
