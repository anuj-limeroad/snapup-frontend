import React, { useEffect, useState } from 'react';
import {
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
  Dimensions,
  Image,
  Alert,
  Linking,
  Platform,
  Pressable,
} from 'react-native';
import Background from '../components/Background';
import Animated from '../components/Animated';
import { AppImages } from '../utils/AppImages';
import { hp, wp } from '../utils/dimension';
import { RFValue } from 'react-native-responsive-fontsize';
import { AppColors } from '../utils/AppColors';
import { AppFonts } from '../utils/AppFonts';
import {
  connectBTRetry,
  disconnectDevice,
  enableStepAutoUpdate,
  findBand,
  getBluetoothStatusOnOff,
  getDeviceBattery,
  listenToDeviceScans,
  onStartConnect,
  pushDial,
  requestAlarmClock,
  restoreFactory,
  setAlarmClock,
  setCameraOpen,
  setDndSettings,
  setDrinkWaterReminder,
  setHeartAuto,
  setHourFormat,
  setLanguage,
  setProfile,
  setRaiseBrighten,
  setSedentaryRemind,
  setSleepMonitring,
  setVibrationEnable,
  syncTodayHistory,
  watchSdkEmitter,
} from '../components/native';
import { useFocusEffect, useIsFocused } from '@react-navigation/native';
import { AppUtils } from '../utils/AppUtils';
import { useDispatch, useSelector } from 'react-redux';
import {
  setConnected_device,
  setIsconnected,
  setLoader,
} from '../redux/Reducers/tempData';
import Connecting from '../components/Modals/Connecting';
import { setDeviceAddress } from '../redux/Reducers/userData';
import RNFS from 'react-native-fs';
import FastImage from 'react-native-fast-image';


// Get screen dimensions
const { width, height } = Dimensions.get('window');

// Utility functions for responsive dimensions
const responsiveWidth = percentage => Math.round((percentage * width) / 100);
const responsiveHeight = percentage => Math.round((percentage * height) / 100);

