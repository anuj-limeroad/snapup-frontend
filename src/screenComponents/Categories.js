import {
  StyleSheet,
  Text,
  View,
  Dimensions,
  Image,
  FlatList,
  Pressable,
} from 'react-native';
import React, {useEffect, useState} from 'react';
import {AppColors} from '../utils/AppColors';
import {RFValue} from 'react-native-responsive-fontsize';
import {AppFonts} from '../utils/AppFonts';
import {hp, wp} from '../utils/dimension';
import {useNavigation} from '@react-navigation/native';
import {useDispatch, useSelector} from 'react-redux';
import axios from 'axios';
import { File_URL } from '../config';
import { setLoader } from '../redux/Reducers/tempData';
import { get_category } from '../api/Services/services';
import { AppUtils } from '../utils/AppUtils';
import { WebView } from 'react-native-webview';

const {width, height} = Dimensions.get('window');
const responsiveWidth = percentage => Math.round((percentage * width) / 100);
const responsiveHeight = percentage => Math.round((percentage * height) / 100);
const Categories = props => {
  const navigation = useNavigation();
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);

  const {token} = useSelector(state => state?.userData);
  const dispatch=useDispatch()
  
      async function GetCategory() {
        dispatch(setLoader(true));
        try {
          const res = await get_category(token);
          console.log('get_category resposnse====>>', JSON.stringify(res))
          dispatch(setLoader(false));
          if (res?.status==200) {
        setCategories(res?.data?.data)
          }
          else{
            AppUtils.showToast_error(res?.data?.message??'')
          }
        } catch (err) {
          dispatch(setLoader(false));
          console.log('error while getting product category', err);
        }
      }
  
      useEffect(() => {
        GetCategory()
      }, [])
      
 
 
  const renderCategoryItem = ({item}) => {
    return (
      <Pressable
        onPress={() => navigation.navigate('Shop', {categoryId: item?.id,title:item?.title})}
        style={styles.categoryItem}>
        <View style={styles.imageContainer}>
          <Image style={styles.categoryImage} source={{uri: File_URL+item?.image}} />
        </View>
        <Text style={styles.categoryTitle}>{item.title}</Text>
      </Pressable>
    );
  };

  return (
    <View style={[styles.container,]}>
      {props?.title && <Text style={styles.title}>{props.title}</Text>}
  
          {/* <FlatList
            showsHorizontalScrollIndicator={false}
            data={categories}
            numColumns={2}
            scrollEnabled={false}
            contentContainerStyle={{}}
            columnWrapperStyle={{justifyContent: 'space-between'}}
            keyExtractor={item => item.id.toString()}
            renderItem={renderCategoryItem}
          /> */}
        <WebView source={{ uri: 'https://www.snapup.life' }} style={{ flex:1}} />

    </View>
  );
};
export default Categories;
const styles = StyleSheet.create({
  container: {
flex:1,
    borderRadius: responsiveHeight(1),
  },
  title: {
    color: AppColors.white,
    fontSize: RFValue(12),
    fontFamily: AppFonts.Medium_ws,
    marginLeft: wp(4),
  },
  loadingText: {
    fontSize: RFValue(16),
    color: AppColors.white,
    textAlign: 'center',
    marginTop: hp(2),
  },
  categoryItem: {
    width: wp(40),
    marginTop: hp(2),
    alignItems: 'center',
  },
  imageContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    width: wp(40),
    height: wp(40),
    backgroundColor: 'rgba(47, 47, 47, 0.7)',
    borderRadius: wp(40),
    overflow:'hidden'
  },
  categoryImage: {
    height:'100%',
    width:'100%',
    resizeMode: 'cover',
  },
  categoryTitle: {
    fontSize: RFValue(9.5),
    fontFamily: AppFonts.Regular_ws,
    color: AppColors.white,
    textAlign: 'left',
    marginTop: hp(0.7),
  },
});