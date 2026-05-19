import React, {useState} from 'react';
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
import {hp, wp} from '../utils/dimension';
import {AppImages} from '../utils/AppImages';
import {RFValue} from 'react-native-responsive-fontsize';
import {AppColors} from '../utils/AppColors';
import {AppFonts} from '../utils/AppFonts';
import Background from '../components/Background';
import { AppUtils } from '../utils/AppUtils';
import { setLanguage } from '../components/native';

const languages = [
  {id: 1, flag: '🇬🇧', country: 'English', language: 'English'},
  {id: 3, flag: '🇫🇷', country: 'Francais', language: 'French'},
  {id: 4, flag: '🇪🇸', country: 'Espanol', language: 'Spanish'},
  {id: 5, flag: '🇵🇱', country: 'Polski', language: 'Polish'},
  {id: 6, flag: '🇧🇷', country: 'Protugues', language: 'Portuguese'},
  {id: 7, flag: '🇮🇹', country: 'Italiano', language: 'Italian'},
  {id: 8, flag: '🇩🇪', country: 'Deutsch', language: 'German'},
  {id: 9, flag: '🇳🇱', country: 'Nederlands', language: 'Dutch'},
  {id: 10, flag: '🇹🇷', country: 'Trukce', language: 'Turkish'},
  {id: 11, flag: '🇷🇺', country: 'PycckNN', language: 'Russian'},
  {id: 14, flag: '🇭🇺', country: 'Magyar', language: 'Hungarian'},
  {id: 16, flag: '🇵🇰', country: 'Urdu', language: 'Urdu'},
  {id: 17, flag: '🇵🇭', country: 'Fillipino', language: 'Filipino'},
  {id: 18, flag: '🇲🇾', country: 'Melayu', language: 'Malay'},
  {id: 19, flag: '🇮🇩', country: 'Indonesia Bahasa', language: 'Indonesian'},
];

const {width, height} = Dimensions.get('window');
const responsiveWidth = percentage => Math.round((percentage * width) / 100);
const responsiveHeight = percentage => Math.round((percentage * height) / 100);
export default function Languages({navigation}) {
  const [selectedLanguage, setSelectedLanguage] = useState(null);

  const handleLanguageSelect = id => {
    setSelectedLanguage(id);
  };

  const renderItem = ({item}) => (
    <TouchableOpacity
      style={[
        styles.itemContainer,
        selectedLanguage === item.id && styles.selectedItem,
      ]}
      onPress={() => handleLanguageSelect(item.id)}>
      <Text style={styles.flag}>{item.flag}</Text>
      <View style={styles.textContainer}>
        <Text style={styles.countryText}>{item.country}</Text>
        <Text style={styles.languageText}>({item.language})</Text>
      </View>
      {selectedLanguage === item.id ? (
        <Icon name="check-circle" size={24} color="green" />
      ) : (
        <Icon name="radio-button-unchecked" size={24} color="grey" />
      )}
    </TouchableOpacity>
  );

  const onConfirm=()=>{
    if(selectedLanguage==null){
      AppUtils.showToast_error('Please select a language.')
      return
    }
    setLanguage(selectedLanguage).then(()=>{
     AppUtils.showToast('Language changed successfully.')
     setTimeout(() => {
      navigation.goBack()
     }, 300);
    })
    console.log('pressed')
  }

  return (
    <Background>
      <View style={styles.container}>


        <View style={styles.headerContainer}>
          <TouchableOpacity
            onPress={() => navigation.goBack()}
            style={styles.header}>
            <Image style={styles.arrow} source={AppImages.back_white} />
          </TouchableOpacity>
          <Text style={styles.heading}>Select language</Text>
          <TouchableOpacity style={styles.button} onPress={onConfirm}>
            <Text style={styles.buttonText}>Confirm</Text>
          </TouchableOpacity>
        </View>

        <FlatList
          data={languages}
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
    paddingHorizontal:wp(4)
  },
  Heading: {
    width: '80%',
    fontWeight: '400',
    fontSize: RFValue(17),
    color: AppColors.white,
    fontFamily: AppFonts.Medium_ws,
  },
  heading: {
    fontSize: RFValue(20),
    color: AppColors.white,
    fontFamily: AppFonts.Medium_ws,
    flex: 1,
  },
  header: {
    width: wp(10),
    height: hp(5),
    justifyContent: 'center',
  },
  arrow: {
    marginBottom: hp(1.5),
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
  headerContainer: {
    flexDirection: 'row',
    width: '100%',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: Platform.OS === 'android' ? hp(1) : 0,
    marginBottom: hp(2),
  },
  header: {
    justifyContent: 'center',
    width: wp(10),
    height: hp(5),
  },
  arrow: {
    width: responsiveWidth(7),
    height: responsiveHeight(4),
    resizeMode: 'contain',
  },
  heading: {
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
