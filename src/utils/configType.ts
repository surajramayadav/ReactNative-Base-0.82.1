
export const ConfigHeader = async (token: string | any = null, img: boolean = false) => {
    let getConfig;
    if (token) {
        if (img) {
            getConfig = {
                headers: {
                    "Accept": "application/json",
                    "Content-Type": "multipart/form-data; ",
                    Authorization: await token,
                },
            };
        } else {
            getConfig = {
                headers: {
                    "Content-Type": "application/json",
                    Authorization: await token,
                },
            };
        }

    } else {
        if (img) {
            getConfig = {
                headers: {
                    "Accept": "application/json",
                    "Content-Type": "multipart/form-data; ",
                },
            };
        } else {
            getConfig = {
                headers: {
                    "Content-Type": "application/json",
                },
            };
        }


    }
    return getConfig;
};