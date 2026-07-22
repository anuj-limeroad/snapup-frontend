import {
  Image,
  SafeAreaView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
  Dimensions,
  Pressable,
} from 'react-native';
import React, {useEffect, useState} from 'react';
import LinearGradient from 'react-native-linear-gradient';
import {useNavigation} from '@react-navigation/native';
import {TextInput} from 'react-native-gesture-handler';
import AsyncStorage from '@react-native-async-storage/async-storage';
import axios from 'axios';
import {AppImages} from '../utils/AppImages';
import {hp, wp} from '../utils/dimension';
import {RFValue} from 'react-native-responsive-fontsize';
import {AppFonts} from '../utils/AppFonts';
import {AppColors} from '../utils/AppColors';
import {KeyboardAwareScrollView} from 'react-native-keyboard-aware-scroll-view';
import {AppUtils} from '../utils/AppUtils';
import { useDispatch } from 'react-redux';
import { setLoader } from '../redux/Reducers/tempData';
import { API_BASE_URL } from '../config';

// Responsiveness-Code-Start
const {width, height} = Dimensions.get('window');
const responsiveWidth = percentage => {
  return Math.round((percentage * width) / 100);
};
const responsiveHeight = percentage => {
  return Math.round((percentage * height) / 100);
}; // Responsiveness-Code-End

const ForgotPassword = () => {
  const navigation = useNavigation();
  const [email, setEmail] = useState('');
  const [token, setToken] = useState('');
const dispatch=useDispatch()
  //authToken is Verify User is Registered or Not!
  useEffect(() => {
    const getToken = async () => {
      const storedToken = await AsyncStorage.getItem('authToken');
      setToken(storedToken);
    };
    getToken();
  }, []);

  // BackArrow Code Start
  const backtoLogin = () => {
    navigation.navigate('PasswordLogin');
  }; // BackArrow Code End

  // Handle Forgot Password
  const handleForgotPassword = async () => {
    if (email?.trim()?.length == 0) {
      AppUtils.showToast_error('Please enter email adress');
      return;
    } else if (!AppUtils.validateEmail(email)) {
      AppUtils.showToast_error('Please enter valid email');
      return;
    }
    dispatch(setLoader(true))
    try {
      const response = await axios.post(
        `${API_BASE_URL}/forget-password`,
        {email},
        {
          headers: {
            'Content-Type': 'application/json',
          },
        },
      );
      dispatch(setLoader(false))
      if (response.status === 401) {
        AppUtils.showToast_error('Unauthorized access. Please check your token or login again.');
      }
      else if(response?.status==404){
        AppUtils.showToast_error('This email is not registered with us.')
      }
      else {
        const otpToken = response.data.token;
        await AsyncStorage.setItem('otpToken', otpToken);
        AppUtils.showToast('A reset code has been sent to your email.');
        navigation.navigate('EnterCode', {email});
      }
    } catch (error) {
      dispatch(setLoader(false))
      console.log('forgot error',error);
      AppUtils.showToast_error('An error occurred.','Check your email then please try again');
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
          contentContainerStyle={{flexGrow: 1}}
          showsVerticalScrollIndicator={false}>
          <View style={styles.mainView}>
            {/* Logo Container */}
            <View style={styles.logoContainer}>
              <Image style={styles.logo} source={require('./Logo.png')} />
            </View>
            <View style={styles.logoTxtContainer}>
              <Text style={styles.logoText}>Forgot Password {'\n'} </Text>
              <Text style={styles.forgotDesc}>
                Enter the Email address with your account and we'll send an
                email with confirmation to reset your password
              </Text>
            </View>
            {/* Input Container */}
            {/* <View style={styles.credContainer}> */}
            {/* <View style={styles.inputContainer}>
            <TextInput
              placeholder="Email"
              placeholderTextColor="#888"
              style={styles.input}
              onChangeText={setEmail}
              keyboardType="email-address"
              autoCapitalize="none"
            />
          </View> */}

            <View style={styles.inputContainer}>
              <Image source={AppImages.mail} style={styles.inputIcon} />
              <TextInput
                placeholder="Enter Your Mail Address"
                placeholderTextColor={AppColors.white}
                value={email}
                onChangeText={text => setEmail(text)}
                style={styles.input}
              />
            </View>

            {/* </View> */}
            {/* Button Container */}
            <TouchableOpacity
              style={styles.button}
              onPress={handleForgotPassword}>
              <Text style={styles.buttonText}>Send OTP</Text>
            </TouchableOpacity>
          </View>
        </KeyboardAwareScrollView>
      </SafeAreaView>
    </LinearGradient>
  );
};

export default ForgotPassword;

const styles = StyleSheet.create({
  // Main Container
  Wrapper: {
    flex: 1,
    backgroundColor: 'black',
    justifyContent: 'center',
    alignItems: 'center',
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
