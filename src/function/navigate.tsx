import { NavigationProp } from "@react-navigation/core";
export const navigationTo = (navigation: NavigationProp<any, any>, screenName: string, data?: any) => {
    if (data) {
        navigation.navigate(screenName, { ...data })
    } else {
        navigation.navigate(screenName)
    }
}

export const goBack = (navigation: NavigationProp<any, any>) => {
    navigation.goBack()
}

export const replaceTo = (navigation: any, screenName: string, data?: any) => {
    if (data) {
        navigation.replace(screenName, { ...data })
    } else {
        navigation.replace(screenName)
    }
}



