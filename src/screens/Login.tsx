import {useState} from 'react';
import {ScrollView} from 'react-native';
import {useNavigation} from '@react-navigation/native';
import {Button, Input, Header} from '@rneui/themed';
import Icon from 'react-native-vector-icons/FontAwesome';

import {useAuth} from '../hooks/useAuth';
import {validateLoginForm} from '../utils/validation';

const Login = () => {
  const navigation = useNavigation();
  const {login, loading, error} = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [validationError, setValidationError] = useState('');

  const handleLogin = async () => {
    const validationErr = validateLoginForm(email, password);
    setValidationError(validationErr || '');

    if (validationErr) return;

    try {
      await login(email, password);
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <>
      <Header
        centerComponent={{
          text: 'Login',
          style: {color: 'teal', fontSize: 20, fontWeight: 'bold'},
        }}
        backgroundColor="white"
      />
      <ScrollView
        contentContainerStyle={{
          paddingHorizontal: 20,
          paddingVertical: 40,
          gap: 20,
        }}>
        <Input
          placeholder="Email"
          value={email}
          onChangeText={setEmail}
          keyboardType="email-address"
          autoCapitalize="none"
          editable={!loading}
          errorMessage={validationError}
        />
        <Input
          placeholder="Password"
          value={password}
          onChangeText={setPassword}
          secureTextEntry={!showPassword}
          editable={!loading}
          errorMessage={error}
          rightIcon={
            <Icon
              name={showPassword ? 'eye-slash' : 'eye'}
              size={24}
              color="teal"
              onPress={() => setShowPassword(!showPassword)}
            />
          }
        />
        <Button
          title={loading ? 'Logging in...' : 'Login'}
          onPress={handleLogin}
          disabled={loading}
          loading={loading}
          radius={5}
        />
        <Button
          title="Don't have an account? Sign Up"
          type="clear"
          onPress={() => navigation.navigate('Signup')}
          disabled={loading}
          titleStyle={{color: 'teal', fontSize: 14}}
        />
      </ScrollView>
    </>
  );
};

export default Login;
