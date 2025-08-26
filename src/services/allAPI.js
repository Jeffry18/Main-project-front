import commonAPI from "./commonAPI";
import SERVER_URL from "./serverURL";

// registerAPI called by auth component when user click on register btn
export const registerAPI=async(reqBody)=>{
    return await commonAPI("POST",`${SERVER_URL}/register`,reqBody)
} 

// loginAPI called by auth component when user click on login btn
export const loginAPI=async(reqBody)=>{
    return await commonAPI("POST",`${SERVER_URL}/login`,reqBody)
}