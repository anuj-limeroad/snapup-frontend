import { Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React from 'react'
import { AppFonts } from '../utils/AppFonts'
import { AppColors } from '../utils/AppColors'
import { RFValue } from 'react-native-responsive-fontsize'
import { hp } from '../utils/dimension'
import { AppImages } from '../utils/AppImages'

export default function Advertisment_banner() {
  return (
          <View style={styles.bannerMain}>
            <View style={styles.leftView}>
              <Text style={styles.advTitle}>
                Noise Pure Pods Open Ear Headphones
              </Text>
              <TouchableOpacity
                style={styles.button}
                // onPress={() => handleLogin(username, password)}
                >
                <Text style={styles.buttonText}>Shop Now</Text>
              </TouchableOpacity>
            </View>
            <View style={styles.rightView}>
              <Image style={styles.addBannnerImg} source={AppImages.noice} />
            </View>
          </View> 
  )
}

const styles = StyleSheet.create({
    bannerMain: {
        width: '90%',
        alignSelf: 'center',
        borderRadius: 10,
        backgroundColor: AppColors.secondary,
        height: hp(17),
        marginTop: hp(2),
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        overflow: 'hidden',
      },
      leftView: {
        height: '100%',
        width: '50%',
        paddingHorizontal: '12%',
        justifyContent: 'center',
      },
      rightView: {
        height: '100%',
        width: '50%',
      },
      advTitle: {
        fontFamily: AppFonts.Medium_ws,
        fontSize: RFValue(9),
        color: AppColors.white,
        fontWeight: '500',
      },
      button: {
        backgroundColor: '#FDE5004D',
        borderColor: '#FDE500',
        borderWidth: 1,
        width: '90%',
        alignSelf: 'center',
        borderRadius: 50,
        height: 25,
        alignItems: 'center',
        justifyContent: 'center',
        marginTop: hp(1),
      },
    
      buttonText: {
        fontSize: RFValue(9),
        color: '#DBE7E8',
        textAlign: 'center',
        fontFamily: AppFonts.Medium_ws,
      },
      addBannnerImg: {
        height: '100%',
        width: '100%',
        resizeMode: 'cover',
      },
})