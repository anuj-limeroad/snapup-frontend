import {Dimensions, Image, StyleSheet, Text, View} from 'react-native';
import React from 'react';
import {SafeAreaView} from 'react-native-safe-area-context';
import {TouchableOpacity} from 'react-native-gesture-handler';
import {useNavigation} from '@react-navigation/native';
import {hp, wp} from '../utils/dimension';
import {RFValue} from 'react-native-responsive-fontsize';
import {AppFonts} from '../utils/AppFonts';
import { AppColors } from '../utils/AppColors';

const {width, height} = Dimensions.get('window');
const GetStarted = () => {
  const navigation = useNavigation();

  const RedirectLogin = () => {
    // console.log(x)
    // return
    navigation.navigate('CredsLogin');
    console.log('Redirected to Login Screen');
  };
  return (
    // Main Container
    <View style={styles.mainContainer}>
      {/* Child Container */}
      <View style={styles.Container}>
        {/* Backgorund Container */}
        <View style={styles.bgContainer}>
          {/* Bg Img */}
          <Image style={styles.bgImg} source={require('./bg.png')} />
        </View>
        {/* Title & Btn Coontainer */}
        <View style={[styles.txtContainer]}>
          {/* Tittle */}
          <Text style={[styles.titleTxt,{color:AppColors.primary_light}]}>Hey Snappers!!</Text>
          <Text style={styles.titleTxt}>
          Empowering you to live your best life, One Snap at a time
          Track, Train & Transform : <Text style={styles.titleTxtColor}></Text> 
            {'\n'}
            <Text style={styles.titleTxtColor}> Your journey starts here!</Text>
          </Text>
          {/* Hr Container */}
          <View style={styles.linesContainer}>
            <View style={styles.lBox}></View>
            <View style={styles.rBox}></View>
          </View>
          {/* Btn */}
          <TouchableOpacity style={styles.button} onPress={RedirectLogin}>
            <Text style={styles.buttonText}>Get Started</Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
};

export default GetStarted;

const styles = StyleSheet.create({
  // Main Container
  mainContainer: {
    flex: 1,
    backgroundColor: '#312B2B',
    position: 'relative',
  },
  // Sub-Main Container
  Container: {
    flex: 1,
    width: '100%',
    height: '100%',
    position: 'relative',
  },
  // Bg Img Container
  bgContainer: {
    flex: 2,
    position: 'relative',
  },
  // Bg Img Style
  bgImg: {
    width: '100%',
    height: '100%',
    resizeMode: 'cover',
    position: 'relative',
  },
  // Title Container
  txtContainer: {
    flex: 1,
    position: 'relative',
    zIndex: 1,
    marginTop: -50,
    backgroundColor: 'black',
    borderRadius: 54,
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: width * 0.05, // Responsive padding
  },
  // Title Style
  titleTxt: {
    color: '#FFFFFF',
    textAlign: 'center',
    fontSize: 23, // Responsive font size
    fontFamily: AppFonts.Medium_ws,
  },
  // Title Style
  titleTxtColor: {
    color: '#FDE501',
  },
  // Yellow & Grey line Container
  linesContainer: {
    flexDirection: 'row',
    height: 'auto',
    // top: 25
  },
  // Line Style
  lBox: {
    width: width * 0.15, // Responsive width
    height: height * 0.01, // Responsive height
    backgroundColor: '#FDE500',
    borderRadius: 50,
    borderColor: 'black',
    marginRight: -10,
    borderWidth: 2,
  },
  // Line Style
  rBox: {
    width: width * 0.13, // Responsive width
    height: height * 0.01, // Responsive height
    backgroundColor: '#DBE7E8',
    borderRadius: 50,
    borderColor: 'black',
    marginLeft: -10,
    borderWidth: 2,
  },
  // GT Button
  button: {
    backgroundColor: '#FDE5004D',
    borderColor: '#FDE500',
    borderWidth: 1,
    width: wp(90),
    alignSelf: 'center',
    borderRadius: 50,
    height: 54,
    alignItems: 'center',
    justifyContent: 'center',
  },
  // GT Button Txt
  buttonText: {
    fontSize: RFValue(16), // Responsive font size
    color: '#DBE7E8',
    fontWeight: '400',
    // padding: 10,
    textAlign: 'center',
    fontFamily: AppFonts.SemiBold_ws,
  },
});
