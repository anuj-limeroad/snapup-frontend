import React, { useState, useRef, useCallback } from 'react';
import {
  StyleSheet,
  Text,
  View,
  FlatList,
  TouchableOpacity,
  Image,
  Dimensions,
  Switch,
  ScrollView,
} from 'react-native';
import DateTimePicker from '@react-native-community/datetimepicker';
import Background from '../components/Background';
import { AppColors } from '../utils/AppColors';
import { AppImages } from '../utils/AppImages';
import { hp, wp } from '../utils/dimension';
import { AppFonts } from '../utils/AppFonts';
import { RFValue } from 'react-native-responsive-fontsize';
import BottomSheet from 'react-native-simple-bottom-sheet';
import Sedentary from '../screenComponents/Sedentary';
import { PickerBlock, SwitchBlock } from '../components/Switch_picker';
import { useDispatch, useSelector } from 'react-redux';
import { SetDeviceSetting } from '../redux/Reducers/userData';
import moment from 'moment';
import { AppUtils } from '../utils/AppUtils';
import { requestAlarmClock, setAlarmClock } from '../components/native';
import SelectionModal from '../screenComponents/SelectionModal';
import { useFocusEffect } from '@react-navigation/native';
import { setAlarm_repeat_cycle } from '../redux/Reducers/tempData';

const { width, height } = Dimensions.get('window');
const responsiveWidth = percentage => Math.round((percentage * width) / 100);
const responsiveHeight = percentage => Math.round((percentage * height) / 100);

