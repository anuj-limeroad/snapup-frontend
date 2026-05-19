import React from 'react';
import {Modal, View, Text, TouchableOpacity, StyleSheet} from 'react-native';
import {AppColors} from '../utils/AppColors';
import {hp, wp} from '../utils/dimension';
import {RFValue} from 'react-native-responsive-fontsize';
import {AppFonts} from '../utils/AppFonts';

const SelectionModal = ({isVisible, title, options, onSelect, onClose}) => {
  return (
    <Modal
      transparent
      animationType="fade"
      visible={isVisible}
      onRequestClose={onClose}>
      <View style={styles.overlay}>
        <View style={styles.modalContent}>
          <Text style={styles.title}>{title}</Text>
          {options.map((option, index) => (
            <TouchableOpacity
              key={index}
              onPress={() => onSelect(option)}
              style={styles.option}>
              <Text style={styles.optionText}>{option}</Text>
            </TouchableOpacity>
          ))}
          <TouchableOpacity onPress={onClose} style={styles.closeButton}>
            <Text style={styles.closeButtonText}>Close</Text>
          </TouchableOpacity>
        </View>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    justifyContent: 'flex-end',
    alignItems: 'center',
    backgroundColor: 'transparent',
  },
  modalContent: {
    width: wp(85),
    backgroundColor: AppColors.white,
    borderRadius: 10,
    alignItems: 'center',
    paddingVertical: hp(1),
  },
  title: {
    fontSize: RFValue(17),
    fontFamily: AppFonts.Medium_un,
    color: AppColors.black,
    paddingVertical: hp(0.5),
    fontWeight: '700',
  },
  option: {
    paddingVertical: hp(0.9),
    borderBottomWidth: 1,
    borderBottomColor: AppColors.border,
    width: wp(80),
  },
  optionText: {
    fontSize: RFValue(12.5),
    textAlign: 'center',
    color: AppColors.black,
    fontFamily: AppFonts.Medium_ws,
    fontWeight: '600',
  },
  closeButton: {
    marginTop: hp(1),
    paddingHorizontal: wp(10),
    paddingVertical: hp(1),
    backgroundColor: AppColors.black,
    borderRadius: 25,
    alignItems: 'center',
  },
  closeButtonText: {
    color: AppColors.white,
    fontSize: RFValue(12),
    textAlign: 'center',
    fontFamily: AppFonts.Medium_un,
  },
});
export default SelectionModal;
