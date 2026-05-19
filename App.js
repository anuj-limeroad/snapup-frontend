import React, { useEffect } from 'react';
import AppNavigator from './src/navigation/AppNavigator';
import { AuthProvider } from './src/context/AuthContext';
import Orientation from 'react-native-orientation-locker';
import { Provider } from 'react-redux';
import { persistor, store } from './src/redux/Store/store';
import { PersistGate } from 'redux-persist/integration/react';
import { Alert, LogBox, PermissionsAndroid, Platform } from 'react-native';
import { initWatchSdk, onStartConnect } from './src/components/native';
import DeviceSetting from './src/screens/DeviceSetting';
import crashlytics from '@react-native-firebase/crashlytics';
import { check, PERMISSIONS, request, RESULTS } from 'react-native-permissions';

const App = () => {

  const requestPermissions = async () => {
    try {
      if (Platform.OS === 'android') {
        const permissions = [
          PERMISSIONS.ANDROID.BLUETOOTH_CONNECT,
          PERMISSIONS.ANDROID.BLUETOOTH_SCAN,
          PERMISSIONS.ANDROID.ACCESS_FINE_LOCATION,
          PERMISSIONS.ANDROID.POST_NOTIFICATIONS,
          PERMISSIONS.ANDROID.READ_CALL_LOG,
          PERMISSIONS.ANDROID.READ_CONTACTS,
          PERMISSIONS.ANDROID.READ_PHONE_STATE,
        ];

        for (const permission of permissions) {
          const result = await check(permission);
          if (result !== RESULTS.GRANTED) {
            const requestResult = await request(permission);
            if (requestResult !== RESULTS.GRANTED) {
              console.warn(`${permission} denied`);
            }
          }
        }
      }
    } catch (error) {
      console.error('Permission error:', error);
    }
  };


  useEffect(() => {
    if (Platform.OS === 'android') {
      setTimeout(() => {
        requestPermissions();
      }, 1000);
    }
    LogBox.ignoreAllLogs()
    Orientation.lockToPortrait();
  }, []);

  useEffect(() => {
    try {
      if (Platform.OS == 'android') {
        initWatchSdk().then(() => {
          // onStartConnect();
          console.log('module is initialize')
        }).catch(console.error);
      }
    }
    catch (error) {
      console.log('watch sdk initialize error : ', error)
    }
  }, []);

  const requestPermissionss = async () => {
    return
    try {
      const locationPermission = await PermissionsAndroid.request(
        PermissionsAndroid.PERMISSIONS.ACCESS_FINE_LOCATION,
      );
      console.log('locationPermission=====>', locationPermission)
      const bluetoothConnectPermission = await PermissionsAndroid.request(
        PermissionsAndroid.PERMISSIONS.BLUETOOTH_CONNECT,
      );
      console.log('bluetoothConnectPermission=====>', bluetoothConnectPermission)

      const bluetoothScanPermission = await PermissionsAndroid.request(
        PermissionsAndroid.PERMISSIONS.BLUETOOTH_SCAN,
      ); 2
      console.log('bluetoothScanPermission=====>', bluetoothScanPermission)

      // if (
      //   locationPermission !== PermissionsAndroid.RESULTS.GRANTED ||
      //   bluetoothConnectPermission !== PermissionsAndroid.RESULTS.GRANTED ||
      //   bluetoothScanPermission !== PermissionsAndroid.RESULTS.GRANTED
      // ) {
      //   Alert.alert(
      //     'Permissions Required',
      //     'Please grant all required permissions.',
      //   );
      // }
    } catch (err) {
      console.warn(err);
    }
  };




  return (
    <Provider store={store}>
      <PersistGate loading={null} persistor={persistor}>
        <AuthProvider>
          <AppNavigator />
          {/* <DeviceSetting/> */}
        </AuthProvider>
      </PersistGate>
    </Provider>
  );
};

export default App;