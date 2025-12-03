import {ScrollView} from 'react-native';
import {Button, Text, Header, Card} from '@rneui/themed';
import {useAuth} from '../hooks/useAuth';

const Home = () => {
  const {user, loading, logout} = useAuth();

  const handleLogout = async () => {
    try {
      await logout();
    } catch (err) {
      console.error(err);
    }
  };

  if (!user) {
    return (
      <>
        <Header
          centerComponent={{
            text: 'Home',
            style: {color: '#fff', fontSize: 20, fontWeight: 'bold'},
          }}
        />
        <ScrollView
          contentContainerStyle={{
            flex: 1,
            justifyContent: 'center',
            alignItems: 'center',
            paddingHorizontal: 20,
          }}>
          <Text>Loading...</Text>
        </ScrollView>
      </>
    );
  }

  return (
    <>
      <Header
        centerComponent={{
          text: 'Welcome',
          style: {color: '#fff', fontSize: 20, fontWeight: 'bold'},
        }}
      />
      <ScrollView
        contentContainerStyle={{
          paddingHorizontal: 20,
          paddingVertical: 20,
          gap: 20,
        }}>
        <Card>
          <Card.Title>Profile Information</Card.Title>
          <Card.Divider />
          <Text style={{marginBottom: 10, fontSize: 14, color: '#666'}}>
            Name
          </Text>
          <Text style={{marginBottom: 20, fontSize: 16, fontWeight: '600'}}>
            {user.name}
          </Text>

          <Text style={{marginBottom: 10, fontSize: 14, color: '#666'}}>
            Email
          </Text>
          <Text style={{marginBottom: 20, fontSize: 16, fontWeight: '600'}}>
            {user.email}
          </Text>
        </Card>

        <Button
          title={loading ? 'Logging out...' : 'Logout'}
          onPress={handleLogout}
          disabled={loading}
          loading={loading}
          color="error"
          containerStyle={{marginTop: 12}}
        />
      </ScrollView>
    </>
  );
};

export default Home;
