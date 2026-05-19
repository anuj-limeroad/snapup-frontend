import React, { useCallback, useState } from 'react';
import {
  StyleSheet,
  Text,
  View,
  FlatList,
  TouchableOpacity,
  Dimensions,
  Image,
  Platform,
  Alert,
} from 'react-native';
import { createStackNavigator } from '@react-navigation/stack';
import { AppColors } from '../utils/AppColors';
import DeviceSetting_SingleBlock from '../components/DeviceSetting_SingleBlock';
import { AppImages } from '../utils/AppImages';
import Background from '../components/Background';
import { hp, wp } from '../utils/dimension';
import { AppFonts } from '../utils/AppFonts';
import { RFValue } from 'react-native-responsive-fontsize';
import {
  findBand,
  restoreFactory,
  setCloseCamera,
  setHourFormat,
  setVibrationEnable,
  syncDeviceTime,
} from '../components/native';
import CameraModal from '../components/Modals/CameraModal';
import { useDispatch, useSelector } from 'react-redux';
import { SetDeviceSetting } from '../redux/Reducers/userData';
import { AppUtils } from '../utils/AppUtils';
import WearingMethod from './WearingMethod';
import { request, PERMISSIONS, RESULTS } from 'react-native-permissions';
import { useFocusEffect } from '@react-navigation/native';
import { setAlarm_repeat_cycle } from '../redux/Reducers/tempData';
const Stack = createStackNavigator();
const { width, height } = Dimensions.get('window');
const responsiveWidth = percentage => Math.round((percentage * width) / 100);
const responsiveHeight = percentage => Math.round((percentage * height) / 100);
function DeviceSetting({ navigation }) {
  const [isVisible, setIsVisible] = useState(false);
  const { deviceSetting } = useSelector(state => state.userData);
  const isConnected = useSelector(state => state?.tempData?.isConnected);
  const dispatch = useDispatch();

  //   useFocusEffect(
  //   useCallback(() => {
  //     dispatch(setAlarm_repeat_cycle([]))
  //   }, []),
  // );

  let data = [
    {
      icon: AppImages.logo,
      title: 'Dial',
      isBack: true,
      screen: 'WatchFaces',
    },

    { icon: AppImages.logo, title: 'Remote control selfie', isBack: true },
    {
      icon: AppImages.logo,
      title: 'Sedentary reminder',
      isBack: true,
      screen: 'SedentaryReminder',
    },
    {
      icon: AppImages.logo,
      title: 'Sleep monitoring',
      isBack: true,
      screen: 'SleepMonitor',
    },
    {
      icon: AppImages.logo,
      title: 'Automatic heart rate measurement',
      isBack: true,
      screen: 'AutoHeartRate',
    },
    {
      icon: AppImages.logo,
      title: 'Alarm Reminder',
      isBack: true,
      screen: 'Alarm',
    },
    {
      icon: AppImages.logo,
      title: 'Do not disturb mode',
      isBack: true,
      screen: 'DND',
    },
    { icon: AppImages.logo, title: '24-hour system', isBack: false },
    { icon: AppImages.logo, title: 'Vibration', isBack: false },
    {
      icon: AppImages.logo,
      title: 'Language setting',
      subtitle: 'Follow the system',
      isBack: true,
      isEnabled: false,
      screen: 'Languages',
    },
    {
      icon: AppImages.logo,
      title: 'Wearing method',
      subtitle: 'Left hand',
      isBack: true,
      isEnabled: false,
      screen: 'WearingMethod',
    },
    {
      icon: AppImages.logo,
      title: 'Raise your hand to brighten the screen',
      subtitle: 'After turning on this feature, it will reduce battery',
      isBack: true,
      screen: 'Raise',
    },
    {
      icon: AppImages.logo,
      title: 'Synchronize system time',
      isBack: true,
      onPress: () => {
        syncDeviceTime();
        AppUtils.showToast('Successfully sync time');
      },
    },
    {
      icon: AppImages.logo,
      title: 'Restore Factory',
      subtitle: 'After confirmation, the device will restore factory',
      isBack: true,
      onPress: () => {
        Alert.alert(
          '',
          `Are you sure you want to restore factory?`,
          [
            {
              text: 'Cancel',
              style: 'cancel',
              onPress: () => { },
            },
            {
              text: 'Yes',
              onPress: async () => {
                restoreFactory();
              },
            },
          ],
          { cancelable: false },
        );
      },
    },
    // { icon: AppImages.logo, title: 'OTA upgrade', isBack: true },
    {
      icon: AppImages.logo,
      title: 'Message Notification',
      isBack: true,
      screen: 'Notification',
    },
    // {
    //   icon: AppImages.logo,
    //   title: 'Repeat Cycle',
    //   isBack: true,
    //   screen: 'RepeatCyc',
    // },
    {
      icon: AppImages.logo,
      title: 'Drink Water Reminder',
      isBack: true,
      screen: 'DrinkWater',
    },
    {
      icon: AppImages.logo,
      title: 'Find my band',
      isBack: true,
    },
  ];
  const requestPermissions = async () => {
    const cameraStatus = await request(PERMISSIONS.ANDROID.CAMERA);
    if (cameraStatus === RESULTS.GRANTED) {
      setIsVisible(true);
    } else {
      Alert.alert(
        'Permission Denied',
        'Camera permission is required to use this feature.',
      );
    }
  };

  return (
    <Background>
      <View style={styles.main}>
        <View
          style={{
            flexDirection: 'row',
            width: '100%',
            alignSelf: 'flex-start',
            marginTop: Platform.OS == 'android' ? hp(1) : 0,
          }}>
          <TouchableOpacity
            hitSlop={60}
            onPress={() => {
              navigation.goBack();
            }}
            style={styles.header}>
            <Image style={styles.arrow} source={AppImages.back_white} />
          </TouchableOpacity>

          <View style={{ width: '80%' }}>
            <Text style={styles.Heading}>Device Settings</Text>
          </View>
        </View>

        <FlatList
          keyExtractor={(item, index) => index?.toString()}
          data={data}
          bounces={false}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={{ paddingVertical: hp(2), paddingBottom: hp(10) }}
          renderItem={({ item, index }) => {
            return (
              <DeviceSetting_SingleBlock
                item={item}
                index={index}
                onToggle={() => {
                  console.log('ontoggle-=-', index)
                  console.log('index-=-', index)
                  if (!isConnected) {
                    Alert.alert(
                      'Watch Not Connected',
                      'Please connect your watch before accessing settings.',
                      [
                        {
                          text: 'OK',
                          onPress: () => console.log('Watch not connected'),
                        },
                      ],
                    );
                    return;
                  }
                  if (index == 7) {
                    setHourFormat(!deviceSetting?.is24hr)
                      .then(() => {
                        console.log('hr changed', !deviceSetting?.is24hr);
                        AppUtils.showToast('Time format changed');
                      })
                      .catch(error => {
                        AppUtils.showToast_error(
                          'Something went went wrong, please try again',
                        );
                      });
                    dispatch(
                      SetDeviceSetting({
                        ...deviceSetting,
                        is24hr: !deviceSetting?.is24hr,
                      }),
                    );
                  } else if (index == 8) {
                    console.log('on toggle-=-=-')
                    setVibrationEnable(!deviceSetting?.vibration)
                      .then(() => {
                        console.log(
                          'vibration  changed',
                          !deviceSetting?.vibration,
                        );
                        AppUtils.showToast('Vibration setting changed.');
                      })
                      .catch(error => {
                        AppUtils.showToast_error(
                          'Something went went wrong, please try again',
                        );
                      });
                    dispatch(
                      SetDeviceSetting({
                        ...deviceSetting,
                        vibration: !deviceSetting?.vibration,
                      }),
                    );
                    // dispatch(SetDeviceSetting({vibration:false,is24hr:false}))
                  }


                }}
                onPress={async () => {
                  // if (!isConnected) {
                  //   Alert.alert(
                  //     'Watch Not Connected',
                  //     'Please connect your watch before accessing settings.',
                  //     [{ text: 'OK', onPress: () => console.log('Watch not connected') }]
                  //   );
                  //   return
                  // }
                  console.log('pressed-=-',index,item.screen)
                  if (index == 1) {
                    if (isConnected) {
                      requestPermissions();
                      // setIsVisible(true)
                    } else {
                      Alert.alert('Please connect to device first');
                    }
                  } else if (item.screen) {
                    item.screen && navigation.navigate(item.screen);
                  }
                  else if (index == 16) {
                    console.log('i am here===')
                    findBand().then((i) => console.log('then find band==>', i)).catch((error) => {
                      AppUtils.showToast_error('Something went wrong. Please check your connection')
                      console.log('error find band===>', error)
                    })
                  }
                  else {
                    item?.onPress && item?.onPress();
                  }
                }}
              />
            );
          }}
        />

        {isVisible && (
          <CameraModal
            onCrossPress={() => {
              setIsVisible(false);
              setCloseCamera()
                .then(i => {
                  console.log('close the camera', i);
                })
                .catch(error => {
                  console.log("can't start camera listner");
                });
            }}
          />
        )}
      </View>
    </Background>
  );
}

// Create the SettingsStack here
const SettingsStack = () => {
  return (
    <Stack.Navigator>
      <Stack.Screen
        name="DeviceSetting"
        component={DeviceSetting}
        options={{ headerShown: false }}
      />

      <Stack.Screen
        name="WearingMethod"
        component={WearingMethod}
        options={{ headerShown: false }}
      />
    </Stack.Navigator>
  );
};

export default SettingsStack;

const styles = StyleSheet.create({
  main: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: wp(5),
  },
  Heading: {
    fontSize: RFValue(27),
    fontWeight: '400',
    color: AppColors.white,
    fontFamily: AppFonts.Medium_ws,
    width: '80%',
  },
  title: {
    fontSize: RFValue(13),
    fontWeight: '400',
    color: AppColors.textLight_grey,
    fontFamily: AppFonts.Medium_ws,
  },
  profilePic: {
    height: wp(10),
    width: wp(10),
    borderRadius: wp(10),
    backgroundColor: AppColors.primary_light,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: hp(0.5),
  },
  arrow: {
    resizeMode: 'contain',
    width: responsiveWidth(7),
    height: responsiveHeight(4),
  },
  header: {
    width: wp(10),
    height: hp(5),
    justifyContent: 'center',
  },
});
