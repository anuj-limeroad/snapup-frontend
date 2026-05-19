import React, { useCallback, useEffect, useRef, useState } from 'react';
import {
  StyleSheet,
  Text,
  View,
  Dimensions,
  Pressable,
  FlatList,
  Alert,
  Linking,
} from 'react-native';
import Background from '../components/Background'; // Your Background component
import { RFValue } from 'react-native-responsive-fontsize';
import { AppColors } from '../utils/AppColors';
import { AppFonts } from '../utils/AppFonts';
import { hp, wp } from '../utils/dimension';
import Single_data_block from '../screenComponents/Single_data_block';
import { AppImages } from '../utils/AppImages';
import { useDispatch, useSelector } from 'react-redux';
import {
  connectBT,
  connectBTRetry,
  enableBluetooth,
  enableStepAutoUpdate,
  forceSpeaker,
  getBluetoothStatusOnOff,
  isDeviceConnected,
  listenToDeviceScans,
  onStartConnect,
  resetAudioRoute,
  selectBleDevice,
  syncAllHistory,
  syncDeviceTime,
  syncTodayHistory,
  watchSdkEmitter,
} from '../components/native';
import { useFocusEffect } from '@react-navigation/native';
import moment from 'moment';
import {
  setActivityData_Redux,
  setBPData,
  setConnected_device,
  setIsconnected,
  setLoader,
  setSaved_alarms,
} from '../redux/Reducers/tempData';
import { get_user_status, set_user_status } from '../api/Services/services';
import { AppUtils } from '../utils/AppUtils';
import FastImage from 'react-native-fast-image';
import Sound from 'react-native-sound';
import InCallManager from 'react-native-incall-manager';
import { setDeviceAddress } from '../redux/Reducers/userData';

// Get screen dimensions
const { width, height } = Dimensions.get('window');

// Utility functions for responsive dimensions
const responsiveWidth = percentage => Math.round((percentage * width) / 100);
const responsiveHeight = percentage => Math.round((percentage * height) / 100);

let data = [
  { title: 'Step Count', icon: AppImages.foot, data: '0', suggestion: 'Better than the average steps you took last week', screen: 'StepStates' },
  { title: 'Distance', icon: AppImages.location, data: '0kms', suggestion: '', screen: '' },
  { title: 'Heart Rate', icon: AppImages.heart, data: '0 bpm', suggestion: '', screen: 'HeartRateDetail' },
  // { title: 'Sleep', icon: AppImages.sleep, data: '0 hours', suggestion: '', screen: '' },
  { title: 'Blood Oxygen', icon: AppImages.blood, data: '0', suggestion: '', screen: 'BloodOxygenDetail' },
  { title: 'Blood Pressure', icon: AppImages.bloodPressure, data: '00/00', suggestion: '', screen: 'BloodPressureDetail' },
  { title: 'Stress', icon: AppImages.stress, data: 0, suggestion: '', screen: '' },
];

