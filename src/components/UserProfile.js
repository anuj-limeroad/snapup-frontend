import React, { useState } from 'react';
import {
  Dimensions,
  Image,
  ImageBackground,
  SafeAreaView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
  ScrollView,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import Slider from '@react-native-community/slider';
import { AppImages } from '../utils/AppImages';
import { hp, wp } from '../utils/dimension';
import { AppColors } from '../utils/AppColors';
import { RFValue } from 'react-native-responsive-fontsize';
import { AppFonts } from '../utils/AppFonts';
import { useNavigation } from '@react-navigation/native';
import { useDispatch, useSelector } from 'react-redux';
import { Get_user_detail, setAuth, SetStress, SetUserStates } from '../redux/Reducers/userData';
import CustomImagePickerModal from './Modals/CustomImagePickerModal';
import { setLoader } from '../redux/Reducers/tempData';
import { update_profile } from '../api/Services/services';
import { File_URL } from '../config';
import { disconnectDevice } from './native';
import { AppUtils } from '../utils/AppUtils';
import Svg, { Path } from 'react-native-svg';
// Responsive Code
const { width, height } = Dimensions.get('window');
const responsiveWidth = percentage => {
  return Math.round((percentage * width) / 100);
};
const responsiveHeight = percentage => {
  return Math.round((percentage * height) / 100);
};
// Function Started
const UserProfile = () => {
  const userData = useSelector(state => state?.userData?.user);
  const { token, user, stress } = useSelector(state => state?.userData);
  let value = stress

  const { bpData, activityData_redux, isConnected } = useSelector(state => state?.tempData);
  let sleepData = activityData_redux?.filter(item => item?.title == 'Sleep');
  const dispatch = useDispatch();
  const navigation = useNavigation();
  const [imageUri, setImageUri] = useState(null);

  const [isModalVisible, setModalVisible] = useState(false);

  // Function to get the Face's Image Baed on Slider value
  const getFaceImage = (value) => {
    if (value < 33) {
      return AppImages.happy;
    } else if (value < 66) {
      return AppImages.neutral;
    } else {
      return AppImages.sadFace;
    }
  };

  // ************* upload profile picture to server ******************
  async function Upload_profilePic(url) {
    dispatch(setLoader(true));
    try {
      const res = await update_profile(userData?.id, url, token);
      dispatch(setLoader(false));
      if (res?.status == 200) {
        dispatch(Get_user_detail(token));
      }
    } catch (err) {
      dispatch(setLoader(false));
      console.log('error while uploading profile pic', err);
    }
  }

  // *************** Single eye ***************
  const Eye = () => {
    return (
      <View style={styles.eye} />
    )
  }

  // Calculate the mouth path based on slider value (0 to 1)
  const getMouthPath = () => {
    const startX = 20;
    const endX = 80;
    const yBase = 60; // Neutral y position for the mouth

    let curveHeight = 0;

    // Map the value from 0 to 100 into a 0 to 1 scale
    const mappedValue = value / 100;

    // For smiling (0 <= value < 50)
    if (mappedValue < 0.5) {
      curveHeight = (0.5 - mappedValue) * 40; // Smile curve height (increases as value decreases)
      curveHeight = -curveHeight;
    }
    // For neutral (value == 50), the mouth is flat
    else if (mappedValue === 0.5) {
      curveHeight = 0; // Flat line
    }
    // For frowning (value from 50 to 100)
    else if (mappedValue > 0.5) {
      curveHeight = (mappedValue - 0.5) * 40; // Frown curve height (increases as value increases)
      // curveHeight = -curveHeight; // Make the curve go downward for a frown
    }

    // Define a Bezier curve for the mouth
    return `M ${startX} ${yBase} C ${startX + 20} ${yBase - curveHeight} ${endX - 20} ${yBase - curveHeight} ${endX} ${yBase}`;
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
        <TouchableOpacity
          hitSlop={60}
          onPress={() => {
            navigation.goBack();
          }}
          style={styles.header}>
          <Image style={styles.arrow} source={AppImages.back_white} />
        </TouchableOpacity>
        <ScrollView
          style={{ flexGrow: 1 }}
          contentContainerStyle={{ flexGrow: 1, paddingBottom: hp(15) }}
          showsVerticalScrollIndicator={false}>
          <View style={styles.mainView}>
            <TouchableOpacity onPress={() => setModalVisible(true)}>
              <Image
                style={styles.profileImg}
                source={
                  imageUri != null
                    ? { uri: imageUri }
                    : userData?.image?.length > 0
                      ? { uri: File_URL + userData?.image }
                      : require('./profile.png')
                }
              />
            </TouchableOpacity>
            {/* <TouchableOpacity onPress={() => setModalVisible(true)}>
                <Icon name="pencil" style={styles.pencilIcon} size={24} />
              </TouchableOpacity> */}
            {userData?.firstname && userData?.lastname && userData?.username ? (
              <>
                <View>
                  <Text style={styles.userNameTxt}>
                    {`${userData?.firstname} ${userData?.lastname}`}
                  </Text>
                  {/* <Text style={styles.userEmailTxt}>{userData?.username}</Text> */}
                </View>
              </>
            ) : (
              <Text style={styles.loadingText}>Loading user details...</Text>
            )}
            <View style={styles.activitiesContainer}>
              {/* Other containers and views */}
              <View style={styles.sleepContainer}>
                <ImageBackground
                  style={styles.waveBg}
                  source={require('./WavesBg.png')}>
                  <View style={styles.overlayContainer}>
                    <View style={styles.leftContainer}>
                      <Image source={require('./sleep.png')} />
                    </View>
                    <View style={styles.centerContainer}>
                      <Text style={styles.txtSleep}>Sleep</Text>
                      <Text style={styles.txtSleep2}>
                        {sleepData?.[0]?.data}
                      </Text>
                      <Text style={styles.txtSleep3}>of 8h Sleep</Text>
                    </View>
                    <View style={styles.rightContainer}>
                      <Image
                        source={AppImages.sleep_graph}
                        style={styles.sleepGraph}
                      />
                    </View>
                  </View>
                </ImageBackground>
              </View>
              <View style={styles.sleepContainer}>
                <ImageBackground
                  style={styles.waveBg}
                  source={require('./WavesBg.png')}>
                  <View style={styles.overlayContainer}>
                    <View style={styles.leftContainer}>
                      <Image source={require('./health.png')} />
                    </View>
                    <View style={styles.centerContainer}>
                      <Text style={styles.txtSleep}>Blood Pressure (bpm)</Text>
                      <Text style={styles.txtSleep2}>{bpData}</Text>
                      <Text style={styles.txtSleep3}>{bpData?.time}</Text>
                    </View>
                    <View style={styles.rightContainer}>
                      <Image
                        source={AppImages.bloodPressure_graph}
                        style={styles.sleepGraph}
                      />
                    </View>
                  </View>
                </ImageBackground>
              </View>
              {/* ************** Mood ****************** */}
              <View style={styles.dividedContainer}>
                <View style={styles.lContainer}>
                  <View style={styles.mood}>
                    <Text style={styles.txtMood}>Mood</Text>
                    <Text style={styles.txtFeel}>
                      Feeling{'\n'}
                      Good
                    </Text>
                  </View>
                  <View style={styles.moodGraph_background}>
                    <Image
                      source={AppImages.smiely}
                      style={styles.smielyEmoji}
                    />
                  </View>
                </View>
                <View style={styles.rContainer}>
                  <ImageBackground
                    style={{ height: '100%', width: '100%' }}
                    source={require('./Vector.png')}>
                    <Text style={styles.titleWave}>
                      Very Mild{'\n'}
                      anxiety{' '}
                    </Text>
                  </ImageBackground>
                </View>
              </View>


              {/* ******************** Stress new ************************** */}
              <View style={styles.stressMain} >
                <ImageBackground
                  style={{ flex: 1 }}
                  imageStyle={{ flex: 1 }}
                  source={require('./WavesBg.png')}>
                  <Text style={styles.title}>Stress Level</Text>
                  <View>
                    {/* ********************* eyes of emoji  ********************* */}
                    <View style={styles.eyecontainer} >
                      <Eye />
                      <Eye />
                    </View>
                    {/* ********************* mouth of emoji  ********************* */}
                    <View style={{ alignItems: 'center' }} >
                      <Svg height={'100'} width="100" viewBox="0 0 100 100">
                        <Path
                          d={getMouthPath()}
                          fill="transparent"
                          stroke={AppColors.white}
                          strokeWidth="3"
                        />
                      </Svg>
                    </View>
                    <Text style={styles.moodText}>
                      {value < 33
                        ? 'Happy'
                        : value < 66
                          ? 'Neutral'
                          : 'Stressed'}
                    </Text>
                    {/* ********************* slider gradient  ********************* */}
                    <LinearGradient
                      colors={[
                        '#FF3B00',
                        '#FFCD4C',
                        '#FFC83F',
                        '#22EEB1',
                        '#BFFFE8',
                        '#916FD0',
                      ]}
                      end={{ x: 0, y: 0 }}
                      start={{ x: 1, y: 0 }}
                      style={styles.Sliderbg}>
                      <Slider
                        style={styles.slider}
                        minimumValue={0}
                        maximumValue={100}
                        minimumTrackTintColor="white"
                        maximumTrackTintColor="white"
                        thumbTintColor="#000"
                        value={stress}
                        step={1}
                        onSlidingComplete={(i) => dispatch(SetUserStates({ type: 'stress', stress: i }, token))}
                        // thumbImage={AppImages.sliderThumb1}
                        onValueChange={(i) => { dispatch(SetStress(i)) }}
                      />
                      <View
                        style={[
                          styles.thumbView,
                          {
                            left: value * (wp(70) / 100) + wp(1.5), // Adjust based on slider width and thumb size
                          },
                        ]}>
                        <Text style={styles.thumbText}>
                          {Math.round(value)}
                        </Text>
                      </View>
                    </LinearGradient>


                  </View>
                  {/* <Image source={getFaceImage()} style={styles.face} /> */}

                </ImageBackground>
              </View>


            </View>
          </View>



          <TouchableOpacity
            style={styles.button}
            onPress={async () => {

              try {
                // Ensure device disconnect happens before updating auth state
                if (isConnected) {
                  await disconnectDevice();
                }
                // Now log out the user
                dispatch(setAuth(false));
                AppUtils.showToast('Logout Successful');
              } catch (error) {
                console.error('Error during logout process:', error);
                AppUtils.showToast('An error occurred while logging out');
              }
            }}>
            <Text style={styles.buttonText}>Logout</Text>
          </TouchableOpacity>

          <CustomImagePickerModal
            visible={isModalVisible}
            pressHandler={() => {
              setModalVisible(false);
              console.log('pressed');
            }}
            attachments={image => {
              setModalVisible(false);
              setImageUri(image?.path);
              console.log('image', image);
              Upload_profilePic(image?.path);
            }}
          />

          {/* <Modal
              transparent={true}
              animationType="slide"
              visible={isModalVisible}
              onRequestClose={() => setModalVisible(false)}>
              <View style={styles.modalContainer}>
                <Button title="Capture from Camera" onPress={captureImage} />
                <Button title="Choose from Gallery" onPress={selectImage} />
                <Button title="Cancel" onPress={() => setModalVisible(false)} />
              </View>
            </Modal> */}
        </ScrollView>
      </SafeAreaView>
    </LinearGradient>
  );
};

const styles = StyleSheet.create({
  mainContainer: {
    flex: 1,
    backgroundColor: 'black',
    justifyContent: 'center',
    alignItems: 'center',
  },
  Container: {
    flex: 1,
    maxWidth: '100%',
    width: '100%',
    position: 'relative',
    // backgroundColor: 'transparent',
    // justifyContent: 'space-evenly',
    // alignItems: 'center',
  },
  // profileContainer: {
  //   width: '100%',
  //   height: 'auto',
  //   justifyContent: 'center',
  //   alignItems: 'center',
  // },
  userNameTxt: {
    color: AppColors.white,
    fontSize: RFValue(18),
    fontFamily: AppFonts.Medium_ws,
    textAlign: 'center',
    marginTop: hp(0.5),
  },
  profileImg: {
    width: wp(25),
    height: wp(25),
    borderColor: AppColors.primary_light,
    borderWidth: 5,
    borderRadius: 100,
    resizeMode: 'cover',
  },
  //New
  userEmailTxt: {
    color: '#FFFFFF',
    fontSize: responsiveWidth(4),
    fontFamily: 'Unbounded-Regular',
    textAlign: 'center',
  },
  loadingText: {
    color: '#FFFFFF',
    fontSize: responsiveWidth(4),
    fontFamily: 'Unbounded-Regular',
    textAlign: 'center',
  },
  activitiesContainer: {
    width: '100%',
    borderRadius: 30,
    backgroundColor: 'rgba(35, 33, 24, 1)',
    alignItems: 'center',
    paddingBottom: hp(3),
    marginTop: hp(3),
  },
  sleepContainer: {
    width: '90%',
    paddingVertical: hp(2),
    backgroundColor: 'rgba(47, 47, 47, 1)',
    marginTop: hp(2),
    borderRadius: 10,
    overflow: 'hidden',
  },
  waveBg: {
    height: hp(7),
  },
  overlayContainer: {
    height: '100%',
    width: '100%',
    alignItems: 'center',
    flexDirection: 'row',
  },
  leftContainer: {
    width: '20%',
    height: '100%',
    alignItems: 'center',
    justifyContent: 'center',
  },
  centerContainer: {
    width: '50%',
    height: '100%',
    alignItems: 'flex-start',
    justifyContent: 'center',
  },
  rightContainer: {
    width: '25%',
    height: '100%',
    alignItems: 'flex-end',
  },
  txtSleep: {
    fontSize: RFValue(9),
    color: AppColors.white,
    marginTop: 5,
    // marginRight: 50,
    alignSelf: 'flex-start',
    fontFamily: AppFonts.Medium_ws,
    fontWeight: '400',
  },
  txtSleep2: {
    fontSize: RFValue(18),
    color: AppColors.white,
    fontFamily: AppFonts.SemiBold_ws,
    fontWeight: '700',
  },
  txtSleep3: {
    fontSize: RFValue(9),
    color: AppColors.white,
    fontFamily: AppFonts.Regular_ws,
    fontWeight: '400',
  },
  dividedContainer: {
    width: '90%',
    height: hp(15),
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: hp(2),
  },
  lContainer: {
    backgroundColor: '#2F2F2F',
    width: '48%',
    height: '100%',
    alignItems: 'flex-start',
    justifyContent: 'center',
    borderRadius: 15,
  },
  mood: {
    width: '70%',
    height: '100%',
    alignItems: 'flex-start',
    justifyContent: 'center',
    paddingHorizontal: wp(2),
    marginTop: hp(2),
  },
  txtMood: {
    color: AppColors.white,
    fontSize: RFValue(9),
    fontFamily: AppFonts.Medium_ws,
  },
  txtFeel: {
    color: AppColors.white,
    fontSize: RFValue(18),
    fontWeight: '700',
    fontFamily: AppFonts.Medium_ws,
  },
  emoji: {
    width: '35%',
    height: '100%',
  },
  rContainer: {
    width: '45%',
    height: '100%',
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 15,
    backgroundColor: '#2F2F2F',
    overflow:'hidden'
  },
  Vector: {
    flex: 1,
    resizeMode: 'cover',
  },
  levelContainer: {
    width: '90%',
    borderRadius: 10,
    backgroundColor: '#2F2F2F',
    height: hp(22),
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: hp(2),
    overflow: 'hidden',
    paddingTop: hp(1),
    alignSelf: 'center'
  },
  title: {
    color: AppColors.white,
    fontSize: RFValue(10),
    fontFamily: AppFonts.Medium_ws,
    marginLeft: wp(2),
  },
  face: {
    width: wp(20),
    height: hp(7),
    alignSelf: 'center',
    resizeMode: 'contain',
  },
  moodText: {
    color: AppColors.white,
    fontSize: RFValue(10.5),
    marginBottom: 10,
    fontWeight: '400',
    fontFamily: AppFonts.Medium_ws,
    marginLeft: wp(2),
    marginTop: -25
  },
  slider: {
    width: '100%',
    height: 10,
  },
  Sliderbg: {
    justifyContent: 'center',
    height: 40,
    // borderBottomLeftRadius: 25,
    // borderBottomRightRadius: 25,
  },
  //
  pencilIcon: {
    position: 'absolute',
    bottom: -10,
    right: -20,
    backgroundColor: 'rgba(255, 255, 255,0.7)',
    borderRadius: 100,
    padding: 5,
  },
  modalContainer: {
    backgroundColor: 'rgba(0,0,0,0.5)',
    position: 'relative',
    margin: 'auto',
    width: '80%',
    borderRadius: 25,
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
    marginLeft: wp(4),
    // marginBottom: hp(-4),
    // borderColor: 'white',
    // borderWidth: 1,
  },
  mainView: {
    flex: 1,
    paddingHorizontal: wp(4),
    alignItems: 'center',
  },
  sleepGraph: {
    height: wp(15),
    width: wp(15),
    resizeMode: 'contain',
  },
  moodGraph_background: {
    height: '45%',
    backgroundColor: AppColors.white,
    width: '30%',
    borderBottomLeftRadius: 10,
    borderBottomRightRadius: 10,
    position: 'absolute',
    right: 0,
    top: 0,
    alignItems: 'center',
    justifyContent: 'center',
  },
  smielyEmoji: {
    height: '60%',
    width: '70%',
    resizeMode: 'contain',
  },
  titleWave: {
    fontSize: RFValue(9),
    fontFamily: AppFonts.Medium_ws,
    color: AppColors.white,
    fontWeight: '400',
    marginTop: hp(3),
    marginLeft: wp(2),
  },
  container: {
    borderRadius: 20,
    backgroundColor: 'red'
  },

  thumbView: {
    position: 'absolute',
    alignItems: 'center',
    justifyContent: 'center',
    top: -25, // Adjust this based on your design
  },
  thumbText: {
    fontSize: 14,
    color: '#fff',
    padding: 6,
    paddingHorizontal: 10,
    backgroundColor: AppColors.black,
    borderRadius: 4,
  },
  button: {
    backgroundColor: '#FDE5004D',
    borderColor: '#FDE500',
    borderWidth: 1,
    width: '70%',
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
  eyecontainer: {
    height: 20,
    alignSelf: 'center',
    width: 60,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: -40
  },
  eye: {
    height: 15,
    width: 15,
    borderWidth: 3,
    borderColor: AppColors.white,
    backgroundColor: 'transparent',
    borderRadius: 10
  },



  //smiely
  emojiContainer: {
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 20,
  },
  emojiFace: {
    width: 100,
    height: 100,
    backgroundColor: 'yellow',
    borderRadius: 50,
    justifyContent: 'center',
    alignItems: 'center',
    position: 'relative',
  },

  sliderValue: {
    marginTop: 20,
    fontSize: 16,
    fontWeight: 'bold',
  },



  //••••••••••••• stress new **********
  stressMain: {
    paddingTop: hp(1),
    overflow: 'hidden',
    width: '90%',
    borderRadius: 10,
    backgroundColor: '#2F2F2F',
    marginTop: hp(2)
  }
});

export default UserProfile;
