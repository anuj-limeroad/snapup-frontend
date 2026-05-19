import React, { useEffect, useRef, useState } from 'react';
import {
  View,
  StyleSheet,
  Animated,
  Easing,
  Image,
  ImageBackground,
  Dimensions,
  Text,
  Pressable,
} from 'react-native';
import { AppImages } from '../utils/AppImages';
import { wp } from '../utils/dimension';
import { RFValue } from 'react-native-responsive-fontsize';
import { AppColors } from '../utils/AppColors';
import { AppFonts } from '../utils/AppFonts';
import { enableBluetooth, enableStepAutoUpdate, selectBleDevice, watchSdkEmitter } from './native';
import { useDispatch, useSelector } from 'react-redux';
import { setDeviceAddress } from '../redux/Reducers/userData';
import { useNavigation } from '@react-navigation/native';
import { setConnected_device } from '../redux/Reducers/tempData';
import WatchConnectionStatusModal from './Modals/WatchConnectionStatusModal';

// Get screen dimensions
const { width, height } = Dimensions.get('window');
// Utility functions for responsive dimensions Code Start
const responsiveWidth = percentage => Math.round((percentage * width) / 100);
const responsiveHeight = percentage => Math.round((percentage * height) / 100);

const SmoothInfiniteEaseInOutBackAnimation = props => {
  const { connected_device, isConnected } = useSelector(state => state?.tempData);
  const navigation = useNavigation();
  const scale = useRef(new Animated.Value(1)).current;
  const [slectedAddress, setSlectedAddress] = useState({
    deviceAddress: '',
    status: '',
  });
  const dispatch = useDispatch();
  const [alreadyConnectedVis, setAlreadyConnectedVis] = useState(false)

  const circleRadius = wp(37.5);

  const calculateDevicePosition = (index, totalDevices, radius) => {
    const angle = (2 * Math.PI * index) / totalDevices; // Calculate angle for each device
    const x = radius * Math.cos(angle); // Calculate x position
    const y = radius * Math.sin(angle); // Calculate y position
    return { x, y };
  };

  // Initial scale value
  useEffect(() => {
    // Define the animation
    const animation = Animated.loop(
      Animated.sequence([
        Animated.timing(scale, {
          toValue: 1.5, // Scale value to animate to
          duration: 2000, // Duration to expand
          easing: Easing.back(2), // Ease-in-out back effect
          useNativeDriver: true, // Use native driver for smooth performance
        }),
        Animated.timing(scale, {
          toValue: 1, // Scale value to animate back to
          duration: 2000, // Duration to contract
          easing: Easing.back(2), // Ease-in-out back effect
          useNativeDriver: true, // Use native driver for smooth performance
        }),
      ]),
    );
    // Start the animation
    animation.start();
    // Clean up the animation on unmount
    return () => animation.stop();
  }, [scale]);

  const animatedStyle = {
    transform: [{ scale }],
  };

  //connect device
  const onSelectDevice = async deviceAddress => {
    dispatch(setConnected_device({ deviceAddress: deviceAddress, status: '' }));
    setTimeout(async () => {
      try {
        await selectBleDevice(deviceAddress)
          .then(() => {
            // if(JSON.stringify(deviceAddress).length>0){

            // }
            dispatch(setDeviceAddress(deviceAddress));
            setSlectedAddress({ ...slectedAddress, status: 'connected' });
            enableBluetooth()
          })
          .catch(() => {
            dispatch(setConnected_device({ deviceAddress: '', status: '' }));
            // dispatch(setDeviceAddress(''));
            setSlectedAddress({ deviceAddress: '', status: 'connecting' });
          });
        setLoading(false);
      } catch (err) {
        dispatch(setConnected_device({ deviceAddress: '', status: '' }));
        setSlectedAddress({ deviceAddress: '', status: 'connecting' });
        // dispatch(setDeviceAddress(''));
      }
    }, 400);
  };

  return (
    <View style={styles.container}>
      <ImageBackground
        // source={require('./scanningcircle.png')}
        source={AppImages.search_device}
        resizeMode="cover"
        style={styles.Bgimage}>
        {/* <Image source={AppImages.logo} /> */}

        <Animated.Image
          source={require('./eclipse.png')}
          style={[styles.image, animatedStyle]}
          resizeMode="cover"
        />

        {(props?.devicesList ?? [])?.map((device, index) => {
          const { x, y } = calculateDevicePosition(
            index,
            props?.devicesList?.length,
            circleRadius - wp(10),
          ); // Calculate position
          return (
            <Pressable
              onPress={() => {
                if(isConnected){
                  setAlreadyConnectedVis(true)
                  return
                }
                setSlectedAddress({
                  deviceAddress: device?.[0],
                  status: 'connecting',
                });
                onSelectDevice(device?.[0]);
              }}
              style={[
                styles.deviceOuter,
                {
                  transform: [{ translateX: x }, { translateY: y }],
                },
              ]}>
              <Image
                key={device.id}
                source={AppImages.logo}
                style={[styles.deviceIcon]}
              />
              <Text style={styles.deviceName}>
                {device?.[1] ?? ''}
              </Text>
              {/* {(connected_device?.deviceAddress?.trim()?.length>0 && (slectedAddress?.status == 'connected'|| slectedAddress?.status == 'connecting')) &&  <Text style={[styles.deviceStatus,{color:slectedAddress?.status == 'connected'?'green':AppColors.primary_dark}]}>
                {connected_device?.deviceAddress == device?.[0] &&
                slectedAddress?.status == 'connected'
                  ? 'Connected'
                  : 'Connecting'}
              </Text>} */}
            </Pressable>
          );
        })}
      </ImageBackground>
     {alreadyConnectedVis && <WatchConnectionStatusModal
     onPressOkay={()=>setAlreadyConnectedVis(false)}
     />}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    // flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: responsiveWidth(50), // Dynamic border radius
  },
  Bgimage: {
    width: wp(75), // Responsive width
    height: wp(75), // Responsive height to maintain aspect ratio
    justifyContent: 'center',
    alignItems: 'center',
  },
  image: {
    width: '100%', // Responsive width within the parent container
    height: '100%', // Responsive height within the parent container
  },
  deviceIcon: {
    width: wp(10), // Set width of each device icon
    height: wp(10), // Set height of each device icon
    borderRadius: wp(5), // Half of width to make icons circular
    resizeMode: 'contain',
  },
  deviceName: {
    fontSize: RFValue(5.5),
    color: AppColors.white,
    fontFamily: AppFonts.Medium_un,
  },
  deviceStatus: {
    fontSize: RFValue(5.5),
    color: AppColors.white,
    fontFamily: AppFonts.Medium_un,
  },
  deviceOuter: {
    position: 'absolute',
    alignItems: 'center',
  },
});
export default SmoothInfiniteEaseInOutBackAnimation;
