import Toast from 'react-native-toast-message';

export const AppUtils = {
  showToast: message => {
    Toast.show({
      type: 'success',
      text1: message,
    });
  },
  showToast_error: (message,message2) => {
    Toast.show({
      type: 'error',
      text1: message,
      text2:message2??''
    });
  },

  //Phone validation
  validatePhone: phone => {
    var phoneRegex = /^\(?([0-9]{3})\)?[-. ]?([0-9]{3})[-. ]?([0-9]{4})$/;
    return phoneRegex.test(phone);
  },

  //Email validation
  validateEmail: email => {
    const regexp =
      /^(([^<>()[\]\\.,;:\s@"]+(\.[^<>()[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/;
    return regexp.test(email);
  },

  //Password  validation :- Minimum eight characters, at least one uppercase letter, one lowercase letter, one number and one special character:
  validatePass: pass => {
    const regexp =
      /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;
    return regexp.test(pass);
  },
};