const PairDevice = ({ navigation }) => {
  Sound.setCategory('Playback');

  // Load the sound from Android raw folder
  const bell = new Sound('bell.wav', Sound.AndroidResource, (error) => {
    if (error) {
      console.log('❌ Failed to load sound', error);
    } else {
      console.log('✅ Sound loaded!');
    }
  });

  const auth = useSelector(state => state?.userData?.auth);
  // console.log('data-=d=-=',data)
  const userData = useSelector(state => state?.userData?.user);
  const { token, deviceAddress, stress } = useSelector(state => state?.userData);
  const { isConnected, activityData_redux } = useSelector(
    state => state?.tempData,
  );
  const [activityData, setActivityData] = useState(activityData_redux);
  const [greetingMessage, setGreetingMessage] = useState('Good Morning');
  const dispatch = useDispatch();

  // whatch connection latest code start
  const connectionStatusRef = useRef(isConnected);
  useEffect(() => {
    setInterval(() => {
      CheckConnectionStatus()
    }, 30000);
  }, [])

  const CheckConnectionStatus = async () => {
    console.log('inside CheckConnectionStatus++++++============>')
    isDeviceConnected()
      .then(async (i) => {
        syncDeviceTime()
        // console.log('connectionStatus++++++============>',i)
        dispatch(setIsconnected(i))
        if (!i) {
          connectWatch()
        }
        else {
          await syncAllHistory().then((i) => {
            console.log('syncAllHistory then====', i)


          }).catch((error) => {
            console.log('syncAllHistory catch====', error)
          })
          await syncTodayHistory().then((i) => {
            console.log('syncAllHistory then====', i)


          }).catch((error) => {
            console.log('syncAllHistory catch====', error)
          })

          try {
            connectBTRetry().then((i) => console.log('connectBTRetry then====', i)).catch((error) => {
              console.log('connectBTRetry catch====', error)
            })
          }
          catch (error) {
            console.log('error connectBTRetry -=-=', error)
          }

        }
      })
      .catch((error) => {
        console.log('error while isDeviceConnected', error);
      });
  }

  const connectWatch = async () => {
    try {
      if (deviceAddress) {
        await selectBleDevice(deviceAddress)
          .then(() => {
            dispatch(setDeviceAddress(deviceAddress));
            enableBluetooth()
             syncDeviceTime()
            setTimeout(() => {
              enableStepAutoUpdate(true).then(() => {
                console.log('Step auto-update enabled');
              });
            }, 10000);
          })
          .catch(() => {
            dispatch(setConnected_device({ deviceAddress: '', status: '' }));
          });
      }
    } catch (err) {
      console.log('--****************** Error unable to connect to watch ******************----+', err, connectionStatusRef?.current);
    }
  };

  // watch connection latest code end

  // useEffect(() => {
  //   setInterval(async () => {
  //     console.log('interval chlaaa===')
  //     await connectBTRetry().then((i) => console.log('connectBTRetry then====', error)).catch((error) => console.log('connectBTRetry catch====', error))
  //   }, 10000);
  // }, [])


  // useEffect(() => {
  //   if (isConnected) {
  //     setInterval(async () => {
  //       await connectBT().then((i) => console.log('cnnnectBt====>', i)).catch((error) => console.log('connect Bt catch-===', error));
  //     }, 10000);
  //   }
  // }, [isConnected]);

  useEffect(() => {
    onStartConnect();
    listenToDeviceScans();
  }, []);

  // Function to get greeting based on current hourr
  const getGreetingMessage = () => {
    const hour = new Date().getHours();
    if (hour < 12) {
      return 'Good Morning';
    } else if (hour < 17) {
      return 'Good Afternoon';
    } else {
      return 'Good Evening';
    }
  };

  useFocusEffect(
    useCallback(() => {
      const greeting = getGreetingMessage();
      setGreetingMessage(greeting);
    }, []),
  );

  // Function to update `data` and set `activityData`
  const updateDataWithWatchInfo = watchData => {
    const { step, distance, calories } = watchData;
    data = data.map(item => {
      if (item.title === 'Step Count') {
        return { ...item, data: `${step}` };
      }
      if (item.title === 'Distance') {
        return { ...item, data: `${(distance / 1000).toFixed(2)}kms` };
      }

      SetStats({
        type: 'steps',
        count: step,
        total: 10000,
        calories: calories,
        distance: (distance / 1000).toFixed(2),
      });
      return item;
    });

    setActivityData([...data]);
  };

  // Function to update heart rate data
  const updateHeartRateData = heartRateData => {
    const { heartRate, time } = heartRateData;

    data = data.map(item => {
      if (item.title === 'Heart Rate') {
        return { ...item, data: `${heartRate} bpm`, time };
      }
      return item;
    });
    SetStats({
      type: 'heartrate',
      heartrate: heartRate,
    });
    setActivityData([...data]);
  };

  // Function to update blood oxygen data
  const updateBloodOxygenData = oxygenData => {
    const { bloodOxygen, time } = oxygenData;

    data = data.map(item => {
      if (item.title === 'Blood Oxygen') {
        return { ...item, data: `${bloodOxygen}%`, time };
      }
      return item;
    });
    SetStats({
      type: 'bloodoxygen',
      spo2: bloodOxygen,
    });
    setActivityData([...data]);
  };

  // Function to update blood blood pressure data
  const updateBloodPressureData = (bpData, time) => {

    data = data.map(item => {
      if (item?.title === 'Blood Pressure') {
        return { ...item, data: `${bpData}`, time };
      }
      return item;
    });
    // SetStats({
    //   type: 'bloodoxygen',
    //   spo2: bloodOxygen,
    // });
    setActivityData([...data]);
  };

  // useEffect(() => {
  //   console.log('***************outside useeffect : ', deviceAddress)
  //   if (deviceAddress?.length > 0) {
  //     listenToDeviceScans();
  //     setTimeout(async () => {
  //       if (deviceAddress?.length > 0) {

  //         console.log('***************inside useeffect : ', deviceAddress)
  //         await selectBleDevice(deviceAddress)
  //           .then(() => {
  //             console.log('watch connected to device :================== ', deviceAddress)
  //           })
  //           .catch((err) => {
  //             console.log('watch connection error to devicce :===================1 ', err)
  //             if (deviceAddress?.length > 0) {
  //               // AppUtils.showToast_error(JSON.stringify(err?.message))
  //             }
  //           })
  //       }
  //     }, 2000);
  //   }
  // }, [])




  useEffect(() => {
    if (isConnected) {
      syncDeviceTime();
      watchSdkEmitter.addListener('battery', data => {
        console.log('on battery changed ====>', data);
      });
      watchSdkEmitter.addListener('alarmClockChanged', data => {
        console.log('alarm alarmClockChanged ====>', data);
        dispatch(setSaved_alarms(data?.alarms ?? []));
      });
      watchSdkEmitter.addListener('alarmInfo', data => {
        console.log('alarm infooo ====>', data);
      });
      watchSdkEmitter.addListener('stepChanged', data => {
        console.log('on step changed ====>', data);
        if (data?.step > 0) {
          updateDataWithWatchInfo(data);
        }
      });
      watchSdkEmitter.addListener('onDNDSettingChange', data => {
        console.log('onDNDSettingChange changed =-======>', data);
      });
      watchSdkEmitter.addListener('alarmInfo', data => {
        console.log('alarmInfo changed ======>', data);
      });
      watchSdkEmitter.addListener('heartRate', heartdata => {
        console.log('heart rate changed -=-=-==-=-==,,', heartdata);
        updateHeartRateData(heartdata?.[0]);
      });
      watchSdkEmitter.addListener('sleepInfo', sleeptdata => {
        console.log('sleepInfo data changed -=-=-=-=-=,,', sleeptdata);
      });
      watchSdkEmitter.addListener('bloodOxygen', bloodOxygendata => {
        console.log('bloodOxygen data changed -=-=-==-=-=,,', bloodOxygendata);
        updateBloodOxygenData(bloodOxygendata);
      });
      watchSdkEmitter.addListener('onFindPhone', () => {
        console.log('Find phone start -=-=-==-=-=,,');
        forceSpeaker().then(i => console.log('forceSpeaker====>', i).catch((error) => console.log('forceSpeaker catcj===>', error)))
        InCallManager.start({ media: 'audio' });
        InCallManager.setForceSpeakerphoneOn(true); // true = force to speaker
        InCallManager.setSpeakerphoneOn(true);
        if (bell && bell.isLoaded()) {
          bell.setVolume(1); // Set playback volume to max (within app limits)
          bell.setNumberOfLoops(-1); // Loop until manually stopped
          bell.play((success) => {
            if (!success) {
              console.log('Sound playback failed');
            }
          });

          // Stop sound after 10 seconds
          setTimeout(() => {
            bell.stop(() => {
              console.log('🔕 Bell stopped after 10 seconds');
              InCallManager.setForceSpeakerphoneOn(false);
              InCallManager.stopRingtone();
              InCallManager.stop()
              resetAudioRoute().then(i => console.log('resetAudioRoute====>', i).catch((error) => console.log('resetAudioRoute catch===>', error)))
            });
          }, 5000);
        } else {
          console.log('🔇 Bell not loaded yet');
        }

      });
      watchSdkEmitter.addListener('onFindPhoneEnd', () => {
        console.log('Find phone end -=-=-==-=-=,,');


      });
      watchSdkEmitter.addListener('bloodPressure', bpdata => {
        let bp = `${bpdata?.[0]?.systolic}/${bpdata?.[0]?.diastolic}`;
        updateBloodPressureData(bp, bpdata?.[1])
        console.log('blood pressure data changed -=-=-=-=-=,,', bpdata, bp);
        dispatch(setBPData(bp));
        SetStats({
          type: 'bp',
          bp: bp,
        });
      });

      try {
        watchSdkEmitter.addListener('bloodOxygen', battery => {
          console.log('battery-=-=-==-=-=,,', battery);
        });
      } catch (error) {
        console.log('error while getting battery==>', error);
      }

         syncAllHistory().then((i) => {
            console.log('syncAllHistory then====', i)


          }).catch((error) => {
            console.log('syncAllHistory catch====', error)
          })
           syncTodayHistory().then((i) => {
            console.log('syncAllHistory then====', i)


          }).catch((error) => {
            console.log('syncAllHistory catch====', error)
          })


    }

    const connectionStatusListener = watchSdkEmitter.addListener(
      'connectionStatus',
      status => {
        console.log('Connection status:', status);
        //****** connecting modal start ********* */
        // if (status?.isConnecting == false) {
        //   setConnecting_vis(false);
        // } else {
        //   setConnecting_vis(true);
        // }
        //****** connecting modal end ********* */

        if (status?.isConnecting) {
          dispatch(
            setConnected_device({
              deviceAddress: '',
              status: 'connecting',
            }),
          );
        }

        if (status?.isConnected) {
          dispatch(
            setConnected_device({
              deviceAddress: deviceAddress,
              status: 'connected',
            }),
          );
          // dispatch(setDeviceAddress(connected_device?.deviceAddress))
          dispatch(setIsconnected(true));
          enableStepAutoUpdate(true).then(() => {
            console.log('Step auto-update enabled');
          });
          AppUtils.showToast('Connected to device.');
        } else {
          dispatch(setIsconnected(false));
        }
      },
    );
  }, [isConnected]);

  //update stats to data variable
  // Function to update the data based on the API responses
  const updateData = apiResponse => {
    data = data.map(item => {
      switch (item.title) {
        case 'Step Count':
          return { ...item, data: `${apiResponse?.steps?.count}` };
        case 'Distance':
          return { ...item, data: `${apiResponse?.steps?.distance} kms` };
        case 'Heart Rate':
          return { ...item, data: `${apiResponse?.heartrate?.beats} bpm` };
        case 'Sleep':
          return { ...item, data: apiResponse?.sleep?.sleep };
        case 'Blood Oxygen':
          return { ...item, data: `${apiResponse?.spo2?.spo2}%` };
        case 'Blood Pressure':
          return { ...item, data: `${apiResponse?.bp?.bp} mmHg` };
        case 'Stress':
          return {
            ...item,
            data:
              apiResponse?.stress?.stress === 'low'
                ? 'Mild Stress'
                : apiResponse?.stress?.stress,
          };
        default:
          return item;
      }
    });

    dispatch(setActivityData_Redux([...data]));
    setActivityData([...data]);
  };

  //get user activity stats
  async function GetStats() {
    // dispatch(setLoader(true));

    try {
      const res = await get_user_status(token);
      // console.log('states response=====>>', JSON.stringify(res))
      dispatch(setLoader(false));
      if (res?.status == 200) {
        updateData(res?.data?.data);
        dispatch(setBPData(res?.data?.data?.bp?.bp ?? ''));
      }
    } catch (err) {
      dispatch(setLoader(false));
      console.log('error while getting user states', err);
    }
  }

  useFocusEffect(
    useCallback(() => {
      GetStats();
    }, []),
  );



  async function SetStats(body) {
    if (!auth) {
      return;
    }

    try {
      const res = await set_user_status(body, token);
      // console.log('states set response====>>', token,'============>>>>',res)
      dispatch(setLoader(false));
      if (res?.status == 200) {
      } else {
        AppUtils.showToast_error(res?.data?.message ?? '');
      }
    } catch (err) {
      dispatch(setLoader(false));
      console.log('error while updating user states', err);
    }
  }

  const ShowMessage = () => {
    Alert.alert(
      'Bluetooth',
      'Please turn on Bluetooth for scanning devices.',
      [
        {
          text: 'Cancel',
          style: 'cancel',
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

  const connectToWatch = () => {
    getBluetoothStatusOnOff()
      .then(i => {
        return
        if (i) {
          if (isConnected) {

            return
          }
          else if (!isConnected && (deviceAddress?.length > 0)) {
            console.log('inside else if')
            listenToDeviceScans();
            setTimeout(async () => {
              if (deviceAddress?.length > 0) {

                console.log('***************inside useeffect : ', deviceAddress)
                await selectBleDevice(deviceAddress)
                  .then(() => {
                    console.log('watch connected to device :================== ', deviceAddress)
                  })
                  .catch((err) => {
                    console.log('watch connection error to device :===================2 ', err)
                    if (deviceAddress?.length > 0) {
                      AppUtils.showToast_error(JSON.stringify(err?.message))
                    }
                  })
              }
            }, 2000);
          }
          else {
            console.log('inside else')
            // navigation.navigate('TabNavigator', { screen: "Pairing" })
          }
        }
        else {
          ShowMessage()
        }

      })
      .catch(error => {
        ShowMessage()
      })
  }

  return (
    <Background>
      <View style={styles.HeadingContainer}>
        <View style={styles.headingMain}>
          <Text style={styles.Heading}>
            {greetingMessage}, {'\n'}
            {userData?.firstname}
          </Text>


          <View style={styles.headerRightContainer} >
            <Pressable hitSlop={5} style={styles.iconContainer}
              onPress={async () => {
                connectToWatch()

              }}
            >
              <FastImage source={AppImages.smartwatch} style={{ height: wp(10), width: wp(10) }} tintColor={isConnected ? '#008000' : '#F0F2EF'} resizeMode='contain' />
            </Pressable>
            <Pressable
              onPress={() => {
                navigation.navigate('UserProfile');
              }}
              style={styles.profilePic}>
              <Text style={styles.nameChar}>
                {userData?.firstname?.[0] ?? ''}
              </Text>
            </Pressable>
          </View>


        </View>
        <Text style={styles.title}>{moment().format('DD MMM YYYY')}</Text>
      </View>
      {/* <View style={styles.PairDeviceBtnComponent}>
        <TouchableOpacity
          onPress={() => navigation.navigate('Pairing')}
          style={styles.PairDeviceBtn}>
          <Text style={styles.PairDeviceBtnTxt}>Pair your Device</Text>
        </TouchableOpacity>
      </View> */}

      <View style={styles.activitiesContainer}>
        <FlatList
          data={activityData}
          bounces={false}
          keyExtractor={(item, index) => index.toString()}
          contentContainerStyle={{ paddingBottom: hp(10) }}
          showsVerticalScrollIndicator={false}
          renderItem={({ item, index }) => {
            return (
              <Single_data_block
                title={item?.title}
                data={item?.data}
                icon={item?.icon}
                suggestion={item?.suggestion}
                onPress={() => {
                  if (item?.screen == '') {
                    console.log('pressed')
                  }
                  else {
                    navigation.navigate(item?.screen)
                  }
                }}
              />
            );
          }}
        />
      </View>
    </Background>
  );
};

const styles = StyleSheet.create({
  HeadingContainer: {
    width: '90%',
    marginVertical: responsiveHeight(4),
  },
  Heading: {
    fontSize: RFValue(27),
    fontWeight: '400',
    color: AppColors.white,
    fontFamily: AppFonts.Medium_ws,
    width: '75%',
  },
  title: {
    fontSize: RFValue(13),
    fontWeight: '400',
    color: AppColors.textLight_grey,
    fontFamily: AppFonts.Medium_ws,
  },
  PairDeviceBtnComponent: {
    alignItems: 'center',
    marginVertical: responsiveHeight(4),
  },
  PairDeviceBtn: {
    width: responsiveWidth(85),
    height: responsiveHeight(5),
    borderColor: '#ffffff',
    borderWidth: 1,
    backgroundColor: 'rgba(253, 229, 0, 0.5)',
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: responsiveHeight(3.5),
  },
  PairDeviceBtnTxt: {
    fontSize: RFValue(18),
    fontWeight: '400',
    color: AppColors.white,
    fontFamily: AppFonts.Medium_ws,
  },
  activitiesContainer: {
    width: '95%',
    height: '80%',
    borderTopLeftRadius: 30,
    borderTopRightRadius: 30,
    backgroundColor: 'rgba(35, 33, 24, 1)',
    paddingVertical: responsiveHeight(2),
    paddingHorizontal: wp(4),
  },
  profilePic: {
    height: wp(10),
    width: wp(10),
    borderRadius: wp(10),
    backgroundColor: AppColors.primary_light,
    alignItems: 'center',
    justifyContent: 'center',
  },
  headingMain: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  nameChar: {
    fontSize: RFValue(19),
    color: AppColors.black,
    fontFamily: AppFonts.SemiBold_ws,
    fontWeight: '400',
  },
  headerRightContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  iconContainer: {
    marginRight: wp(1),
    marginTop: 5
  }
});

export default PairDevice;
