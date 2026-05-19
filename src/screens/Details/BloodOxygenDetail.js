import { StyleSheet, Text, View } from 'react-native'
import React, { useEffect, useState } from 'react'
import Background from '../../components/Background'
import Header from '../../components/Header'
import { AppImages } from '../../utils/AppImages'
import StatsDetailCircel from '../../components/StatsDetailCircel'
import { useSelector } from 'react-redux'
import { setBOTestEnable, watchSdkEmitter } from '../../components/native'
import { AppUtils } from '../../utils/AppUtils'

export default function BloodOxygenDetail({ navigation }) {
    const { isConnected } = useSelector(state => state?.tempData,);
    const [value, setValue] = useState('0')
    const [loading, setLoading] = useState(false)

    useEffect(() => {
        if (isConnected) {
            watchSdkEmitter.addListener('bloodOxygen', bloodOxygendata => {
                try {
                    console.log('Blood oxygen changed detail page:', bloodOxygendata);
                    setLoading(false);
                    setValue(bloodOxygendata?.bloodOxygen ?? '');
                } catch (error) {
                    console.error('Error handling Blood oxygen data detail:', error);
                    setLoading(false);
                    setValue('');
                }
            });
        }
    }, [isConnected]);


    return (

        <View style={styles.main} >
            <Header
                title={'Blood oxygen'}
                onBackPress={() => { navigation.goBack() }}
            />

            <View style={styles.bottomView} >
                <StatsDetailCircel
                    value={value == '0' ? '--' : value}
                    measureUnit={'%'}
                    icon={loading ? AppImages.bloodOxygenGif : AppImages.bloodOxygen}
                    loading={loading}
                    onPress={() => {
                        if (!isConnected) {
                            AppUtils.showToast_error('Please connect to watch.')
                            return
                        }
                        if (loading) {
                            setBOTestEnable(false)
                            setLoading(false)
                            setValue('0')
                        }
                        else {
                            setBOTestEnable(true)
                            setLoading(true)
                            setValue('0')
                            setTimeout(() => {
                                setBOTestEnable(false)
                                setLoading(false)

                            }, 30000);
                        }

                    }}
                />
            </View>

        </View>
    )
}

const styles = StyleSheet.create({
    main: {
        flex: 1,
        backgroundColor: "rgb(255,74,75)"
    },
    bottomView: {
        flex: 1, justifyContent: 'center',
        alignItems: 'center'
    }
})