import React, { useState } from 'react';
import {
  StyleSheet,
  Text,
  View,
  FlatList,
  TouchableOpacity,
  Image,
  Dimensions,
  Platform,
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons'; // Or use a package like FontAwesome for icons
import { hp, wp } from '../utils/dimension';
import { AppImages } from '../utils/AppImages';
import { RFValue } from 'react-native-responsive-fontsize';
import { AppColors } from '../utils/AppColors';
import { AppFonts } from '../utils/AppFonts';
import Background from '../components/Background';
import { useDispatch, useSelector } from 'react-redux';
import { SetDeviceSetting } from '../redux/Reducers/userData';
import { wearHand } from '../components/native';
import { AppUtils } from '../utils/AppUtils';

const Methods = [
  { id: 1, emoji: '⌚', method: 'Left Hand' },
  { id: 2, emoji: '⌚', method: 'Right Hand' },
];

const { width, height } = Dimensions.get('window');
const responsiveWidth = percentage => Math.round((percentage * width) / 100);
const responsiveHeight = percentage => Math.round((percentage * height) / 100);
export default function WearingMethod({ navigation }) {
  const { deviceSetting } = useSelector(state => state.userData)
  const isLeft = deviceSetting.isLeft ?? 1
  console.log('isLeft==', isLeft)
  const [selectedLanguage, setSelectedLanguage] = useState(null);

  const dispatch = useDispatch()

  const handleLanguageSelect = id => {
    setSelectedLanguage(id);
  };

  const renderItem = ({ item }) => (
    <TouchableOpacity
      style={[
        styles.itemContainer,
        selectedLanguage === item.id && styles.selectedItem,
      ]}
      onPress={() => dispatch(SetDeviceSetting({ ...deviceSetting, isLeft: item?.id }))}>
      <Text style={styles.flag}>{item.emoji}</Text>
      <View style={styles.textContainer}>
        <Text style={styles.countryText}>{item.method}</Text>
      </View>
      {isLeft == item.id ? (
        <Icon name="check-circle" size={24} color="green" />
      ) : (
        <Icon name="radio-button-unchecked" size={24} color="grey" />
      )}
    </TouchableOpacity>
  );

  const onConfirmPress = () => {
    wearHand(isLeft == 1 ? true : false).then(response => {
      console.log(response, isLeft == 1 ? 'left' : 'right');
      AppUtils.showToast('Setting saved')
      navigation.goBack()
    })
      .catch(error => {
        console.error('error settin auto heart Rate', error);
        AppUtils.showToast_error('Something went wrong, check your connection.')
      });
  }

  return (
    <Background>
      <View style={styles.container}>
        {/* <View
          style={{
            flexDirection: 'row',
            width: '100%',
            alignSelf: 'flex-start',
            marginTop: Platform.OS == 'android' ? hp(1) : 0,
          }}>
          <TouchableOpacity
            hitSlop={60}
            onPress={() => {
              navigation.goBack();
            }}
            style={styles.header}>
            <Image style={styles.arrow} source={AppImages.back_white} />
          </TouchableOpacity>
          <View style={{width: '80%'}}>
            <Text style={styles.Heading}>Select Wearing Method</Text>
          </View>
        </View> */}

        <View style={styles.headerContainer}>
          <TouchableOpacity
            onPress={() => navigation.goBack()}
            style={styles.header}>
            <Image style={styles.arrow} source={AppImages.back_white} />
          </TouchableOpacity>
          <Text style={styles.heading}>Wearing method</Text>
          <TouchableOpacity style={styles.button} onPress={onConfirmPress}>
            <Text style={styles.buttonText}>Confirm</Text>
          </TouchableOpacity>
        </View>
        <FlatList
          data={Methods}
          keyExtractor={item => item.id.toString()}
          renderItem={renderItem}
          showsVerticalScrollIndicator={false}
        />
      </View>
    </Background>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: wp(4)
  },
  Heading: {
    width: '80%',
    fontWeight: '400',
    fontSize: RFValue(17),
    color: AppColors.white,
    fontFamily: AppFonts.Medium_ws,
  },
  header: {
    width: wp(10),
    height: hp(5),
    justifyContent: 'center',
  },
  arrow: {
    resizeMode: 'contain',
    width: responsiveWidth(7),
    height: responsiveHeight(4),
  },
  itemContainer: {
    marginTop: 10,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: AppColors.black,
    paddingVertical: hp(1.5),
    paddingHorizontal: wp(2),
    borderRadius: 10,
    shadowColor: AppColors.border,
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 1.5,
  },
  selectedItem: {
    backgroundColor: AppColors.background,
  },
  flag: {
    fontSize: RFValue(20),
    paddingHorizontal: wp(1),
  },
  textContainer: {
    flex: 1,
  },
  countryText: {
    fontSize: RFValue(13),
    fontWeight: 'bold',
    color: AppColors.white,
    fontFamily: AppFonts.Medium_ws,
    fontWeight: '600',
  },
  languageText: {
    fontSize: RFValue(7),
    color: AppColors.border,
    fontWeight: '500',
    fontFamily: AppFonts.Medium_un,
  },
  headerContainer: {
    flexDirection: 'row',
    width: '100%',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: Platform.OS === 'android' ? hp(1) : 0,
    marginBottom: hp(2),
  }, heading: {
    fontSize: RFValue(20),
    color: AppColors.white,
    fontFamily: AppFonts.Medium_ws,
    flex: 1,
  },
  button: {
    paddingVertical: hp(1),
  },
  buttonText: {
    fontSize: RFValue(9),
    color: AppColors.white,
    fontWeight: '600',
    textAlign: 'center',
    fontFamily: AppFonts.SemiBold_un,
  },
});
