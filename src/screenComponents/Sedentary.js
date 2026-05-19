import React, { useState } from 'react';
import { StyleSheet, Text, View, Switch, TouchableOpacity } from 'react-native';
import { AppColors } from '../utils/AppColors';
import { RFValue } from 'react-native-responsive-fontsize';
import DateTimePicker from '@react-native-community/datetimepicker';
import { hp } from '../utils/dimension';
import { AppFonts } from '../utils/AppFonts';
import SleepMonitoring from '../screens/SleepMonitoring';

export default function Sedentary({ item, timeFields, setTimeFields,showPicker }) {
  const [isSwitchOn, setIsSwitchOn] = useState(false);
  const [showTimePicker, setShowTimePicker] = useState(false);
  const [selectedTime, setSelectedTime] = useState(new Date());
  const hasSwitch = (item?.title === 'Do not remind me during lunch break' ||
    item?.title === 'Whether to Open' ||
    item?.title === 'Sedentary switch' ||
    item?.title === 'Automatic Heart Rate Measurement' ||
    item?.title === 'Heart Rate Assist Sleep')

  const handleSwitchChange = () => {
    const newSwitchState = !isSwitchOn;
    setIsSwitchOn(newSwitchState);

    // Safeguard: check if item.title is valid before updating state
    if (item?.title) {
      setTimeFields(prevState => ({
        ...prevState,
        [item.title]: newSwitchState,
      }));
    }
  };

  const handleTimeChange = (event, selectedDate) => {
    if (event.type === 'dismissed') {
      return;
    }
    console.log('error-=-', selectedDate)
    const currentDate = selectedDate || selectedTime;
    setShowTimePicker(false);
    setSelectedTime(currentDate);

    const formattedTime = currentDate.toLocaleTimeString([], {
      hour: '2-digit',
      minute: '2-digit',
    });

    // Check if item.title is valid before updating the time field
    if (item?.title) {
      if (item.title === 'Repeat Cycle') {
        const hours = currentDate.getHours();
        const minutes = currentDate.getMinutes();
        const totalMinutes = hours * 60 + minutes;
        setTimeFields(prevState => ({
          ...prevState,
          [item.title]: `${totalMinutes} Minutes`,
        }));
      } else {
        setTimeFields(prevState => ({
          ...prevState,
          [item.title]: formattedTime,
        }));
      }
    }
  };

  // const showPicker = () => {
  //   if (item?.isBack) {
  //     setShowTimePicker(true);
  //   }
  // };

  return (
    <TouchableOpacity onPress={() => !hasSwitch && showPicker(item?.title)} style={styles.itemContainer}>
      {/* Display the title of the item */}
      <Text style={styles.title}>{item?.title}</Text>

      {hasSwitch && (
        <View style={styles.switchContainer}>
          <Switch
            value={isSwitchOn}
            onValueChange={handleSwitchChange}
            trackColor={{ false: '#767577', true: '#03C03C' }}
            thumbColor={AppColors.white}
          />
        </View>
      )}

      {/* Show time picker if relevant */}
      {showTimePicker && (
        <DateTimePicker
          value={selectedTime}
          mode="time"
          is24Hour={true}
          onChange={handleTimeChange}
        />
      )}

      {/* Display selected time if set */}
      {timeFields?.[item?.title] && !showTimePicker && (
        <Text style={styles.selectedTime}>{timeFields[item?.title]}</Text>
      )}
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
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
  selectedTime: {
    fontSize: RFValue(12),
    color: AppColors.white,
    fontWeight: '400',
    fontFamily: AppFonts.Medium_ws,
  },
  switchContainer: {
    justifyContent: 'center',
    alignItems: 'flex-end',
  },
});