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
  Pressable,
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
import {useDispatch, useSelector} from 'react-redux';
import {SetDeviceSetting} from '../redux/Reducers/userData';
import moment from 'moment';
import {AppUtils} from '../utils/AppUtils';

export const SwitchBlock = ({image, title, value, onchangeToggle}) => {
  return (
    <View style={styles.itemContainer}>
      {image && <Image source={image} style={styles.icon} />}
      <Text style={styles.title}>{title}</Text>
      <View style={styles.switchContainer}>
        <Switch
          value={value}
          onValueChange={onchangeToggle}
          // trackColor={{ false: 'rgba(255,255,255,0.6)', true: AppColors.primary_dark }}
          // thumbColor={isSwitchOn ? AppColors.primary_light : AppColors.white}
          trackColor={{false: '#767577', true: '#03C03C'}}
          thumbColor={AppColors.white}
          style={{ transform: [{ scaleX: 0.8 }, { scaleY: 0.8 }] ,alignSelf:'flex-start'}}
        />
      </View>
    </View>
  );
};

export const PickerBlock = ({title, value, onPress}) => {
  return (
    <Pressable onPress={onPress} style={styles.itemContainer}>
      <Text style={styles.title}>{title}</Text>
      <Text style={styles.selectedTime}>{value}</Text>
    </Pressable>
  );
};

const styles = StyleSheet.create({
  itemContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: hp(0.8),
  },
  title: {
    fontSize: RFValue(14),
    fontFamily: AppFonts.Medium_ws,
    color: AppColors.white,
    fontWeight: '500',
    flex: 1,
    paddingHorizontal: wp(1.5)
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
  icon: {
    height: wp(8),
    width: wp(8),
    maxHeight: 30,
    maxWidth: 30,
    resizeMode: 'contain',
  },
});
