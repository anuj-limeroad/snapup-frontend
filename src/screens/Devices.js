import {
  StyleSheet,
  Text,
  View,
  Dimensions,
  Pressable,
  ScrollView,
} from 'react-native';
import React from 'react';
import Background from '../components/Background';
import WatchFaces from '../components/WatchFaces';
import {hp, wp} from '../utils/dimension';
import {AppFonts} from '../utils/AppFonts';
import {AppColors} from '../utils/AppColors';
import {RFValue} from 'react-native-responsive-fontsize';
import {useSelector} from 'react-redux';
const {width, height} = Dimensions.get('window');

// Utility functions for responsive dimensions
const responsiveWidth = percentage => Math.round((percentage * width) / 100);
const responsiveHeight = percentage => Math.round((percentage * height) / 100);
const Devices = ({navigation}) => {
  const userData = useSelector(state => state?.userData?.user);
  return (
    <Background>
      <View style={{alignItems: 'center'}}>
        <View style={styles.headingMain}>
          <Text style={styles.Heading}>
            Connect your{'\n'}
            Device,
          </Text>
          <Pressable
            onPress={() => navigation.navigate('UserProfile')}
            style={styles.profilePic}>
            <Text style={styles.nameChar}>
              {userData?.firstname?.[0] ?? ''}
            </Text>
          </Pressable>
        </View>

        <View style={styles.DeviceContainer}>
          <ScrollView
            style={{flexGrow: 1}}
            showsVerticalScrollIndicator={false}
            contentContainerStyle={{paddingBottom: hp(30)}}>
            <WatchFaces title={'Popular Devices'} />
            <WatchFaces title={'Apple'} showName />
            <WatchFaces showName />
            <WatchFaces showName />
            <WatchFaces showName />
          </ScrollView>
        </View>
      </View>
    </Background>
  );
};

export default Devices;

const styles = StyleSheet.create({
  HeadingContainer: {
    width: '90%', // Responsive width with some marginS
  },
  Heading: {
    fontSize: responsiveWidth(8), // Responsive font size
    fontWeight: '400',
    color: '#FFFFFF',
  },
  DeviceContainer: {
    width: wp(90),
    borderTopLeftRadius: 30,
    borderTopRightRadius: 30,
    backgroundColor: 'rgba(35, 33, 24, 1)',
    paddingTop: hp(2),
    marginTop: hp(2),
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
});
