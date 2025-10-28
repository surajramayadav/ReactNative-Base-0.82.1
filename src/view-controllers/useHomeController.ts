import AsyncStorage from "@react-native-async-storage/async-storage"
import { useNavigation } from "@react-navigation/native"
import React from "react"
import { navigationTo } from "../function/navigate"
import Api from "../api/apiCall"
import { ConfigHeader } from "../utils/configType"
import { userData } from "../interface/user"



export default function useHomeController() {
    const navigation: any = useNavigation()
    const [viewProfile, setviewProfile] = React.useState(false)
    const [viewProfileData, setviewProfileData] = React.useState("")
    const [index, setindex] = React.useState(0)
    const [userData, setUserData] = React.useState<userData[] | []>([])
    const [isLoading, setIsLoading] = React.useState(true)


    const viewImage = (url: string) => {
        setviewProfileData(url)
        setviewProfile(true)
    }

    const headerFirstScreen = () => {
        navigationTo(navigation, "Setting")
    }
    const headerSecondScreen = () => {
        navigationTo(navigation, "Filter")
    }


    const getUsers = async () => {
        setIsLoading(true)
        console.log(await AsyncStorage.getItem("token"))
        // const { data } = await Api.Calls({ path: 'user/view/all?page=1&size=10', method: "GET", navigation, config: await ConfigHeader(getToken()) })
        // console.log(data.data)

        // setUserData(data.data)
        setIsLoading(false)


    }

    return {
        viewProfile, viewProfileData, setviewProfile, index, viewImage,
        headerFirstScreen, headerSecondScreen, getUsers, userData, isLoading,
        setindex
    }
}