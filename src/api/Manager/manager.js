import { create } from 'apisauce';
import { API_BASE_URL } from '../../config';

const api = create({
  baseURL: `${API_BASE_URL}/`,
  timeout: 20000,
});


const naviMonitor = response => {
  // console.log('Api Response ==> ', response)

};
 api.addMonitor(naviMonitor);
export default api;
