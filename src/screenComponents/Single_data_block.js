import { Image, Pressable, StyleSheet, Text, View } from 'react-native';
import React from 'react';
import { hp, wp } from '../utils/dimension';
import { AppColors } from '../utils/AppColors';
import { RFValue } from 'react-native-responsive-fontsize';
import { AppFonts } from '../utils/AppFonts';
import { AppImages } from '../utils/AppImages';
import FastImage from 'react-native-fast-image';

export default function Single_data_block(props) {
  return (
    <Pressable onPress={props?.onPress} style={styles.main}>
      <Text style={styles.title}>{props?.title ?? ''}</Text>

      <View style={styles.bottom}>
        <View style={styles.leftview}>
          {/* <Image style={styles.icon} source={props?.icon} /> */}
        {props?.title=='Stress'? <FastImage tintColor={AppColors.primary_light} style={styles.icon} source={props?.data < 33
                        ? AppImages.happy
                        : props?.data < 66
                          ? AppImages.neutral
                          : AppImages.sadFace} />:<Image style={styles.icon} source={props?.icon} />}
         {props?.title=="Stress"? <Text style={styles.data}> {props?.data < 33
                        ? 'Happy'
                        : props?.data < 66
                          ? 'Neutral'
                          : 'Stressed'}</Text>
          :<Text style={styles.data}>{props?.data ?? ''}</Text>}
        </View>
        <Text style={styles.suggestion}>{props?.suggestion ?? ''}</Text>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  main: {
    paddingVertical: hp(1),
    borderRadius: 8,
    borderWidth: 0.5,
    borderColor: AppColors.border,
    backgroundColor: AppColors.dataBack,
    paddingHorizontal: wp(4),
    marginTop: hp(2),
  },
  title: {
    fontSize: RFValue(15),
    color: AppColors.white,
    fontFamily: AppFonts.Medium_ws,
  },
  leftview: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  icon: {
    height: wp(5),
    width: wp(5),
    maxHeight: 30,
    maxWidth: 30,
    resizeMode: 'contain',
  },
  data: {
    fontSize: RFValue(10),
    color: AppColors.white,
    fontFamily: AppFonts.Regular_ws,
    marginLeft: wp(2),
  },
  bottom: {
    marginTop: hp(2),
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  suggestion: {
    fontSize: RFValue(9),
    color: AppColors.white,
    fontFamily: AppFonts.Regular_ws,
    fontWeight: '200',
    width: '40%',
    textAlign: 'center',
  },
});
