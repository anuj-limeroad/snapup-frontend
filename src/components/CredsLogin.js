import {
  Dimensions,
  Image,
  Pressable,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import React, {useCallback, useEffect} from 'react';
import LinearGradient from 'react-native-linear-gradient';
import {TouchableOpacity} from 'react-native-gesture-handler';
import {useNavigation} from '@react-navigation/native';
import {AppImages} from '../utils/AppImages';
import {hp, wp} from '../utils/dimension';
import {RFValue} from 'react-native-responsive-fontsize';
import {AppFonts} from '../utils/AppFonts';
import {AppColors} from '../utils/AppColors';
import auth from '@react-native-firebase/auth';
import {GoogleSignin} from '@react-native-google-signin/google-signin';

const {width, height} = Dimensions.get('window');

const responsiveWidth = percentage => {
  return Math.round((percentage * width) / 100);
};

const responsiveHeight = percentage => {
  return Math.round((percentage * height) / 100);
};

const CredsLogin = ({}) => {
  const navigation = useNavigation();
  GoogleSignin.configure({
    webClientId:
      '787226066214-68jkmkd036s5vkv4gft6k8kbeh98nuc7.apps.googleusercontent.com',
  });

  const passLogin = () => {
    navigation.navigate('PasswordLogin');
  };

  const redirectSignUp = () => {
    navigation.navigate('SignUp');
  };


  const SocialButton = useCallback(({logo, title, onPress}) => {
    return (
      <TouchableOpacity onPress={onPress} style={styles.containerMain}>
        <View style={styles.innerView}>
          <Image
            style={[
              styles.socialLogo,
              {tintColor: logo == AppImages.apple ? 'white' : ''},
            ]}
            source={logo}
          />
          <Text style={styles.googleTxt}>{title}</Text>
        </View>
      </TouchableOpacity>
    );
  });

  async function onGoogleButtonPress() {
    try {
      const currentUser = auth().currentUser;

      if (currentUser) {
        // Log out the current user if already logged in
        await GoogleSignin.signOut();
        await auth().signOut();
        console.log('User logged out successfully');
      }
      // Check if your device supports Google Play
      await GoogleSignin.hasPlayServices({showPlayServicesUpdateDialog: true});
      // Get the users ID token
      const userInfo = await GoogleSignin.signIn();
      const socialsToken = await GoogleSignin.getTokens(); 
      console.log('user social token-=',socialsToken)
      return
      // const {idToken} = await GoogleSignin.signIn();

      // Create a Google credential with the token
      const googleCredential = auth.GoogleAuthProvider.credential(idToken);

      const data = await auth().signInWithCredential(googleCredential);

      // Sign-in the user with the credential
      console.log('google login res-=', JSON.stringify(data));
      
      // return auth().signInWithCredential(googleCredential);
    } catch (error) {
      console.log('google login error', error);
    }
  }

  return (
    <LinearGradient
      style={styles.mainContainer}
      colors={[
        'rgba(253, 229, 0, 0.2)',
        'rgba(18, 17, 17, 0.2)',
        'rgba(18, 17, 17, 0.2)',
        'rgba(18, 17, 17, 0.2)',
      ]}>
      <ScrollView
        style={{flexGrow: 1}}
        bounces={false}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{flexGrow: 1, paddingHorizontal: wp(2)}}>
        <SafeAreaView style={styles.Container}>
          <Pressable onPress={() => navigation.goBack()} style={styles.header}>
            <Image style={styles.arrow} source={AppImages.back_white} />
          </Pressable>
          <View style={styles.logoContainer}>
            <Image style={styles.logo} source={require('./Logo.png')} />
          </View>
          <View style={styles.logoTxtContainer}>
            <Text style={styles.logoText}>Let’s get you in</Text>
          </View>
          <View style={styles.authContainer}>
            <SocialButton
              logo={AppImages.google}
              title={'Continue with Google'}
              onPress={() => {
                console.log('pressed');
                onGoogleButtonPress();
              }}
            />
            <SocialButton
              logo={AppImages.facebook}
              title={'Continue with Facebook'}
            />
            <SocialButton
              logo={AppImages.apple}
              title={'Continue with Apple'}
            />
          </View>

          <View style={styles.linesContainer}>
            <View style={styles.lBox}></View>
            <View>
              <Text
                style={{
                  color: AppColors.white,
                  fontSize: RFValue(13),
                  fontFamily: AppFonts.SemiBold_ws,
                }}>
                or
              </Text>
            </View>
            <View style={styles.rBox}></View>
          </View>

          <View>
            <TouchableOpacity style={styles.button} onPress={passLogin}>
              <Text style={styles.buttonText}>Log in with a password</Text>
            </TouchableOpacity>

            <Text style={styles.SignUp}>
              Don’t have an account?{' '}
              <Text style={styles.signUpStyle}>
                <TouchableOpacity onPress={redirectSignUp}>
                  <Text style={styles.signUpStyle}>Sign Up</Text>
                </TouchableOpacity>
              </Text>
            </Text>
          </View>
        </SafeAreaView>
      </ScrollView>
    </LinearGradient>
  );
};

