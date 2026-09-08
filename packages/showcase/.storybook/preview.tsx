import React, { useEffect } from "react";
import type { Preview, Decorator } from "@storybook/react";

// Import global styles here
import '@prismal/react/lib/index.css';

/**
 * Stamps the selected theme on the document element, exactly the way a host
 * app does under the theme contract (docs: design/theming): "system" removes
 * the stamp so prefers-color-scheme decides, "light"/"dark" set data-theme.
 * The preview body is painted from the surface tokens so the scheme is
 * actually visible behind components.
 */
const withTheme: Decorator = (Story, context) => {
  const theme = context.globals.theme ?? 'system';
  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'system') root.removeAttribute('data-theme');
    else root.setAttribute('data-theme', theme);
    document.body.style.background = 'var(--prismal-surface)';
    document.body.style.color = 'var(--prismal-text)';
  }, [theme]);
  return <Story />;
};

const preview: Preview = {
  parameters: {
    actions: { argTypesRegex: "^on[A-Z].*" },
    controls: {
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/,
      },
    },
    options: {
      storySort: {
        order: ["Examples", "*"],
      },
    },
  },
  globalTypes: {
    theme: {
      description: 'Theme scheme (data-theme stamp)',
      toolbar: {
        title: 'Theme',
        icon: 'mirror',
        items: [
          { value: 'system', title: 'System', icon: 'browser' },
          { value: 'light', title: 'Light', icon: 'sun' },
          { value: 'dark', title: 'Dark', icon: 'moon' },
        ],
        dynamicTitle: true,
      },
    },
  },
  initialGlobals: {
    theme: 'system',
  },
  decorators: [withTheme],
};

export default preview;
