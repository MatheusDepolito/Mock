import type { Preview } from '@storybook/react-vite';
// The fonts are loaded by each consumer (D18); local files, no remote request.
import '@fontsource/inter/400.css';
import '@fontsource/inter/500.css';
import '@fontsource/inter/600.css';
import '@fontsource/inter/700.css';
import '@fontsource/cal-sans/400.css';
import '../src/styles/styles.css';

const preview: Preview = {
  parameters: {
    controls: { expanded: true },
    a11y: { test: 'error' },
  },
};

export default preview;
