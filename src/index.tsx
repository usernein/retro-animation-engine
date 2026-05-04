import { createTheme, MantineProvider } from '@mantine/core';
import '@mantine/core/styles.css';
import '@gfazioli/mantine-window/styles.css';
import ReactDOM from 'react-dom/client';
import App from './App';
import './App.css';

const theme = createTheme({
  /** Put your mantine theme override here */
});

const rootDiv = document.getElementById('root');
if (rootDiv) {
  const root = ReactDOM.createRoot(rootDiv);
  root.render(
    <MantineProvider defaultColorScheme="dark" theme={theme}>
      <App />
    </MantineProvider>,
  );
}
