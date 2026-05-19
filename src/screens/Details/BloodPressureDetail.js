import { StyleSheet, Text, View } from 'react-native'
import React, { useEffect, useState } from 'react'
import Background from '../../components/Background'
import Header from '../../components/Header'
import { AppImages } from '../../utils/AppImages'
import StatsDetailCircel from '../../components/StatsDetailCircel'
import { useSelector } from 'react-redux'
import { setBPTestEnable, watchSdkEmitter } from '../../components/native'
import { AppUtils } from '../../utils/AppUtils'

export default function BloodPressureDetail({ navigation }) {
    const { isConnected } = useSelector(state => state?.tempData,);
    const [value, setValue] = useState('0')
    const [loading, setLoading] = useState(false)

    useEffect(() => {
        if (isConnected) {
            watchSdkEmitter.addListener('bloodPressure', bpdata => {
                console.log('bpdata-=-=', bpdata)
                let bp = `${bpdata?.[0]?.systolic}/${bpdata?.[0]?.diastolic}`;
                try {
                    console.log('Blood pressure changed detail page:', bpdata);
                    let bp = `${bpdata?.[0]?.systolic}/${bpdata?.[0]?.diastolic}`;
                    setLoading(false);
                    setValue(bp ?? '');
                } catch (error) {
                    console.error('Error handling Blood oxygen data detail:', error);
                    setLoading(false);
                    setValue('0');
                }
            });
        }
    }, [isConnected]);


    return (

        <View style={styles.main} >
            <Header
                title={'Blood Pressure'}
                rightImg={AppImages.history}
                onBackPress={() => { navigation.goBack() }}
                onRightIconPress={() =>{
                    navigation.navigate('BloodPressureStates')}}
            />

            <View style={styles.bottomView} >
                <StatsDetailCircel
                    value={value == '0' ? '--/--' : value}
                    measureUnit={'mmHg'}
                    icon={loading ? AppImages.bpgif : AppImages.bp}
                    loading={loading}
                    onPress={() => {
                        if (!isConnected) {
                            AppUtils.showToast_error('Please connect to watch.')
                            return
                        }

                        if (loading) {
                            setBPTestEnable(false)
                            setLoading(false)
                            setValue('0')
                        }
                        else {
                            setBPTestEnable(true)
                            setLoading(true)
                            setValue('0')
                            setTimeout(() => {
                                setBPTestEnable(false)
                                setLoading(false)
                            }, 60000);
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
        backgroundColor: "rgb(255,163,0)"
    },
    bottomView: {
        flex: 1, justifyContent: 'center',
        alignItems: 'center'
    }
})