import { Image, Pressable, StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React from 'react'
import { AppColors } from '../utils/AppColors'
import { useNavigation } from '@react-navigation/native'
import { AppImages } from '../utils/AppImages'
import { hp, wp } from '../utils/dimension'
import { AppFonts } from '../utils/AppFonts'
import FastImage from 'react-native-fast-image'

export default function Header(props) {
    const navigation = useNavigation()
    return (
        <View style={styles.main} >
            <View style={styles.block} >
                <Pressable
                    hitSlop={20}
                    onPress={props?.onBackPress}
                    style={styles.header}>
                    <FastImage resizeMode='contain' style={styles.arrow} tintColor={AppColors.white} source={AppImages.back1} />
                </Pressable>
            </View>
            <View style={[styles.block, { alignItems: 'center', flex: 2.5 }]} >
                <Text style={styles.headerText} >{props?.title}</Text>
            </View>
            <View style={[styles.block, { alignItems: 'flex-end', }]} >
                {props?.rightImg && <Pressable onPress={props.onRightIconPress} hitSlop={20} style={styles.rightImgOuter} >
                    <FastImage resizeMode='contain' tintColor={AppColors.white} style={styles.rightImg} source={props?.rightImg} />
                </Pressable>}
            </View>

        </View>
    )
}

const styles = StyleSheet.create({
    main: {
        flexDirection: 'row',
        borderBottomWidth: 0.2,
        borderColor: 'rgba(0,0,0,0.4)',
        paddingHorizontal: wp(4),
        paddingVertical: 3
    },
    block: {
        flex: 1,
        height: 50,
        justifyContent: 'center'
    },
    arrow: {
        resizeMode: 'contain',
        width: wp(7),
        height: wp(4),
    },
    header: {
        width: wp(10),
        height: hp(5),
        justifyContent: 'center',
        // marginBottom: hp(-4),
        // borderColor: 'white',
        // borderWidth: 1,
    },
    headerText: {
        fontSize: 18,
        fontWeight: '500',
        fontFamily: AppFonts.Regular_ws,
        color: AppColors.white
    },
    rightImg: {
        resizeMode: 'contain',
        width: wp(7),
        height: wp(4.5),
    }
})