import {
  Image,
  SafeAreaView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
  Dimensions,
  Pressable,
  KeyboardAvoidingView,
  ScrollView,
} from 'react-native';
import React, {useEffect, useState} from 'react';
import LinearGradient from 'react-native-linear-gradient';
import {useNavigation} from '@react-navigation/native';
import {TextInput} from 'react-native-gesture-handler';
import AsyncStorage from '@react-native-async-storage/async-storage';
import axios from 'axios';
import {RFValue} from 'react-native-responsive-fontsize';
import {hp, wp} from '../utils/dimension';
import {AppColors} from '../utils/AppColors';
import {AppFonts} from '../utils/AppFonts';
import {AppImages} from '../utils/AppImages';
import {KeyboardAwareScrollView} from 'react-native-keyboard-aware-scroll-view';
import {AppUtils} from '../utils/AppUtils';
import {useDispatch, useSelector} from 'react-redux';
import {setLoader} from '../redux/Reducers/tempData';
import { API_BASE_URL } from '../config';

// Responsiveness-Code-Start
const {width, height} = Dimensions.get('window');
const responsiveWidth = percentage => {
  return Math.round((percentage * width) / 100);
};
const responsiveHeight = percentage => {
  return Math.round((percentage * height) / 100);
};
// Responsiveness-Code-End

const VerifyOtp = () => {
  const navigation = useNavigation();
  const token = useSelector(state => state?.userData?.token);
  const [otp, setOtp] = useState('');
  const [otpToken, setOtpToken] = useState('');
  const dispatch = useDispatch();
  // Get OTP token from AsyncStorage when the component mounts
  useEffect(() => {
    const getOtpToken = async () => {
      try {
        const storedOtpToken = await AsyncStorage.getItem('otpToken');
        console.log('Get OTP Token at OTP Comp:', storedOtpToken);
        if (storedOtpToken) {
          setOtpToken(storedOtpToken);
        } else {
          console.log('No OTP token found in AsyncStorage');
          alert('No OTP token found. Please try again.');
          navigation.goBack('PasswordLogin'); // Go back if no token is found
        }
      } catch (error) {
        console.log('Error retrieving OTP token:', error);
        alert('Error retrieving OTP token. Please try again.');
      }
    };

    getOtpToken();
  }, []);

  // console.log('Otp is -->', otpToken);

  // Handle Verify OTP
  const handleVerifyOtp = async () => {
    if (!otp) {
      AppUtils.showToast_error('Please enter the OTP.');
      return;
    }

    console.log('OTP in function:', otp);
    console.log('OTP Token in function:', otpToken);
    dispatch(setLoader(true));
    try {
      const response = await axios.post(
        `${API_BASE_URL}/verify-otp`,
        {otp},
        {
          headers: {
            'Content-Type': 'application/json',
            Authorization: `${otpToken}`,
          },
        },
      );

      dispatch(setLoader(false));
      if (response.status === 401) {
        AppUtils.showToast_error(
          'Unauthorized access.',
          'Please check your OTP and try again.',
        );
      } else if (response.status === 400) {
        AppUtils.showToast_error('Invalid OTP.', 'Please check and try again.');
      } else if (response.status === 200) {
        AppUtils.showToast('OTP verified successfully.');
        // Store the received token in AsyncStorage
        const {token} = response.data;
        await AsyncStorage.setItem('restpassToken', token);
        navigation.navigate('NewPassword');
      } else {
        AppUtils.showToast_error(
          response.data.message || 'Failed to verify OTP. Please try again.',
        );
      }
    } catch (error) {
      dispatch(setLoader(false));
      if (axios.isAxiosError(error)) {
        if (error.response) {
          if (error.response.status === 500) {
            AppUtils.showToast_error('Invalid token');
          } else {
            AppUtils.showToast_error(
              error.response.data.message ||
                'An error occurred. Please try again.',
            );
          }
        } else if (error.request) {
          AppUtils.showToast_error(
            'Network error. Please check your connection and try again.',
          );
        } else {
          AppUtils.showToast_error(`Error: ${error.message}`);
        }
      } else {
        console.log('Unexpected error:', error);
        AppUtils.showToast_error(
          'An unexpected error occurred. Please try again.',
        );
      }
    }
  };

  return (
    <LinearGradient
      style={styles.Wrapper}
      colors={[
        'rgba(253, 229, 0, 0.2)',
        'rgba(18, 17, 17, 0.2)',
        'rgba(18, 17, 17, 0.2)',
        'rgba(18, 17, 17, 0.2)',
      ]}>
      <SafeAreaView style={styles.Container}>
        {/* Back */}
        <Pressable onPress={() => navigation.goBack()} style={styles.header}>
          <Image style={styles.arrow} source={AppImages.back_white} />
        </Pressable>
        <KeyboardAwareScrollView
          style={{flexGrow: 1}}
          keyboardShouldPersistTaps="handled"
          contentContainerStyle={{flexGrow: 1}}>
          <View style={styles.mainView}>
            {/* Logo Container */}
            <View style={styles.logoContainer}>
              <Image style={styles.logo} source={require('./Logo.png')} />
            </View>
            <View style={styles.logoTxtContainer}>
              <Text style={styles.logoText}>Verify OTP {'\n'} </Text>
              <Text style={styles.forgotDesc}>
                Enter the OTP sent to your email to verify your identity and
                reset your password.
              </Text>
            </View>
            {/* Input Container */}
            {/* <View style={styles.inputContainer}>
            <TextInput
              placeholder="OTP"
              placeholderTextColor="#888"
              style={styles.input}
              onChangeText={setOtp}
              keyboardType="numeric"
              autoCapitalize="none"
            />
          </View> */}

            <View style={styles.inputContainer}>
              <TextInput
                placeholder="OTP"
                placeholderTextColor={AppColors.white}
                value={otp}
                onChangeText={text => setOtp(text)}
                style={styles.input}
                keyboardType="numeric"
                autoCapitalize="none"
              />
            </View>

            {/* Button Container */}
            <TouchableOpacity style={styles.button} onPress={handleVerifyOtp}>
              <Text style={styles.buttonText}>Verify OTP</Text>
            </TouchableOpacity>
          </View>
        </KeyboardAwareScrollView>
      </SafeAreaView>
    </LinearGradient>
  );
};

