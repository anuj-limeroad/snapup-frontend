import React, {useCallback, useContext, useEffect, useState} from 'react';
import {
  Dimensions,
  Image,
  Pressable,
  SafeAreaView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import CheckBox from '@react-native-community/checkbox';
import {TextInput} from 'react-native-gesture-handler';
import Icon from 'react-native-vector-icons/Zocial';
import {useFocusEffect, useNavigation} from '@react-navigation/native';
import {AuthContext} from '../context/AuthContext';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {AppImages} from '../utils/AppImages';
import {hp, wp} from '../utils/dimension';
import {AppFonts} from '../utils/AppFonts';
import {RFValue} from 'react-native-responsive-fontsize';
import {AppColors} from '../utils/AppColors';
import {KeyboardAwareScrollView} from 'react-native-keyboard-aware-scroll-view';
import {AppUtils} from '../utils/AppUtils';
import {useDispatch, useSelector} from 'react-redux';
import userData, {
  SetLoginCred,
  SetRememberCred,
  setAuth,
  setToken,
  setUser,
} from '../redux/Reducers/userData';
import {setLoader} from '../redux/Reducers/tempData';
import { API_BASE_URL } from '../config';

const {width, height} = Dimensions.get('window');
const responsiveWidth = percentage => {
  return Math.round((percentage * width) / 100);
};
const responsiveHeight = percentage => {
  return Math.round((percentage * height) / 100);
};

const PasswordLogin = () => {
  const dispatch = useDispatch();
  const userData = useSelector(state => state?.userData?.loginCred);
  const isChecked = useSelector(state => state?.userData?.rememberCred);
  const [isSecure, setIsSecure] = useState(true);
  // const [isChecked, setIsChecked] = useState(false);
  const navigation = useNavigation(); // Hook to access the navigation object
  const [username, setUsername] = useState(''); // State to hold the username input
  const [password, setPassword] = useState(''); // State to hold the password input
  const [error, setError] = useState(null); // State to hold error messages
  const [errorVisible, setErrorVisible] = useState(true); // State to manage error visibility
  const [rememberMe, setRememberMe] = useState(false); // State to manage checkbox
  const [passwordVisible, setPasswordVisible] = useState(false); //State to manage Pass Hide & Show

  useFocusEffect(
    useCallback(() => {
      setUsername(userData?.email ?? '');
      setPassword(userData?.password ?? '');
    }, []),
  );

  useEffect(() => {
    const retrieveCredentials = async () => {
      try {
        const storedUsername = await AsyncStorage.getItem('username');
        const storedPassword = await AsyncStorage.getItem('password');
        if (storedUsername && storedPassword) {
          setUsername(storedUsername);
          setPassword(storedPassword);
          setRememberMe(true);
        }
      } catch (error) {
        console.error('Failed to retrieve credentials:', error);
      }
    };
    retrieveCredentials();
  }, []);

  // Function to handle the login logic
  const handleLogin = async () => {
    dispatch(setLoader(true));
    try {
      const response = await fetch(
        `${API_BASE_URL}/login`,
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            username: username,
            password: password,
          }),
        },
      );
      console.log('login response-=-',response)
      dispatch(setLoader(false));
      const data = await response.json();
      console.log(' login API Response:', data);
      // {data?.message && AppUtils.showToast_error(data?.message)}
      if (response.ok) {
        const {accessToken} = data;
        console.log(accessToken);
        if (accessToken) {
          try {
            dispatch(setToken(accessToken));
            dispatch(setAuth(true));
            dispatch(setUser(data));
            // navigation.navigate('UserProfile');
            if (isChecked) {
              dispatch(SetLoginCred({email: username, password: password}));
            } else {
              dispatch(SetLoginCred({email: '', password: ''}));
            }
          } catch (storageError) {
            console.log('i am hereeee==============222')
            AppUtils.showToast_error(data?.message);
            console.error('AsyncStorage Error:', storageError);
            setError('Failed to store authentication token.');
            setErrorVisible(true);
            setTimeout(() => {
              setErrorVisible(false);
            }, 1000);
          }
        } else {
          console.log('i am hereeee==============1')
          AppUtils.showToast_error(data?.message);
          setError('Token not received from the server.');
          setErrorVisible(true);
          setTimeout(() => {
            setErrorVisible(false);
          }, 1000);
        }
      } else {
        console.log('i am hereeee==============3')
        AppUtils.showToast_error(data?.message);
        setError(data.message || 'Login failed');
        setErrorVisible(true);
        setTimeout(() => {
          setErrorVisible(false);
        }, 1000);
      }
    } catch (error) {
      // AppUtils.showToast_error(data?.message)
      dispatch(setLoader(false));
      console.error('Fetch Error:', error);
      setError('An error occurred. Please try again.');
      setErrorVisible(true);
      setTimeout(() => {
        setErrorVisible(false);
      }, 1000);
    }
  };

  const SingleSocialBtn = ({icon}) => {
    return (
      <Pressable style={styles.socialBackground}>
        <Image
          source={icon}
          style={[
            styles.socialIcons,
            {tintColor: icon == AppImages.apple ? AppColors.white : ''},
          ]}
        />
      </Pressable>
    );
  };

  return (
    <LinearGradient
      style={styles.mainContainer}
      colors={[
        'rgba(253, 229, 0, 0.2)',
        'rgba(18, 17, 17, 0.2)',
        'rgba(18, 17, 17, 0.2)',
        'rgba(18, 17, 17, 0.2)',
      ]}>
      <SafeAreaView style={styles.Container}>
        <View style={{flex: 1, paddingHorizontal: wp(4)}}>
          <Pressable onPress={() => navigation.goBack()} style={styles.header}>
            <Image style={styles.arrow} source={AppImages.back_white} />
          </Pressable>

          <KeyboardAwareScrollView
            style={{flexGrow: 1}}
            keyboardShouldPersistTaps="handled"
            contentContainerStyle={{flexGrow: 1}}
            showsVerticalScrollIndicator={false}>
            <View style={styles.logoContainer}>
              <Image style={styles.logo} source={require('./Logo.png')} />
            </View>

            <Text style={styles.logoText}>
              Login to {'\n'}
              your account
            </Text>

            <View style={styles.inputContainer}>
              <Image source={AppImages.mail} style={styles.inputIcon} />
              {/* // <Icon name="envelope" size={20} color="#fff" style={styles.icon} /> */}
              <TextInput
                placeholder="Email"
                placeholderTextColor={AppColors.white}
                value={username}
                onChangeText={text => setUsername(text)}
                style={[styles.input, {width: '90%'}]}
              />
            </View>
            <View style={[styles.inputContainer, {marginTop: hp(3)}]}>
              <Image source={AppImages.lock} style={styles.inputIcon} />
              {/* <Icon name="lock" size={20} color="#fff" style={styles.icon} /> */}
              <TextInput
                placeholder="Password"
                secureTextEntry={isSecure}
                placeholderTextColor={AppColors.white}
                value={password}
                onChangeText={text => setPassword(text)}
                style={styles.input}
              />
              {/* <Icon
              name="eye-slash"
              size={20}
              color="#888"
              style={styles.iconRight}
            /> */}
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

            {/* <View style={styles.checkboxContainer}>
              <CheckBox
                //   value={rememberMe}
                //   onValueChange={setRememberMe}
                tintColors={{true: '#FFD700', false: '#FFD700'}}
              />
              <Text style={styles.checkboxLabel}>Remember me</Text>
            </View> */}

            <View style={styles.checkMain}>
              <Pressable
                onPress={() => dispatch(SetRememberCred(!isChecked))}
                style={styles.cehckBox}>
                {isChecked && (
                  <Image source={AppImages.check} style={styles.checkIcon} />
                )}
              </Pressable>
              <Text style={styles.checkboxLabel}>Remember me</Text>
            </View>

            <TouchableOpacity
              style={styles.button}
              onPress={() => {
                if (username?.trim()?.length == 0) {
                  AppUtils.showToast_error('Please enter email');
                } else if (!AppUtils.validateEmail(username)) {
                  AppUtils.showToast_error('Please enter valid email');
                } else if (password?.trim()?.length == 0) {
                  AppUtils.showToast_error('Pelase enter password');
                } else {
                  handleLogin(username, password);
                }
              }}>
              <Text style={styles.buttonText}>Log in</Text>
            </TouchableOpacity>

            <Text
              onPress={() => navigation.navigate('ForgotPassword')}
              style={styles.forgotPass}>
              Forgot the password?
            </Text>

            <View style={styles.linesContainer}>
              <View style={styles.lBox}></View>
              <View>
                <Text
                  style={{
                    color: AppColors.white,
                    fontSize: RFValue(13),
                    fontFamily: AppFonts.Regular_ws,
                  }}>
                  or continue with
                </Text>
              </View>
              <View style={styles.rBox}></View>
            </View>

            <View style={styles.socialMain}>
              <SingleSocialBtn icon={AppImages.google} />
              <SingleSocialBtn icon={AppImages.facebook} />
              <SingleSocialBtn icon={AppImages.apple} />
            </View>

            <Text style={styles.SignUp}>
              Don’t have an account?{' '}
              <Text style={styles.signUpStyle}>
                <TouchableOpacity onPress={() => navigation.navigate('SignUp')}>
                  <Text style={styles.signUpStyle}>Sign Up</Text>
                </TouchableOpacity>
              </Text>
            </Text>
          </KeyboardAwareScrollView>
        </View>
      </SafeAreaView>
    </LinearGradient>
  );
};

