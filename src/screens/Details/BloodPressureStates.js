import { FlatList, ScrollView, StyleSheet, Text, View } from 'react-native'
import React, { useEffect, useState } from 'react'
import Header from '../../components/Header'
import { useDispatch, useSelector } from 'react-redux'
import moment from 'moment'
import {
    LineChart
} from "react-native-chart-kit";
import { hp, wp } from '../../utils/dimension'
import { AppColors } from '../../utils/AppColors'
import DateBlock from '../../components/DateBlock'
import { get_bpdata, get_heartRatedata } from '../../api/Services/services'
import { setLoader } from '../../redux/Reducers/tempData'
import { AppFonts } from '../../utils/AppFonts'
import { AppUtils } from '../../utils/AppUtils'

export default function BloodPressureStates({ navigation }) {
    const auth = useSelector(state => state?.userData?.auth);
    const { token, deviceAddress, stress } = useSelector(state => state?.userData);
    const [date, setDate] = useState(moment())
    const [allData, setAllData] = useState([])
    const [currentDate, setCurrentDate] = useState(moment());
    const [heartBeats, setHeartBeats] = useState([0])
    const [labels, setLabels] = useState([''])
    const dispatch = useDispatch()
    const [heartStats, setHeartStats] = useState({ maximum: 0, average: 0, minimum: 0 })
    const [systolic, setSystolic] = useState([0])
    const [diastolic, setDiastolic] = useState([0])

    // Function to go to the next date
    const goToNextDate = () => {
        const today = moment();
        if (currentDate.isSameOrAfter(today, 'day')) {
            console.log("Can't go to the future date");
            return;
        }
        setCurrentDate(prevDate => prevDate.clone().add(1, 'days'));
    };

    // Function to go to the previous date
    const goToPreviousDate = () => {
        setCurrentDate(prevDate => prevDate.clone().subtract(1, 'days'));
    };

    const chartConfig = {
        backgroundGradientFrom: "transparent",
        backgroundGradientFromOpacity: 0.0000001,
        backgroundGradientTo: "transparent",
        backgroundGradientToOpacity: 0.000001,
        color: (opacity = 1) => AppColors.white,
        strokeWidth: 2,
        barPercentage: 0.5,
        useShadowColorFromDataset: false,
        decimalPlaces: 0,
        propsForDots: {
            r: '3', // Dot radius
            strokeWidth: '2', // Dot border width
            stroke: 'red', // Dot border color (orange)
            fill: AppColors.white, // Dot fill color (red-orange)
        },
        withHorizontalLines: false

    };


    async function GetData(currentDate) {
        if (!auth) {
            return;
        }
        dispatch(setLoader(true))
        let date = moment(currentDate).format('YYYY-MM-DD')
        try {
            const res = await get_bpdata(date, token);
            dispatch(setLoader(false));
            if (res?.status == 200) {
                setAllData(res?.data?.data ?? [])
                let systolic = []
                let diastolic = []
                if (res?.data?.data?.length > 0) {
                    let bp = (res?.data?.data ?? []).map((item, index) => {
                        let x = item?.bp?.split('/')
                        systolic?.push(parseInt(x?.[0]))
                        diastolic?.push(parseInt(x?.[1]))
                    })
                }
                else {
                    systolic = [0]
                    diastolic = [0]
                }
                setSystolic([...systolic])
                setDiastolic([...diastolic])

            } else {
                AppUtils.showToast_error(res?.data?.message ?? '');
            }
        } catch (err) {
            dispatch(setLoader(false));
            console.log('error while updating userr states', err);
        }
    }

    useEffect(() => {
        GetData(currentDate)
    }, [currentDate])

    const DataBlock = ({ title, value }) => {
        return (
            <View style={styles.DataBlockmain} >
                <Text style={styles.titileDataBlock} >{title}</Text>
                <Text style={styles.value} >{value}</Text>
                <Text style={[styles.titileDataBlock, { fontFamily: AppFonts.Regular_ws }]} >BPM</Text>
            </View>
        )
    }



    return (

        <View style={styles.main} >
            <Header
                title={'Blood Pressure'}
                onBackPress={() => { navigation.goBack() }}
            />
            <ScrollView style={{ flex: 1 }} contentContainerStyle={{ flexGrow: 1 }} >
                <View style={styles.bottomView} >
                    <View style={{ flex: 1, alignItems: 'center' }} >
                        <DateBlock date={moment(currentDate).format('YYYY-MM-DD')}
                            onLeftPress={() => goToPreviousDate()}
                            onRightPress={() => goToNextDate()}
                        />
                        <View style={{ alignItems: 'flex-start', marginTop: hp(2), }} >
                            <LineChart
                                data={{
                                    labels: labels,
                                    datasets: [
                                        {
                                            data: systolic,
                                            color: (opacity = 1) => AppColors.white,
                                            strokeWidth: 1.5
                                        },
                                        {
                                            data: diastolic,
                                            color: (opacity = 1) => AppColors.white,
                                            strokeWidth: 1.5
                                        },
                                    ],
                                    // legend: ["Rainy Days"] 
                                }}
                                width={wp(98)}
                                height={hp(25)}
                                verticalLabelRotation={30}
                                chartConfig={chartConfig}
                                bezier
                                yAxisInterval={10}
                                style={{ marginLeft: wp(-9) }}
                            />

                        </View>
                    </View>

                    <View style={{  flex: 200, backgroundColor: 'rgb(247,247,247)', paddingTop: hp(1.5), alignItems: 'center' }} >

                        {allData?.length > 0 && <View style={{ width: '90%', backgroundColor: AppColors.white, marginTop: hp(2), marginBottom: hp(10), paddingTop: hp(3) }} >
                            <FlatList
                                scrollEnabled={false}
                                showsVerticalScrollIndicator={false}
                                data={allData.reverse()}
                                ListHeaderComponent={() => {
                                    return (
                                        <View style={[styles.blockmain, { paddingVertical: hp(1) }]}>
                                            <Text style={styles.time} >Recent measurement</Text>
                                        </View>
                                    )
                                }}
                                renderItem={({ item, index }) => {
                                    // let time = convertToIST(item?.time)
                                    // console.log('ist time',item,item?.time,moment.utc(item?.time).tz('Asia/Kolkata').format('YYYY-MM-DD'))
                                    return (
                                        <View style={[styles.blockmain, { borderBottomWidth: (index == (allData?.length - 1) ? 0 : 1) }]} >
                                            <Text style={styles.time} >{moment(item?.time).format("hh:mm A")}</Text>
                                            <Text style={styles.unit}>{item?.bp ?? ''} mmHg</Text>
                                        </View>
                                    )
                                }}

                            />
                        </View>
                        }
                    </View>
                </View>
            </ScrollView>
        </View>
    )
}

const styles = StyleSheet.create({
    main: {
        flex: 1,
        backgroundColor: "rgb(255,163,0)"
    },
    bottomView: {
        flex: 1,
        paddingTop: hp(2),
    },

    blockmain: {
        backgroundColor: AppColors.white,
        paddingVertical: hp(1),
        width: wp(90),
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingHorizontal: wp(3),
        borderBottomWidth: 1,
        borderBottomColor: 'rgba(0,0,0,0.1)',
        paddingVertical: hp(2)
    },
    time: {
        fontSize: 13,
        color: AppColors.black,
        fontWeight: '400',
        fontFamily: AppFonts.Medium_ws
    },
    unit: {
        fontSize: 13,
        color: AppColors.black,
        fontWeight: '400',
        fontFamily: AppFonts.Medium_ws
    },
})