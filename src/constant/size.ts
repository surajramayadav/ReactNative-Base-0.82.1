import { Dimensions, Platform } from "react-native";
import {
    responsiveHeight,
    responsiveWidth,
    responsiveFontSize
} from "react-native-responsive-dimensions";


// Size of the visible Application window.
const screenHeight = Dimensions.get('window').height
const screenWidth = Dimensions.get('window').width


const RPHeight = (number: number) => {
    return responsiveHeight(number)
}
const RPWidth = (number: number) => {
    return responsiveWidth(number)
}

const RPFont = (number: number) => {
    return responsiveFontSize(number)
}

const large = RPFont(6)
const medium = RPFont(4)
const small = RPFont(3)
const body = RPFont(2)
const cSize = (size: number) => {
    return RPFont(size)
}


const isAndroid = () => {
    return Platform.OS == 'android'
}

export const Size = {
    screenHeight, screenWidth, RPHeight, RPWidth, RPFont, large, small, medium, body, isAndroid, cSize
}

