package com.snapups.smartwatch;

import static android.util.Log.*;

import android.Manifest;
import android.bluetooth.BluetoothAdapter;
import android.bluetooth.BluetoothDevice;
import android.bluetooth.BluetoothProfile;
import android.content.Context;
import android.media.AudioManager;
import android.os.Build;
import android.text.TextUtils;
import android.util.Base64;
import android.util.Log;
//****new added
import android.content.res.AssetManager;
import com.lhzl.blelib.BleDeviceConfig;
import android.widget.ArrayAdapter;
import android.widget.LinearLayout;
import android.view.View;
import android.content.res.Resources;
import com.facebook.react.bridge.Callback;
import com.facebook.react.bridge.ReactContextBaseJavaModule;
import java.io.InputStream;
import java.io.ByteArrayOutputStream;
import java.nio.ByteBuffer;
//******
import androidx.annotation.NonNull;
import androidx.core.app.NotificationManagerCompat;
import com.facebook.react.bridge.Promise;
import com.facebook.react.bridge.ReadableArray;
import com.facebook.react.bridge.ReadableMap;
import com.facebook.react.bridge.ReactApplicationContext;
import com.facebook.react.bridge.ReactMethod;
import com.facebook.react.bridge.WritableArray;
import com.facebook.react.bridge.WritableMap;
import com.facebook.react.bridge.WritableNativeArray;
import com.facebook.react.bridge.WritableNativeMap;
import com.facebook.react.modules.core.DeviceEventManagerModule;
import com.lhzl.blelib.bean.DrinkWaterBean;
import com.lhzl.blelib.ota.OTAUtils;
import com.snapups.R;
import com.snapups.smartwatch.AsyncStorage;
import com.snapups.MainApplication;

import android.content.pm.PackageManager;

import androidx.core.app.ActivityCompat;
import androidx.core.content.ContextCompat;

import com.lhzl.blelib.BleManager;
import com.lhzl.blelib.WriteCommandToBle;
import com.lhzl.blelib.bean.AlarmClockBean;
import com.lhzl.blelib.bean.BloodOxygenBean;
import com.lhzl.blelib.bean.BloodPressureBean;
import com.lhzl.blelib.bean.DayStepBean;
import com.lhzl.blelib.bean.HeartRateBean;
import com.lhzl.blelib.bean.SleepInfoBean;
import com.lhzl.blelib.bean.TemperatureBean;
import com.lhzl.blelib.bledata.BleDataProcessing;
import com.lhzl.blelib.data.BleDevice;
import com.lhzl.blelib.exception.BleException;
import com.lhzl.blelib.listener.BleScanListener;
import com.lhzl.blelib.listener.ConnectStateListener;
//import com.lhzl.blelib.listener.DialSizeChangeListener;
import com.lhzl.blelib.listener.OnAlarmClockChangeListener;
import com.lhzl.blelib.listener.OnBindDeviceListener;
import com.lhzl.blelib.listener.OnDataChangeListener;
import com.lhzl.blelib.listener.OnFindPhoneListener;
import com.lhzl.blelib.listener.OnMeasureExitListener;
import com.lhzl.blelib.listener.OnMusicControlListener;
import com.lhzl.blelib.listener.OnReadBatteryListener;
import com.lhzl.blelib.listener.OnRemoteCameraListener;
import com.lhzl.blelib.listener.OnSettingInfoChangeListener;
import com.lhzl.blelib.listener.OnSettingResultListener;
import com.lhzl.blelib.listener.SyncStateListener;
import com.lhzl.blelib.scan.BleScanConfig;
import com.lhzl.blelib.service.NPNotificationService;
import com.lhzl.blelib.util.NotificationMsgUtil;
import com.lhzl.blelib.bean.CustomizeWatchFaceBean;

import java.time.Instant;
import java.util.ArrayList;
import java.util.Collections;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.Objects;
import java.util.Set;
import java.util.Timer;
import java.util.TimerTask;

import java.io.File;
import java.io.FileInputStream;
import java.io.IOException;

