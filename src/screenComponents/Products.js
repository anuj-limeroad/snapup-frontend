import {
  ScrollView,
  StyleSheet,
  Text,
  View,
  Dimensions,
  Image,
  FlatList,
  Pressable,
  Linking,
} from 'react-native';
import React, { useEffect } from 'react';
import { AppColors } from '../utils/AppColors';
import { RFValue } from 'react-native-responsive-fontsize';
import { AppFonts } from '../utils/AppFonts';
import { hp, wp } from '../utils/dimension';
import { get_category } from '../api/Services/services';
import { useDispatch, useSelector } from 'react-redux';
import { setLoader } from '../redux/Reducers/tempData';
import { combineSlices } from '@reduxjs/toolkit';
import { File_URL } from '../config';

const { width, height } = Dimensions.get('window');

// Utility functions for responsive dimensions
const responsiveWidth = percentage => Math.round((percentage * width) / 100);
const responsiveHeight = percentage => Math.round((percentage * height) / 100);
const Products = props => {


  return (
    <View
      style={[styles.PopularDevicesCon, { }]}>
      {/* {props?.title && <Text style={styles.title}>{props.title}</Text>} */}

      <View style={{ marginTop: hp(1.5), }}>
        {/* <FlatList
            horizontal
            showsHorizontalScrollIndicator={false}
            data={[1, 2, 3, 4, 5, 6, 7]}
            contentContainerStyle={[{paddingLeft: wp(4)},props.productContainerStyle]}
            renderItem={({item, index}) => {
              return (
                <Pressable style={styles.main} >
                <View style={styles.imageOuter} >
                  <Image
                    style={styles.faces}
                    source={require('../assets/firstWatch.png')}
                  />
                </View>
  
                {props?.showName &&  <Text style={styles.name} >
                  Lorem Ipsum
                  Text Holder
                  </Text>}
                </Pressable>
              );
            }}
          /> */}
        <FlatList
          showsHorizontalScrollIndicator={false}
          data={props?.productsList ?? {}}
          style={{ width: '100%' }}
          contentContainerStyle={[{ width: "100%" }, props.productContainerStyle]}
          numColumns={2}
          columnWrapperStyle={{ justifyContent: 'space-between' }}
          keyExtractor={(item, index) => index.toString()}
          ListEmptyComponent={()=>{
            return (<Text style={{color:AppColors.white,fontWeight:'700',fontSize:RFValue(14),alignSelf:'center'}} >No product found.</Text>)
          }}
          renderItem={({ item, index }) => {
            return (
              <Pressable onPress={()=>Linking.openURL(item?.url)} style={styles.main} >
                <View style={styles.imageOuter} >
                  <Image
                    style={styles.faces}
                    source={{ uri: File_URL + item?.image }}
                  />
                </View>

             <Text style={styles.name} >
                 {item?.product_name??''}
                </Text>
             <Text style={[styles.name,{marginTop:hp(0)}]} >
                 Rs {item?.offer_price??''} <Text style={{textDecorationLine:'line-through',textDecorationColor:'red'}} >({item?.price})</Text>
                </Text>
              </Pressable>
            );
          }}
        />
      </View>
    </View>
  );
};
export default Products;

const styles = StyleSheet.create({
  scrollViewContent: {
    // alignItems: 'center',
    paddingBottom: responsiveHeight(2), // Ensure padding at the bottom
  },
  PopularDevicesCon: {
    width: '100%',
    // backgroundColor: '#f0f0f0',
    paddingVertical: hp(0.5),
    borderRadius: responsiveHeight(1),
    // backgroundColor:'red'
    // marginTop:hp(1),
  },
  WatchFaces: {
    padding: wp(1),
    borderRadius: wp(1),
  },
  faces: {
    width: wp(33),
    height: wp(36),
    resizeMode: 'cover'
  },
  main: {
    // width:wp(27),
    // backgroundColor:'blue'
    marginTop: hp(2),
  },
  title: {
    color: AppColors.white,
    fontSize: RFValue(12),
    fontFamily: AppFonts.Medium_ws,
    marginLeft: wp(4),
  },
  name: {
    fontSize: RFValue(9.5),
    // fontWeight:'300',
    fontFamily: AppFonts.Regular_ws,
    color: AppColors.white,
    textAlign: 'left',
    marginTop: hp(0.7)
  },
  imageOuter: {
    alignItems: 'center',
    justifyContent: 'center',
    width: wp(33),
    height: wp(36),
    // backgroundColor: 'rgba(47, 47, 47, 0.7)',
    borderRadius: 10,
    overflow:'hidden'
  }
});
