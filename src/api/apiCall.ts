import axios from "axios";
import { API_URL as URL } from "../config/config";
import { logger } from "../log/log";
import { ConfigHeader } from "../utils/configType";
import { Alert } from "react-native";


interface Para {
    path: string,
    method: string,
    data?: object,
    config?: object,
    navigation?: any
    nourl?: boolean
}

class Api {
    constructor() { }


    static async Calls({ path, method, data = {}, config, navigation = {}, nourl = false }: Para) {
        if (!config) {
            config = await ConfigHeader();
        }
        logger("API CALLS", "Method", method, "=============", URL, path, data, config)
        let res: any = [];
        try {
            switch (method) {
                case "GET":
                    if (nourl) {
                        res = await axios.get(`${path}`, config);
                    } else {
                        res = await axios.get(`${URL}/${path}`, config);
                    }
                    return res;
                    break;
                case "POST":
                    res = await axios.post(`${URL}/${path}`, data, config);
                    return res;
                    break;
                case "PUT":
                    res = await axios.put(`${URL}/${path}`, data, config);
                    return res;
                    break;
                case "DELETE":
                    res = await axios.delete(`${URL}/${path}`, config);
                    return res;
                    break;
                default:
                    break;
            }
        } catch (error: any) {
            let errorMessage: any, statusCode: any = 400
            if (error.response) {
                // The request was made and the server responded with a status code
                // that falls out of the range of 2xx
                errorMessage = error.response.data
                statusCode = error.response.status
            } else if (error.request) {
                // The request was made but no response was received
                // `error.request` is an instance of XMLHttpRequest in the browser and an instance of
                // http.ClientRequest in node.js
                console.log(error.request);
                errorMessage = error.request
            } else {
                // Something happened in setting up the request that triggered an Error
                console.log('Error', error.message);
                errorMessage = error.message;
            }

            if (statusCode == 401) {
                logger("token is expired")
                Alert.alert("Token is expired", "Please login again.");
                navigation.reset({
                    index: 0,
                    routes: [{ name: 'PhoneNumber' }],
                });
                return
            }
            return { status: statusCode, msg: errorMessage };
        }
    }
}

export default Api;