import { View, Text, TextInput, KeyboardTypeOptions } from 'react-native'
import React from 'react'
import { Size } from '../../constant/size'
import { Color } from '../../constant/color'
import { Fonts } from '../../constant/fonts'

interface Props {
    placeholder: string,
    styles?: any
    maxLength?: any
    keyboardType?: KeyboardTypeOptions,
    size?: number
    onChangeText?: Function
    value?: any
}


export default function GreyTextInput({ placeholder, styles = {}, maxLength = null, keyboardType = "default", value = "", size = 90, onChangeText = () => { } }: Props) {
    return (
        <View style={{ width: Size.RPWidth(size) }}>
            <TextInput
                placeholder={placeholder}
                style={{
                    height: Size.RPHeight(7), padding: Size.RPFont(2), borderRadius: 10,
                    backgroundColor: Color.lightGray, ...styles,
                    color: Color.black,
                    fontFamily: Fonts.ubuntu_regular
                }}
                placeholderTextColor={Color.darkGray}
                maxLength={maxLength}
                keyboardType={keyboardType}
                onChangeText={(e) => onChangeText(e)}
                value={value}
            />
        </View>
    )
}
