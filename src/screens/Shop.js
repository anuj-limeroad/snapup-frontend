import {
  StyleSheet,
  Text,
  View,
  Dimensions,
  Pressable,
  ScrollView,
  TouchableOpacity,
  Image,
  FlatList,
  Platform,
} from 'react-native';
import React, { useEffect, useState } from 'react';
import Background from '../components/Background';
import WatchFaces from '../components/WatchFaces';
import { hp, wp } from '../utils/dimension';
import { AppFonts } from '../utils/AppFonts';
import { AppColors } from '../utils/AppColors';
import { RFValue } from 'react-native-responsive-fontsize';
import { AppImages } from '../utils/AppImages';
import Products from '../screenComponents/Products';
import Advertisment_banner from '../screenComponents/Advertisment_banner';
import { useDispatch, useSelector } from 'react-redux';
import { setLoader } from '../redux/Reducers/tempData';
import { get_products } from '../api/Services/services';
const { width, height } = Dimensions.get('window');

// Utility functions for responsive dimensions
const responsiveWidth = percentage => Math.round((percentage * width) / 100);
const responsiveHeight = percentage => Math.round((percentage * height) / 100);
const Shop = ({ navigation, route }) => {
  console.log('route-=',route?.params)
  const { token } = useSelector(state => state?.userData);
  const dispatch = useDispatch()
  const [productsList, setProductsList] = useState([])


  async function GetProducts() {
    dispatch(setLoader(true));
    try {
      const res = await get_products(route?.params?.categoryId, token);
      // console.log('get product list resposnse====>>', JSON.stringify(res))
      dispatch(setLoader(false));
      if (res?.status == 200) {
        setProductsList(res?.data?.data)
      }
    } catch (err) {
      dispatch(setLoader(false));
      console.log('error while getting product list', err);
    }
  }

  useEffect(() => {
    GetProducts()
  }, [])

  return (
    <Background>
      <View style={{ alignItems: 'center',marginTop:Platform.OS=='android'? hp(2):0 }}>
        <View
          style={{
            flexDirection: 'row',
            width: '100%',
            alignSelf: 'flex-start',
          }}>
          <TouchableOpacity
            hitSlop={60}
            onPress={() => {
              navigation.goBack();
            }}
            style={styles.header}>
            <Image style={styles.arrow} source={AppImages.back_white} />
          </TouchableOpacity>

          <View style={{ width: '80%' }}>
            <Text style={styles.Heading}>
           {route?.params?.title}
            </Text>

            {/* <Text style={styles.tittle}>Accessories</Text> */}
          </View>
        </View>
        <View style={styles.DeviceContainer}>
          {/* <ScrollView
            style={{ flexGrow: 1 }}
            showsVerticalScrollIndicator={false}
            contentContainerStyle={{ paddingBottom: hp(35) }}>
            <Products title={'Apple'} showName />
            <Advertisment_banner />
            <Products title={'Apple'} showName />
          </ScrollView> */}

<Products title={'Apple'} showName productsList={productsList} />
        </View>
      </View>
    </Background>
  );
};

export default Shop;

const styles = StyleSheet.create({
  HeadingContainer: {
    width: '90%', // Responsive width with some marginS
  },
  Heading: {
    fontSize: RFValue(22), // Responsive font size
    fontWeight: '400',
    color: AppColors.white,
    fontFamily: AppFonts.Medium_ws,
  },
  tittle: {
    fontSize: RFValue(12), // Responsive font size
    fontWeight: '300',
    color: '#979797',
    marginTop: hp(1), // Margin top with percentage-based units
    fontFamily: AppFonts.Medium_ws,
  },
  DeviceContainer: {
    width: wp(85),
    borderTopLeftRadius: 30,
    borderTopRightRadius: 30,
    // backgroundColor: 'rgba(35, 33, 24, 1)',
    // paddingTop: hp(2),
    // marginTop: hp(2),
    paddingHorizontal:wp(4)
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

  arrow: {
    resizeMode: 'contain',
    width: responsiveWidth(7),
    height: responsiveHeight(4),
  },
  header: {
    width: wp(10),
    height: hp(5),
    justifyContent: 'center',
    // marginBottom: hp(-4),
    // borderColor: 'white',
    // borderWidth: 1,
  },

});
