import React from 'react';
import {NavigationContainer} from '@react-navigation/native';
import {createStackNavigator} from '@react-navigation/stack';
import SplashScreenView from '../components/SplashScreenView';
import GetStarted from '../components/GetStarted';
import CredsLogin from '../components/CredsLogin';
import SignUp from '../components/SignUp';
import PasswordLogin from '../components/PasswordLogin';
import UserProfile from '../components/UserProfile';
import ForgotPassword from '../components/ForgotPassword';
import ForgotDigitCode from '../components/ForgotDigitCode';
import NewPassword from '../components/NewPassword';
import TabNavigator from './TabNavigator';
import SedentaryReminder from '../screens/SedentaryReminder';
import AutoHeartRate from '../screens/AutoHeartRate';
import SleepMonitoring from '../screens/SleepMonitoring';
import DNDmode from '../screens/DNDmode';
import Languages from '../screens/Languages';
import RaiseBrighten from '../screens/RaiseBrighten';
import Notifications from '../screens/Notifications';
import DrinkingWater from '../screens/DrinkingWater';
import HeartRateDetail from '../screens/Details/HeartRateDetail';
import BloodOxygenDetail from '../screens/Details/BloodOxygenDetail';
import BloodPressureDetail from '../screens/Details/BloodPressureDetail';
import HeartRateStates from '../screens/Details/HeartRateStates';
import BloodPressureStates from '../screens/Details/BloodPressureStates';
import StepStates from '../screens/Details/StepsStates';
import AlarmReminder from '../screens/AlarmReminder';
import RepeatCycle from '../screenComponents/RepeatCycle';
import WatchFaces from '../screens/Details/WatchFaces';

const Stack = createStackNavigator();

const NonAuthStack = () => {
  return (
    // <NavigationContainer>
    <Stack.Navigator initialRouteName="TabNavigator">
      <Stack.Screen
        name="TabNavigator"
        component={TabNavigator}
        options={{headerShown: false}}
      />
      <Stack.Screen
        name="SedentaryReminder"
        component={SedentaryReminder}
        options={{headerShown: false, tabBarVisible: false}}
      />
      <Stack.Screen
        name="SleepMonitor"
        component={SleepMonitoring}
        options={{headerShown: false, tabBarVisible: false}}
      />
      <Stack.Screen
        name="AutoHeartRate"
        component={AutoHeartRate}
        options={{headerShown: false, tabBarVisible: false}}
      />
      <Stack.Screen
        name="DND"
        component={DNDmode}
        options={{headerShown: false, tabBarVisible: false}}
      />
      <Stack.Screen
        name="Languages"
        component={Languages}
        options={{headerShown: false, tabBarVisible: false}}
      />
      <Stack.Screen
        name="Raise"
        component={RaiseBrighten}
        options={{headerShown: false}}
      />
      <Stack.Screen
        name="Notification"
        component={Notifications}
        options={{headerShown: false}}
      />
      <Stack.Screen
        name="DrinkWater"
        component={DrinkingWater}
        options={{headerShown: false}}
      />
      <Stack.Screen
        name="HeartRateDetail"
        component={HeartRateDetail}
        options={{headerShown: false}}
      />
      <Stack.Screen
        name="BloodOxygenDetail"
        component={BloodOxygenDetail}
        options={{headerShown: false}}
      />
      <Stack.Screen
        name="BloodPressureDetail"
        component={BloodPressureDetail}
        options={{headerShown: false}}
      />
      <Stack.Screen
        name="HeartRateStates"
        component={HeartRateStates}
        options={{headerShown: false}}
      />
      <Stack.Screen
        name="BloodPressureStates"
        component={BloodPressureStates}
        options={{headerShown: false}}
      />
      <Stack.Screen
        name="StepStates"
        component={StepStates}
        options={{headerShown: false}}
      />
      <Stack.Screen
        name="Alarm"
        component={AlarmReminder}
        options={{headerShown: false}}
      />
      <Stack.Screen
        name="RepeatCyc"
        component={RepeatCycle}
        options={{headerShown: false}}
      />
      <Stack.Screen
        name="WatchFaces"
        component={WatchFaces}
        options={{headerShown: false}}
      />
    </Stack.Navigator>
  );
};
export default NonAuthStack;
