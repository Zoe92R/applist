import type { Preview } from '@storybook/nextjs-vite'
import { geistSans, manrope } from '@/app/fonts'
import '@/app/globals.css'
import { ToastProvider } from '@/components/ui/Toast/Toast'

const preview: Preview = {
  decorators: [
    // ToastProvider matches app/layout.tsx, so components that call useToast()
    // work in any story. `parameters.toastDuration` shortens toasts in tests.
    (Story, context) => (
      <div className={`${geistSans.variable} ${manrope.variable} font-sans antialiased`}>
        <ToastProvider duration={context.parameters.toastDuration}>
          <Story />
        </ToastProvider>
      </div>
    ),
  ],
  parameters: {
    controls: {
      matchers: {
       color: /(background|color)$/i,
       date: /Date$/i,
      },
    },

    a11y: {
      // 'todo' - show a11y violations in the test UI only
      // 'error' - fail CI on a11y violations
      // 'off' - skip a11y checks entirely
      test: 'todo'
    }
  },
};

export default preview;
