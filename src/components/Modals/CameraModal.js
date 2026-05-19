import React, { useState, useEffect, useRef } from 'react';
import { View, Button, Text, Image, Modal, Pressable, Alert, StyleSheet, TouchableOpacity, Vibration } from 'react-native';
import { Camera, useCameraDevices } from 'react-native-vision-camera';
import { CameraRoll } from '@react-native-camera-roll/camera-roll';
import { hp, wp } from '../../utils/dimension'; // Assuming hp and wp are used to scale dimensions
import { AppImages } from '../../utils/AppImages';
import { AppColors } from '../../utils/AppColors';
import { RFValue } from 'react-native-responsive-fontsize';
import { AppFonts } from '../../utils/AppFonts';
import { trigger } from "react-native-haptic-feedback";
import { useIsFocused } from '@react-navigation/native';
import { setCameraOpen, watchSdkEmitter } from '../native';
import { AppUtils } from '../../utils/AppUtils';
import { request, PERMISSIONS, RESULTS } from 'react-native-permissions';
import Toast from 'react-native-toast-message';


const CameraModal = ({ onCrossPress }) => {
    const [hasPermission, setHasPermission] = useState(false);
    const [photoUri, setPhotoUri] = useState(null);
    const [isFront, setIsFront] = useState(true)
    const devices = useCameraDevices();
    const device = isFront ? devices[1] : devices[0];
    const cameraRef = useRef(null);
    const isFocused = useIsFocused()

    useEffect(() => {
        if (isFocused) {
            setCameraOpen()
                .then((i) => {
                    console.log('open the camera', i);
                })
                .catch((error) => {
                    console.log("can't start camera listener");
                });

            // Add the listener when modal is focused
            const takePicListener = watchSdkEmitter.addListener('takePic', (data) => {
                console.log('Take pic listener ====>', data);
                takePicture()
            });
            const cloaseCamerListner = watchSdkEmitter.addListener('closeCamera', () => {
                console.log('close camer listener ====>',);
                onCrossPress()
            });

            // Cleanup the listener when modal is no longer focused
            return () => {
                takePicListener.remove();
                cloaseCamerListner.remove();
                console.log('takePic listener removed');
            };
        }
    }, [isFocused]);

    useEffect(() => {
        const requestPermission = async () => {
            const cameraPermission = await Camera.requestCameraPermission();
            setHasPermission(cameraPermission === 'authorized' || cameraPermission === 'granted');
        };
        requestPermission();
    }, []);

    const takePicture = async () => {
        console.log('inside take picture')
        if (cameraRef.current) {
            try {
                const photo = await cameraRef.current.takePhoto({
                    qualityPrioritization: 'quality',
                });

                console.log('Captured Photo:', photo);
                setPhotoUri(photo.path); // Store the local file path
                const options = {
                    enableVibrateFallback: true,
                    ignoreAndroidSystemSettings: false,
                };

                // Trigger haptic feedback
                trigger("impactLight", options);

                // Now save this photo to the gallery
                await saveImageToGallery(photo.path);
            } catch (error) {
                console.log('Error capturing photo: ', error);
            }
        }
    };

    const saveImageToGallery = async (imagePath) => {
        try {
            // Save the image to the camera roll
            const savedUri = await CameraRoll.save(imagePath, { type: 'photo' });
            AppUtils.showToast('Image saved to gallery')
            console.log('Image saved to gallery:', savedUri);
        } catch (error) {
            console.error('Error saving image to gallery:', error);
        }
    };

    if (!hasPermission) {
        return <Text>No permission to access the camera.</Text>;
    }

    if (!device) {
        return <Text>Loading camera...</Text>;
    }

    return (
        <Modal transparent={true} visible={true}>
            <View
                style={{
                    flex: 1,
                    // justifyContent: 'center',
                    alignItems: 'center',
                    backgroundColor: 'rgba(0, 0, 0, 1)',
                }}
            >
                <Pressable onPress={onCrossPress} style={{ position: 'absolute', zIndex: 999, top: wp(5), right: wp(5), }} hitSlop={20} >
                    <Image source={AppImages.close} style={{ height: wp(5), width: wp(5), resizeMode: 'contain', tintColor: AppColors.white }} />
                </Pressable>
                <Pressable onPress={() => setIsFront(!isFront)} style={{ position: 'absolute', zIndex: 999, top: wp(15), right: wp(5), }} hitSlop={20} >
                    <Image source={AppImages.flip} style={{ height: wp(7), width: wp(7), resizeMode: 'contain', tintColor: AppColors.white }} />
                </Pressable>
                <View
                    style={{
                        height: hp(100),
                        width: wp(100)
                    }}
                >
                    <Camera
                        audio={true}
                        ref={cameraRef}
                        enableZoomGesture={true}
                        photo={true}
                        style={{
                            width: '100%',
                            height: '100%',
                            borderRadius: 20,
                            overflow: 'hidden',
                        }}
                        device={device != null && device}
                        isActive={true}
                    />
                </View>
                <TouchableOpacity style={styles.button} onPress={() => {
                    Vibration.vibrate([500, 300, 200, 100, 500]);
                    takePicture()
                }}>
                    <Image source={AppImages.click} style={styles.click} />
                </TouchableOpacity>
            </View>
            <Toast />
        </Modal>
    );
};

export default CameraModal;

const styles = StyleSheet.create({
    button: {
        // backgroundColor: '#FDE5004D',
        // borderColor: AppColors.primary_light,
        // borderWidth: 3,
        // alignSelf: 'center',
        // borderRadius: 50,
        // alignItems: 'center',
        // justifyContent: 'center',
        position: 'absolute', bottom: hp(8),
    },

    buttonText: {
        fontSize: RFValue(16),
        color: '#DBE7E8',
        textAlign: 'center',
        fontFamily: AppFonts.SemiBold_ws,
        fontWeight: '400',
    },
    click: {
        height: wp(15),
        width: wp(15),
        resizeMode: 'contain'
    }
})