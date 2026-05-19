import { FlatList, ScrollView, StyleSheet, Text, View } from 'react-native'
import React, { useEffect, useState } from 'react'
import Header from '../../components/Header'
import { useDispatch, useSelector } from 'react-redux'
import moment from 'moment'
import {
    BarChart,
    LineChart
} from "react-native-chart-kit";
import { hp, wp } from '../../utils/dimension'
import { AppColors } from '../../utils/AppColors'
import DateBlock from '../../components/DateBlock'
import { get_heartRatedata, get_stepData } from '../../api/Services/services'
import { setLoader } from '../../redux/Reducers/tempData'
import { AppFonts } from '../../utils/AppFonts'
import { AppUtils } from '../../utils/AppUtils'

export default function StepStates({ navigation }) {
    const auth = useSelector(state => state?.userData?.auth);
    const { token, deviceAddress, stress } = useSelector(state => state?.userData);
    const [currentDate, setCurrentDate] = useState(moment());
    const dispatch = useDispatch()
    const [stepsCount, setStepsCount] = useState([])
    const [dates, setDates] = useState([])
const [recentStepData, setRecentStepData] = useState([])

    // Function to go to the next date
    const goToNextMonth = () => {
        const today = moment();
        if (currentDate.isSameOrAfter(today, 'month')) {
            console.log("Can't go to the future month");
            return;
        }
        setCurrentDate(prevDate => prevDate.clone().add(1, 'months'));
    };

    // Function to go to the previous month
    const goToPreviousMonth = () => {
        setCurrentDate(prevDate => prevDate.clone().subtract(1, 'months'));
    };

    const chartConfig = {
        height: 10000,
        backgroundGradientFrom: "transparent",
        backgroundGradientFromOpacity: 0.0000001,
        backgroundGradientTo: "transparent",
        backgroundGradientToOpacity: 0.000001,
        color: () => AppColors.primary_light,
        strokeWidth: 2,
        barPercentage: 0.15,
        useShadowColorFromDataset: false,
        decimalPlaces: 0,
        labelColor: () => AppColors.white,
        fillShadowGradient: AppColors.black,
        fillShadowGradientOpacity: 1,
        propsForDots: {
            r: '3',
            strokeWidth: '2',
            stroke: 'blue',
        },
        propsForBackgroundLines: {
            strokeWidth: 1,
            stroke: AppColors.white,
            strokeDasharray: "5"
        }
    };


    async function GetData(currentDate) {
        if (!auth) {
            return;
        }
        dispatch(setLoader(true))
        let date = moment(currentDate).format('YYYY-MM-DD')
        try {
            const res = await get_stepData(moment(currentDate)?.format('MM'), moment(currentDate).format('YYYY'), token);
            console.log('Get data steps0----=', JSON.stringify(res))
            dispatch(setLoader(false));
            if (res?.status == 200) {
                setRecentStepData(res?.data?.data?.steps)
                setStepsCount(res?.data?.data?.yAxis)
                setDates(res?.data?.data?.xAxis)

            } else {
                setRecentStepData([])
                setStepsCount([])
                setDates([])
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


    const Bardata = {
        labels: dates,
        datasets: [
            {
                data: stepsCount,
            },
        ],

    };

    return (

        <View style={styles.main} >
            <Header
                title={'Steps'}
                onBackPress={() => { navigation.goBack() }}
            />
            <ScrollView style={{ flex: 1 }} contentContainerStyle={{ flexGrow: 1 }} >
                <View style={styles.bottomView} >
                    <View style={{ flex: 1, alignItems: 'center' }} >
                       <DateBlock date={moment(currentDate).format('YYYY-MM')}
                                                 onLeftPress={() => goToPreviousMonth()}
                                                 onRightPress={() => goToNextMonth()}
                                             />
                        <View style={{ alignItems: 'flex-start', marginTop: hp(2), }} >
                            <BarChart
                                data={Bardata}
                                width={wp(100)}
                                height={hp(30)}
                                chartConfig={chartConfig}

                                bezier
                                verticalLabelRotation={0}
                                showBarTops={false}
                                style={{ marginLeft: -wp(5), marginBottom: 15 }}
                            />
                        </View>
                    </View>

                    <View style={{ flex: 560, backgroundColor: 'rgb(247,247,247)', paddingTop: hp(1.5), alignItems: 'center' }} >

                        {(recentStepData??[])?.length > 0 && <View style={{ width: '90%', backgroundColor: AppColors.white, marginTop: hp(2), marginBottom: hp(10), paddingTop: hp(3) }} >
                            <FlatList
                                scrollEnabled={false}
                                showsVerticalScrollIndicator={false}
                                data={[...recentStepData]}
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
                                        <View style={[styles.blockmain, { borderBottomWidth: (index == (recentStepData?.length - 1) ? 0 : 1) }]} >
                                            <Text style={styles.time} >{moment(item?.day).format('DD-MM-YYYY')??''}</Text>
                                            <Text style={styles.unit}>{item?.max_steps ?? ''} steps</Text>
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
        backgroundColor: "rgb(0,202,188)"
    },
    bottomView: {
        flex: 1,
        paddingTop: hp(2),
    },
    DataBlockmain: {
        backgroundColor: AppColors.white,
        alignItems: 'center',
        justifyContent: 'center',
        paddingHorizontal: wp(2),
        borderRadius: 10,
        paddingVertical: hp(1),

    },
    titileDataBlock: {
        fontSize: 12,
        color: AppColors.grey,
        fontWeight: '500',
        fontFamily: AppFonts.SemiBold_ws
    },
    value: {
        fontSize: 24,
        color: AppColors.black,
        fontWeight: '700',
        fontFamily: AppFonts.Bold_ws

    },
    dataOuter: {
        flexDirection: 'row',
        alignItems: 'center',
        width: '90%',
        justifyContent: 'space-between',
        marginTop: hp(2)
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