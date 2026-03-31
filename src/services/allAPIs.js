import { serverURL } from "./serverURL";

import commonAPI from "./commonAPI";

export const addUserAPI = async (reqBody) => {
  return await commonAPI("POST",`${serverURL}/api/adduser`,reqBody,{});
};