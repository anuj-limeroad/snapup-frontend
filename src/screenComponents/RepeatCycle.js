import React, { useState, useEffect, useCallback } from 'react';
import {
  StyleSheet,
  Text,
  View,
  TouchableOpacity,
  Image,
  Platform,
  Dimensions,
} from 'react-native';
import { AppColors } from '../utils/AppColors';
import { AppImages } from '../utils/AppImages';
import Background from '../components/Background';
import { hp, wp } from '../utils/dimension';
import { AppFonts } from '../utils/AppFonts';
import { RFValue } from 'react-native-responsive-fontsize';
import { SwitchBlock } from '../components/Switch_picker';
import { SetDeviceSetting } from '../redux/Reducers/userData';
import { useDispatch, useSelector } from 'react-redux';
import { setNotifications } from '../components/native';
import { AppUtils } from '../utils/AppUtils';
import axios from 'axios';
import { setAlarm_repeat_cycle } from '../redux/Reducers/tempData';
import { useFocusEffect } from '@react-navigation/native';

const { width, height } = Dimensions.get('window');
const responsiveWidth = percentage => Math.round((percentage * width) / 100);
const responsiveHeight = percentage => Math.round((percentage * height) / 100);

export default function RepeatCycle({ navigation }) {
  const { deviceSetting } = useSelector(state => state.userData);
  const { alarm_repeat_cycle } = useSelector(state => state.tempData);6

  const NotificationSetting = deviceSetting?.notification ?? {};
  const [repeate_cycle, setRepeate_cycle] = useState([])
  const dispatch = useDispatch();

  // useFocusEffect(
  //   useCallback(() => {
  //     setRepeate_cycle([])
  //     dispatch(setAlarm_repeat_cycle([]))
  //   }, []),
  // );


  const onchangeToggle = (value) => {
    console.log(value)
    if (alarm_repeat_cycle.includes(value)) {

      dispatch(setAlarm_repeat_cycle(alarm_repeat_cycle?.filter(item => item !== value)))
    }
    else {
      dispatch(setAlarm_repeat_cycle([...alarm_repeat_cycle, value]))
      // setRepeate_cycle([...alarm_repeat_cycle, value])
    }
  }

  return (
    <Background>
      <View style={styles.main}>
        <View style={styles.headerContainer}>
          <TouchableOpacity
            onPress={() => {
              console.log('Go Back');
              navigation.goBack();
            }}
            style={styles.header}>
            <Image style={styles.arrow} source={AppImages.back_white} />
          </TouchableOpacity>
          <Text style={styles.heading}>Repeat Cycle</Text>
          <TouchableOpacity style={styles.button} onPress={() => {
            if (repeate_cycle) {
              // dispatch(setAlarm_repeat_cycle(repeate_cycle))
              // setTimeout(() => {
                navigation.goBack()
              // }, 300);
            }
          }}>
            <Text style={styles.buttonText}>Confirm</Text>
          </TouchableOpacity>
        </View>

        <SwitchBlock title={'Sunday'} value={alarm_repeat_cycle.includes('sunday')}
          onchangeToggle={() => {
            onchangeToggle('sunday')
          }}
        />

        <SwitchBlock title={'Monday'} value={alarm_repeat_cycle.includes('monday')}
          onchangeToggle={() => {
            onchangeToggle('monday')
          }} />

        <SwitchBlock title={'Tuesday'} value={alarm_repeat_cycle.includes('tuesday')}
          onchangeToggle={() => {
            onchangeToggle('tuesday')
          }} />

        <SwitchBlock title={'Wednesday'}
          value={alarm_repeat_cycle.includes('wednesday')}
          onchangeToggle={() => {
            onchangeToggle('wednesday')
          }} />

        <SwitchBlock title={'Thursday'} value={alarm_repeat_cycle.includes('thursday')}
          onchangeToggle={() => {
            onchangeToggle('thursday')
          }}
        />

        <SwitchBlock title={'Friday'}
          value={alarm_repeat_cycle.includes('friday')}
          onchangeToggle={() => {
            onchangeToggle('friday')
          }} />

        <SwitchBlock title={'Saturday'} value={alarm_repeat_cycle.includes('saturday')}
          onchangeToggle={() => {
            onchangeToggle('saturday')
          }} />
      </View>
    </Background>
  );
}
const styles = StyleSheet.create({
  main: {
    flex: 1,
    paddingHorizontal: wp(5),
  },
  headerContainer: {
    flexDirection: 'row',
    width: '100%',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: Platform.OS === 'android' ? hp(1) : 0,
    marginBottom: hp(2),
  },
  heading: {
    fontSize: RFValue(20),
    color: AppColors.white,
    fontFamily: AppFonts.Medium_ws,
    flex: 1,
  },
  arrow: {
    width: responsiveWidth(7),
    height: responsiveHeight(4),
    resizeMode: 'contain',
  },
  header: {
    justifyContent: 'center',
    width: wp(10),
    height: hp(5),
  },
  button: {
    paddingVertical: hp(1),
  },
  buttonText: {
    fontSize: RFValue(9),
    color: AppColors.white,
    fontWeight: '600',
    textAlign: 'center',
    fontFamily: AppFonts.SemiBold_un,
  },
});
