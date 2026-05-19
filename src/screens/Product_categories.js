import {
  StyleSheet,
  Text,
  View,
  Dimensions,
  Pressable,
  ScrollView,
  TouchableOpacity,
  Image,
  Platform,
} from 'react-native';
import React, { useEffect, useState } from 'react';
import Background from '../components/Background';
import WatchFaces from '../components/WatchFaces';
import {hp, wp} from '../utils/dimension';
import {AppFonts} from '../utils/AppFonts';
import {AppColors} from '../utils/AppColors';
import {RFValue} from 'react-native-responsive-fontsize';
import {AppImages} from '../utils/AppImages';
import Products from '../screenComponents/Products';
import Advertisment_banner from '../screenComponents/Advertisment_banner';
import Categories from '../screenComponents/Categories';
import { useDispatch, useSelector } from 'react-redux';
import { setLoader } from '../redux/Reducers/tempData';
import { get_category } from '../api/Services/services';
import WebView from 'react-native-webview';
const {width, height} = Dimensions.get('window');

// Utility functions for responsive dimensions
const responsiveWidth = percentage => Math.round((percentage * width) / 100);
const responsiveHeight = percentage => Math.round((percentage * height) / 100);
const Product_categories = ({navigation}) => {

 

  return (
    
      <View style={{flex:1}} > 
     <WebView source={{ uri: 'https://www.snapup.life' }} style={{ flex:1}} />

      </View>
 
  );
};

export default Product_categories;

const styles = StyleSheet.create({
  HeadingContainer: {
    width: '90%', // Responsive width with some marginS
  },
  Heading: {
    fontSize: RFValue(22), // Responsive font size
    fontWeight: '400',
    color: AppColors.white,
    fontFamily: AppFonts.Medium_ws,
  },
  headingMain: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: wp(4),
  },
  nameChar: {
    fontSize: RFValue(19),
    color: AppColors.black,
    fontFamily: AppFonts.SemiBold_ws,
    fontWeight: '400',
  },
  Heading: {
    fontSize: RFValue(27),
    fontWeight: '400',
    color: AppColors.white,
    fontFamily: AppFonts.Medium_ws,
    width: '80%',
  },
  title: {
    fontSize: RFValue(13),
    fontWeight: '400',
    color: AppColors.textLight_grey,
    fontFamily: AppFonts.Medium_ws,
  },
  profilePic: {
    height: wp(10),
    width: wp(10),
    borderRadius: wp(10),
    backgroundColor: AppColors.primary_light,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: hp(0.5),
  },

  arrow: {
    resizeMode: 'contain',
    width: responsiveWidth(7),
    height: responsiveHeight(4),
  },
  header: {
    width: wp(10),
    height: hp(5),
    justifyContent: 'center',
    // marginBottom: hp(-4),
    // borderColor: 'white',
    // borderWidth: 1,
  },
});
