import { SafeAreaView } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import AuthProvider from './src/context/AuthContext';
import { useAuth } from './src/hooks/useAuth';
import Login from './src/screens/Login';
import Signup from './src/screens/SignUp';
import Home from './src/screens/Home';

const Stack = createStackNavigator();

const AuthStack = () => (
  <Stack.Navigator screenOptions={{ headerShown: false }}>
    <Stack.Screen name="Login" component={Login} />
    <Stack.Screen name="Signup" component={Signup} />
  </Stack.Navigator>
);

const HomeStack = () => (
  <Stack.Navigator screenOptions={{ headerShown: false }}>
    <Stack.Screen name="Home" component={Home} />
  </Stack.Navigator>
);

const RootNavigator = () => {
  const { user, loading } = useAuth();

  if (loading) {
    return null;
  }

  return (
    <NavigationContainer>
      {user ? <HomeStack /> : <AuthStack />}
    </NavigationContainer>
  );
};

const App = () => (
  <SafeAreaView style={{ flex: 1 }}>
    <AuthProvider>
      <RootNavigator />
    </AuthProvider>
  </SafeAreaView>
);

export default App;