export default CredsLogin;

const styles = StyleSheet.create({
  mainContainer: {
    flex: 1,
    backgroundColor: AppColors.background,
    justifyContent: 'center',
    alignItems: 'center',
  },
  Container: {
    flex: 1,
    maxWidth: '100%',
    width: '100%',
    position: 'relative',
    backgroundColor: 'transparent',
    justifyContent: 'space-between',
  },
  header: {
    alignSelf: 'flex-start',
  },
  arrow: {
    resizeMode: 'contain',
    width: wp(7),
    height: wp(7),
  },
  logoContainer: {
    width: '100%',
    height: '25%',
    justifyContent: 'center',
    alignItems: 'center',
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
  },
  logoTxtContainer: {
    width: '100%',
    height: 'auto',
    justifyContent: 'center',
    alignItems: 'center',
  },
  authContainer: {
    width: '100%',
    alignItems: 'center',
  },

  googleTxt: {
    fontSize: RFValue(13),
    fontFamily: AppFonts.Medium_ws,
    color: 'white',
    marginLeft: wp(3),
  },
  linesContainer: {
    flexDirection: 'row',
    height: 'auto',
    justifyContent: 'space-between',
    alignItems: 'center',
    width: '80%',
    alignSelf: 'center',
  },
  lBox: {
    width: responsiveWidth(32),
    height: responsiveHeight(0.1),
    backgroundColor: '#FFFFFF',
  },
  rBox: {
    width: responsiveWidth(32),
    height: responsiveHeight(0.1),
    backgroundColor: '#FFFFFF',
  },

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

  buttonText: {
    fontSize: RFValue(16),
    color: '#DBE7E8',
    textAlign: 'center',
    fontFamily: AppFonts.SemiBold_ws,
    fontWeight: '400',
  },
  SignUp: {
    textAlign: 'center',
    color: AppColors.white,
    fontSize: RFValue(13),
    fontFamily: AppFonts.Medium_ws,
    fontWeight: '400',
    marginTop: hp(3),
  },
  signUpStyle: {
    color: '#FDE501',
  },
  containerMain: {
    width: wp(85),
    height: hp(7.5),
    minHeight: 53,
    maxHeight: 55,
    backgroundColor: '#1E1E1E',
    alignItems: 'center',
    borderWidth: 0.2,
    borderColor: '#DBE7E8',
    justifyContent: 'center',
    borderRadius: 10,
    marginTop: hp(2),
  },
  innerView: {
    width: '70%',
    flexDirection: 'row',
    alignItems: 'center',
  },
  socialLogo: {
    height: wp(6),
    width: wp(6),
    resizeMode: 'contain',
    // marginRight: wp(3.5),
  },
});
