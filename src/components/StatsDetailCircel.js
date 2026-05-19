import { Pressable, StyleSheet, Text, View } from 'react-native'
import React, { useEffect, useState } from 'react'
import { hp, wp } from '../utils/dimension'
import FastImage from 'react-native-fast-image'
import { AppImages } from '../utils/AppImages'
import { AppColors } from '../utils/AppColors'
import { AppFonts } from '../utils/AppFonts'
import { setHrTestEnable } from './native'

export default function StatsDetailCircel(props) {

    return (
        <View style={styles.main} >
            <View style={styles.innerView} >
                {props.children}

                <FastImage source={props?.icon} tintColor={AppColors.white} resizeMode='contain' style={[styles.icon, { height: wp(14), width: wp(14) }]} />
                <Text style={styles.value} >{props.value}</Text>
                <Text style={styles.unit} >{props.measureUnit}</Text>
                <Pressable
                    onPress={props?.onPress}
                    // onPress={props?.onPress} 
                    style={styles.btnMain} >
                    <Text style={styles.btnText} >{props?.loading ? "Stop" : 'Start'}</Text>
                </Pressable>
            </View>
        </View>
    )
}

const styles = StyleSheet.create({
    main: {
        height: wp(80),
        width: wp(80),
        borderWidth: 10,
        borderColor: 'rgba(255,255,255,0.4)',
        borderRadius: hp(40),
        // padding:wp(2),
        alignItems: 'center',
        justifyContent: 'center'
    },
    innerView: {
        width: wp(70),
        height: wp(70),
        borderRadius: wp(78),
        borderWidth: 1,
        borderColor: 'rgba(255,255,255,0.3)',
        backgroundColor: 'rgba(255,255,255,0.02)',
        alignItems: 'center',
        justifyContent: 'space-evenly',
        paddingVertical: hp(2)

    },
    icon: {
        width: wp(12),
        height: wp(12)
    },
    value: {
        fontFamily: AppFonts.Regular_un,
        fontSize: 22,
        color: AppColors.white,
        fontWeight: '500'
    },
    unit: {
        fontFamily: AppFonts.Regular_ws,
        fontSize: 18,
        color: AppColors.white,
        fontWeight: '500'
    },
    btnText: {
        fontFamily: AppFonts.Regular_ws,
        fontSize: 14,
        fontWeight: '500',
        color: AppColors.white,
marginTop:-2
    },
    btnMain: {
        borderWidth: 1,
        borderRadius: 15,
        borderColor: AppColors.white,
        paddingHorizontal: 25,
        paddingVertical: 4

    }
})