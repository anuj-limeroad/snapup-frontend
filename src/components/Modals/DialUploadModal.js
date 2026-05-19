import { Modal, Pressable, SafeAreaView, StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { hp, wp } from '../../utils/dimension'
import { AppColors } from '../../utils/AppColors'
import * as Progress from 'react-native-progress';
import { AppFonts } from '../../utils/AppFonts';
import FastImage from 'react-native-fast-image';
import { AppImages } from '../../utils/AppImages';

export default function DialUploadModal({ progress,onClose }) {
    return (
        <Modal transparent={true} visible={true} >
            <Pressable style={styles.darkView} >
                    <Pressable onPress={onClose} hitSlop={20} style={styles.crossOuter} >
                        <FastImage source={AppImages.close} resizeMode='contain' style={styles.crossimg} tintColor={AppColors.white} />
                    </Pressable>

                    <View style={styles.whiteView} >
                        <Progress.Circle progress={progress?.toFixed(1)} size={wp(20)} showsText={true}
                            strokeCap={'round'}
                            color={AppColors.primary_light}
                        />
                        <Text style={styles.uploading}>Uploading...</Text>
                    </View>

            </Pressable>
        </Modal>
    )
}

const styles = StyleSheet.create({
    darkView: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: 'rgba(255,255,255,0.2)',
        paddingHorizontal: wp(5)
    },
    whiteView: {
        // width: '80%',
        paddingHorizontal: wp(15),
        paddingVertical: hp(1),
        backgroundColor: AppColors.black,
        borderRadius: 8,
        alignItems: 'center',
        justifyContent: 'center',
        paddingVertical: hp(3)
    },
    uploading: {
        fontFamily: AppFonts.Medium_ws,
        color: AppColors.white,
        marginTop: hp(2)
    },
    crossimg: {
        height: wp(4),
        width: wp(4),
        margin: wp(3),
        maxHeight: 20,
        maxWidth: 20
    },
    crossOuter: {
        backgroundColor: AppColors.black,
        borderRadius: wp(9),
        position: 'absolute',
        top: wp(2),
        right: wp(5)
    }
})