const Pairing = ({ navigation }) => {
  const { connected_device, isConnected } = useSelector(state => state?.tempData);

  const [devicesList, setDevicesList] = useState([]);
  const [bluetoothStatus, setBluetoothStatus] = useState(true);
  const dispatch = useDispatch();
  const [count, setCount] = useState(25);
  const [connecting_vis, setConnecting_vis] = useState(false);
  const isFocused = useIsFocused()

  useFocusEffect(
    React.useCallback(async () => {
      listenToDeviceScans();
      let interval;
      let bleDevicesListener;
      console.log('i am inside listners');
      setTimeout(() => {
        try {
          console.log('i am here in device searching');
          bleDevicesListener = watchSdkEmitter.addListener(
            'bleDevices',
            devices => {
              dispatch(setLoader(false));
              // console.log('Received devices:', devices);
              setDevicesList([...devices]);
            },
          );
        } catch (error) {
          dispatch(setLoader(false));
          console.log('error while adding listener devceice list', error);
        }
      }, 1000);


      const connectionStatusListener = watchSdkEmitter.addListener(
        'connectionStatus',
        status => {
          console.log('Connection status:', status);
          //****** connecting modal start ********* */
          if (status?.isConnecting == false) {
            setConnecting_vis(false);
          } else {
            setConnecting_vis(true);
          }
          //****** connecting modal end ********* */
          connectBTRetry().then((i) => console.log('connectBTRetry then====', i)).catch((error) => {
            console.log('connectBTRetry catch====', error)
          })

          if (status?.isConnecting) {
            dispatch(
              setConnected_device({
                deviceAddress: connected_device?.deviceAddress,
                status: 'connecting',
              }),
            );
          }

          if (status?.isConnected) {
            dispatch(
              setConnected_device({
                deviceAddress: connected_device?.deviceAddress,
                status: 'connected',
              }),
            );
            // dispatch(setDeviceAddress(connected_device?.deviceAddress))
            // dispatch(setIsconnected(true));
            enableStepAutoUpdate(true).then(() => {
              console.log('Step auto-update enabled');
            });

            if (isFocused) {
              navigation.goBack();
              AppUtils.showToast('Connected to device.');
            }
          } else {
            // dispatch(setIsconnected(false));
          }
        },
      );

      // Start interval to check Bluetooth status
      interval = setInterval(() => {
        getBluetoothStatusOnOff()
          .then(i => {
            setBluetoothStatus(i);
          })
          .catch(console.log);
      }, 300);

      // Cleanup function when screen loses focus or is unmounted
      return () => {
        if (interval) clearInterval(interval);
        bleDevicesListener.remove();
        connectionStatusListener.remove();
        console.log('Listeners removed');
      };
    }, []),
  );

  useEffect(() => {
    if (!bluetoothStatus) {
      Alert.alert(
        'Bluetooth',
        `Please turn on bluetooth for scanning devices.`,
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
            onPress: async () => {
              Platform.OS === 'ios'
                ? Linking.openURL('App-Prefs:Bluetooth')
                : Linking.sendIntent('android.settings.BLUETOOTH_SETTINGS');
            },
          },
        ],
        { cancelable: false },
      );
    }
    return () => {
      dispatch(setLoader(false));
    };
  }, [bluetoothStatus]);



  //*****************  for changing the face (by changing the bin to baase64)  *****************/
  const setWatchFaceFromBinFile = async () => {
    try {
      // ****** working bin files*******
      const assetPath = '00000101000001B9.bin'; //its working
      //  const assetPath = '0000010100000064.bin'; //its working
      //  const assetPath = '0000010100000062.bin'; //its working
      // const assetPath = '000001010000004D.bin'; //its working
      // const assetPath = '000001010000002F.bin'; //its working
      // const assetPath = '00000001000002B7.bin'; 
      // const assetPath = '00000001000002A3.bin'; 
      // const assetPath = '00000001000001D7.bin'; 
      // const assetPath = '00000001000001A8.bin'; 
      // const assetPath = '00000001000001A6.bin'; 
      // const assetPath = '00000001000001A5.bin'; 
      // const assetPath = '00000101000000D9.bin';
      // const assetPath = '00000001000000D5.bin';
      // const assetPath = '00000001000000C8.bin'; 
      // const assetPath = '00000101000000C2.bin'; 
      // const assetPath = '00000001000000C1.bin'; 
      // const assetPath = '00000101000000B4.bin';


      // ****** not working bin files*******
      // const assetPath = '0000010100000039.bin'; 
      // const assetPath = '00000001000002C8.bin';
      // const assetPath = '00000001000002C4.bin'; 
      // const assetPath = '00000001000002BA.bin'; 
      // const assetPath = '00000001000002AA.bin'; 
      // const assetPath = '00000001000002A7.bin'; 
      // const assetPath = '00000001000002A2.bin'; 
      // const assetPath = '00000001000001F1.bin'; 
      // const assetPath = '00000001000001F0.bin'; 
      // const assetPath = '00000001000001EE.bin'; 
      // const assetPath = '00000001000001ED.bin'; 
      // const assetPath = '00000001000001EB.bin'; 
      // const assetPath = '00000001000001EA.bin'; 
      // const assetPath = '00000001000001E9.bin'; 
      // const assetPath = '00000001000001E8.bin'; 
      //const assetPath = '00000001000001E7.bin'; 
      // const assetPath = '00000001000001E6.bin'; 
      // const assetPath = '00000001000001E1.bin'; 
      // const assetPath = '00000001000001E0.bin'; 
      // const assetPath = '00000001000001DE.bin'; 
      // const assetPath = '00000001000001C6.bin'; 
      // const assetPath = '00000001000001C2.bin'; 
      // const assetPath = '00000001000001C0.bin'; 
      // const assetPath = '00000001000001BE.bin'; 
      // const assetPath = '00000001000001AB.bin'; 
      // const assetPath = '00000001000000F3.bin'; 
      // const assetPath = '00000001000000EC.bin'; 
      // const assetPath = '000001010000000D.bin'; 
      // const assetPath = '00000001000000D4.bin'; 
      //const assetPath = '00000001000000D2.bin'; 
      // const assetPath = '00000001000000BC.bin'; 
      // const assetPath = '00000001000000AE.bin'; 
      // const assetPath = '00000001000000A5.bin'; 

      const fileContents = await RNFS.readFileAssets(assetPath, 'base64'); // Read as Base64
      console.log('File contents in Base64:', fileContents);
      const fileData = await RNFS.readFileAssets(assetPath, 'ascii');

      pushDial(fileContents)
        .then(() => {
          console.log('Watch face set successfully');
        })
        .catch((error) => {
          console.error('Error setting watch face:', error);
        });
      // setAppPush(true)


    } catch (error) {
      console.error('Error reading file from assets:', error);
    }
  };


  return (
    <Background>
      <View style={styles.HeadingContainer}>
        <View style={{ flexDirection: 'row' }}>
          <TouchableOpacity
            hitSlop={60}
            onPress={() => {
              navigation.goBack();
            }}
            style={styles.header}>
            <Image style={styles.arrow} source={AppImages.back_white} />
          </TouchableOpacity>

          <View>
            <Text style={styles.Heading}>
              Looking for {'\n'}
              your device
            </Text>

            <Text style={styles.tittle}>
              Just make sure that your device {'\n'}
              and phone’s Bluetooth are turned on
            </Text>
          </View>

          <Pressable hitSlop={5} style={styles.iconContainer}>
            <FastImage source={AppImages.smartwatch} style={{ height: wp(10), width: wp(10) }} tintColor={isConnected ? '#008000' : '#F0F2EF'} resizeMode='contain' />
          </Pressable>
        </View>

        <View style={styles.AnimatedContainer}>
          <Animated devicesList={devicesList} />
        </View>
        <View style={styles.PairLaterBtnComponent}>
          <TouchableOpacity
            onPress={async () => {
              try {
                navigation.goBack()
                // setDndSettings(false, 8, 23, 9, 46);  //enablem, start hour,start min, end hr, end min
                // setProfile(0, 10, 101, 10)              //gender (0:F,1:M), age,height weight
                // setSleepMonitring(true, 8, 11, 9, 11);+
                // setHeartAuto(true,true,12,19,12,23,60)   //
                // getDeviceBattery().then()
                // setHourFormat(false)   //is 24hr
                // setVibrationEnable(true)
                // setLanguage(count).then(()=>{
                //   console.log("Language set =====>>.",count);
                //   setCount(count+1)
                // })
                // setRaiseBrighten(true,8,10,23,11)
                // restoreFactory()
                // setCameraOpen().then((i)=>{
                //   console.log('open the camera',i)
                // })
                // setAlarmClock({ hour: 7, minute: 30, repeat: 1 }).then(response => {
                //   console.log('set alarm',response);
                // })
                // .catch(error => {
                //   console.error('error set alarm',error);
                // });
                // setSedentaryRemind(true,true,15,45,"10:00",'11:00',1)
                // setDrinkWaterReminder(1, 1, 60, 15, 18, 0)
                // syncTodayHistory()
                //   .then((i) => {
                //     console.log('watch has been synced', i);
                //   })
                //   .catch((error) => {
                //     console.log('error while syncing today\'s history', error);
                //   });
                // requestAlarmClock().then((i) => {
                //   console.log('request alarm clock', i);
                // });
                // requestAlarmClock()
                // findBand().then((i)=>console.log('then find band==>',i)).catch((error)=>console.log('error find band===>',error))

              } catch (error) {
                console.log('error while set drinking water=======???', error);
              }

            }}
            style={styles.PairLaterBtn}>
            <Text style={styles.PairLaterBtnTxt}>Pair Later</Text>
          </TouchableOpacity>

        </View>
        <View style={styles.ErrorTxtContainer}>
          <Text style={styles.ErrorTxt}>
            Unable to search or pair your device?
          </Text>
        </View>
      </View>
      {connecting_vis && <Connecting />} 
    </Background>
  );
};

