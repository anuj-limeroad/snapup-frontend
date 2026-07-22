import React, {useState} from 'react';
import {
  SafeAreaView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
  Dimensions,
  Image,
  Pressable,
  TextInput,
} from 'react-native';
import Icon from 'react-native-vector-icons/AntDesign';
import LinearGradient from 'react-native-linear-gradient';
import {ScrollView} from 'react-native-gesture-handler';
import {useNavigation} from '@react-navigation/native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {AppImages} from '../utils/AppImages';
import {hp, wp} from '../utils/dimension';
import {RFValue} from 'react-native-responsive-fontsize';
import {AppFonts} from '../utils/AppFonts';
import {AppColors} from '../utils/AppColors';
import Toast from 'react-native-toast-message';
import { AppUtils } from '../utils/AppUtils';
import { useDispatch } from 'react-redux';
import { setLoader } from '../redux/Reducers/tempData';
import { API_BASE_URL } from '../config';

// Responsiveness Code Start
const {width, height} = Dimensions.get('window');
const responsiveWidth = percentage => {
  return Math.round((percentage * width) / 100);
};
const responsiveHeight = percentage => {
  return Math.round((percentage * height) / 100);
};
// Responsive Code End

const SignUp = () => {
  const navigation = useNavigation(); // Navigation object to he, setFirstName] = useState(''); // State for first name input
  const [firstName, setFirstName] = useState(''); // State for first name input
  const [lastName, setLastName] = useState(''); // State for last name input
  const [email, setEmail] = useState(''); // State for email input
  const [password, setPassword] = useState(''); // State for password input
  const [confirmPassword, setConfirmPassword] = useState(''); // State for confirm password input
  const [error, setError] = useState(null); // State for error messages
  const [required, setRequired] = useState(null); // State for required fields message
  const [isSecure, setIsSecure] = useState(true);
  const [isSecure_confirm, setIsSecure_confirm] = useState(true);
const dispatch=useDispatch()
  // Function to clear error messages
  const clearErrors = () => {
    setError(null);
    setRequired(null);
  };

  // Function to navigate back to the credentials login page
  const backtoCreds = () => {
    navigation.navigate('CredsLogin');
  };

  const verfiy=()=>{
    if(firstName?.trim()?.length==0){
      AppUtils.showToast_error('Please enter first name')
    }
    else if(lastName?.trim()?.length==0){
      AppUtils.showToast_error('Please enter last name')
    }
    else if(email?.trim()?.length==0){
      AppUtils.showToast_error('Please enter email')
    }
    else if(!AppUtils.validateEmail(email)){
      AppUtils.showToast_error('Please enter valid email')
    }
    else if(password?.trim()?.length==0){
      AppUtils.showToast_error('Please enter password')
    }
    else if(confirmPassword?.trim()?.length==0){
      AppUtils.showToast_error('Please confirm password')
    }
    else if(password?.trim()!=confirmPassword?.trim()){
      AppUtils.showToast_error('Password not matched')
    }
    else{
      handleSignUp()
    }

  }

  // SignUp Logic
  const handleSignUp = async () => {
    dispatch(setLoader(true))
    try {
      const response = await fetch(
        `${API_BASE_URL}/signup`,
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            username: email,
            password: password,
            confirm_password: confirmPassword,
            firstname: firstName,
            lastname: lastName,
          }),
        },
      );
      dispatch(setLoader(false))
      const data = await response.json(); // Parse response JSON
