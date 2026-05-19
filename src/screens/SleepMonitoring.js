import React, {useState} from 'react';
import {
  StyleSheet,
  Text,
  View,
  FlatList,
  TouchableOpacity,
  Image,
  Dimensions,
} from 'react-native';
import DateTimePicker from '@react-native-community/datetimepicker';
import Background from '../components/Background';
import {AppColors} from '../utils/AppColors';
import {AppImages} from '../utils/AppImages';
import {hp, wp} from '../utils/dimension';
import {AppFonts} from '../utils/AppFonts';
import {RFValue} from 'react-native-responsive-fontsize';
import Sedentary from '../screenComponents/Sedentary';
import SelectionModal from '../screenComponents/SelectionModal';
import {useDispatch, useSelector} from 'react-redux';
import {SetDeviceSetting} from '../redux/Reducers/userData';
import moment from 'moment';
import {AppUtils} from '../utils/AppUtils';
import {setSleepMonitring} from '../components/native';
import {SwitchBlock} from '../components/Switch_picker';
const {width, height} = Dimensions.get('window');
const responsiveWidth = percentage => Math.round((percentage * width) / 100);
const responsiveHeight = percentage => Math.round((percentage * height) / 100);

export default function SleepMonitoring({navigation}) {
  //Redux Start ---===>
  const {deviceSetting} = useSelector(state => state.userData);
  const sleepSetting = deviceSetting.sleepMonitor ?? {};
  const dispatch = useDispatch();
  // Redux End ---===>
  console.log('Sleep Setting Log ===>', sleepSetting); //Redux Data Log

  const [showTimePicker, setShowTimePicker] = useState(false);
  const [selectedTime, setSelectedTime] = useState(new Date());
  const [timeFields, setTimeFields] = useState({
    'Whether to Open': deviceSetting?.sleepMonitor['Whether to Open'] || null,
    'Starting Time': deviceSetting?.sleepMonitor?.startTime || null,
    'End Time': deviceSetting?.sleepMonitor?.endTime || null,
  });
  const [isWhetherSwitchOn, setIsWhetherSwitchOn] = useState(false);
  const [modalData, setModalData] = useState([]);
  const [timeField, setTimeField] = useState(null);
  const [selected_sheet, Setselected_sheet] = useState('');
  const data = [
    {title: 'Starting Time', isBack: true},
    {title: 'End Time', isBack: true},
    1,
  ];
  //For Opening Picker
  const showPicker = field => {
    if (field === 'Starting Time') {
      setTimeField(field);
      setShowTimePicker(true);
    } else if (field === 'End Time') {
      setShowTimePicker(true);
      setTimeField(field);
    } else {
      setShowTimePicker(false);
    }
  };
  //comparing Time
  const compareTimes = () => {
    const startTimeParts = deviceSetting?.sleepMonitor?.startTime.split(':');
    const endTimeParts = deviceSetting?.sleepMonitor?.endTime.split(':');
    if (startTimeParts.length !== 2 || endTimeParts.length !== 2) {
      console.log('Invalid time Format, expected HH:MM');
    }
    const date1 = new Date(2000, 0, 1, startTimeParts[0], startTimeParts[1]);
    const date2 = new Date(2000, 0, 1, endTimeParts[0], endTimeParts[1]);
    if (date1 <= date2) {
      return true;
    } else {
      console.log(
        `${deviceSetting?.sleepMonitor?.startTime} is later than ${deviceSetting?.sleepMonitor?.endTime}`,
      );
      return false;
    }
  };
  //Switch
  const handleSwitchChange = value => {
    setIsWhetherSwitchOn(value);

    if (value) {
      const startTime = sleepSetting?.startTime || '00:00';
      const endTime = sleepSetting?.endTime || '23:59';

      dispatch(
        SetDeviceSetting({
          ...deviceSetting,
          sleepMonitor: {
            ...deviceSetting?.sleepMonitor,
            enable: value,
            startTime: startTime,
            endTime: endTime,
          },
        }),
      );

      setTimeFields(prevState => ({
        ...prevState,
        'Starting Time': startTime,
        'End Time': endTime,
      }));

      AppUtils.showToast('Sleep Monitoring Enabled');
    } else {
      dispatch(
        SetDeviceSetting({
          ...deviceSetting,
          sleepMonitor: {
            ...deviceSetting?.sleepMonitor,
            enable: value,
            startTime: null,
            endTime: null,
          },
        }),
      );

      setTimeFields({
        'Starting Time': null,
        'End Time': null,
      });

      AppUtils.showToast('Sleep Monitoring Disabled');
    }
  };

  //For Storing Value of Time Picker in Redux
  const handleTimeConfirm = formattedTime => {
    console.log('Selected time (formatted):', formattedTime);

    if (timeField === 'Starting Time') {
      dispatch(
        SetDeviceSetting({
          ...deviceSetting,
          sleepMonitor: {
            ...deviceSetting?.sleepMonitor,
            startTime: formattedTime,
          },
        }),
      );
    } else if (timeField === 'End Time') {
      dispatch(
        SetDeviceSetting({
          ...deviceSetting,
          sleepMonitor: {
            ...deviceSetting?.sleepMonitor,
            endTime: formattedTime,
          },
        }),
      );
    }
  };
  console.log('Sleep Setting Log ===>', sleepSetting);

  // Confirm Btn
  const onConfirm = () => {
    if (sleepSetting.enable !== undefined) {
      let isEndTime_greater = compareTimes();
      if (!isEndTime_greater) {
        AppUtils.showToast_error('End time should be Greater than Start Time');
        return;
      }
    }

    const {enable, startTime, endTime} = sleepSetting;
    console.log('SleepSetting onConfirm', {enable, startTime, endTime});

    const finalEnable = isWhetherSwitchOn;
    const defaultStartTime = startTime ? startTime : '00:00';
    const defaultEndTime = endTime ? endTime : '23:59';

    const [startHour, startMin] = defaultStartTime
      .split(':')
      .map(item => parseInt(item, 10));
    const [endHour, endMin] = defaultEndTime
      .split(':')
      .map(item => parseInt(item, 10));

    console.log('Final Values to Native Module:', {
      enable: isWhetherSwitchOn,
      startTime,
      endTime,
    });

    setSleepMonitring(
      sleepSetting?.enable,
      startHour,
      startMin,
      endHour,
      endMin,
    )
      .then(response => {
        console.log('Sleep monitoring updated:', response);

        AppUtils.showToast('Sleep Monitoring Settings Saved');
        navigation.goBack();
      })
      .catch(error => {
        console.log('Error setting sleep monitoring:', error);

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
          <Text style={styles.heading}>Sleep Monitoring</Text>
          <TouchableOpacity style={styles.button} onPress={onConfirm}>
            <Text style={styles.buttonText}>Confirm</Text>
          </TouchableOpacity>
        </View>
        <SwitchBlock
          title={'Whether to Open'}
          value={sleepSetting?.enable}
          onchangeToggle={() => {
            dispatch(
              SetDeviceSetting({
                ...deviceSetting,
                sleepMonitor: {
                  ...deviceSetting?.sleepMonitor,
                  enable: !deviceSetting?.sleepMonitor?.enable,
                },
              }),
            );
          }}
        />
        <FlatList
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
              isWhetherSwitchOn={setIsWhetherSwitchOn}
              setIsWhetherSwitchOn={handleSwitchChange}
              setTimeField={setTimeField}
            />
          )}
        />
        {showTimePicker && (
          <DateTimePicker
            value={selectedTime}
            mode="time"
            is24Hour={true}
            onChange={(e, selectedDate) => {
              if (!selectedDate) return;
              setSelectedTime(selectedDate);
              const formattedTime = moment(selectedDate).format('HH:mm');

              if (timeField === 'Starting Time') {
                setTimeFields(prevState => ({
                  ...prevState,
                  'Starting Time': formattedTime,
                }));
                AppUtils.showToast(`Starting Time set to: ${formattedTime}`);
              } else if (timeField === 'End Time') {
                setTimeFields(prevState => ({
                  ...prevState,
                  'End Time': formattedTime,
                }));
                AppUtils.showToast(`End Time set to: ${formattedTime}`);
              }
              setShowTimePicker(false);
              handleTimeConfirm(formattedTime);
            }}
          />
        )}

        <SelectionModal
          isVisible={selected_sheet !== ''}
          title={
            selected_sheet === 'Repeat Cycle'
              ? 'Select Duration'
              : 'Select Duration'
          }
          options={modalData}
          onSelect={option => handleSelectOption(option)}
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
