import React, {useState, useRef} from 'react';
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
import {AppColors} from '../utils/AppColors';
import {AppImages} from '../utils/AppImages';
import {hp, wp} from '../utils/dimension';
import {AppFonts} from '../utils/AppFonts';
import {RFValue} from 'react-native-responsive-fontsize';
import BottomSheet from 'react-native-simple-bottom-sheet';
import Sedentary from '../screenComponents/Sedentary';
import {PickerBlock, SwitchBlock} from '../components/Switch_picker';
import {useDispatch, useSelector} from 'react-redux';
import {SetDeviceSetting} from '../redux/Reducers/userData';
import moment from 'moment';

const {width, height} = Dimensions.get('window');
const responsiveWidth = percentage => Math.round((percentage * width) / 100);
const responsiveHeight = percentage => Math.round((percentage * height) / 100);

export default function RaiseBrighten({navigation}) {
  const {deviceSetting} = useSelector(state => state.userData);
  const dndSetting = deviceSetting.dnd ?? {};
  console.log('dndSetting===>>', dndSetting);
  const [showTimePicker, setShowTimePicker] = useState(false);
  const [selectedTime, setSelectedTime] = useState(new Date());
  const [timeFields, setTimeFields] = useState({
    'Whether to Open': null,
    'Starting Time': null,
    'End Time': null,
    'Repeat Cycle': null,
  });
  const [modalData, setModalData] = useState([]);
  const [timeField, setTimeField] = useState(null);
  const bottomSheetRef = useRef(null);
  const [selected_picker, setSelected_picker] = useState('');
  const dispatch = useDispatch();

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

  const onConfirm = () => {};

  return (
    <Background>
      <View style={styles.main}>
        <View style={styles.headerContainer}>
          <TouchableOpacity
            onPress={() => navigation.goBack()}
            style={styles.header}>
            <Image style={styles.arrow} source={AppImages.back_white} />
          </TouchableOpacity>
          <Text style={styles.heading}>
            Raise your hand to brighten the screen
          </Text>
          <TouchableOpacity
            style={styles.button}
            onPress={() => {
              dispatch(
                SetDeviceSetting({
                  ...deviceSetting,
                  dnd: {enable: false, startTime: '08:00', endTime: '16:00'},
                }),
              );
            }}>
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
              setTimeField={setTimeField}
            />
          )}
        /> */}

        <SwitchBlock
          title={'Whether to Open'}
          value={dndSetting?.enable}
          onchangeToggle={() => {
            dispatch(
              SetDeviceSetting({
                ...deviceSetting,
                dnd: {
                  ...deviceSetting?.dnd,
                  enable: !deviceSetting?.dnd?.enable,
                },
              }),
            );
          }}
        />

        <PickerBlock
          title={'Start Time'}
          value={dndSetting?.startTime ?? ''}
          onPress={() => {
            setSelected_picker('Start Time');
            setTimeout(() => {
              setShowTimePicker(true);
            }, 300);
          }}
        />
        <PickerBlock
          title={'End Time'}
          value={dndSetting?.endTime ?? ''}
          onPress={() => {
            setSelected_picker('End Time');
            setTimeout(() => {
              setShowTimePicker(true);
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
              const currentDate = selectedDate || selectedTime;
              setSelectedTime(currentDate);
              console.log('i am here');
              let time = moment(selectedDate).format('HH:mm');
              console.log(time);
              if (selected_picker == 'Start Time') {
                dispatch(
                  SetDeviceSetting({
                    ...deviceSetting,
                    dnd: {...deviceSetting?.dnd, startTime: time},
                  }),
                );
              } else {
                dispatch(
                  SetDeviceSetting({
                    ...deviceSetting,
                    dnd: {...deviceSetting?.dnd, endTime: time},
                  }),
                );
              }

              return;
            }}
          />
        )}
        <BottomSheet
          ref={bottomSheetRef}
          sliderMinHeight={0}
          sliderMaxHeight={hp(50)}
          isOpen={false}>
          <Text style={styles.modalTitle}>
            {timeField === 'Repeat Cycle' ? 'Select Day' : 'Select Duration'}
          </Text>

          <ScrollView contentContainerStyle={styles.scrollView}>
            {modalData.map((option, index) => (
              <TouchableOpacity
                key={index}
                onPress={() => {
                  setTimeFields(prevState => ({
                    ...prevState,
                    [timeField]: option,
                  }));
                  bottomSheetRef.current.togglePanel();
                }}
                style={styles.optionContainer}>
                <Text style={styles.modalText}>{option}</Text>
              </TouchableOpacity>
            ))}
          </ScrollView>
        </BottomSheet>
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
