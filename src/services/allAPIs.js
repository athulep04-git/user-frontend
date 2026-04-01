import { serverURL } from "./serverURL";

import commonAPI from "./commonAPI";

export const addUserAPI = async (reqBody) => {
  return await commonAPI("POST",`${serverURL}/api/adduser`,reqBody,{});
};

export const loginAPI = async (reqBody) => {
  return await commonAPI("POST",`${serverURL}/api/login`,reqBody,{});
};

export const getUsersAPI = async () => {
  return await commonAPI("GET", `${serverURL}/api/getusers`,{}, {});
};