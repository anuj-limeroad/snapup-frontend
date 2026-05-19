import api from '../Manager/manager';
import {endpoints} from '../Services/endpoints';

// export const login = async (body) => {
//   return api.post(endpoints.login, body);
// };

// export const change_password = async (body,token) => {
//   return api.post(endpoints.change_password, body,{ headers: { Authorization: 'Bearer ' + token } });
// };

export const get_user_detail = async token => {
  return api.get(
    endpoints.user_profile,
    {},
    {headers: {Authorization: token, 'Content-Type': 'application/json'}},
  );
};

export const update_profile = async (user_id, url, token) => {
  const formdata = new FormData();
  formdata.append('image', {
    uri: url,
    name: Date.now() + 'omgitsme.jpg',
    type: 'image/jpeg',
  });
  // if (typeof (body?.profile_pic) == 'object') {
  //   formdata.append('profile_pic', {
  //     name:
  //       body?.profile_pic?.filename == null
  //         ? Date.now() + 'omgitsme.jpg'
  //         : body?.profile_pic.filename ?? '',
  //     uri: body?.profile_pic?.path ?? '',
  //     type: body?.profile_pic?.mime ?? "",
  //   });
  // }
  return api.put(`${endpoints.upload_pic}`, formdata, {
    headers: {Authorization: token, 'Content-Type': 'multipart/form-data'},
  });
};

export const get_user_status = async token => {
  return api.get(
    endpoints.stats,
    {},
    {headers: {Authorization: token, 'Content-Type': 'application/json'}},
  );
};

export const set_user_status = async (body, token) => {
  return api.post(endpoints.stats, body, {
    headers: {Authorization: token, 'Content-Type': 'application/json'},
  });
};

export const get_category = async token => {
  return api.get(
    endpoints.category,
    {},
    {headers: {Authorization: token, 'Content-Type': 'application/json'}},
  );
};

export const get_products = async (category_id, token) => {
  return api.get(
    `${endpoints.productsList}/${category_id}`,{},{headers: {Authorization: token, 'Content-Type': 'application/json'}},
  );
};

export const get_heartRatedata = async (date, token) => {
  return api.get(
    `${endpoints.heartRatedata}?date=${date}`,{},{headers: {Authorization: token, 'Content-Type': 'application/json'}},
  );
};

export const get_bpdata = async (date, token) => {
  return api.get(
    `${endpoints.bpData}?date=${date}`,{},{headers: {Authorization: token, 'Content-Type': 'application/json'}},
  );
};

export const get_stepData = async (month,year, token) => {
  return api.get(
    `${endpoints.stepData}?month=${month}&year=${year}`,{},{headers: {Authorization: token, 'Content-Type': 'application/json'}},
  );
};