export default VerifyOtp;

const styles = StyleSheet.create({
  // Main Container
  Wrapper: {
    flex: 1,
    backgroundColor: 'black',
  },
  // Container
  Container: {
    flex: 1,
  },
  // Back Arrow Container
  header: {
    width: '8%',
    height: responsiveHeight(4),
    justifyContent: 'space-around',
    marginLeft: wp(4),
  },
  arrow: {
    resizeMode: 'contain',
    width: responsiveWidth(7),
    height: responsiveHeight(4),
  },
  // Logo Container
  logoContainer: {
    width: wp(25),
    height: wp(25),
    alignSelf: 'center',
  },
  logoText: {
    color: AppColors.white,
    fontSize: RFValue(19),
    fontFamily: AppFonts.Black_ws,
    textAlign: 'center',
    marginTop: hp(1),
  },
  // Logo Text Container
  logoTxtContainer: {
    width: '100%',
    height: 'auto',
    justifyContent: 'center',
    alignItems: 'center',
  },
  forgotDesc: {
    color: AppColors.white,
    fontSize: RFValue(11),
    textAlign: 'center',
    marginTop: hp(-1.5),
    fontFamily: AppFonts.Medium_ws,
  },
  // Parent Input Container
  credContainer: {
    width: '100%',
    height: responsiveHeight(15),
    justifyContent: 'space-evenly',
    alignItems: 'center',
    paddingHorizontal: 20,
  },
  // Input Container
  // inputContainer: {
  //   flexDirection: 'row',
  //   alignItems: 'center',
  //   borderWidth: 1,
  //   borderColor: '#888',
  //   borderRadius: 8,
  //   marginBottom: 15,
  //   paddingHorizontal: 10,
  //   backgroundColor: '#333',
  // },
  // input: {
  //   flex: 1,
  //   color: '#fff',
  // },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#888',
    borderRadius: 8,
    paddingHorizontal: 10,
    backgroundColor: '#333',
    height: responsiveHeight(6),
    maxHeight: 50,
    width: '100%',
    marginTop: hp(4),
  },
  // TextInput Style
  input: {
    width: '85%',
    color: AppColors.white,
    marginLeft: responsiveWidth(1),
    height: responsiveHeight(6),
    maxHeight: 50,
    fontSize: RFValue(11),
    marginLeft: wp(2),
    fontFamily: AppFonts.Medium_ws,
  },
  //
  button: {
    backgroundColor: AppColors.primary_dark,
    borderColor: AppColors.primary_light,
    borderWidth: 1,
    width: '90%',
    alignSelf: 'center',
    borderRadius: 50,
    height: 54,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: hp(35),
  },

  buttonText: {
    fontSize: RFValue(16),
    color: '#DBE7E8',
    textAlign: 'center',
    fontFamily: AppFonts.SemiBold_ws,
    fontWeight: '400',
  },
  mainView: {
    flex: 1,
    paddingHorizontal: wp(4),
  },
  inputIcon: {
    height: 20,
    width: 20,
    resizeMode: 'contain',
    tintColor: AppColors.icon,
    marginRight: wp(2),
  },
});
