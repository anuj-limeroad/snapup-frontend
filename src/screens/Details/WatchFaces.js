import React, { useEffect, useState } from 'react';
import {
    StyleSheet,
    Text,
    View,
    TouchableOpacity,
    Image,
    Dimensions,
    FlatList,
    Pressable,
} from 'react-native';
import Background from '../../components/Background';
import { AppColors } from '../../utils/AppColors';
import { AppImages } from '../../utils/AppImages';
import { hp, wp } from '../../utils/dimension';
import { AppFonts } from '../../utils/AppFonts';
import { RFValue } from 'react-native-responsive-fontsize';
import { useDispatch, useSelector } from 'react-redux';
import { watchFaceData } from '../../utils/AppData';
import FastImage from 'react-native-fast-image';
import RNFS from 'react-native-fs';
import { pushDial, watchSdkEmitter } from '../../components/native';
import { AppUtils } from '../../utils/AppUtils';
import DialUploadModal from '../../components/Modals/DialUploadModal';

export default function WatchFaces({ navigation }) {
    const { isConnected, activityData_redux } = useSelector(
        state => state?.tempData,
    );
    const dispatch = useDispatch();
    const [progress, setProgress] = useState(0)
    const [pushDialVis, setPushDialVis] = useState(false)

    useEffect(() => {
        if (isConnected) {

            watchSdkEmitter.addListener('push_dial_progress', data => {
                console.log('push_dial_progress ====>', data);
                setProgress(data / 100)
            });
            watchSdkEmitter.addListener('push_dial_finish', () => {
                console.log('apush_dial_finish===****',);

                setPushDialVis(false)
                setTimeout(() => {
                    AppUtils.showToast('Watch dial uploaded successfully.')
                    setProgress(0)

                }, 500);
            });
            watchSdkEmitter.addListener('push_dial_error', () => {
                setPushDialVis(false)
                setTimeout(() => {
                    AppUtils.showToast_error('Something went wrong please try again.')
                    setProgress(0)
                }, 500);

                console.log('apush_dial_error====>>>',);
            });
        }


    }, [isConnected]);

    const ShowErrorPushDial = () => {
        setTimeout(() => {
            AppUtils.showToast_error('Something went wrong please try again.')
        }, 500);
    }


    //*****************  for changing the face (by changing the bin to baase64)  *****************/
    const setWatchFaceFromBinFile = async (filePath) => {
        try {
            // ****** working bin files*******
            const assetPath = filePath; //its working


            const fileContents = await RNFS.readFileAssets(assetPath, 'base64'); // Read as Base64
            console.log('File contents in Base64:', fileContents);
            const fileData = await RNFS.readFileAssets(assetPath, 'ascii');

            pushDial(fileContents)
                .then(() => {
                    console.log('Watch face set successfully push dial');
                })
                .catch((error) => {
                    setPushDialVis(false)
                    ShowErrorPushDial()
                    console.error('Error setting watch face:', error);
                });
            // setAppPush(true)


        } catch (error) {
            setPushDialVis(false)
            ShowErrorPushDial()
            console.error('Error reading file from assets:', error);
        }
    };



    return (
        <Background>
            <View style={styles.main}>
                <View style={styles.headerContainer}>
                    <TouchableOpacity
                        onPress={() => navigation.goBack()}
                        style={styles.header}>
                        <Image style={styles.arrow} source={AppImages.back_white} />
                    </TouchableOpacity>
                    <Text style={styles.heading}>Dials</Text>

                </View>
                <FlatList
                    keyExtractor={(item, index) => index.toString()}
                    data={watchFaceData}
                    bounces={false}
                    showsVerticalScrollIndicator={false}
                    contentContainerStyle={{ width: '100%', paddingVertical: 1 }}
                    numColumns={3}
                    columnWrapperStyle={{ justifyContent: 'space-between' }}
                    style={{ width: wp(90), }}
                    renderItem={({ item, index }) => {
                        return (
                            <TouchableOpacity onPress={() => {
                                if (!isConnected) {
                                    AppUtils.showToast_error('Device is not connected.')
                                    return
                                }
                                setPushDialVis(true)
                                setWatchFaceFromBinFile(item?.filePath)
                            }} style={styles.iconOuter} >
                                <FastImage source={item?.img} style={styles.icon} resizeMode='contain' />
                            </TouchableOpacity>
                        )
                    }}
                />

            </View>
            {pushDialVis && <DialUploadModal progress={progress} 
            onClose={()=>{
                setPushDialVis(false)
            }}
            />}
        </Background>
    );
}

const styles = StyleSheet.create({
    main: {
        flex: 1,
        paddingHorizontal: wp(5),
    },
    headerContainer: {
        flexDirection: 'row',
        width: '100%',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginTop: Platform.OS === 'android' ? hp(1) : 0,
        marginBottom: hp(2),
    },
    heading: {
        fontSize: RFValue(20),
        color: AppColors.white,
        fontFamily: AppFonts.Medium_ws,
        flex: 1,
    },
    arrow: {
        width: wp(7),
        height: hp(4),
        resizeMode: 'contain',
    },
    header: {
        justifyContent: 'center',
        width: wp(10),
        height: hp(5),
    },

    icon: {
        height: wp(26),
        width: wp(26),
        // backgroundColor:'pink'
    },



    title: {
        fontSize: RFValue(14),
        fontFamily: AppFonts.Medium_ws,
        color: AppColors.white,
        fontWeight: '500',
        flex: 1,
    },
    iconOuter: {
        marginBottom: hp(3),
        alignItems: 'flex-end',
        padding: wp(1),
        borderWidth: 1,
        borderColor: AppColors.primary_dark,
        borderRadius: 8
    }
});
