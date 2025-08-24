import en from './lang/en.json';
import { createIntl, createIntlCache, defineMessage } from 'react-intl';
import { StatusBar, StyleSheet, Text, useColorScheme } from 'react-native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';

const hello = defineMessage({
  id: 'hello',
  defaultMessage: 'Hello',
  description: 'The message to display in the app',
});

const cache = createIntlCache();

const intl = createIntl(
  {
    locale: 'en-US',
    messages: {},
  },
  cache,
);

function App() {
  const isDarkMode = useColorScheme() === 'dark';

  return (
    <SafeAreaProvider>
      <StatusBar barStyle={isDarkMode ? 'light-content' : 'dark-content'} />
      <SafeAreaView style={styles.container}>
        <Text>hello</Text>
      </SafeAreaView>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
});

export default App;
