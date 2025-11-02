import { BaseUrl } from "./BaseUrl";
import commonApi from "./commonApi";

export const getContact = async () => {
  return await commonApi("get", `${BaseUrl}/contacts`, "");
};
export const createContact = async (reqBody)=> {
  return await commonApi('post', `${BaseUrl}/contacts`, reqBody);
};

export const deleteContact = async (id) => {
  return await commonApi("delete", `${BaseUrl}/contacts/${id}`, {});
};
export const editContact = async (id, reqBody) => {
  return await commonApi("put", `${BaseUrl}/contacts/${id}`, reqBody);
};
