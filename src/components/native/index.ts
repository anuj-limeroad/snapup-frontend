// DO NOT MODIFY THIS FILE
// This file contains the native-bindings from java to react-native.
// It is used to communicate with the native android code.
import { NativeEventEmitter, NativeModules } from 'react-native';

export const watchSdk = NativeModules.SmartWatchModule;
export const watchSdkEmitter = new NativeEventEmitter(watchSdk);
export const initWatchSdk = watchSdk.init;
export const selectBleDevice = watchSdk.onSelectDevice;
export const listenToDeviceScans = watchSdk.scanListener;
export const onStartConnect = watchSdk.onStartConnect;
export const enableStepAutoUpdate = watchSdk.enableStepAutoUpdate;
export const getBluetoothStatusOnOff = watchSdk.getBluetoothStatusOnOff;
export const disconnectDevice = watchSdk.disconnect;
export const setDndSettings = watchSdk.setDndData;
export const syncDeviceTime = watchSdk.syncTime;
export const wearHand = watchSdk.setWearHand;
export const setProfile = watchSdk.setProfilData;
export const setSleepMonitring = watchSdk.setSleepMonitring;
export const setHeartAuto = watchSdk.setHeartRateAuto;
export const getDeviceBattery = watchSdk.getBattery;
export const setHourFormat = watchSdk.setHourFormat;
export const setVibrationEnable = watchSdk.setVibrationEnable;
export const setLanguage = watchSdk.setLanguage;
export const setRaiseBrighten = watchSdk.setRaiseBrighten;
export const restoreFactory = watchSdk.restoreFactory;
export const setCameraOpen = watchSdk.setCameraOpen;
export const setCloseCamera = watchSdk.setCloseCamera;
export const setAlarmClock = watchSdk.setAlarmClock;
export const requestAlarmClock = watchSdk.requestAlarmClock;
export const setSedentaryRemind = watchSdk.setSedentaryRemind;
export const setNotifications = watchSdk.setNotifications;
export const enableBluetooth = watchSdk.enableBluetooth;
export const syncTodayHistory = watchSdk.syncTodayHistory;
export const syncAllHistory = watchSdk.syncAllHistory;
export const setHrTestEnable = watchSdk.setHrTestEnable;
export const setBOTestEnable = watchSdk.setBOTestEnable;
export const setBPTestEnable = watchSdk.setBPTestEnable;
export const setDrinkWaterReminder = watchSdk.setDrinkWaterReminder;
export const pushDial = watchSdk.pushDial;
export const isDeviceConnected = watchSdk.isDeviceConnected;
export const connectBT = watchSdk.connectBT;
export const connectBTRetry = watchSdk.connectBTRetry;
export const findBand = watchSdk.findBand;
export const forceSpeaker = watchSdk.forceSpeaker;
export const resetAudioRoute = watchSdk.resetAudioRoute;




