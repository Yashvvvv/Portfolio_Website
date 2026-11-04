import { renderToString } from 'react-dom/server';
import App from './App';

export { PAGES, NOT_FOUND_META, headTags } from './seo';

export function render(url: string) {
  return renderToString(<App ssrPath={url} />);
}
