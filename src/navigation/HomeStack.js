import React from 'react';
import {createStackNavigator} from '@react-navigation/stack';
import UserProfile from '../components/UserProfile';
import PairDevice from '../screens/PairDevice';
import Pairing from '../screens/Looking Device';
import DeviceSetting from '../screens/DeviceSetting';
import CameraScreen from '../screens/Camera';
import SedentaryReminder from '../screens/SedentaryReminder';

const Stack = createStackNavigator();

const HomeStack = () => {
  return (
    // <NavigationContainer>
    <Stack.Navigator>
      <Stack.Screen
        name="PairDevice"
        component={PairDevice}
        options={{headerShown: false}}
      />
      <Stack.Screen
        name="UserProfile"
        component={UserProfile}
        options={{headerShown: false}}
      />
      <Stack.Screen
        name="Pairing"
        component={Pairing}
        options={{headerShown: false}}
      />
      <Stack.Screen
        name="DeviceSetting"
        component={DeviceSetting}
        options={{headerShown: false}}
      />
      {/* <Stack.Screen
        name="CameraScreen"
        component={CameraScreen}
        options={{headerShown: false}}
      /> */}
      <Stack.Screen
      name='SedentaryReminder'
      component={SedentaryReminder}
      options={{headerShown: false}}/>
    
    </Stack.Navigator>
  );
};
export default HomeStack;