console.log('signup response===',JSON.stringify(data));
      if (response.ok) {
        AppUtils.showToast('Sign up successfully')
        await AsyncStorage.setItem('isLoggedIn', 'false'); // Store login status in AsyncStorage
        await AsyncStorage.setItem('userFirstName', firstName);
        await AsyncStorage.setItem('userLastName', lastName);
        await AsyncStorage.setItem('userEmail', email);

        

        navigation.navigate('PasswordLogin'); // Navigate to PasswordLogin screen on successful signup
      } else {
        dispatch(setLoader(false))
        setError(data.message || 'SignUp failed'); // Show API error message or default signup failed
        setTimeout(() => {
          setError(null); // Clear API error after 3 seconds
        }, 3000);
      }
    } catch (error) {
      dispatch(setLoader(false))
      console.error('SignUp Error:', error);
      setError('An error occurred. Please try again.'); // Show network or other error
      setTimeout(() => {
        setError(null); // Clear error after 3 seconds
      }, 3000);
    }
  };
  return (
    <LinearGradient
      style={styles.wrapper}
      colors={[
        'rgba(253, 229, 0, 0.2)',
        'rgba(18, 17, 17, 0.2)',
        'rgba(18, 17, 17, 0.2)',
        'rgba(18, 17, 17, 0.2)',
      ]}>
      {/* Main Container */}
      <SafeAreaView style={styles.Container}>
        <View style={styles.mainView}>
          {/* Back Arrow Button */}
          <Pressable onPress={() => navigation.goBack()} style={styles.header}>
            <Image style={styles.arrow} source={AppImages.back_white} />
          </Pressable>
          {/* Logo Container */}
          <View style={styles.logoContainer}>
            <Image style={styles.logo} source={require('./Logo.png')} />
          </View>
          {/* Logo Text */}
          <View style={styles.logoTxtContainer}>
            <Text style={styles.logoText}>Create your account</Text>
          </View>

          {/* Input Fields */}
          <View style={styles.SignUpInputsContainer}>
            {/* First Name Input */}
            <View style={styles.inputContainer}>
              <Image source={AppImages.user} style={styles.inputIcon} />
              <TextInput
                placeholderTextColor={AppColors.white}
                placeholder="Enter Your First Name"
                value={firstName}
                onChangeText={text => setFirstName(text)}
                style={styles.input}
              />
            </View>
            {/* Last Name Input */}
            <View style={styles.inputContainer}>
              <Image source={AppImages.user} style={styles.inputIcon} />
              <TextInput
                placeholder="Enter Your Last Name"
                placeholderTextColor={AppColors.white}
                value={lastName}
                onChangeText={text => setLastName(text)}
                style={styles.input}
              />
            </View>
            {/* Email Input */}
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

            {/* Password Input */}
            <View style={[styles.inputContainer, {}]}>
              <Image source={AppImages.lock} style={styles.inputIcon} />
              <TextInput
                placeholder="Enter Your Password"
                secureTextEntry={isSecure}
                placeholderTextColor={AppColors.white}
                value={password}
                onChangeText={text => setPassword(text)}
                style={[styles.input, {width: '80%'}]}
              />
              <Pressable
                onPress={() => {
                  setIsSecure(!isSecure);
                }}
                hitSlop={10}>
                <Image
                  source={isSecure ? AppImages.eyeClose : AppImages.eye}
                  style={styles.inputIcon}
                />
              </Pressable>
            </View>

            {/* Confirm Password Input */}

            <View style={[styles.inputContainer, {}]}>
              <Image source={AppImages.lock} style={styles.inputIcon} />
              <TextInput
                placeholder="Confirm Your Password"
                // secureTextEntry={isSecure_confirm}
                placeholderTextColor={AppColors.white}
                value={confirmPassword}
                onChangeText={text => setConfirmPassword(text)}
                style={[styles.input, {width: '80%'}]}
              />
              <Pressable
                onPress={() => {
                  setIsSecure_confirm(!isSecure_confirm);
                }}
                hitSlop={10}>
                <Image
                  source={isSecure_confirm ? AppImages.eyeClose : AppImages.eye}
                  style={styles.inputIcon}
                />
              </Pressable>
            </View>
            {/* 
          <View style={styles.inputContainer}>
            <Image source={AppImages.lock} style={styles.inputIcon} />

            <TextInput
              placeholder="Confirm Your Password"
              placeholderTextColor={AppColors.white}
              value={confirmPassword}
              onChangeText={text => setConfirmPassword(text)}
              style={styles.input}
              secureTextEntry //is Used for Show Typed Password in Asterisk*
            />
          </View> */}
          </View>
          {/* Required Fields Error */}
          {required && <Text style={styles.errorText}>{required}</Text>}
          {/* API or General Error */}
          {error && <Text style={styles.errorText}>{error}</Text>}
          {/* Sign Up Button */}
          <TouchableOpacity style={styles.button} onPress={verfiy}>
            <Text style={styles.buttonText}>Sign Up</Text>
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    </LinearGradient>
  );
};

