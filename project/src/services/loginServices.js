import { get } from "../utils/request";

export const loginRequest = async (email, password) => {
  const safeEmail = encodeURIComponent(email);
  const safePassword = encodeURIComponent(password);
  
  const res = await get(`users?email=${safeEmail}&password=${safePassword}`);
  return res;
};