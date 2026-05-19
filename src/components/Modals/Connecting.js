import { Image, ImageBackground, Modal, StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { hp, wp } from '../../utils/dimension'
import { AppColors } from '../../utils/AppColors'
import { AppImages } from '../../utils/AppImages'
import FastImage from 'react-native-fast-image'
import { RFValue } from 'react-native-responsive-fontsize'
import { useSelector } from 'react-redux'

export default function Connecting() {
    const { token, deviceAddress, stress } = useSelector(state => state?.userData);
    return (
        <Modal transparent={true} visible={true} >
            <View style={styles.darkView} >
                <View style={styles.whiteView} >
                    <FastImage source={AppImages.loader} resizeMode='contain' style={styles.loader} />
                    <Text style={styles.connecting} >{deviceAddress?.length>0?"Syncing...":'Connecting'}</Text>
                </View>
            </View>
        </Modal>
    )
}

const styles = StyleSheet.create({
    darkView: {
        flex: 1, backgroundColor: 'rgba(0,0,0,0.8)',
        justifyContent: 'center',
        alignItems: 'center'
    },
    whiteView: {
        paddingVertical: hp(2),
        width: '70%',
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: AppColors.white,
        borderRadius: 4
    },
    loader: {
        height: wp(40),
        width: wp(40),
        resizeMode: 'contain',
    },
    connecting: {
        fontSize: RFValue(14),
        fontWeight: '400',
        color: AppColors.black,
        marginBottom: hp(3)
    }
})