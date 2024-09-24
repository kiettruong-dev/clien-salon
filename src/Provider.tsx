import { ConfigProvider } from 'antd';
import { themeDark, themeLight } from '../src/theme/index.ts';
import { ThemeProvider } from 'styled-components';
import { Provider } from 'react-redux';
import store from './stores/index.ts';
import configAxios from './apis/config.ts';
import { useGlobalSelector } from './stores/global/selector.ts';
import { AuthProvider } from './context/auth.tsx';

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
  const { isLight } = useGlobalSelector();

  return (
    <ConfigProvider theme={isLight ? themeLight : themeDark}>
      <ThemeProvider
        theme={{
          token: isLight ? themeLight.token : themeDark.token,
          component: isLight ? themeLight.components : themeDark.components,
        }}
      >
        <AuthProvider>
          {children}
        </AuthProvider>
      </ThemeProvider>
    </ConfigProvider>
  );
};

export default Providers;
