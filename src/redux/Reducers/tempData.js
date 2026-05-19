import {createSlice, PayloadAction} from '@reduxjs/toolkit';
import {AppImages} from '../../utils/AppImages';

const initialState = {
  loader: false,
  isConnected: false,
  activityData_redux: [
    {
      title: 'Step Count',
      icon: AppImages.foot,
      data: '0',
      suggestion: 'Better than the average steps you took last week',
    },
    {title: 'Distance', icon: AppImages.location, data: '0kms', suggestion: ''},
    {title: 'Heart Rate', icon: AppImages.heart, data: '0 bpm', suggestion: '', screen:'HeartRateDetail'},
    {title: 'Sleep', icon: AppImages.sleep, data: '0 hours', suggestion: ''},
    {title: 'Blood Oxygen', icon: AppImages.blood, data: '0%', suggestion: '', screen:'BloodOxygenDetail'},
    {title: 'Blood Pressure', icon: AppImages.bloodPressure, data: '00/00', suggestion: '',screen:'BloodPressureDetail'},
    {
      title: 'Stress',
      icon: AppImages.stress,
      data: 'Mild Stress',
      suggestion: '',
    },
  ],
  connected_device: {deviceAddress: '', status: ''},
  bpData: '',
  alarm_repeat_cycle: [],
  savedAlarms:[]
};

const tempDataSlice = createSlice({
  name: 'tempData',
  initialState,
  reducers: {
    setLoader: (state, action) => {
      state.loader = action.payload;
    },
    setIsconnected: (state, action) => {
      state.isConnected = action.payload;
    },
    setActivityData_Redux: (state, action) => {
      state.activityData_redux = action.payload;
    },
    setConnected_device: (state, action) => {
      state.connected_device = action.payload;
    },
    setBPData: (state, action) => {
      state.bpData = action.payload;
    },
    setAlarm_repeat_cycle: (state, action) => {
      state.alarm_repeat_cycle = action.payload;
    },
    setSaved_alarms: (state, action) => {
      state.savedAlarms = action.payload;
    },

  },
});

export const {
  setLoader,
  setIsconnected,
  setActivityData_Redux,
  setConnected_device,
  setBPData,
  setAlarm_repeat_cycle,
  setSaved_alarms
} = tempDataSlice.actions;

export default tempDataSlice.reducer;
