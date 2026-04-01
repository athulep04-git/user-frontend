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

export const getOneUserAPI = async (id) => {
  return await commonAPI("GET",`${serverURL}/api/getAuser/${id}`,{},{});
};

export const deleteUserAPI = async (id) => {
  return await commonAPI("DELETE",`${serverURL}/api/deleteuser/${id}`,{},{});
};

export const updateUserAPI = async (id, reqBody) => {
  return await commonAPI("PUT",`${serverURL}/api/updateuser/${id}`,reqBody,{});
};