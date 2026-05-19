import { Alert, Image, Linking, Platform, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import React from 'react';
import { useNavigation } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import Pairing from '../screens/Looking Device';
import { hp, wp } from '../utils/dimension';
import { AppImages } from '../utils/AppImages';
import { RFValue } from 'react-native-responsive-fontsize';
import { AppFonts } from '../utils/AppFonts';
import { AppColors } from '../utils/AppColors';
import HomeStack from './HomeStack';
import ShopStack from './ShopStack';
import DeviceSetting from '../screens/DeviceSetting';
import { useSelector } from 'react-redux';
import { getBluetoothStatusOnOff } from '../components/native';

const TabNavigator = () => {
  const Tab = createBottomTabNavigator();
  const navigation = useNavigation()
  const { isConnected } = useSelector(state => state?.tempData)

  const onSettingsTabPress = (e) => {
    // navigation.navigate('Settings');
    // return
    if (isConnected) {
      navigation.navigate('Settings');
    } else {
      Alert.alert(
        'Watch Not Connected',
        'Please connect your watch before accessing settings.',
        [{ text: 'OK', onPress: () => console.log('Watch not connected') }]
      );
    }

    e.preventDefault();
  };

  const ShowMessage = () => {
    Alert.alert(
      'Bluetooth',
      'Please turn on Bluetooth for scanning devices.',
      [
        {
          text: 'Cancel',
          style: 'cancel',
          onPress: () => {
            navigation.goBack();
          },
        },
        {
          text: 'Setting',
          onPress: () => {
            Platform.OS === 'ios'
              ? Linking.openURL('App-Prefs:Bluetooth')
              : Linking.sendIntent('android.settings.BLUETOOTH_SETTINGS');
          },
        },
      ],
      { cancelable: false },
    );
  }


  const onPairingTabPress = (e) => {
    getBluetoothStatusOnOff()
      .then(i => {
        if (i) {
          navigation.navigate('Pairing');
        }
        else {
          ShowMessage()
        }

      })
      .catch(error => {
        ShowMessage()
      })
    e.preventDefault();
  };
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        tabBarStyle: {
          backgroundColor: 'rgba(18, 17, 17, 1)',
          borderWidth: 1,
          borderColor: 'rgba(18, 17, 17, 1)',
          height: hp(9),
          width: '100%',
          alignSelf: 'center',
          borderTopLeftRadius: 20,
          borderTopRightRadius: 20,
          position: 'absolute',
          bottom: 0,
          elevation: 10,
          shadowColor: '#000',
          shadowOffset: { width: 0, height: 2 },
          shadowOpacity: 0.3,
          shadowRadius: 4,
          overflow: 'hidden',
        },
        tabBarIcon: ({ focused, color, size }) => {
          let iconName;

          if (route.name === 'Home') {
            iconName = AppImages.home;
          } else if (route.name === 'Pairing') {
            iconName = AppImages.search;
          } else if (route.name === 'Shop') {
            iconName = AppImages.shop;
          } else if (route.name === 'Settings') {
            iconName = AppImages.setting;
          }
          //  else if (route.name === 'Logout') {
          //   iconName = focused ? 'exit' : 'exit-outline';
          // } else if (route.name === 'BT') {
          //   iconName = focused ? 'bluetooth' : 'bluetooth-outline';
          // }

          return (
            <Image
              source={iconName}
              style={styles.icon}
              tintColor={focused ? AppColors.primary_light : AppColors.white}
            />
          );
        },
        tabBarLabel: ({ focused }) => {
          return focused ? (
            <Text
              style={{
                fontSize: RFValue(9),
                fontFamily: AppFonts.Medium_ws,
                marginTop: hp(-1),
                color: focused ? AppColors.primary_light : AppColors.white,
              }}>
              {route.name}
            </Text>
          ) : null;
        },
        tabBarShowLabel: true,
        tabBarItemStyle: {
          alignItems: 'center', // Center items horizontally
          justifyContent: 'center', // Center items vertically
        },
        tabBarActiveTintColor: 'white', // Color for the active tab
        tabBarInactiveTintColor: 'gray', // Color for inactive tabs
      })}>
      <Tab.Screen
        name="Home"
        component={HomeStack}
        options={{
          headerShown: false,
        }}
      />

      <Tab.Screen
        name="Pairing"
        component={Pairing}
        options={{
          headerShown: false,
          tabBarButton: (props) => (
            <View {...props}>
              <TouchableOpacity onPress={(e) => onPairingTabPress(e)}>
                {props.children}
              </TouchableOpacity>
            </View>
          ),
        }}
      />

      <Tab.Screen
        name="Shop"
        component={ShopStack}
        options={{
          headerShown: false,
        }}
      />

      {/* <Tab.Screen
        name="Journal"
        component={Devices}
        options={{headerShown: false}}
      /> */}
      <Tab.Screen
        name="Settings"
        component={DeviceSetting}
        options={{
          headerShown: false,
          tabBarButton: (props) => (
            <View {...props}>
              <TouchableOpacity
                onPress={(e) => onSettingsTabPress(e)}
              >
                {props.children}
              </TouchableOpacity>
            </View>
          ),
        }}
      />
      {/* <Tab.Screen
        name="UserProfile"
        component={UserProfile}
        options={{headerShown: false,
          tabBarButton: () => null,
        }}
      /> */}
      {/*  <Tab.Screen
        name="BN"
        component={BluetoothNeckband}
        options={{headerShown: false}}
      />
      <Tab.Screen
        name="Logout"
        component={Logout}
      />
      <Tab.Screen
        name="BT"
        component={Bluetooth}
      /> */}
    </Tab.Navigator>
  );
};

export default TabNavigator;

const styles = StyleSheet.create({
  icon: {
    height: wp(5),
    width: wp(5),
    maxHeight: 25,
    maxWidth: 25,
  },
});
