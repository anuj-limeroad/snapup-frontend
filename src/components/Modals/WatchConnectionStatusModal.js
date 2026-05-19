import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Modal } from 'react-native';
import { AppColors } from '../../utils/AppColors';
import { AppFonts } from '../../utils/AppFonts';

const WatchConnectionStatusModal = ({ onPressOkay, isVisible }) => {
  return (
    <Modal visible={isVisible} transparent animationType="fade">
      <View style={styles.overlay}>
        <View style={styles.modalContainer}>
          <Text style={styles.title}>Already Connected</Text>
          <Text style={styles.message}>
            This watch is already connected. Try disconnecting first if needed.
          </Text>
          <TouchableOpacity style={styles.okButton} onPress={onPressOkay}>
            <Text style={styles.okButtonText}>Got it</Text>
          </TouchableOpacity>
        </View>
      </View>
    </Modal>
  );
};

export default WatchConnectionStatusModal;

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.4)',
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 24,
  },
  modalContainer: {
    backgroundColor: AppColors.white,
    borderRadius: 16,
    paddingVertical: 28,
    paddingHorizontal: 24,
    alignItems: 'center',
    width: '100%',
    shadowColor: AppColors.black,
    shadowOpacity: 0.15,
    shadowOffset: { width: 0, height: 4 },
    shadowRadius: 12,
    elevation: 6,
  },
  title: {
    fontSize: 20,
    color: AppColors.black,
    fontFamily: AppFonts.Bold_ws,
    marginBottom: 12,
  },
  message: {
    fontSize: 15,
    color: AppColors.textGray || '#555',
    fontFamily: AppFonts.Regular_ws,
    textAlign: 'center',
    lineHeight: 22,
    marginBottom: 24,
  },
  okButton: {
    backgroundColor: AppColors.primary || AppColors.black,
    borderRadius: 10,
    paddingVertical: 12,
    paddingHorizontal: 28,
  },
  okButtonText: {
    fontSize: 15,
    color: AppColors.white,
    fontFamily: AppFonts.SemiBold_ws,
    textAlign: 'center',
  },
});