const styles = StyleSheet.create({
  HeadingContainer: {
    flex: 1,
    paddingHorizontal: wp(5),
  },
  Heading: {
    fontSize: RFValue(22), // Responsive font size
    fontWeight: '400',
    color: AppColors.white,
    fontFamily: AppFonts.Medium_ws,
  },
  tittle: {
    fontSize: RFValue(12), // Responsive font size
    fontWeight: '300',
    color: '#979797',
    marginTop: hp(1), // Margin top with percentage-based units
    fontFamily: AppFonts.Medium_ws,
  },
  AnimatedContainer: {
    marginVertical: hp(10), // Margin for vertical spacing
    alignItems: 'center', // Center align animated component
  },
  PairLaterBtnComponent: {
    alignItems: 'center',
    marginVertical: responsiveHeight(4), // Margin for vertical spacing
  },
  PairLaterBtn: {
    width: responsiveWidth(85), // Responsive width
    height: responsiveHeight(5), // Res ponsive height
    borderColor: '#ffffff',
    borderWidth: 0.5,
    backgroundColor: '#3A3A3A',
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: responsiveHeight(3.5), // Responsive border radius
  },
  PairLaterBtnTxt: {
    fontSize: responsiveWidth(5), // Responsive font size
    fontWeight: '400',
    color: '#FFFFFF',
    fontFamily: AppFonts.Medium_ws,
  },
  ErrorTxtContainer: {
    alignItems: 'center',
    marginTop: hp(-2),
  },
  ErrorTxt: {
    color: '#979797',
    fontSize: RFValue(12), // Responsive font size
    fontWeight: '300',
    textAlign: 'center',
    fontFamily: AppFonts.Medium_ws,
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
    // marginBottom: hp(-4),
    // borderColor: 'white',
    // borderWidth: 1,
  },
});
export default Pairing;
