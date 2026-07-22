import React, { useEffect, useState } from 'react';
import {
  StyleSheet,
  Text,
  View,
  Dimensions,
  TouchableOpacity,
  Image,
  Alert,
  Pressable,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import { TextInput } from 'react-native-gesture-handler';
import axios from 'axios';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { AppColors } from '../utils/AppColors';
import { AppFonts } from '../utils/AppFonts';
import { RFValue } from 'react-native-responsive-fontsize';
import { hp, wp } from '../utils/dimension';
import { AppImages } from '../utils/AppImages';
import { KeyboardAwareScrollView } from 'react-native-keyboard-aware-scroll-view';
import { AppUtils } from '../utils/AppUtils';
import { useDispatch } from 'react-redux';
import { setLoader } from '../redux/Reducers/tempData';
import { API_BASE_URL } from '../config';

// Responsiveness-Code-Start
const { width, height } = Dimensions.get('window');
const responsiveWidth = percentage => {
  return Math.round((percentage * width) / 100);
};
const responsiveHeight = percentage => {
  return Math.round((percentage * height) / 100);
};
// Responsiveness-Code-End

const NewPassword = () => {
  const navigation = useNavigation();
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [resetToken, setResetToken] = useState('')
const dispatch=useDispatch()
  // 
  useEffect(()=>{
    const getresetToken = async () =>{
      try{
        const token =  await AsyncStorage.getItem('restpassToken')
        console.log('get Reset Pass Token', token);
        if(token) {
          setResetToken(token)
        }
        else{
          console.error('No Token Found in AsynStorage');
          AppUtils.showToast_error('No Token Found in AsynStorage, TryAgain')
        }
      }catch(error){
        console.error('Error to get Token', error)
        AppUtils.showToast_error('Error. Please Try Again')
      }
    };
    getresetToken();
  }, []);



  const handleResetPassword = async () => {
if(newPassword?.trim()?.length==0){
  AppUtils.showToast_error('Please enter new password')
  return
}
else if(confirmPassword?.trim()?.length==0){
  AppUtils.showToast_error('Please confirm password')
  return
}
 else if (newPassword?.trim() !== confirmPassword?.trim()) {
      AppUtils.showToast_error('Error', 'Passwords do not match');
      return;
    }
dispatch(setLoader(true))
    try {
      const response = await axios.post(
        `${API_BASE_URL}/update-password`,
        {
          newPassword,
          confirmPassword,
        },
        {
          headers: {
            'Content-Type': 'application/json',
            Authorization: `${resetToken}`
          },
        }
      );
dispatch(setLoader(false))
      if (response.status === 200) {
        // Alert.alert('Success', 'Password has been updated', [
        //   { text: 'OK', onPress: () => navigation.navigate('PasswordLogin') },
        // ]);
        AppUtils.showToast('Password has been updated')
        navigation.navigate('PasswordLogin')
      } else {
        // Alert.alert('Error', response.data.message || 'Failed to update password');
        AppUtils.showToast_error(response.data.message || 'Failed to update password')
      }
    } catch (error) {
      dispatch(setLoader(false))
      AppUtils.showToast_error('Error', 'An error occurred. Please try again later.');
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
      ]}
    >
      <SafeAreaView style={styles.Container}>
        {/* Back */}
        <Pressable onPress={() => navigation.goBack()} style={styles.header}>
            <Image style={styles.arrow} source={AppImages.back_white} />
          </Pressable>
          <KeyboardAwareScrollView style={{flexGrow:1}} keyboardShouldPersistTaps='handled' contentContainerStyle={{flexGrow:1}} >
      <View style={styles.mainView}>
        <View style={styles.logoContainer}>
          <Image style={styles.logo} source={require('./Logo.png')} />
        </View>
        <View style={styles.logoTxtContainer}>
          <Text style={styles.logoText}>Enter New Password</Text>
          <Text style={styles.forgotDesc}>
            This password should be different from the previous password.
          </Text>
        </View>
        {/* Input Container */}
          <View style={styles.inputContainer}>
            <TextInput
              placeholder="Enter New Password"
              placeholderTextColor="#888"
              style={styles.input}
              secureTextEntry
              value={newPassword}
              onChangeText={setNewPassword}
            />
          </View>
          <View style={styles.inputContainer}>
            <TextInput
              placeholder="Confirm Password"
              placeholderTextColor="#888"
              style={styles.input}
              secureTextEntry
              value={confirmPassword}
              onChangeText={setConfirmPassword}
            />
          </View>

        {/* Button Container */}
        <TouchableOpacity style={styles.button} onPress={handleResetPassword}>
          <Text style={styles.buttonText}>Confirm</Text>
        </TouchableOpacity>
        </View>
        </KeyboardAwareScrollView>
      </SafeAreaView>
    </LinearGradient>
  );
};

export default NewPassword;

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
    marginLeft:wp(4)
  },
  arrow: {
    resizeMode: 'contain',
    width: responsiveWidth(7),
    height: responsiveHeight(4),
  },
  // Logo Container
  logoContainer: {
   width:wp(25),
   height:wp(25),
    alignSelf: 'center',
  },
  logoText: {
    color: AppColors.white,
    fontSize: RFValue(19),
    fontFamily: AppFonts.Black_ws,
    textAlign: 'center',
    marginTop:hp(1),
  },
  // Logo Text Container
  logoTxtContainer: {
    width: '100%',
    height: 'auto',
    justifyContent: 'center',
    alignItems: 'center',
  },
  forgotDesc: {
    color:AppColors.white,
    fontSize:RFValue(11),
    textAlign: 'center',
    marginTop:hp(1),
    fontFamily:AppFonts.Medium_ws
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
    fontFamily:AppFonts.Medium_ws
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