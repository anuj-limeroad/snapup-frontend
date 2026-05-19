import { Image, StyleSheet, Switch, Text, View, TouchableOpacity } from 'react-native'
import React, { useEffect, useState } from 'react'
import { AppImages } from '../utils/AppImages'
import { hp, wp } from '../utils/dimension'
import { RFValue } from 'react-native-responsive-fontsize'
import { AppFonts } from '../utils/AppFonts'
import { AppColors } from '../utils/AppColors'
import Background from './Background'
import { setHourFormat } from './native'
import { useSelector } from 'react-redux'

export default function DeviceSetting_SingleBlock({ item, index, onPress ,onToggle}) {
  const {deviceSetting}=useSelector(state=>state.userData)
  const [isEnabled, setIsEnabled] = useState(item?.isEnabled ?? false);
  const toggleSwitch = () => setIsEnabled(previousState => !previousState);

  useEffect(() => {
    setHourFormat(true) 
  }, [isEnabled])
  

  return (
    <TouchableOpacity onPress={onPress} style={styles.main} >
      <View style={styles.leftblock} >
        <Image source={item?.icon} style={styles.icon} />
        <Text style={styles.title}>{item?.title}</Text>
      </View>

      <View style={styles.righBlock} >
        {item?.isBack ? (
          <Image source={AppImages.arrow_right} style={styles.arrow_right} />
        ) : (
          <Switch
            trackColor={{ false: '#767577', true: '#03C03C' }}
            thumbColor={AppColors.white}
            ios_backgroundColor="#3e3e3e"
            onValueChange={onToggle}
            value={index==7?deviceSetting?.is24hr:deviceSetting.vibration}
          />
        )}
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  main: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: hp(1.5),
  },
  leftblock: {
    flexDirection: 'row',
    alignItems: 'center',
    width: '80%',
  },
  icon: {
    height: wp(8),
    width: wp(8),
    maxHeight: 30,
    maxWidth: 30,
    resizeMode: 'contain',
  },
  title: {
    fontSize: RFValue(14),
    fontWeight: '400',
    fontFamily: AppFonts.Medium_ws,
    color: AppColors.white,
    marginLeft: wp(2),
  },
  righBlock: {
    width: '20%',
    alignItems: 'flex-end',
    justifyContent: 'center',
  },
  arrow_right: {
    height: wp(4),
    width: wp(4),
    maxHeight: 30,
    maxWidth: 30,
    resizeMode: 'contain',
    tintColor: AppColors.white,
  },
});
