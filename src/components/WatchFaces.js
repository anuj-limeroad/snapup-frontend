import {
  ScrollView,
  StyleSheet,
  Text,
  View,
  Dimensions,
  Image,
  FlatList,
  Pressable,
} from 'react-native';
import React from 'react';
import {AppColors} from '../utils/AppColors';
import {RFValue} from 'react-native-responsive-fontsize';
import {AppFonts} from '../utils/AppFonts';
import {hp, wp} from '../utils/dimension';

const {width, height} = Dimensions.get('window');

// Utility functions for responsive dimensions
const responsiveWidth = percentage => Math.round((percentage * width) / 100);
const responsiveHeight = percentage => Math.round((percentage * height) / 100);
const WatchFaces = props => {
  return (
    <View
      style={[styles.PopularDevicesCon, {marginTop: props?.title ? hp(1) : 0}]}>
      {props?.title && <Text style={styles.title}>{props.title}</Text>}

      <View style={{marginTop: hp(1.5)}}>
        <FlatList
          horizontal
          showsHorizontalScrollIndicator={false}
          data={[1, 2, 3, 4, 5, 6, 7]}
          contentContainerStyle={{paddingLeft: wp(4)}}
          renderItem={({item, index}) => {
            return (
              <Pressable style={styles.main} >
                <Image
                  style={styles.faces}
                  source={require('./firstWatch.png')}
                />

              {props?.showName &&  <Text style={styles.name} >
                Lorem Ipsum
                Text Holder
                </Text>}
              </Pressable>
            );
          }}
        />
      </View>
    </View>
  );
};
export default WatchFaces;

const styles = StyleSheet.create({
  scrollViewContent: {
    // alignItems: 'center',
    paddingBottom: responsiveHeight(2), // Ensure padding at the bottom
  },
  PopularDevicesCon: {
    width: responsiveWidth(92),
    // backgroundColor: '#f0f0f0',
    paddingVertical: hp(0.5),
    borderRadius: responsiveHeight(1),
    // backgroundColor:'red'
    // marginTop:hp(1)
  },
  WatchFaces: {
    padding: responsiveHeight(1),
    borderRadius: responsiveHeight(1),
  },
  faces: {
    height:wp(28),
    width:wp(26),
    resizeMode:'contain'
  },
  main: {
    marginRight: 15,
    width:wp(26),
  },
  title: {
    color: AppColors.white,
    fontSize: RFValue(12),
    fontFamily: AppFonts.Medium_ws,
    marginLeft: wp(4),
  },
  name:{
    fontSize:RFValue(9.5),
    // fontWeight:'300',
    fontFamily:AppFonts.Regular_ws,
    color:AppColors.white,
    textAlign:'left',
    marginTop:hp(0.5)
  }
});
