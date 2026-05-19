import React, {useState, useRef} from 'react';
import {
  StyleSheet,
  Text,
  View,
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
import {useDispatch, useSelector} from 'react-redux';
import {SetDeviceSetting} from '../redux/Reducers/userData';
import moment from 'moment';
import {AppUtils} from '../utils/AppUtils';
import {PickerBlock, SwitchBlock} from '../components/Switch_picker';
import SelectionModal from '../screenComponents/SelectionModal';
import {setSedentaryRemind} from '../components/native';
const {width, height} = Dimensions.get('window');
const responsiveWidth = percentage => Math.round((percentage * width) / 100);
const responsiveHeight = percentage => Math.round((percentage * height) / 100);
export default function SedentaryReminder({navigation}) {
  //Redux Start
  const {deviceSetting} = useSelector(state => state.userData);
  const sedentarySetting = deviceSetting.sedentary ?? {};
  console.log(sedentarySetting); //Redux Data Log
  const dispatch = useDispatch();
  //Redux End

  const [showTimePicker, setShowTimePicker] = useState(false);
  const [selectedTime, setSelectedTime] = useState(new Date());
  const [toggle, setToggle] = useState(false);
  const [timeFields, setTimeFields] = useState({
    'Sedentary Time': null,
    'Starting Time': null,
    'End Time': null,
    Repeat: null,
  });
  const [isSedentarySwitchOn, setIsSedentarySwitchOn] = useState(false);
  const [modalData, setModalData] = useState([]);
  const [timeField, setTimeField] = useState(null);
  const bottomSheetRef = useRef(null);
  const [selected_picker, setSelected_picker] = useState('');
  const [selected_sheet, Setselected_sheet] = useState('');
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
    '45 Minutes',
    '60 Minutes',
    '75 Minutes',
    '90 Minutes',
    '105 Minutes',
    '120 Minutes',
  ];
  const daysOfWeekNumbers = daysOfWeek.map((day, index) => index);
  const minutesOptionsNumbers = minutesOptions.map(option => {
    if (option === '1 Hour') {
      return 60;
    }
    return parseInt(option.split(' ')[0], 10);
  });
  console.log(daysOfWeekNumbers);
  console.log(minutesOptionsNumbers);
  const data = [
    {title: 'Do not remind me during lunch break', isBack: false},
    {title: 'Sedentary switch', isBack: false},
    {title: 'Sedentary Time', isBack: true},
    {title: 'Starting Time', isBack: true},
    {title: 'End Time', isBack: true},
    {title: 'Repeat', isBack: true},
  ];

  //For Opening Picker
  const showPicker = field => {
    if (field === 'Repeat') {
      setModalData(daysOfWeekNumbers);
      Setselected_sheet(field);
    } else if (field === 'Sedentary Time') {
      setModalData(minutesOptionsNumbers);
      Setselected_sheet(field);
    } else {
      setSelected_picker(field);
      setTimeout(() => {
        setShowTimePicker(true);
      }, 300);
    }
  };
  //coparing Time
  const compareTimes = () => {
    const startTimeParts = deviceSetting?.sedentary?.startTime.split(':');
    const endTimeParts = deviceSetting?.sedentary?.endTime.split(':');
    if (startTimeParts.length !== 2 || endTimeParts.length !== 2) {
      console.error('Invalid time format, expected HH:mm');
      return;
    }
    const date1 = new Date(2000, 0, 1, startTimeParts[0], startTimeParts[1]);
    const date2 = new Date(2000, 0, 1, endTimeParts[0], endTimeParts[1]);
    if (date1 <= date2) {
      console.log(
        `${deviceSetting?.sedentary?.startTime} is earlier than or equal to ${deviceSetting?.sedentary?.endTime}`,
      );
      return true;
    } else {
      console.log(
        `${deviceSetting?.sedentary?.startTime} is later than ${deviceSetting?.sedentary?.endTime}`,
      );
      return false;
    }
  };
  //For Storing Value of Modal Option in Redux
  const handleSelectOption = option => {
    let selectedStep = option;
  
    if (selected_sheet === 'Sedentary Time') {
      const selectedIndex = minutesOptions.indexOf(option);
      if (selectedIndex >= 0) {
        const timeInMinutes = minutesOptionsNumbers[selectedIndex];
        selectedStep = timeInMinutes;
      }
      console.log('Selected Sedentary Time (Minutes):', selectedStep);
  
      dispatch(
        SetDeviceSetting({
          ...deviceSetting,
          sedentary: {
            ...deviceSetting?.sedentary,
            sedentaryTime: selectedStep,
            step: selectedStep,
          },
        }),
      );
    } else if (selected_sheet === 'Repeat') {
      dispatch(
        SetDeviceSetting({
          ...deviceSetting,
          sedentary: {
            ...deviceSetting?.sedentary,
            repeat: option, // Update the 'repeat' value with the selected option
          },
        }),
      );
    }
  
    setTimeFields(prevState => ({
      ...prevState,
      [selected_sheet]: option,
    }));
  
    Setselected_sheet(''); // Clear selected sheet
    console.log('Selected Option:', option);
  };
  

  //For Storing Value of Time Picker in Redux
  const handleTimeConfirm = date => {
    let time = moment(date).format('HH:mm');
    console.log('hereee===', time);
    setSelectedTime(date);
    if (selected_picker == 'Starting Time') {
      dispatch(
        SetDeviceSetting({
          ...deviceSetting,
          sedentary: {...deviceSetting?.sedentary, startTime: time},
        }),
      );
    } else {
      dispatch(
        SetDeviceSetting({
          ...deviceSetting,
          sedentary: {...deviceSetting?.sedentary, endTime: time},
        }),
      );
    }
  };

  // Confirm Btn Function
  const onConfirm = () => {
    if (sedentarySetting?.enable) {
      let isEndTimeGreater = compareTimes();
      if (!isEndTimeGreater) {
        AppUtils.showToast_error('End time should be Greater than Start time');
        return;
      }
    }

    let startDatetime = sedentarySetting?.startTime
      ? sedentarySetting.startTime.split(':').map(item => parseInt(item, 10))
      : [0, 0];

    let endTime = sedentarySetting?.endTime
      ? sedentarySetting.endTime.split(':').map(item => parseInt(item, 10))
      : [0, 0];

    const startHour = Number.isNaN(startDatetime[0]) ? 0 : startDatetime[0];
    const endHour = Number.isNaN(endTime[0]) ? 0 : endTime[0];

    const stepValue = sedentarySetting?.step;
    const stepNumber = parseFloat(stepValue) || 0;
    const updatedSedentaryTime = sedentarySetting?.sedentaryTime || stepNumber;

    console.log('Parameters to setSedentaryRemind:', {
      enable: sedentarySetting?.enable,
      sedentary_switch: sedentarySetting?.sedentary_switch,
      step: stepNumber,
      sedentaryTime: updatedSedentaryTime, // Make sure this is updated properly
      startHour: startHour,
      endHour: endHour,
      repeat: sedentarySetting.repeat,
    });

    setSedentaryRemind(
      sedentarySetting?.enable,
      sedentarySetting?.sedentary_switch,
      updatedSedentaryTime, // Use updatedSedentaryTime here
      stepNumber,
      startHour,
      endHour,
      sedentarySetting.repeat,
    )
      .then(response => {
        console.log('Sedentary Time Updated', response);
        AppUtils.showToast('Setting Saved');
        navigation.goBack();
      })
      .catch(error => {
        console.error('Error Setting Sedentary Reminder', error);
        AppUtils.showToast_error('Something went Wrong');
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
          <Text style={styles.heading}>Sedentary reminder</Text>
          <TouchableOpacity style={styles.button} onPress={onConfirm}>
            <Text style={styles.buttonText}>Confirm</Text>
          </TouchableOpacity>
        </View>
        {/* <FlatList
          keyExtractor={(item, index) => index.toString()}
          data={data}
          bounces={false}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={{ paddingVertical: hp(2) }}
          renderItem={({ item }) => (
            <Sedentary
              item={item}
              timeFields={timeFields}
              setTimeFields={setTimeFields}
              showPicker={(i) => { bottomSheetRef.current.togglePanel(), showPicker(i) }}
              isSedentarySwitchOn={isSedentarySwitchOn}
              setIsSedentarySwitchOn={setIsSedentarySwitchOn}
              setTimeField={setTimeField}
            />
          )}
        /> */}
        <SwitchBlock
          title={'Do not remind me during lunch break'}
          value={sedentarySetting?.enable}
          onchangeToggle={() => {
            dispatch(
              SetDeviceSetting({
                ...deviceSetting,
                sedentary: {
                  ...deviceSetting?.sedentary,
                  enable: !deviceSetting?.sedentary?.enable,
                },
              }),
            );
          }}
        />
        <SwitchBlock
          title={'Sedentary switch'}
          value={sedentarySetting?.sedentary_switch}
          onchangeToggle={() => {
            dispatch(
              SetDeviceSetting({
                ...deviceSetting,
                sedentary: {
                  ...deviceSetting?.sedentary,
                  sedentary_switch: !deviceSetting?.sedentary?.sedentary_switch,
                },
              }),
            );
          }}
        />
        <PickerBlock
          title={'Sedentary Time'}
          value={sedentarySetting?.step ?? ''}
          onPress={() => {
            setSelected_picker('Sedentary Time');
            setTimeout(() => {
              showPicker('Sedentary Time');
            }, 300);
          }}
        />
        <PickerBlock
          title={'Starting Time'}
          value={sedentarySetting?.startTime ?? ''}
          onPress={() => {
            setSelected_picker('Starting Time');
            setTimeout(() => {
              showPicker('Starting Time');
            }, 300);
          }}
        />
        <PickerBlock
          title={'End Time'}
          value={sedentarySetting?.endTime ?? ''}
          onPress={() => {
            setSelected_picker('End Time');
            setTimeout(() => {
              showPicker('End Time');
            }, 300);
          }}
        />
        <PickerBlock
          title={'Repeat'}
          value={sedentarySetting?.repeat ?? ''}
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
              setShowTimePicker(false);

              handleTimeConfirm(selectedDate);
              return;
              if (event.type === 'dismissed') {
                return;
              }
              handleTimeConfirm(selectedDate);

              setShowTimePicker(false);
              const currentDate = selectedDate || selectedTime;
              setSelectedTime(currentDate);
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

  itemContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: hp(0.5),
  },
  title: {
    fontSize: RFValue(14),
    fontFamily: AppFonts.Medium_ws,
    color: AppColors.white,
    fontWeight: '500',
    flex: 1,
  },
  switchContainer: {
    justifyContent: 'center',
    alignItems: 'flex-end',
  },
  selectedTime: {
    fontSize: RFValue(12),
    color: AppColors.white,
    fontWeight: '400',
    fontFamily: AppFonts.Medium_ws,
  },
});
