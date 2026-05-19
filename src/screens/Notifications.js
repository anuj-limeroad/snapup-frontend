import React, {useState, useEffect} from 'react';
import {
  StyleSheet,
  Text,
  View,
  TouchableOpacity,
  Image,
  Platform,
  Dimensions,
} from 'react-native';
import {AppColors} from '../utils/AppColors';
import {AppImages} from '../utils/AppImages';
import Background from '../components/Background';
import {hp, wp} from '../utils/dimension';
import {AppFonts} from '../utils/AppFonts';
import {RFValue} from 'react-native-responsive-fontsize';
import {SwitchBlock} from '../components/Switch_picker';
import {SetDeviceSetting} from '../redux/Reducers/userData';
import {useDispatch, useSelector} from 'react-redux';
import {setNotifications} from '../components/native';
import {AppUtils} from '../utils/AppUtils';
import axios from 'axios';

const {width, height} = Dimensions.get('window');
const responsiveWidth = percentage => Math.round((percentage * width) / 100);
const responsiveHeight = percentage => Math.round((percentage * height) / 100);

export default function Notifications({navigation}) {
  const {deviceSetting} = useSelector(state => state.userData);
  const NotificationSetting = deviceSetting?.notification ?? {};
  const dispatch = useDispatch();

  const [openAll, setOpenAll] = useState(false);

  const checkIfAllEnabled = () => {
    return Object.values(NotificationSetting).every(value => value === true);
  };

  useEffect(() => {
    setOpenAll(checkIfAllEnabled());
  }, [NotificationSetting]);

  useEffect(() => {
    if (openAll) {
      const allEnabledSettings = {
        isTel: true,
        isSms: true,
        isWechat: true,
        isQq: true,
        isFacebook: true,
        isX: true,
        isSkype: true,
        isLine: true,
        isWhatsapp: true,
        isKakao: true,
        isInstagram: true,
      };
      dispatch(
        SetDeviceSetting({
          ...deviceSetting,
          notification: allEnabledSettings,
        }),
      );
    } else {
      dispatch(
        SetDeviceSetting({
          ...deviceSetting,
          notification: NotificationSetting,
        }),
      );
    }
  }, [openAll]);

  const toggleSetting = key => {
    dispatch(
      SetDeviceSetting({
        ...deviceSetting,
        notification: {
          ...NotificationSetting,
          [key]: !NotificationSetting[key],
        },
      }),
    );
  };

  const onConfirm = () => {
    setNotifications(
      true,
      true,
      true,
      true,
      true,
      true,
      true,
      true,
      true,
      true,
      true,
    ).then(() => {
      console.log('notification set');
    });
    return;
    const notificationDefaults = {
      isTel: false,
      isSms: false,
      isWechat: false,
      isQq: false,
      isFacebook: false,
      isX: false,
      isSkype: false,
      isLine: false,
      isWhatsapp: false,
      isKakao: false,
      isInstagram: false,
    };
    const finalSettings = {
      ...notificationDefaults,
      ...NotificationSetting,
    };
    setNotifications(
      finalSettings.isTel,
      finalSettings.isSms,
      finalSettings.isWechat,
      finalSettings.isQq,
      finalSettings.isFacebook,
      finalSettings.isX,
      finalSettings.isSkype,
      finalSettings.isLine,
      finalSettings.isWhatsapp,
      finalSettings.isKakao,
      finalSettings.isInstagram,
    )
      .then(response => {
        console.log('Notification updated:', response);
        console.log('Native Module ---', finalSettings);
        AppUtils.showToast('Notification Settings Saved');
        navigation.goBack();
      })
      .catch(error => {
        console.log('Error in Notification Setting:', error);
        AppUtils.showToast_error(
          'Something went wrong, check your connection.',
        );
      });
  };
  return (
    <Background>
      <View style={styles.main}>
        <View style={styles.headerContainer}>
          <TouchableOpacity
            onPress={() => navigation.goBack()}
            style={styles.header}>
            <Image style={styles.arrow} source={AppImages.back_white} />
          </TouchableOpacity>
          <Text style={styles.heading}>Notification</Text>
          <TouchableOpacity style={styles.button} onPress={onConfirm}>
            <Text style={styles.buttonText}>Confirm</Text>
          </TouchableOpacity>
        </View>

        <SwitchBlock
          image={AppImages.all}
          title={'Open All'}
          value={openAll}
          onchangeToggle={() => setOpenAll(!openAll)}
        />

        <SwitchBlock
          image={AppImages.callNotify}
          title={'Call'}
          value={NotificationSetting?.isTel}
          onchangeToggle={() => toggleSetting('isTel')}
          disabled={!openAll}
        />

        <SwitchBlock
          image={AppImages.sms}
          title={'SMS'}
          value={NotificationSetting?.isSms}
          onchangeToggle={() => toggleSetting('isSms')}
          disabled={!openAll}
        />

        <SwitchBlock
          image={AppImages.wechat}
          title={'WeChat'}
          value={NotificationSetting?.isWechat}
          onchangeToggle={() => toggleSetting('isWechat')}
          disabled={!openAll}
        />

        <SwitchBlock
          image={AppImages.qq}
          title={'QQ'}
          value={NotificationSetting?.isQq}
          onchangeToggle={() => toggleSetting('isQq')}
          disabled={!openAll}
        />

        <SwitchBlock
          image={AppImages.fb}
          title={'Facebook'}
          value={NotificationSetting?.isFacebook}
          onchangeToggle={() => toggleSetting('isFacebook')}
          disabled={!openAll}
        />

        <SwitchBlock
          image={AppImages.x}
          title={'X (Twitter)'}
          value={NotificationSetting?.isX}
          onchangeToggle={() => toggleSetting('isX')}
          disabled={!openAll}
        />

        <SwitchBlock
          image={AppImages.skype}
          title={'Skype'}
          value={NotificationSetting?.isSkype}
          onchangeToggle={() => toggleSetting('isSkype')}
          disabled={!openAll}
        />

        <SwitchBlock
          image={AppImages.line}
          title={'Line'}
          value={NotificationSetting?.isLine}
          onchangeToggle={() => toggleSetting('isLine')}
          disabled={!openAll}
        />

        <SwitchBlock
          image={AppImages.wp}
          title={'WhatsApp'}
          value={NotificationSetting?.isWhatsapp}
          onchangeToggle={() => toggleSetting('isWhatsapp')}
          disabled={!openAll}
        />

        <SwitchBlock
          image={AppImages.kakao}
          title={'KakaoTalk'}
          value={NotificationSetting?.isKakao}
          onchangeToggle={() => toggleSetting('isKakao')}
          disabled={!openAll}
        />

        <SwitchBlock
          image={AppImages.ig}
          title={'Instagram'}
          value={NotificationSetting?.isInstagram}
          onchangeToggle={() => toggleSetting('isInstagram')}
          disabled={!openAll}
        />
      </View>
    </Background>
  );
}
const styles = StyleSheet.create({
  main: {
    flex: 1,
    paddingHorizontal: wp(5),
  },
  headerContainer: {
    flexDirection: 'row',
    width: '100%',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: Platform.OS === 'android' ? hp(1) : 0,
    marginBottom: hp(2),
  },
  heading: {
    fontSize: RFValue(20),
    color: AppColors.white,
    fontFamily: AppFonts.Medium_ws,
    flex: 1,
  },
  arrow: {
    width: responsiveWidth(7),
    height: responsiveHeight(4),
    resizeMode: 'contain',
  },
  header: {
    justifyContent: 'center',
    width: wp(10),
    height: hp(5),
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
