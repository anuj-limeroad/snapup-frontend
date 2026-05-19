import {createSlice} from '@reduxjs/toolkit';
import {get_user_detail, set_user_status} from '../../api/Services/services';

export const userDataSlice = createSlice({
  name: 'userData',
  initialState: {
    auth: false,
    token: '',
    user: {},
    rememberCred: false,
    // appLanguage:strings.english,
    loginCred: {email: '', password: ''},
    deviceAddress: '', //connected watch id,
    deviceActivity: {step: -1, distance: -1, calories: -1},
    deviceSetting: {
      vibration: false,
      is24hr: false,
      sedentary: {
        enable: false,
        sedentary_switch: false,
        sedentaryTime: '',
        step: '',
        startTime: '',
        endTime: '',
        repeat: '',
      },
      autoHeartRate: {
        enable: false,
        assistSleep: false,
        startTime: '08:00',
        endTime: '16:00',
        repeat: 10,
      },
      sleepMonitor: {
        enable: false,
        startTime: '',
        endTime: '',
      },
      isLeft: 1,
      dnd: {enable: false, startTime: '08:00', endTime: '16:00'},
      notification: {
        Tel: false,
        Sms: false,
        WeChat: false,
        QQ: false,
        Facebook: false,
        Twitter: false,
        Skype: false,
        Line: false,
        Whatsapp: false,
        KakaoTalk: false,
        Instagram: false,
      },
      drinkwater: {
        enable: false,
        interval: '10',
        startTime: '08:00',
        endTime: '16:00',
        repeat: 10,
      },
      alarm: {
        startTime: '08:00',
        repeat: 10,
      },
    },
    stress: 0,
  },
  reducers: {
    setAuth: (state, action) => {
      state.auth = action.payload;
      if (!action.payload) {
        state.token = '';
        state.user = {};
      }
    },
    setUser: (state, action) => {
      state.user = action.payload;
    },
    setToken: (state, action) => {
      state.token = action.payload;
    },
    SetLoginCred: (state, action) => {
      state.loginCred = action.payload;
    },
    SetRememberCred: (state, action) => {
      state.rememberCred = action.payload;
    },
    setDeviceAddress: (state, action) => {
      state.deviceAddress = action.payload;
    },
    setDeviceActivity: (state, action) => {
      state.deviceActivity = action.payload;
    },
    SetDeviceSetting: (state, action) => {
      state.deviceSetting = action.payload;
    },
    SetStress: (state, action) => {
      state.stress = action.payload;
    },
  },
});
export const {
  setAuth,
  setUser,
  setToken,
  SetRememberCred,
  SetLoginCred,
  setDeviceAddress,
  setDeviceActivity,
  SetDeviceSetting,
  SetStress,
} = userDataSlice.actions;

export default userDataSlice.reducer;

//*********** get user profile ****************
export const Get_user_detail = token => {
  return async dispatch => {
    try {
      get_user_detail(token).then(res => {
        console.log('get profile response-=-', res);
        if (res?.status == 200) {
          dispatch(setUser(res?.data));
        }
      });
    } catch (error) {
    } finally {
    }
  };
};

//***************  get user profile *******************
export const SetUserStates = (body, token) => {
  return async dispatch => {
    try {
      const res = await set_user_status(body, token);
      // console.log('states set response====>>', token,'============>>>>',res)
      if (res?.status == 200) {
      }
    } catch (error) {
      console.log('error saving states===>>', error);
    } finally {
    }
  };
};