export default PasswordLogin;

const styles = StyleSheet.create({
  mainContainer: {
    flex: 1,
    backgroundColor: AppColors.background,
    justifyContent: 'center',
    alignItems: 'center',
  },
  Container: {
    flex: 1,
  },
  header: {
    width: wp(10),
    height: responsiveHeight(5),
    justifyContent: 'center',
    // borderColor: 'white',
    // borderWidth: 1,
  },
  arrow: {
    resizeMode: 'contain',
    width: responsiveWidth(7),
    height: responsiveHeight(4),
  },
  logoContainer: {
    width: wp(26),
    height: wp(26),
    alignSelf: 'center',
  },
  logo: {
    height: wp(25),
    width: wp(25),
    resizeMode: 'contain',
  },
  logoText: {
    color: '#FFFFFF',
    fontSize: RFValue(25),
    fontFamily: AppFonts.Black_un,
    textAlign: 'center',
    marginTop: hp(2.5),
    marginBottom: hp(1),
  },

  credContainer: {
    width: '100%',
    height: responsiveHeight(35),
    // justifyContent: 'space-evenly',
    alignItems: 'center',
    paddingHorizontal: 20,
  },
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
  icon: {
    marginRight: 10,
  },
  input: {
    width: '85%',
    color: '#fff',
    marginLeft: responsiveWidth(1),
    height: responsiveHeight(6),
    maxHeight: 50,
    fontSize: RFValue(11),
    fontFamily: AppFonts.Medium_ws,
  },
  iconRight: {
    marginLeft: 10,
  },
  checkboxContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  checkboxLabel: {
    color: AppColors.white,
    fontFamily: AppFonts.Medium_ws,
    fontWeight: '400',
    marginLeft: 8,
    fontSize: RFValue(10),
  },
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
  // buttonText: {
  //   fontSize: responsiveWidth(3.0),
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
  inputIcon: {
    height: 20,
    width: 20,
    resizeMode: 'contain',
    tintColor: 'rgba(83, 83, 80)',
    marginRight: wp(2),
  },
  checkMain: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-start',
    marginTop: hp(3),
    paddingLeft: wp(3),
  },
  cehckBox: {
    height: wp(5),
    width: wp(5),
    maxHeight: 25,
    maxWidth: 25,
    borderWidth: 1.5,
    borderColor: 'yellow',
    borderRadius: 4,
    alignItems: 'center',
    justifyContent: 'center',
  },
  checkIcon: {
    height: wp(3),
    width: wp(3),
    resizeMode: 'contain',
    tintColor: AppColors.primary_light,
  },
  forgotPass: {
    color: AppColors.primary_light,
    fontFamily: AppFonts.Regular_ws,
    fontWeight: '400',
    fontSize: RFValue(11),
    alignSelf: 'center',
    marginTop: hp(2.5),
  },
  linesContainer: {
    flexDirection: 'row',
    height: 'auto',
    justifyContent: 'space-between',
    alignItems: 'center',
    width: '90%',
    alignSelf: 'center',
    marginTop: hp(4),
  },
  lBox: {
    width: responsiveWidth(22),
    height: responsiveHeight(0.1),
    backgroundColor: '#FFFFFF',
  },
  rBox: {
    width: responsiveWidth(22),
    height: responsiveHeight(0.1),
    backgroundColor: '#FFFFFF',
  },
  socialIcons: {
    height: wp(5.5),
    width: wp(5.5),
    resizeMode: 'contain',
  },
  socialBackground: {
    height: wp(12),
    width: wp(12),
    backgroundColor: AppColors.background,
    borderWidth: 0.7,
    borderColor: AppColors.white,
    borderRadius: wp(13),
    alignItems: 'center',
    justifyContent: 'center',
  },
  socialMain: {
    width: wp(65),
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    alignSelf: 'center',
    marginTop: hp(2.5),
  },
  SignUp: {
    textAlign: 'center',
    color: AppColors.white,
    fontSize: RFValue(13),
    fontFamily: AppFonts.Medium_ws,
    fontWeight: '400',
    marginTop: hp(2.5),
  },
  signUpStyle: {
    color: '#FDE501',
    marginBottom: -2,
  },
});
