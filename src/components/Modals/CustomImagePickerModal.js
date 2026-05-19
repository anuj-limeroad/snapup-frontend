import React from 'react';
import {
  Modal,
  StyleSheet,
  Pressable,
  View,
  TouchableOpacity,
  Text,
  Image,
} from 'react-native';
import ImagePicker from 'react-native-image-crop-picker';


import { hp, wp } from '../../utils/dimension';
import { AppColors } from '../../utils/AppColors';
import { AppImages } from '../../utils/AppImages';
import { AppUtils } from '../../utils/AppUtils';
import { AppFonts } from '../../utils/AppFonts';

const CustomImagePickerModal = props => {
  let styles = style()
  const openGallery = () => {
    try {
      ImagePicker.openPicker({
        mediaType: props.mediaType ?? 'photo',
        maxFiles: props?.limit ?? 1, multiple: props?.multiple ?? false
      }).then(image => {
        props.attachments(image);
        props.pressHandler();
      });
    } catch (error) {
      AppUtils.showToast(error?.message ?? "Error")
    }
  };

  const openCamera = () => {
    ImagePicker.openCamera({
      maxFiles: props?.limit ?? 1
    }).then(image => {
      props.attachments(image);
      props.pressHandler();
    });
  };



  return (
    <Modal
      visible={props.visible}
      animationType="fade"
      transparent={true}
      {...props}>
      <Pressable onPress={props.pressHandler} style={styles.modalScreen}>
        <Pressable style={styles.modalContanier}>

          <View style={styles.pickerContanier}>
            <Text style={styles.chooseMedia}>Choose Media</Text>
          </View>

          <View style={styles.optionsContanier}>
            {/* <TouchableOpacity onPress={() => openFiles()}>
            <View style={{ borderWidth: 1, borderColor: colors.blue, padding: hp(3), borderRadius: 20, backgroundColor: 'rgb(17,19,29)' }} >
                <FastImage source={images.camera_icon} style={{ height: wp(5), width: wp(5) }} resizeMode='contain' tintColor={colors.blue} />
              </View>
              <Text style={styles.options}>FILE</Text>
            </TouchableOpacity>} */}


            <TouchableOpacity onPress={() => openCamera()} style={{ alignItems: 'center' }}>
              <View style={{ borderWidth: 1, borderColor: AppColors.black, padding: hp(3), borderRadius: 20, backgroundColor: AppColors.white }} >
                <Image source={AppImages.camera} style={{ height: wp(5), width: wp(5),maxHeight:30,maxWidth:30 }} resizeMode='contain' tintColor={AppColors.primary} />
              </View>
              <Text maxFontSizeMultiplier={2} style={styles.options}>Camera</Text>
            </TouchableOpacity>
            <TouchableOpacity onPress={() => openGallery()} style={{ alignItems: 'center' }} >
              <View style={{ borderWidth: 1, borderColor: AppColors.black, padding: hp(3), borderRadius: 20, backgroundColor: AppColors.white }} >
                <Image source={AppImages.gallery} style={{ height: wp(5), width: wp(5),maxHeight:30,maxWidth:30 }} resizeMode='contain' tintColor={AppColors.primary} />
              </View>
              <Text maxFontSizeMultiplier={2} style={styles.options}>Gallery</Text>
            </TouchableOpacity>

          </View>
          <TouchableOpacity onPress={props.pressHandler} style={{ padding: hp(1), position: 'absolute', top: hp(1), right: hp(1) }} >
            <Image source={AppImages.close} style={{ height: wp(5), width: wp(5) ,maxHeight:30,maxWidth:30}} resizeMode='contain' tintColor={AppColors.primary} />
          </TouchableOpacity>
        </Pressable>
      </Pressable>
    </Modal>
  );
};

const style = () => StyleSheet.create({
  modalScreen: {
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalContanier: {
    // backgroundColor: 'rgba(255,255,255,0.9)',
    backgroundColor: AppColors.white,
    // paddingVertical:hp(2),
    // paddingHorizontal: 20,
    width: '85%',
    alignSelf: 'center',
    justifyContent: 'space-between',
    borderRadius: 8
  },
  chooseMedia: {
    fontSize: 16,
    color: AppColors.white, alignSelf: 'center', fontFamily: AppFonts.medium, fontSize: 18, fontWeight: '500'
  },
  options: {
    fontSize: 14,
    color: AppColors.black,
    fontFamily: AppFonts.regular, fontWeight: '500',
    marginTop: 12,
  },
  optionsContanier: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    width: '70%',
    alignSelf: 'center',
    marginBottom: hp(3)
  },
  pickerContanier: {
    justifyContent: 'center',
    marginBottom: hp(2.5),
    marginTop: hp(3)
  },
});

export default CustomImagePickerModal;
