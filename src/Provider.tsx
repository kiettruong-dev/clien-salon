import { ConfigProvider } from 'antd';
import { themeLight } from '../src/theme/index.ts';
import { ThemeProvider } from 'styled-components';
import { Provider } from 'react-redux';
import store from './stores/index.ts';
import configAxios from './apis/config.ts';
import { AuthProvider } from './context/auth.tsx';
import { GoogleOAuthProvider } from '@react-oauth/google';

const GlobalHooks = ({ children }: { children: React.ReactElement | null }) => {
  configAxios();
  return children;
};

const Providers = ({ children }: { children: React.ReactNode }) => {
  return (
    <Provider store={store}>
      <GlobalHooks>
        <InnerProviders>{children}</InnerProviders>
      </GlobalHooks>
    </Provider>
  );
};

const InnerProviders = ({ children }: { children: React.ReactNode }) => {

  return (
    <ConfigProvider theme={themeLight}>
      <ThemeProvider
        theme={{
          token: themeLight,
          component: themeLight,
        }}
      >
        <GoogleOAuthProvider clientId={import.meta.env.VITE_CLIENT_ID_GOOGLE}>
          <AuthProvider>
            {children}

          </AuthProvider>
        </GoogleOAuthProvider>
      </ThemeProvider>
    </ConfigProvider>
  );
};

export default Providers;
