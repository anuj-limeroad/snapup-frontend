import { StyleSheet, Text, View } from 'react-native'
import React, { useEffect, useState } from 'react'
import Background from '../../components/Background'
import Header from '../../components/Header'
import { AppImages } from '../../utils/AppImages'
import StatsDetailCircel from '../../components/StatsDetailCircel'
import { useSelector } from 'react-redux'
import { setHrTestEnable, watchSdkEmitter } from '../../components/native'
import { AppUtils } from '../../utils/AppUtils'

export default function HeartRateDetail({ navigation }) {
    const { isConnected, activityData_redux } = useSelector(
        state => state?.tempData,
    );
    const [value, setValue] = useState('0')
    const [loading, setLoading] = useState(false)

    useEffect(() => {
        if (isConnected) {
            watchSdkEmitter.addListener('heartRate', heartdata => {
                try {
                    setLoading(false);
                    setValue(heartdata?.[0]?.heartRate ?? '');
                    // updateHeartRateData(heartdata?.[0]); // Uncomment if needed
                } catch (error) {
                    console.error('Error handling heart rate data:', error);
                    setLoading(false); // Ensure loading state is reset even if an error occurs
                    setValue(''); // Optionally reset the value or handle it differently
                }
            });
        }


    }, [isConnected]);


    return (

        <View style={styles.main} >
            <Header
                title={'Heart rate'}
                rightImg={AppImages.history}
                onBackPress={() => { navigation.goBack() }}
                onRightIconPress={() => {
                    navigation.navigate('HeartRateStates')
                }}
            />

            <View style={styles.bottomView} >
                <StatsDetailCircel
                    value={value == '0' ? '--' : value}
                    measureUnit={'BPM'}
                    icon={loading ? AppImages.heartGif : AppImages.heartFilled}
                    loading={loading}
                    onPress={() => {
                        if (!isConnected) {
                            AppUtils.showToast_error('Please connect to watch.')
                            return
                        }
                        if (loading) {
                            setHrTestEnable(false)
                            setLoading(false)
                            setValue('0')
                        }
                        else {
                            setHrTestEnable(true)
                            setLoading(true)
                            setValue('0')
                            setTimeout(() => {
                                setHrTestEnable(false)
                                setLoading(false)
                                // setTimeout(() => {
                                //     if(value=='0'){
                                //         AppUtils.showToast_error('Please wear watch correctly')
                                //     }
                                // }, 2000);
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
        backgroundColor: "rgb(255,86,153)"
    },
    bottomView: {
        flex: 1, justifyContent: 'center',
        alignItems: 'center'
    }
})