import type { FrontendRenderer, FrontendRendererArgs } from '@streamlit/component-v2-lib';
import { createRoot, type Root } from 'react-dom/client';
import { App } from './App';

const roots = new WeakMap<FrontendRendererArgs['parentElement'], Root>();

const render: FrontendRenderer = ({ parentElement }) => {
  const target = parentElement.querySelector('.aurum-streamlit');
  if (!target) throw new Error('Komponen chart tidak dapat dimuat.');

  let root = roots.get(parentElement);
  if (!root) {
    root = createRoot(target);
    roots.set(parentElement, root);
    root.render(<App />);
  }

  return () => {
    roots.get(parentElement)?.unmount();
    roots.delete(parentElement);
  };
};

export default render;
