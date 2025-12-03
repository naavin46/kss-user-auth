import {useState} from 'react';
import {ScrollView} from 'react-native';
import {Button, Input, Header} from '@rneui/themed';
import Icon from 'react-native-vector-icons/FontAwesome';
import {useAuth} from '../hooks/useAuth';
import {validateSignupForm} from '../utils/validation';

const Signup = ({navigation}) => {
  const {signup, loading, error} = useAuth();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [validationError, setValidationError] = useState('');

  const handleSignup = async () => {
    const validationErr = validateSignupForm(name, email, password);
    setValidationError(validationErr || '');

    if (validationErr) return;

    try {
      await signup(email, password, name);
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <>
      <Header
        centerComponent={{
          text: 'Sign Up',
          style: {color: '#0066cc', fontSize: 20, fontWeight: 'bold'},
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
          placeholder="Full Name"
          value={name}
          onChangeText={setName}
          editable={!loading}
          errorMessage={validationError}
          inputContainerStyle={{
            borderBottomWidth: 1,
            borderBottomColor: '#ddd',
          }}
          containerStyle={{paddingHorizontal: 0}}
        />

        <Input
          placeholder="Email"
          value={email}
          onChangeText={setEmail}
          keyboardType="email-address"
          autoCapitalize="none"
          editable={!loading}
          inputContainerStyle={{
            borderBottomWidth: 1,
            borderBottomColor: '#ddd',
          }}
          containerStyle={{paddingHorizontal: 0}}
        />

        <Input
          placeholder="Password"
          value={password}
          onChangeText={setPassword}
          secureTextEntry={!showPassword}
          editable={!loading}
          errorMessage={error}
          inputContainerStyle={{
            borderBottomWidth: 1,
            borderBottomColor: '#ddd',
          }}
          containerStyle={{paddingHorizontal: 0}}
          rightIcon={
            <Icon
              name={showPassword ? 'eye-slash' : 'eye'}
              size={24}
              color="#0066cc"
              onPress={() => setShowPassword(!showPassword)}
            />
          }
        />

        <Button
          title={loading ? 'Signing up...' : 'Sign Up'}
          onPress={handleSignup}
          disabled={loading}
          loading={loading}
          containerStyle={{marginTop: 12}}
        />

        <Button
          title="Already have an account? Login"
          type="clear"
          onPress={() => navigation.navigate('Login')}
          disabled={loading}
          titleStyle={{color: '#0066cc', fontSize: 14}}
        />
      </ScrollView>
    </>
  );
};

export default Signup;