export default SignUp;
const styles = StyleSheet.create({
  wrapper: {
    flex: 1,
    backgroundColor: 'black',
    justifyContent: 'center',
    alignItems: 'center',
  },
  // Main Container
  Container: {
    flex: 1,
  },
  // Back Arrow Container
  header: {
    width: '8%',
    height: responsiveHeight(4),
    justifyContent: 'center',
  },
  arrow: {
    resizeMode: 'contain',
    width: responsiveWidth(7),
    height: responsiveHeight(4),
  },
  // Logo Container
  logoContainer: {
    height: wp(25),
    width: wp(25),
    alignSelf: 'center',
  },
  logo: {
    height: wp(25),
    width: wp(25),
    resizeMode: 'contain',
  },
  logoText: {
    color: '#FFFFFF',
    fontSize: RFValue(20),
    fontFamily: AppFonts.Black_un,
    textAlign: 'center',
    marginTop: hp(2.5),
    marginBottom: hp(1),
  },
  // Logo Text Container
  logoTxtContainer: {
    width: '100%',
    height: 'auto',
    justifyContent: 'center',
    alignItems: 'center',
  },
  // Sign Up Inputs Container
  SignUpInputsContainer: {
    width: '100%',
    height: responsiveHeight(40),
    justifyContent: 'space-evenly',
    alignItems: 'center',
  },
  // Individual Input Container
  // inputContainer: {
  //   flexDirection: 'row',
  //   alignItems: 'center',
  //   borderWidth: 2,
  //   borderColor: '#888',
  //   borderRadius: 8,
  //   paddingHorizontal: 10,
  //   backgroundColor: '#333',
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
    marginTop: hp(2),
  },
  // TextInput Style
  input: {
    width: '90%',
    color: '#fff',
    marginLeft: responsiveWidth(1),
    height: responsiveHeight(6),
    maxHeight: 50,
    fontSize: RFValue(11),
    marginLeft: wp(2),
    fontFamily:AppFonts.Medium_ws
  },
  // Sign Up Button Style
  // button: {
  //   backgroundColor: '#FDE5004D',
  //   borderColor: '#FDE500',
  //   borderWidth: 2,
  //   width: '80%',
  //   alignSelf: 'center',
  //   borderRadius: 50,
  //   paddingVertical: responsiveHeight(1.5),
  //   paddingHorizontal: '20%',
  // },
  // // Button Text Style
  // buttonText: {
  //   fontSize: responsiveWidth(3),
  //   color: '#DBE7E8',
  //   textAlign: 'center',
  //   fontFamily: 'WorkSans-ExtraBold',
  // },

  button: {
    backgroundColor: '#FDE5004D',
    borderColor: '#FDE500',
    borderWidth: 1,
    width: '90%',
    alignSelf: 'center',
    borderRadius: 50,
    height: 54,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: hp(5),
  },

  buttonText: {
    fontSize: RFValue(16),
    color: '#DBE7E8',
    textAlign: 'center',
    fontFamily: AppFonts.SemiBold_ws,
    fontWeight: '400',
  },
  // Error Text Style
  errorText: {
    color: 'red',
    textAlign: 'center',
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
