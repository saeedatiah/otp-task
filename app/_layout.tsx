import { useColorScheme } from '@/hooks/use-color-scheme';
import { DarkTheme, DefaultTheme, ThemeProvider } from '@react-navigation/native';
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { StatusBar } from 'expo-status-bar';
import 'react-native-reanimated';
import Home from './(pages)/Home';
import Login from './(pages)/login';
import OTPScreen from './(pages)/OTPScreen';
import SignUp from './(pages)/SignUp';

export const unstable_settings = {
  anchor: '(tabs)',
};
const Stack = createNativeStackNavigator();

export default function RootLayout() {
  const colorScheme = useColorScheme();

  return (
    <ThemeProvider value={colorScheme === 'dark' ? DarkTheme : DefaultTheme}>
      <Stack.Navigator initialRouteName="Login"  screenOptions={{
    headerShown: false, 
  }}>
        <Stack.Screen
          name="Login"
          component={Login}
          options={{ title: 'تسجيل الدخول' }}
        />
       
        <Stack.Screen
          name="SignUp"
          component={SignUp}
          options={{ title: 'SignUp' }}
        />
      <Stack.Screen
          name="Home"
          component={Home}
          options={{ title: 'Home' }}
        />
       
        
<Stack.Screen
  name="OTPScreen"
  component={OTPScreen}
  initialParams={{ email: '' }}
  options={{ title: 'Verify OTP' }}
/>
       
        
        
      </Stack.Navigator>
      {/* <View id="recaptcha-container"></View> */}
      <StatusBar style="auto" />
    </ThemeProvider>
  );
}
