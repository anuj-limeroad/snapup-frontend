import React, { useState, useRef } from 'react';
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
import { setHeartAuto } from '../components/native';
import SelectionModal from '../screenComponents/SelectionModal';

const { width, height } = Dimensions.get('window');
const responsiveWidth = percentage => Math.round((percentage * width) / 100);
const responsiveHeight = percentage => Math.round((percentage * height) / 100);

export default function AutoHeartRate({ navigation }) {
  const { deviceSetting } = useSelector(state => state.userData);
  const heartRateSetting = deviceSetting.autoHeartRate ?? {};
  const [showTimePicker, setShowTimePicker] = useState(false);
  const [selectedTime, setSelectedTime] = useState(new Date());
  const [timeFields, setTimeFields] = useState({
    'Automatic Heart Rate Measurement': null,
    'Heart Rate Assist Sleep': null,
    'Start Time': null,
    'End Time': null,
    Repeat: null,
  });
  const [isSedentarySwitchOn, setIsSedentarySwitchOn] = useState(false);
  const [modalData, setModalData] = useState([]);
  const [timeField, setTimeField] = useState(null);
  const [selected_sheet, Setselected_sheet] = useState('');

  const bottomSheetRef = useRef(null);
  const dispatch = useDispatch();
  const [selected_picker, setSelected_picker] = useState('');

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
  console.log(daysOfWeekNumbers);
  const data = [
    { title: 'Automatic Heart Rate Measurement', isBack: false },
    { title: 'Heart Rate Assist Sleep', isBack: false },
    { title: 'Start Time', isBack: true },
    { title: 'End Time', isBack: true },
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
          autoHeartRate: {
            ...deviceSetting.autoHeartRate,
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

  const compareTimes = () => {
    const startTimeParts = deviceSetting?.autoHeartRate?.startTime.split(':');
    const endTimeParts = deviceSetting?.autoHeartRate?.endTime.split(':');

    if (startTimeParts.length !== 2 || endTimeParts.length !== 2) {
      console.error('Invalid time format, expected HH:mm');
      return;
    }

    const date1 = new Date(2000, 0, 1, startTimeParts[0], startTimeParts[1]);
    const date2 = new Date(2000, 0, 1, endTimeParts[0], endTimeParts[1]);

    if (date1 <= date2) {
      console.log(
        `${deviceSetting?.autoHeartRate?.startTime} is earlier than or equal to ${deviceSetting?.autoHeartRate?.endTime}`,
      );
      return true;
    } else {
      console.log(
        `${deviceSetting?.autoHeartRate?.startTime} is later than ${deviceSetting?.autoHeartRate?.endTime}`,
      );
      return false;
    }
  };

  const handleTimeConfirm = date => {
    let time = moment(date).format('HH:mm');
    console.log('hereee===', time);
    setSelectedTime(date);
    if (selected_picker == 'Start Time') {
      dispatch(
        SetDeviceSetting({
          ...deviceSetting,
          autoHeartRate: { ...deviceSetting?.autoHeartRate, startTime: time },
        }),
      );
    } else {
      dispatch(
        SetDeviceSetting({
          ...deviceSetting,
          autoHeartRate: { ...deviceSetting?.autoHeartRate, endTime: time },
        }),
      );
    }
  };

  const onConfirm = () => {
    if (heartRateSetting?.enable) {
      let isEndTime_greater = compareTimes();
      if (isEndTime_greater == false) {
        AppUtils.showToast_error('End time should be greater then start time');
        return;
      }
    }

    let startDatetime = heartRateSetting?.startTime
      ?.split(':')
      ?.map(item => Number(item));
    let endTime = heartRateSetting?.endTime
      ?.split(':')
      ?.map(item => Number(item));

    setHeartAuto(
      heartRateSetting?.enable,
      heartRateSetting?.assistSleep,
      startDatetime?.[0],
      startDatetime?.[1],
      endTime?.[0],
      endTime?.[1],
      heartRateSetting?.repeat,
    )
      .then(response => {
        // console.log('Auto heart rate updated', response);
        AppUtils.showToast('Setting saved');
        navigation.goBack();
      })
      .catch(error => {
        console.error('error settin auto heart Rate', error);
        AppUtils.showToast_error(
          'Something went wrong, check your connection.',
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
          <Text style={styles.heading}>Auto Heart Rate Monitoring</Text>
          <TouchableOpacity style={styles.button} onPress={onConfirm}>
            <Text style={styles.buttonText}>Confirm</Text>
          </TouchableOpacity>
        </View>

        {/* <FlatList
          keyExtractor={(item, index) => index.toString()}
          data={data}
          bounces={false}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={{paddingVertical: hp(2)}}
          renderItem={({item}) => (
            <Sedentary
              item={item}
              timeFields={timeFields}
              setTimeFields={setTimeFields}
              showPicker={showPicker}
              isSedentarySwitchOn={isSedentarySwitchOn}
              setIsSedentarySwitchOn={setIsSedentarySwitchOn}
              setTimeField={setTimeField}
            />
          )}
        /> */}

        <SwitchBlock
          title={'Automatic Heart Rate Measurement'}
          value={heartRateSetting?.enable}
          onchangeToggle={() => {
            dispatch(
              SetDeviceSetting({
                ...deviceSetting,
                autoHeartRate: {
                  ...deviceSetting?.autoHeartRate,
                  enable: !deviceSetting?.autoHeartRate?.enable,
                },
              }),
            );
          }}
        />

        <SwitchBlock
          title={'Heart Rate Assist Sleep'}
          value={heartRateSetting?.assistSleep}
          onchangeToggle={() => {
            dispatch(
              SetDeviceSetting({
                ...deviceSetting,
                autoHeartRate: {
                  ...deviceSetting?.autoHeartRate,
                  assistSleep: !deviceSetting?.autoHeartRate?.assistSleep,
                },
              }),
            );
          }}
        />

        <PickerBlock
          title={'Start Time'}
          value={heartRateSetting?.startTime ?? ''}
          onPress={() => {
            setSelected_picker('Start Time');
            setTimeout(() => {
              showPicker('Start Time');
            }, 300);
          }}
        />
        <PickerBlock
          title={'End Time'}
          value={heartRateSetting?.endTime ?? ''}
          onPress={() => {
            setSelected_picker('End Time');
            setTimeout(() => {
              showPicker('End Time');
            }, 300);
          }}
        />
        <PickerBlock
          title={'Repeat'}
          value={heartRateSetting?.repeat ?? ''}
          onPress={() => {
            setSelected_picker('Repeat');
            setTimeout(() => {
              showPicker('Repeat');
            }, 300);
          }}
        />

        {showTimePicker && (
          <DateTimePicker
            value={selectedTime}
            mode="time"
            is24Hour={true}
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
        )}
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
