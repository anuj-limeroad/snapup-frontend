import React, { useState } from 'react';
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
import { AppColors } from '../utils/AppColors';
import { AppImages } from '../utils/AppImages';
import { hp, wp } from '../utils/dimension';
import { AppFonts } from '../utils/AppFonts';
import { RFValue } from 'react-native-responsive-fontsize';
import Sedentary from '../screenComponents/Sedentary';
import SelectionModal from '../screenComponents/SelectionModal';
import { useDispatch, useSelector } from 'react-redux';
import { SetDeviceSetting } from '../redux/Reducers/userData';
import moment from 'moment';
import { AppUtils } from '../utils/AppUtils';
import { setDrinkWaterReminder, setSleepMonitring } from '../components/native';
import { PickerBlock, SwitchBlock } from '../components/Switch_picker';
const { width, height } = Dimensions.get('window');
const responsiveWidth = percentage => Math.round((percentage * width) / 100);
const responsiveHeight = percentage => Math.round((percentage * height) / 100);

export default function DrinkingWater({ navigation }) {

  //Redux Start ---===>
  const { deviceSetting } = useSelector(state => state.userData);
  const sleepSetting = deviceSetting.sleepMonitor ?? {};
  const dispatch = useDispatch();

  const minutesOptions = [
    '15 Minutes',
    '30 Minutes',
    '45 Minutes',
    '60 Minutes',
    '75 Minutes',
    '90 Minutes',
    '105 Minutes',
    '120 Minutes',
    '135 Minutes',
    '150 Minutes',
    '165 Minutes',
    '180 Minutes',
  ];

  const [showTimePicker, setShowTimePicker] = useState(false);
  const [selectedTime, setSelectedTime] = useState(new Date());
  const [timeFields, setTimeFields] = useState({
    'Drink Water Switch': false || '',
    'Starting Time': '' || '',
    'End Time': '' || '',
  });
  console.log('=====', timeFields)

  const [timeField, setTimeField] = useState(null);
  const [repeateVis, setRepeateVis] = useState(false)
  const [repeat, setRepeat] = useState(15)
  const [isEnabled, setIsEnabled] = useState(false)
  const data = [
    { title: 'Starting Time', isBack: true },
    { title: 'End Time', isBack: true },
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

  console.log('Sleep Setting Log ===>', sleepSetting);

  // Confirm Btn
  const onConfirm = () => {
    if (isEnabled && (timeFields['Starting Time'] == '')) {
      console.log('i am herer inside if-=-=')
      AppUtils.showToast_error('Please select start time')
      return
    }
    else if (isEnabled && (timeFields['End Time'] == '')) {
      AppUtils.showToast_error('Please select end time')
      return
    }
    else if (isEnabled && (timeFields['Starting Time'] >= timeFields['End Time'])) {
      AppUtils.showToast_error('End time should be always greater then start time')
      return
    }

    console.log('======', 1, isEnabled ? 1 : 0, repeat, (timeFields['Starting Time'] == '') ? 0 : timeFields['Starting Time'], (timeFields['End Time'] == '') ? 0 : (timeFields['End Time']), 127)

    setDrinkWaterReminder(1,1,60,6,15,127)
    setDrinkWaterReminder(1, isEnabled ? 1 : 0, Number(repeat), (timeFields['Starting Time'] == '') ? 1 : Number(timeFields['Starting Time']), (timeFields['End Time'] == '') ? 5 : Number(timeFields['End Time']), 127)
      .then(response => {
        console.log('Drink water update:', response);

        AppUtils.showToast('Drink water update successfuly.');
      })
      .catch(error => {
        console.log('Error setting drink water:', error);

        AppUtils.showToast_error('Something went wrong, check your connection.');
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
          <Text style={styles.heading}>Drinking Water</Text>
          <TouchableOpacity
            onPress={() => {
              onConfirm()
            }}
            style={styles.button} >
            <Text style={styles.buttonText}>Confirm</Text>
          </TouchableOpacity>
        </View>

        <SwitchBlock
          title={'Enable'}
          value={isEnabled}
          onchangeToggle={(i) => {
            setIsEnabled(i)
          }}
        />

        <PickerBlock
          title={'Repeat'}
          value={repeat ?? ''}
          onPress={() => {
            setRepeateVis(true)
          }}
        />

        <FlatList
          keyExtractor={(item, index) => index.toString()}
          data={data}
          bounces={false}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={{ paddingVertical: hp(2) }}
          renderItem={({ item }) => (
            <Sedentary
              item={item}
              timeFields={timeFields}
              showPicker={showPicker}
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

              // Extract only the hour
              const hourOnly = moment(selectedDate).format('HH');

              if (timeField === 'Starting Time') {
                setTimeFields(prevState => ({
                  ...prevState,
                  'Starting Time': hourOnly,
                }));
                // AppUtils.showToast(`Starting Time set to: ${hourOnly}:00`);
              } else if (timeField === 'End Time') {
                setTimeFields(prevState => ({
                  ...prevState,
                  'End Time': hourOnly,
                }));
                // AppUtils.showToast(`End Time set to: ${hourOnly}:00`);
              }

              setShowTimePicker(false);
            }}
          />
        )}

        {/* <SelectionModal
          isVisible={selected_sheet !== ''}
          title={
            selected_sheet === 'Repeat Cycle'
              ? 'Select Duration'
              : 'Select Duration'
          }
          options={modalData}
          onSelect={option => handleSelectOption(option)}
          onClose={() => Setselected_sheet('')}
        /> */}


      </View>
      <SelectionModal
        isVisible={repeateVis}
        title={'Select Repeate Duration'}
        options={minutesOptions}
        onSelect={option => { setRepeat(option?.split(' ')?.[0] ?? 15), setRepeateVis(false) }}
        onClose={() => { setRepeat(15), setRepeateVis(false) }}
      />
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