export default function AlarmReminder({ navigation }) {
  const { deviceSetting } = useSelector(state => state.userData);
  const { alarm_repeat_cycle, savedAlarms } = useSelector(state => state.tempData);
  console.log('deviceSetting.alarm', deviceSetting.alarm)
  const alarmSetting = deviceSetting.alarm ?? {};
  const [showTimePicker, setShowTimePicker] = useState(false);
  const [selectedTime, setSelectedTime] = useState(new Date());
  const [timeFields, setTimeFields] = useState({
    'Start Time': null,
    Repeat: null,
  });
  const [modalData, setModalData] = useState([]);
  const [timeField, setTimeField] = useState(null);
  const [selected_sheet, Setselected_sheet] = useState('');
  const dispatch = useDispatch();
  const [selected_picker, setSelected_picker] = useState('');

  //request to get saved alarms 
  useFocusEffect(
    useCallback(() => {
      requestAlarmClock()
    }, []),
  );

  // changes the dayes into bit
  const DAYS = {
    monday: 1 << 0,    // Binary: 0000001 (Decimal: 1)
    tuesday: 1 << 1,   // Binary: 0000010 (Decimal: 2)
    wednesday: 1 << 2, // Binary: 0000100 (Decimal: 4)
    thursday: 1 << 3,  // Binary: 0001000 (Decimal: 8)
    friday: 1 << 4,    // Binary: 0010000 (Decimal: 16)
    saturday: 1 << 5,  // Binary: 0100000 (Decimal: 32)
    sunday: 1 << 6     // Binary: 1000000 (Decimal: 64)
  };

  function getRepeatValue(customDays) {
    let repeat = 0;
    customDays.forEach(day => {
      repeat |= DAYS[day.toLowerCase()]; // Combine bits using OR
    });
    return repeat;
  }


  const daysOfWeek = [
    'Everyday',
    'Sunday',
    'Monday',
    'Tuesday',
    'Wednesday',
    'Thursday',
    'Friday',
    'Saturday',
  ];
  const minutesOptions = [
    '10 Minutes',
    '20 Minutes',
    '30 Minutes',
    '40 Minutes',
    '50 Minutes',
    '1 Hour',
  ];
  const daysOfWeekNumbers = daysOfWeek.map((day, index) => index);

  const data = [
    { title: 'Start Time', isBack: true },
    { title: 'Repeat', isBack: true },
  ];

  const showPicker = field => {
    if (field === 'Repeat') {
      setModalData(daysOfWeekNumbers);
      Setselected_sheet(field);
    }
  };

  const handleSelectOption = option => {
    if (selected_sheet === 'Repeat') {
      dispatch(
        SetDeviceSetting({
          ...deviceSetting,
          alarm: {
            ...deviceSetting.alarm,
            repeat: option,
          },
        }),
      );
      setTimeFields(prevState => ({
        ...prevState,
        Repeat: option,
      }));
    }
    Setselected_sheet('');
  };



  const handleTimeConfirm = date => {
    let time = moment(date).format('HH:mm');
    console.log('hereee===', time);
    setSelectedTime(date);
    if (selected_picker == 'Start Time') {
      dispatch(
        SetDeviceSetting({
          ...deviceSetting,
          alarm: { ...deviceSetting?.alarm, startTime: time },
        }),
      );
    } else {
      dispatch(
        SetDeviceSetting({
          ...deviceSetting,
          alarm: { ...deviceSetting?.alarm, endTime: time },
        }),
      );
    }
  };




  const onConfirm = () => {
    let startDatetime = alarmSetting?.startTime
      ?.split(':')
      ?.map(item => Number(item));

    if (!startDatetime || startDatetime.length < 2) {
      AppUtils.showToast_error('Start time is invalid');
      return;
    }

    const alarmClockMap = {
      hour: startDatetime[0],
      minute: startDatetime[1],
      repeat: getRepeatValue(alarm_repeat_cycle) ?? 0,
    };



    setAlarmClock([...savedAlarms, alarmClockMap])
      .then(response => {
        console.log('Alarm clock set successfully:', response);
        AppUtils.showToast('Alarm clock setting saved');
        dispatch(setAlarm_repeat_cycle([]))
        // setSelectedTime(new Date())
        // dispatch(SetDeviceSetting({...deviceSetting,alarm:{...deviceSetting.alarm,startTime:''}}))
        // navigation.goBack();
        setTimeout(() => {
          requestAlarmClock()
        }, 1000);
      })
      .catch(error => {
        console.error('Error setting alarm clock:', error);
        AppUtils.showToast_error(
          'Something went wrong, please check your connection.',
        );
      });
  };

  return (
    <Background>
      <View style={styles.main}>
        <View style={styles.headerContainer}>
          <TouchableOpacity
            onPress={() => navigation.goBack()}
            style={styles.header}>
            <Image style={styles.arrow} source={AppImages.back_white} />
          </TouchableOpacity>
          <Text style={styles.heading}>Alarm Reminder</Text>
          <TouchableOpacity style={styles.button} onPress={onConfirm}>
            <Text style={styles.buttonText}>Confirm</Text>
          </TouchableOpacity>
        </View>

        <PickerBlock
          title={'Reminder time'}
          value={alarmSetting?.startTime ?? ''}
          onPress={() => {
            setSelected_picker('Start Time');
            setShowTimePicker(true);
            setTimeout(() => {
              showPicker('Start Time');
            }, 300);
          }}
        />

        <PickerBlock
          title={'Repeat cycle'}
          value={((alarm_repeat_cycle?.length == 0) ? 'Once' : (alarm_repeat_cycle?.length == 7 ? 'Everyday' : 'Custom'))}
          onPress={() => {
            // setSelected_picker('Repeat');
            navigation.navigate('RepeatCyc');
            showPicker(true);
          }}
        />

        {showTimePicker && (
          <DateTimePicker
            value={selectedTime}
            mode="time"
            is24Hour={true}
            onChange={(e, selectedDate) => {
              if (!selectedDate) return;

              const now = new Date();
              const selectedHours = selectedDate.getHours();
              const selectedMinutes = selectedDate.getMinutes();

              const currentHours = now.getHours();
              const currentMinutes = now.getMinutes();

              // Prevent past time selection on the same day
              if (
                selectedHours < currentHours ||
                (selectedHours === currentHours && selectedMinutes < currentMinutes)
              ) {
                alert("You cannot select a past time!");
                return;
              }

              setSelectedTime(selectedDate);
              setShowTimePicker(false);

              handleTimeConfirm(selectedDate);
              return
              setTimeFields(prevState => ({
                ...prevState,
                [timeField]: selectedDate.toLocaleTimeString(),
              }));
            }}
          />
        )}
        {/* {showTimePicker && (
          <DateTimePicker
            value={selectedTime}
            mode="time"
            is24Hour={true}
            minimumDate={new Date()}
            onChange={(e, selectedDate) => {
              console.log(selectedDate);
              const currentDate = selectedDate || selectedTime;
              setSelectedTime(currentDate);

              setShowTimePicker(false);

              handleTimeConfirm(selectedDate);
              return;
              setTimeFields(prevState => ({
                ...prevState,
                [timeField]: currentDate.toLocaleTimeString(),
              }));
            }}
          />
        )} */}
        <SelectionModal
          isVisible={selected_sheet !== ''}
          title={selected_sheet === 'Repeat' ? 'Select Day' : 'Select Duration'}
          options={modalData}
          onSelect={option => {
            handleSelectOption(option);
          }}
          onClose={() => Setselected_sheet('')}
        />
      </View>
    </Background >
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
  scrollView: {
    paddingBottom: 50,
    marginBottom: 10,
  },
  modalTitle: {
    fontSize: RFValue(16),
    color: AppColors.black,
    fontFamily: AppFonts.Medium_un,
    fontWeight: '700',
    textAlign: 'center',
    marginBottom: hp(2),
  },
  optionContainer: {
    paddingVertical: hp(1),
    paddingHorizontal: wp(5),
    borderBottomWidth: 1,
    borderBottomColor: AppColors.border,
  },
  modalText: {
    fontSize: RFValue(12),
    color: AppColors.black,
    fontFamily: AppFonts.Medium_ws,
    fontWeight: '600',
    textAlign: 'center',
  },
});