public class SmartWatchModule
		extends ReactContextBaseJavaModule
		implements OnDataChangeListener, OnReadBatteryListener, OnBindDeviceListener,
		OnRemoteCameraListener, OnSettingResultListener, OnMusicControlListener, OnMeasureExitListener,
		// DialSizeChangeListener,
		OnFindPhoneListener, OnAlarmClockChangeListener, OnSettingInfoChangeListener,
		SyncStateListener, ConnectStateListener {
	private static final String TAG = "SmartWatchModule";
	MainApplication instance = MainApplication.getApplication();
	Map<String, BleDevice> bleMap = new HashMap<>();
	ReactApplicationContext reactContext;
	private int listenerCount = 0;
	private String connectedBleDeviceAddress;
	AsyncStorage asyncStorage;

	String[] deviceLanguageArr;
	ArrayAdapter<String> languageSpAdapter;
	LinearLayout settingLl;

	boolean isConnecting = false;
	boolean isConnected = false;

	boolean isScanning = false;
	boolean isScanned = false;

	public SmartWatchModule(ReactApplicationContext reactContext) {
		super(reactContext);
		this.bleMap = new HashMap<>();
		this.reactContext = reactContext;
		this.asyncStorage = new AsyncStorage(reactContext);
	}

	@ReactMethod
	public void addListener(String eventName) {
		if (listenerCount == 0) {
			// Set up any upstream listeners or background tasks as necessary
		}

		listenerCount += 1;
	}

	@ReactMethod
	public void setDndData(boolean enable, int startHour, int startMin, int endHour, int endMin, Promise promise) {
		WriteCommandToBle.setDNDSetting(enable, startHour, startMin, endHour, endMin);
		promise.resolve("DND setting applied");
	}

	@ReactMethod
	public void setWearHand(boolean isLeft, Promise promise) {
		WriteCommandToBle.setWearHand(isLeft);
		promise.resolve("wear hand setting applied");
	}

	@ReactMethod
	public void syncTime(Promise promise) {
		WriteCommandToBle.setDeviceTime();
		promise.resolve("Time has updated");
	}

	@ReactMethod
	public void syncTodayHistory(Promise promise) {
		WriteCommandToBle.syncTodayHistory();
		promise.resolve("========>sync watch is syncTodayHistory updated");
	}

	@ReactMethod
	public void syncAllHistory(Promise promise) {
		WriteCommandToBle.syncAllHistory();
		promise.resolve("========>sync watch is syncAllHistory updated");
	}

	@ReactMethod
	public void setProfilData(int gender, int age, int height, int weight, Promise promise) {
		WriteCommandToBle.setProfile(gender, age, height, weight);
		promise.resolve("Profile has updated");
	}

	@ReactMethod
	public void setSleepMonitring(boolean enable, int startHour, int startMin, int endHour, int endMin,
			Promise promise) {
		WriteCommandToBle.setSleepMonitor(enable, startHour, startMin, endHour, endMin);
		promise.resolve("Seleep moniter enabled-=-");
	}

	@ReactMethod
	public void setHeartRateAuto(boolean enable, boolean assistSleep, int startHour, int startMin, int endHour,
			int endMin, int cycle, Promise promise) {
		WriteCommandToBle.setHeartAuto(enable, assistSleep, startHour, startMin, endHour, endMin, cycle);
		promise.resolve("Auto heart rate enabled-=-");
	}

	/// this need to chekckkkkkk*************
	@ReactMethod
	public void getBattery(Promise promise) {
		WriteCommandToBle.getDeviceBattery();
		promise.resolve("getting batter-=-");
	}

	@ReactMethod
	public void setHourFormat(boolean is24, Promise promise) {
		WriteCommandToBle.setHourUnit(is24);
		promise.resolve("setting hour format-=-");
	}

	@ReactMethod
	public void setVibrationEnable(boolean enable, Promise promise) {
		WriteCommandToBle.setVibrationEnable(enable);
		promise.resolve("setting vibration enable/disable-=-");
	}

	@ReactMethod
	public void setLanguage(int lngcode, Promise promise) {
		WriteCommandToBle.setLanguage(lngcode);
		promise.resolve("changed language-=-");
	}

	@ReactMethod
	public void setRaiseBrighten(boolean enable, int startHour, int startMin, int endHour, int endMin,
			Promise promise) {
		WriteCommandToBle.setRaiseBrighten(enable, startHour, startMin, endHour, endMin);
		promise.resolve("raise to brighten set-=-");
	}

	@ReactMethod
	public void setDrinkWaterReminder(int lunchBreak, int switchCtr, int time,
			int startTime, int endTime, int repeat,
			Promise promise) {
		try {
			DrinkWaterBean drinkWaterBean = new DrinkWaterBean(lunchBreak, switchCtr, time, startTime, endTime, repeat);
			WriteCommandToBle.sendDrinkWater(drinkWaterBean);
			promise.resolve("Drink water reminder set successfully.");
		} catch (Exception e) {
			promise.reject("ERROR", "Failed to set drink water reminder: " + e.getMessage());
		}
	}

	@ReactMethod
	public void restoreFactory(Promise promise) {
		WriteCommandToBle.restoreFactory();
		promise.resolve("reset watch========");
	}

	@ReactMethod
	public void setSedentaryRemind(boolean enable, boolean isLunchBreakEnable, int step, int sedentaryTime,
			int startTime, int endTime, int repeat, Promise promise) {
		WriteCommandToBle.setSedentaryRemind(enable, isLunchBreakEnable, step, sedentaryTime, startTime, endTime,
				repeat);
		promise.resolve("reset watch========");
	}

	@ReactMethod
	public void setCameraOpen(Promise promise) {
		WriteCommandToBle.setCameraOpen(true);
		promise.resolve("Camera opened========");
	}

	@ReactMethod
	public void setHrTestEnable(Boolean isEnabled, Promise promise) {
		WriteCommandToBle.setHrTestEnable(isEnabled);
		promise.resolve("setHrTest Enabeled opened========");
	}

	@ReactMethod
	public void setBOTestEnable(Boolean isEnabled, Promise promise) {
		WriteCommandToBle.setBOTestEnable(isEnabled);
		promise.resolve("setHrTest Enabeled opened========");
	}

	@ReactMethod
	public void setBPTestEnable(Boolean isEnabled, Promise promise) {
		WriteCommandToBle.setBPTestEnable(isEnabled);
		promise.resolve("setHrTest Enabeled opened========");
	}

	@ReactMethod
	public void setWatchFace(String faceCode, Promise promise) {

		WriteCommandToBle.setWatchFace(faceCode);
		promise.resolve("face code========");
	}

	@ReactMethod
	public void setAppPush(boolean isPush, Promise promise) {

		BleManager.getInstance().setAppPush(true);
		promise.resolve("app push========");
	}

	// Method to receive file path and process the file
	@ReactMethod
	public void getFilePath(Callback callback) {
		try {
			// Get the path to the app's document directory
			String documentDirectoryPath = getReactApplicationContext().getFilesDir().getAbsolutePath();

			// Example file name in document directory
			String filePath = documentDirectoryPath + "/00000001000000A5.bin";

			// Send the file path to JavaScript
			callback.invoke(filePath);
		} catch (Exception e) {
			e.printStackTrace();
			// callback.invoke(null); // Return null if an error occurs
		}
	}

	// @ReactMethod
	// public void pushDial(String fileData,Promise promise) {
	// AssetManager assetManager = getReactApplicationContext().getAssets();
	// Log.d(TAG, "======:>> AssetManager: " + fileData);
	// InputStream input = null;
	// try {
	// // Open the file from assets
	// // input = assetManager.open(fileData);
	// // Log.d(TAG, "======:>>> Attempting to open asset file 00000001000002C4.bin:
	// " + input);

	// // int size = input.available();
	// // Log.d(TAG, "======:>>> File size: " + size + " bytes");
	// // byte[] buffer = new byte[size];
	// // input.read(buffer);
	// // input.close();

	// // // Log buffer details
	// // Log.d(TAG, "======:>>> Buffer length: " + buffer.length);

	// byte[] fileBuffer = Base64.decode(fileData, Base64.DEFAULT);

	// ByteBuffer byteBuffer = ByteBuffer.wrap(fileBuffer);
	// // Pass the raw byte buffer to pushDial
	// WriteCommandToBle.pushDial(byteBuffer , new OTAUtils.Callback() {
	// @Override
	// public void progress(int progress) {
	// // Log progress
	// Log.d(TAG, "push_dial progress: " + progress + "%");
	// }

	// @Override
	// public void OTAFinish() {
	// // Log completion
	// Log.d(TAG, "push_dial finished successfully");
	// promise.resolve("Dial push completed successfully");
	// }

	// @Override
	// public void OTAError() {
	// // Log error
	// Log.e(TAG, "push_dial error occurred during BLE communication");
	// promise.reject("ERROR", "Error occurred during dial push");
	// }
	// });

	// } catch (Exception e) {
	// // Log unexpected exceptions
	// Log.e(TAG, "Unexpected error: " + e.getMessage());
	// promise.reject("ERROR", "Unexpected error: " + e.getMessage());
	// }
	// }

	// ****************************************this function is woriking
	// fine************************************
	@ReactMethod
	public void pushDial(String filePath, Promise promise) {
		try {
			// Read the binary file into a byte array
			byte[] fileBuffer = Base64.decode(filePath, Base64.DEFAULT);
			WriteCommandToBle.pushDial(fileBuffer, new OTAUtils.Callback() {
				@Override
				public void progress(int progress) {
					Log.d(TAG, "push_dial progress: " + progress + "%");
					reactContext.getJSModule(DeviceEventManagerModule.RCTDeviceEventEmitter.class)
							.emit("push_dial_progress", progress);
				}

				@Override
				public void OTAFinish() {
					Log.d(TAG, "push_dial finished successfully");
					promise.resolve("Dial push completed successfully");
					reactContext.getJSModule(DeviceEventManagerModule.RCTDeviceEventEmitter.class)
							.emit("push_dial_finish", true);
				}

				@Override
				public void OTAError() {
					Log.e(TAG, "push_dial error occurred during BLE communication");
					promise.reject("ERROR", "Error occurred during dial push");
					reactContext.getJSModule(DeviceEventManagerModule.RCTDeviceEventEmitter.class)
							.emit("push_dial_error", true);
				}
			});

		} catch (Exception e) {
			promise.reject("ERROR", "Unexpected error: " + e.getMessage());
		}
	}

	// @ReactMethod
	// public void pushDial(String fileName, Promise promise) {
	// AssetManager assetManager = getReactApplicationContext().getAssets();
	// try {
	// // Open the file from the assets folder
	// InputStream inputStream = assetManager.open(fileName);
	// int size = inputStream.available();
	// byte[] fileBuffer = new byte[size];
	// inputStream.read(fileBuffer);
	// inputStream.close();

	// // Call the SDK function
	// WriteCommandToBle.pushDial(fileBuffer, new OTAUtils.Callback() {
	// @Override
	// public void progress(int progress) {
	// Log.d(TAG, "pushDial progress: " + progress + "%");
	// }

	// @Override
	// public void OTAFinish() {
	// Log.d(TAG, "pushDial finished successfully");
	// promise.resolve("Dial push completed successfully");
	// }

	// @Override
	// public void OTAError() {
	// Log.e(TAG, "pushDial encountered an error");
	// promise.reject("ERROR", "Dial push failed");
	// }
	// });
	// } catch (IOException e) {
	// Log.e(TAG, "Error reading file: " + e.getMessage());
	// promise.reject("ERROR", "Error reading file: " + e.getMessage());
	// } catch (Exception e) {
	// Log.e(TAG, "Unexpected error: " + e.getMessage());
	// promise.reject("ERROR", "Unexpected error: " + e.getMessage());
	// }
	// }
	/**
	 * @param watchFaceData
	 * @param promise
	 */
	@ReactMethod
	public void setCustomWatchFace(ReadableMap watchFaceData, Promise promise) {
		try {
			// Create an instance of CustomizeWatchFaceBean
			CustomizeWatchFaceBean watchFaceBean = new CustomizeWatchFaceBean();
			// Extract parameters from ReadableMap and set them in the bean
			watchFaceBean.setFaceCode(String.valueOf(watchFaceData.getInt("faceCode")));
			watchFaceBean.setTimeX(watchFaceData.getInt("timeX"));
			watchFaceBean.setTimeY(watchFaceData.getInt("timeY"));
			watchFaceBean.setColor(watchFaceData.getInt("color"));
			watchFaceBean.setAboveTime(watchFaceData.getInt("aboveTime"));
			watchFaceBean.setBelowTime(watchFaceData.getInt("belowTime"));
			watchFaceBean.setBgUpdate(watchFaceData.getInt("bgUpdate"));

			// Call the Java function
			WriteCommandToBle.setCustomWatchFace(watchFaceBean);

			// Resolve the promise
			promise.resolve("Custom watch face set successfully.");
		} catch (Exception e) {
			// Reject the promise in case of an error
			promise.reject("SET_WATCH_FACE_ERROR", "Failed to set custom watch face.", e);
		}
	}

	@ReactMethod
	public void setCloseCamera(Promise promise) {
		WriteCommandToBle.setCameraOpen(false);
		promise.resolve("Camera closed========");
	}

	@ReactMethod
	public void setNotifications(boolean isTelNotify,
			boolean isSmsNotify,
			boolean isWechatNotify, boolean isQQNotify, boolean isFacebookNotify, boolean isTwitterNotify,
			boolean isSkypeNotify, boolean isLineNotify, boolean isWhatsappNotify, boolean isKakaoTalkNotify,
			boolean isInstagramNotify, Promise promise) {
		WriteCommandToBle.setNotify(isTelNotify, isSmsNotify,
				isWechatNotify, isQQNotify, isFacebookNotify, isTwitterNotify, isSkypeNotify, isLineNotify,
				isWhatsappNotify, isKakaoTalkNotify, isInstagramNotify);
		promise.resolve("Notification setting changed========");
	}

	@ReactMethod
	public void enableBluetooth() {
		BleManager.getInstance().enableBle();
		BleManager.getInstance().createBond();

	}

	// @ReactMethod
	// public void setAlarmClock(ReadableMap alarmClockMap, Promise promise) {
	// if (alarmClockMap != null) {
	// int hour = alarmClockMap.getInt("hour");
	// int minute = alarmClockMap.getInt("minute");
	// int repeat = alarmClockMap.getInt("repeat");

	// // Create the AlarmClockBean object
	// AlarmClockBean alarmClock = new AlarmClockBean(hour, minute, repeat);

	// // Call WriteCommandToBle with the created AlarmClockBean object
	// WriteCommandToBle.setAlarmClock(Collections.singletonList(alarmClock));

	// promise.resolve("Alarm clock set successfully");
	// } else {
	// promise.reject("ERROR", "Alarm clock data is missing");
	// }
	// }

	@ReactMethod
	public void setAlarmClock(ReadableArray alarmClockList, Promise promise) {
		if (alarmClockList == null || alarmClockList.size() == 0) {
			promise.reject("ERROR", "Alarm clock list is empty");
			return;
		}

		List<AlarmClockBean> alarms = new ArrayList<>();

		for (int i = 0; i < alarmClockList.size(); i++) {
			ReadableMap alarmClockMap = alarmClockList.getMap(i);
			if (alarmClockMap != null) {
				int hour = alarmClockMap.getInt("hour");
				int minute = alarmClockMap.getInt("minute");
				int repeat = alarmClockMap.getInt("repeat");

				alarms.add(new AlarmClockBean(hour, minute, repeat));
			}
		}

		// Call SDK function with the list of alarms
		WriteCommandToBle.setAlarmClock(alarms);

		promise.resolve("Alarm clocks set successfully");
	}

	public void sendBluetoothStatusToJs() {
		BluetoothAdapter bta = BluetoothAdapter.getDefaultAdapter();
		WritableMap map = new WritableNativeMap();
		map.putBoolean("status", bta.isEnabled());
		reactContext.getJSModule(DeviceEventManagerModule.RCTDeviceEventEmitter.class).emit("bluetoothStatus", map);
	}

	@ReactMethod
	public void getBluetoothStatusOnOff(Promise promise) {
		BluetoothAdapter bta = BluetoothAdapter.getDefaultAdapter();
		promise.resolve(bta.isEnabled());
	}

	@ReactMethod
	public void removeListeners(Integer count) {
		listenerCount -= count;
		if (listenerCount == 0) {
			// Remove upstream listeners, stop unnecessary background tasks
		}
	}

	public static boolean isEnabled(Context context) {
		Set<String> packageNames = NotificationManagerCompat.getEnabledListenerPackages(context);
		return packageNames.contains(context.getPackageName());
	}

	@NonNull
	public String getName() {
		return "SmartWatchModule";
	}

	@ReactMethod
	public void findBand(Promise promise) {
		WriteCommandToBle.findBand();
		promise.resolve("Finding band");
	}

	@ReactMethod
	public void enableStepAutoUpdate(boolean enable, Promise promise) {
		WriteCommandToBle.setStepAutoUpdate(enable);
		promise.resolve("Step auto update " + (enable ? "enabled" : "disabled"));
	}

	@Override
	public void onDayStepChange(DayStepBean day) {
		d(TAG, "onDayStepChange: " + day.getDate() + " " + day.getHourDataList());
	}

	@ReactMethod
	public void onTargetStepChange(int step, Promise promise) {
		WriteCommandToBle.setTargetStep(step);
		promise.resolve("Target step set to " + step);
	}

	@Override
	public void onHRChange(List<HeartRateBean> hearRates) {
		d(TAG, "onHRChange: " + hearRates);
		WritableArray array = new WritableNativeArray();
		hearRates.forEach(hr -> {
			WritableMap map = new WritableNativeMap();
			map.putInt("heartRate", hr.getValue());
			map.putString("time", hr.getTime());
			array.pushMap(map);
		});
		reactContext.getJSModule(DeviceEventManagerModule.RCTDeviceEventEmitter.class).emit("heartRate", array);
	}

	@Override
	public void onBPChange(List<BloodPressureBean> bloodPressures) {
		d(TAG, "onBPChange: " + bloodPressures);
		WritableArray array = new WritableNativeArray();
		bloodPressures.forEach(bp -> {
			WritableMap map = new WritableNativeMap();
			map.putInt("systolic", bp.getBpSystolic());
			map.putInt("diastolic", bp.getBpDiastolic());
			map.putString("time", bp.getTime());
			array.pushMap(map);
		});
		reactContext.getJSModule(DeviceEventManagerModule.RCTDeviceEventEmitter.class).emit("bloodPressure", array);
	}

	@Override
	public void onSleepChange(SleepInfoBean sleepInfo) {
		d(TAG, "onSleepChange: " + sleepInfo);
		WritableMap map = new WritableNativeMap();
		map.putString("date", sleepInfo.getDate());
		map.putInt("startTime", sleepInfo.getStartTime());
		map.putInt("endTime", sleepInfo.getEndTime());
		map.putInt("deepTime", sleepInfo.getDeepTime());
		map.putInt("lightTime", sleepInfo.getLightTime());
		map.putInt("remTime", sleepInfo.getRemTime());

		reactContext.getJSModule(DeviceEventManagerModule.RCTDeviceEventEmitter.class).emit("sleepInfo", map);
	}

	@Override
	public void onRealTimeStepChange(int step, int distance, int calorie) {
		Log.d(TAG, "========>Real time step change");
		d(TAG, "onRealTimeStepChange: " + step + " " + distance + " " + calorie);
		WritableMap map = new WritableNativeMap();
		map.putInt("step", step);
		map.putInt("distance", distance);
		map.putInt("calories", calorie);
		map.putString("time", Instant.now().toString());
		if (this.connectedBleDeviceAddress != null) {
			map.putString("device_id", this.connectedBleDeviceAddress);
		} else {
			map.putString("device_id", "unknown");
		}

		String day = Instant.now().toString().split("T")[0];
		asyncStorage.setItem("steps-" + day, map.toString());

		reactContext.getJSModule(DeviceEventManagerModule.RCTDeviceEventEmitter.class).emit("stepChanged", map);
	}

	@Override
	public void onChange(List<AlarmClockBean> infoList) {
		for (int i = 0; i < infoList.size(); i++) {
			AlarmClockBean alarm = infoList.get(i);
			Log.d(TAG, "========>Alarm " + (i + 1) + ": hour=" + alarm.getHour()
					+ ", minute=" + alarm.getMinute()
					+ ", repeat=" + alarm.getRepeat());
		}

		// Create an array to store alarm clock data
		WritableArray alarmArray = new WritableNativeArray();

		// Convert infoList to a WritableArray
		for (AlarmClockBean alarm : infoList) {
			WritableMap alarmMap = new WritableNativeMap();
			alarmMap.putInt("hour", alarm.getHour());
			alarmMap.putInt("minute", alarm.getMinute());
			alarmMap.putInt("repeat", alarm.getRepeat());
			alarmArray.pushMap(alarmMap);
		}

		// Create a final map to send to the React Native side
		WritableMap resultMap = new WritableNativeMap();
		resultMap.putArray("alarms", alarmArray);
		resultMap.putString("time", Instant.now().toString());

		// Send the event to the React Native side
		reactContext.getJSModule(DeviceEventManagerModule.RCTDeviceEventEmitter.class)
				.emit("alarmClockChanged", resultMap);
	}

	@Override
	public void onReadBattery(final int battery) {
		d(TAG, "onReadBattery : " + battery);
		reactContext.getJSModule(DeviceEventManagerModule.RCTDeviceEventEmitter.class).emit("battery", battery);
	}

	@Override
	public void onTemperatureChange(List<TemperatureBean> temperatures) {
		d(TAG, "onTemperatureChange: " + temperatures);
		WritableArray array = new WritableNativeArray();
		temperatures.forEach(temp -> {
			WritableMap map = new WritableNativeMap();
			map.putDouble("temperature", temp.getValue());
			map.putString("time", temp.getTime());
			array.pushMap(map);
		});
		reactContext.getJSModule(DeviceEventManagerModule.RCTDeviceEventEmitter.class).emit("temperature", array);
	}

	@Override
	public void onBOChange(BloodOxygenBean bloodOxygen) {
		d(TAG, "onBOChange: " + bloodOxygen.getValue() + bloodOxygen.getTime());
		WritableMap map = new WritableNativeMap();
		map.putInt("bloodOxygen", bloodOxygen.getValue());
		map.putString("time", bloodOxygen.getTime());
		reactContext.getJSModule(DeviceEventManagerModule.RCTDeviceEventEmitter.class).emit("bloodOxygen", map);
	}

	private void sendConnectionStatusToJs() {

		WritableMap map = new WritableNativeMap();
		map.putBoolean("isConnecting", isConnecting);
		map.putBoolean("isConnected", isConnected);
		if (isConnected && (connectedBleDeviceAddress == null || connectedBleDeviceAddress.isEmpty())) {
			this.connectedBleDeviceAddress = asyncStorage.getItem("connectedBleDeviceAddress");
		}
		reactContext.getJSModule(DeviceEventManagerModule.RCTDeviceEventEmitter.class).emit("connectionStatus", map);
	}

	private void sendScanStatusToJs() {
		WritableMap map = new WritableNativeMap();
		map.putBoolean("isScanning", isScanning);
		map.putBoolean("isScanned", isScanned);
		reactContext.getJSModule(DeviceEventManagerModule.RCTDeviceEventEmitter.class).emit("scanStatus", map);
	}

	private void sendBleMapToJs() {
		Log.d(TAG, "========>BLE Map content: " + bleMap.toString());
		WritableArray array = new WritableNativeArray();
		bleMap.forEach((key, value) -> {
			WritableArray item = new WritableNativeArray();
			item.pushString(key);
			item.pushString(value.getName());
			array.pushArray(item);
		});
		reactContext.getJSModule(DeviceEventManagerModule.RCTDeviceEventEmitter.class).emit("bleDevices", array);
	}

	@ReactMethod
	public void getScannedDevices(Promise promise) {
		promise.resolve(bleMap);
	}

	@ReactMethod
	public void init(Promise promise) {

		try {
			BleManager.init(instance);
			d(TAG, "Notification: " + isEnabled(instance)
					+ NotificationMsgUtil.isServiceExisted(instance, NPNotificationService.class));
			if (!isEnabled(instance)) {
				NotificationMsgUtil.goToSettingNotificationAccess(instance);
			}

			List<String> list = new ArrayList<>();
			list.add(Manifest.permission.ACCESS_FINE_LOCATION);
			if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.S) {
				list.add(Manifest.permission.BLUETOOTH_SCAN);
				list.add(Manifest.permission.BLUETOOTH_CONNECT);
			}

			String[] permissions = new String[list.size()];
			list.toArray(permissions);
			for (String permission : permissions) {
				if (ContextCompat.checkSelfPermission(instance, permission) != PackageManager.PERMISSION_GRANTED) {
					ActivityCompat.requestPermissions(Objects.requireNonNull(getCurrentActivity()), permissions, 1);
					break;
				}
			}

			BleManager.getInstance().autoStart();
			BleManager.getInstance().setAutoReconnect(true);
			BleManager.setLog(true);
			if (BleManager.getInstance().isConnect()) {
				onConnectSuccess();

			}

			promise.resolve("SmartWatchModule initialized");

			BleDataProcessing.getInstance().setOnBindDeviceListener(this);
			BleDataProcessing.getInstance().setOnReadBatteryListener(this);
			BleDataProcessing.getInstance().setOnSettingResultListener(this);
			BleDataProcessing.getInstance().setOnRemoteCameraListener(this);
			BleDataProcessing.getInstance().setOnDataChangeListener(this);
			BleDataProcessing.getInstance().setSyncStateListener(this);
			BleDataProcessing.getInstance().setOnFindPhoneListener(this);
			BleDataProcessing.getInstance().setOnAlarmClockChangeListener(this);
			BleDataProcessing.getInstance().setOnSettingInfoChangeListener(this);
			BleDataProcessing.getInstance().setOnMusicControlListener(this);
			BleDataProcessing.getInstance().setOnMeasureExitListener(this);

		} catch (Exception e) {
			promise.reject("INIT_ERROR", e.getMessage());
		}
	}

	@ReactMethod
	public void forceSpeaker(Promise promise) {
		try {
			AudioManager audioManager = (AudioManager) getReactApplicationContext()
					.getSystemService(Context.AUDIO_SERVICE);
			if (audioManager != null) {
				audioManager.setMode(AudioManager.MODE_IN_COMMUNICATION);
				audioManager.stopBluetoothSco();
				audioManager.setBluetoothScoOn(false);
				audioManager.setSpeakerphoneOn(true);
				promise.resolve("forceSpeaker if");
			}
			promise.resolve("forceSpeaker outer");
		} catch (Exception e) {
			promise.reject("Error resetAudioRoute" + e.getMessage());
		}
	}

	@ReactMethod
	public void resetAudioRoute(Promise promise) {
		try {
			AudioManager audioManager = (AudioManager) getReactApplicationContext()
					.getSystemService(Context.AUDIO_SERVICE);
			if (audioManager != null) {
				audioManager.setSpeakerphoneOn(false);
				audioManager.setMode(AudioManager.MODE_NORMAL);
				promise.resolve("audio route set to normal");
			}

		} catch (Exception e) {
			promise.reject("Error resetAudioRoute" + e.getMessage());
		}
	}

	@Override
	public void onFindPhone() {
		Log.d(TAG, "========>find band");
		reactContext.getJSModule(DeviceEventManagerModule.RCTDeviceEventEmitter.class).emit("onFindPhone", true);
	}

	@Override
	public void onFindPhoneEnd() {
		Log.d(TAG, "========>find band end");
		reactContext.getJSModule(DeviceEventManagerModule.RCTDeviceEventEmitter.class).emit("onFindPhoneEnd", true);
	}

	private void scanDevices() {
		BleManager.getInstance().scan(new BleScanListener() {
			public void onScanStarted(boolean success) {
				isScanning = true;
				isScanned = false;
				// Log.w(TAG, "onScanStarted");
			}

			public void onScanning(BleDevice bleDevice) {
				isScanning = true;
				isScanned = false;
				w(TAG, "onScanning");
			}

			public void onScanFinished() {
				isScanning = false;
				isScanned = true;
				w(TAG, "onScanFinished");
			}

			public void onLeScan(BleDevice bleDevice) {
				String deviceAddress = bleDevice.getDevice().getAddress();
				if (!TextUtils.isEmpty(bleDevice.getName()) && !bleMap.containsKey(deviceAddress)) {
					bleMap.put(deviceAddress, bleDevice);
					sendBleMapToJs();
					w(TAG, "onLeScan: " + bleDevice.getName());
				}
			}
		});
	}

	@ReactMethod
	public void scanListener(Promise promise) {
		// bleMap.clear();
		sendBleMapToJs();
		scanDevices();
		sendBluetoothStatusToJs();
	}

	@ReactMethod
	public void requestAlarmClock(Promise promise) {
		WriteCommandToBle.requestAlarmClock();

		promise.resolve("requested for alarm clock");
		// try {
		// // Retrieve the list of alarms from the smartwatch
		// List<String> alarms = WriteCommandToBle.requestAlarmClock(); // Assuming this
		// returns the alarm list
		//
		// // Check if alarms are not null and not empty
		// if (alarms != null && !alarms.isEmpty()) {
		// // Send the alarm list as a JSON array (or a simple string list)
		// successCallback.invoke(alarms);
		// } else {
		// // If no alarms are found, pass an empty list
		// successCallback.invoke(new String[]{});
		// }
		// } catch (Exception e) {
		// // If there is an error, pass the error message to the error callback
		// errorCallback.invoke(e.getMessage());
		// }
	}

	@Override
	public void onRefuse() {
	}

	@Override
	public void onUnbindSuccess() {
	}

	@Override
	public void onBind(boolean isFirst) {
	}

	@ReactMethod
	public void onSelectDevice(String deviceAddress, Promise promise) {
		isConnecting = true;
		sendConnectionStatusToJs();
		if (BleManager.getInstance().isScanning()) {
			BleManager.getInstance().stopScan();
			Log.w(TAG, "onItemClick: STOPPED_SCAN");
		}

		BleDevice connectedDevice = bleMap.get(deviceAddress);
		if (connectedDevice == null) {
			promise.reject("DEVICE_NOT_FOUND", "Device not found");
			return;
		}

		BleManager.getInstance().connect(connectedDevice);
		asyncStorage.setItem("connectedBleDeviceAddress", connectedDevice.getDevice().getAddress());

		Timer timer = new Timer();
		TimerTask stopTask = new TimerTask() {
			@Override
			public void run() {
				timer.cancel();
				BleManager.getInstance().stopScan();
				onConnectFail(BleException.ERROR_CODE_TIMEOUT, "Connection timed out");
			}
		};

		TimerTask repeatedTask = new TimerTask() {
			@Override
			public void run() {
				w(TAG, "run: Checking connection status");
				if (BleManager.getInstance().isConnect()) {
					timer.cancel();
					BleManager.getInstance().stopScan();
					onConnectSuccess();
				}
			}
		};

		timer.schedule(repeatedTask, 0, 300);
		timer.schedule(stopTask, 10000);
		promise.resolve("Connecting to " + deviceAddress);
	}

	@ReactMethod
	public void onStartConnect() {
		sendConnectionStatusToJs();
	}

	@ReactMethod
	public void onConnectSuccess() {
		BleManager.getInstance().addConnectStateListener(this);

		isConnecting = false;
		isConnected = true;
		sendConnectionStatusToJs();
		w(TAG, "onConnectSuccess");
		// WriteCommandToBle.setDeviceTime();
		// Use getReactApplicationContext() to get resources
		String[] allLanguageArr = getReactApplicationContext().getResources().getStringArray(R.array.language_arr);

		if (BleDeviceConfig.LanguageCodeList.size() > 0) {
			deviceLanguageArr = new String[BleDeviceConfig.LanguageCodeList.size()];
			for (int i = 0; i < BleDeviceConfig.LanguageCodeList.size(); i++) {
				deviceLanguageArr[i] = allLanguageArr[BleDeviceConfig.LanguageCodeList.get(i)];
			}
		}

		// Safely delay the execution of WriteCommandToBle.setDeviceTime()
		new android.os.Handler(getReactApplicationContext().getMainLooper()).postDelayed(new Runnable() {
			@Override
			public void run() {
				if (isConnected) {
					try {
						WriteCommandToBle.setDeviceTime();
						BleManager.getInstance().setAppPush(true);
						Log.d(TAG, "========>Device time set:");
					} catch (Exception e) {
						w(TAG, "Error setting device time: " + e.getMessage());
						Log.d(TAG, "========>Error setting device time:");
					}
				} else {
					w(TAG, "Device is not connected. Skipping setDeviceTime.");
					Log.d(TAG, "========>Device is not connected. Skipping setDeviceTime.");
				}
			}
		}, 15000);
	}

	@Override
	public void onConnectFail(BleException e) {
	}

	@ReactMethod
	public void onConnectFail(int code, String description) {
		isConnecting = false;
		isConnected = false;
		sendConnectionStatusToJs();
		w(TAG, "onConnectFail: " + description);
	}

	@ReactMethod
	public void disconnect() {
		BleManager.getInstance().disconnectDevice();
		isConnected = false;
		isConnecting = false;
		sendConnectionStatusToJs();
	}

	@ReactMethod
	public void isDeviceConnected(Promise promise) {
		try {
			boolean isConnected = BleManager.getInstance().isConnect();
			promise.resolve(isConnected);
		} catch (Exception e) {
			promise.reject("BLE_ERROR", "Failed to check device connection", e);
		}
	}

	@ReactMethod
	public void onDisConnected() {
		isConnecting = false;
		isConnected = false;
		sendConnectionStatusToJs();
		w(TAG, "onDisConnected");
	}

	@ReactMethod
	public void connectBT(Promise promise) {
		if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.S) {
			if (ActivityCompat.checkSelfPermission(getReactApplicationContext(),
					Manifest.permission.BLUETOOTH_CONNECT) == PackageManager.PERMISSION_GRANTED) {
				try {
					BleManager.getInstance().createBond();
					promise.resolve("connection is in progress");
				} catch (Exception e) {
					promise.reject("BONDING_ERROR", "Failed to create bond: " + e.getMessage());
				}
			} else {
				promise.reject("PERMISSION_DENIED", "BLUETOOTH_CONNECT permission not granted.");
			}
		} else {
			try {
				BleManager.getInstance().createBond();
				promise.resolve("Bonding started successfully!");
			} catch (Exception e) {
				promise.reject("BONDING_ERROR", "Failed to create bond: " + e.getMessage());
			}
		}
	}

	@ReactMethod
	public void connectBTRetry(Promise promise) {
		try {
			BluetoothDevice device = BluetoothAdapter.getDefaultAdapter().getRemoteDevice(BleDeviceConfig.btMac);
			if (device.getBondState() != BluetoothDevice.BOND_BONDED) {
				BleManager.getInstance().createBond();
			}
			BleManager.getInstance().createBond();
			promise.resolve("Bonding started successfully!");
		} catch (Exception e) {
			promise.reject("BONDING_ERROR", "Failed to create bond: " + e.getMessage());
		}
	}

	private void connectBTRetryInternal() {
		try {
			if (BleDeviceConfig.btMac != null) {
				BluetoothDevice device = BluetoothAdapter.getDefaultAdapter().getRemoteDevice(BleDeviceConfig.btMac);
				if (device.getBondState() != BluetoothDevice.BOND_BONDED) {
					BleManager.getInstance().createBond();
				}
			}
		} catch (Exception e) {
			Log.e(TAG, "Bonding error: " + e.getMessage());
		}
	}

	@Override
	public void onOpenCamera() {
	}

	@Override
	public void onTakePicture() {
		Log.d(TAG, "========>Take picture called");
		reactContext.getJSModule(DeviceEventManagerModule.RCTDeviceEventEmitter.class).emit("takePic", true);
	}

	@Override
	public void onCloseCamera() {
		Log.d(TAG, "========>Take picture called");
		reactContext.getJSModule(DeviceEventManagerModule.RCTDeviceEventEmitter.class).emit("closeCamera", "");
	}

	@Override
	public void onSettingResult(final int key, final boolean isSuccess) {
		// switch (key) {
		// case SetCallbackStatus.SET_SYSTEM_TIME:
		// showToast(isSuccess ? "Time set successfully" : "Time setting failed");
		// break;
		//
		// case SetCallbackStatus.SET_ALARM_CLOCK:
		// showToast(isSuccess ? "Alarm clock set successfully" : "Alarm setting
		// failed");
		// break;
		//
		// case SetCallbackStatus.SET_TARGET_STEP:
		// showToast(isSuccess ? "Goal set successfully" : "Target setup failed");
		// break;
		//
		// case SetCallbackStatus.SET_PROFILE:
		// showToast(isSuccess ? "User information set successfully" : "User information
		// setting failed");
		// break;
		//
		// case SetCallbackStatus.SET_SEDENTARY_REMIND:
		// showToast(isSuccess ? "Sedentary setting successful" : "Sedentary setup
		// failed");
		// break;
		//
		// case SetCallbackStatus.SET_WEAR_HAND:
		// showToast(isSuccess ? "Wearing mode set successfully" : "Wearing mode set
		// failed");
		// break;
		//
		// case SetCallbackStatus.SET_NOTIFY:
		// showToast(isSuccess ? "Notification set up successfully" : "Notification set
		// up failed");
		// break;
		//
		// case SetCallbackStatus.SET_VIBRATION:
		// showToast(isSuccess ? "Vibration setting successful" : "Vibration setting
		// failed");
		// break;
		//
		// case SetCallbackStatus.SET_RAISE_BRIGHTEN:
		// showToast(isSuccess ? "Raise your hand to brighten the screen and the setting
		// is successful" : "Raise your hand to brighten the screen and the setting
		// failed");
		// break;
		//
		// case SetCallbackStatus.SET_FIND_BAND:
		// showToast(isSuccess ? "Find the bracelet and set it up successfully" : "Find
		// the bracelet and set failed");
		// break;
		//
		// case SetCallbackStatus.SET_PHOTO_OPEN:
		// showToast(isSuccess ? "Photo settings successful" : "Photo settings failed");
		// break;
		//
		// case SetCallbackStatus.SET_SLEEP_MONITOR:
		// showToast(isSuccess ? "Sleep monitoring set up successfully" : "Sleep
		// monitoring set up failed");
		// break;
		//
		// case SetCallbackStatus.SET_DND_MODE:
		// showToast(isSuccess ? "Do not disturb mode set successfully" : "Do not
		// disturb mode set failed");
		// break;
		//
		// case SetCallbackStatus.SET_LANGUAGE:
		// showToast(isSuccess ? "Language set successfully" : "Language set failed");
		// break;
		//
		// case SetCallbackStatus.SET_HR_AUTO_TEST:
		// showToast(isSuccess ? "Heart rate automatic measurement set up successfully"
		// : "Heart rate automatic measurement set up failed");
		// break;
		//
		// case SetCallbackStatus.SET_TEMPERATURE_AUTO_TEST:
		// showToast(isSuccess ? "Automatic body temperature measurement set up
		// successfully" : "Body temperature measurement set up failed");
		// break;
		//
		// case SetCallbackStatus.SET_HOUR_UNIT:
		// showToast(isSuccess ? "Time display set successfully" : "Time display set
		// failed");
		// break;
		//
		// case SetCallbackStatus.SET_UNIT_SYSTEM:
		// showToast(isSuccess ? "Unit display set successfully" : "Unit display set
		// failed");
		// break;
		//
		// case SetCallbackStatus.SET_TODAY_WEATHER:
		// showToast(isSuccess ? "Weather set successfully" : "Weather set failed");
		// break;
		// }
	}

	@Override
	public void onMusicPlay() {
	}

	@Override
	public void onMusicPause() {
	}

	@Override
	public void onMusicLast() {
	}

	@Override
	public void onMusicNext() {
	}

	@Override
	public void onHRExit() {
	}

	@Override
	public void onBPExit() {
	}

	@Override
	public void onTemperatureExit() {
	}

	@Override
	public void onBOExit() {
	}

	// @Override
	// public void onDialSizeChange(int size) {
	// }

	// @Override
	// public void onChange(List<AlarmClockBean> infoList) {
	// Log.d(TAG, "========>AlarmList onChange triggered");
	// Log.d(TAG, "AlarmList: " + infoList.toString());
	// reactContext.getJSModule(DeviceEventManagerModule.RCTDeviceEventEmitter.class).emit("alarmInfo",
	// infoList);
	// }

	@Override
	public void onSedentaryInfoChange(boolean enable, boolean isLunchBreakEnable, int step, int sedentaryTime,
			int startTime, int endTime, int repeat) {
	}

	@Override
	public void onNotifySettingChange(boolean isTelNotify, boolean isSmsNotify, boolean isWechatNotify,
			boolean isQQNotify, boolean isFacebookNotify, boolean isTwitterNotify, boolean isSkypeNotify,
			boolean isLineNotify, boolean isWhatsappNotify, boolean isKakaoTalkNotify, boolean isInstagramNotify) {
	}

	@Override
	public void onSleepMonitorChange(boolean enable, int startHour, int startMin, int endHour, int endMin) {
	}

	@Override
	public void onWearHandChange(boolean isLeft) {
		w(TAG, "Wearhand===> " + isLeft);
		reactContext.getJSModule(DeviceEventManagerModule.RCTDeviceEventEmitter.class).emit("wearhand", isLeft);
	}

	@Override
	public void onLanguageChange(int languageCode) {
	}

	@Override
	public void onVibrationChange(boolean enable) {
	}

	@Override
	public void onRaiseBrighten(boolean enable, int startHour, int startMin, int endHour, int endMin) {
		w(TAG, "onRaiseBrighten===> " + enable + startHour + endHour + endMin);
		reactContext.getJSModule(DeviceEventManagerModule.RCTDeviceEventEmitter.class).emit("onRaiseBrighten", enable);
	}

	@Override
	public void onHrAutoTestChange(boolean enable, boolean enableSleepAssist, int startHour, int startMin, int endHour,
			int endMin, int cycle) {
	}

	@Override
	public void onDNDSettingChange(boolean enable, int startHour, int startMin, int endHour, int endMin) {
		w(TAG, "onDNDSettingChange===> " + enable);
		reactContext.getJSModule(DeviceEventManagerModule.RCTDeviceEventEmitter.class).emit("onDNDSettingChange",
				enable);
	}

	@Override
	public void onTemperatureAutoTestChange(boolean enable, int startHour, int startMin, int endHour, int endMin,
			int cycle) {
	}

	@Override
	public void onDrinkWaterChange(DrinkWaterBean drinkWaterBean) {

	}

	@Override
	public void onSyncStart() {
		Log.d(TAG, "========>sync started:");
	}

	@Override
	public void onSyncEnd() {
		connectBTRetryInternal();
		Log.d(TAG, "========>sync ended:");
	}

}
