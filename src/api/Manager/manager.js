import { create } from 'apisauce';
const api = create({
  baseURL: 'https://backendapi.snapup.life/api/',
  timeout: 20000,
});


const naviMonitor = response => {
  // console.log('Api Response ==> ', response)

};
 api.addMonitor(naviMonitor);
export default api;
