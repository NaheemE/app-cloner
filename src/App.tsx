import React from 'react';
import 'react-native-gesture-handler';
import { Provider } from 'react-redux';
import { PersistGate } from 'redux-persist/integration/react';
import { store, persistor } from './slice/store';
import { GraphQLClient, ClientContext } from 'graphql-hooks';
import Config from 'react-native-config';
import { MainNavigator } from './navigation/main';
import { usePushNotification } from './hooks/usePushNotification';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { KeyboardProvider } from 'react-native-keyboard-controller';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';

const client = new GraphQLClient({
  url: Config.PUBLIC_API_GRAPHQL_URL,
});

function App() {
  usePushNotification();
  const queryClient = new QueryClient();

  return (
    <QueryClientProvider client={queryClient}>
      <Provider store={store}>
        <SafeAreaProvider>
          <GestureHandlerRootView>
            <KeyboardProvider>
              <ClientContext.Provider value={client}>
                <PersistGate loading={null} persistor={persistor}>
                  <MainNavigator />
                </PersistGate>
              </ClientContext.Provider>
            </KeyboardProvider>
          </GestureHandlerRootView>
        </SafeAreaProvider>
      </Provider>
    </QueryClientProvider>
  );
}

export default App;
