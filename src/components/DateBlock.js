import { Pressable, StyleSheet, Text, View } from 'react-native'
import React from 'react'
import FastImage from 'react-native-fast-image'
import { AppImages } from '../utils/AppImages'
import { wp } from '../utils/dimension'
import { AppFonts } from '../utils/AppFonts'
import { AppColors } from '../utils/AppColors'

export default function DateBlock(props) {
  return (
    <View style={styles.main} >  
      <Pressable onPress={props.onLeftPress} hitSlop={50}>
        <FastImage source={AppImages.arrowLeft} resizeMode='contain' tintColor={AppColors.white} style={styles.arrow} />
      </Pressable>
      <Text style={styles.date} >{props.date}</Text>
      <Pressable onPress={props.onRightPress} hitSlop={50} >
        <FastImage source={AppImages.arrow_right} resizeMode='contain' tintColor={AppColors.white} style={styles.arrow} />
      </Pressable>
    </View>
  )
}

const styles = StyleSheet.create({
    main:{
        flexDirection:'row',
        alignItems:'center',
    },
    arrow:{
        height:wp(4),
        width:wp(4)
    },
    date:{
        fontFamily:AppFonts.Regular_ws,
        color:AppColors.white,
        fontSize:14,
        marginHorizontal:wp(5)
    }
})