import React, { useState, useEffect, useRef } from 'react';
import { View, Button, Text, Image } from 'react-native';
import { Camera, useCameraDevices } from 'react-native-vision-camera';
import {CameraRoll} from '@react-native-camera-roll/camera-roll';
import { AppColors } from '../utils/AppColors';

const CameraScreen = () => {
  const [hasPermission, setHasPermission] = useState(false);
  const [photoUri, setPhotoUri] = useState(null);
  const devices = useCameraDevices();
  const device = devices[1];
  const cameraRef = useRef(null);

  useEffect(() => {
    const requestPermission = async () => {
      const cameraPermission = await Camera.requestCameraPermission();
      setHasPermission(cameraPermission === 'authorized' || cameraPermission === 'granted');
    };

    requestPermission();
  }, []);

  const takePicture = async () => {
    if (cameraRef.current) {
      try {
        const photo = await cameraRef.current.takePhoto({
          qualityPrioritization: 'quality',
        });

        console.log('Captured Photo:', photo);
        setPhotoUri(photo.path); // Store the local file path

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
    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center',backgroundColor:AppColors.primary_dark }}>


      <Camera
        audio={true}
        ref={cameraRef}
        enableZoomGesture={true}
        photo={true}
        style={{ width: 300, height: 250 }}
        device={device != null && device}
        isActive={true}
      />

      <Button title="Take Picture" onPress={takePicture} />
      {photoUri && (
        <View style={{ marginTop: 20 }}>
          <Text>Photo URI: {photoUri}</Text>
          <Image source={{ uri: photoUri }} style={{ width: 200, height: 200 }} />
        </View>
      )}
    </View>
  );
};

export default CameraScreen;
