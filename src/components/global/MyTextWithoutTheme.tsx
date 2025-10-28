import { Text } from 'react-native'
import React from 'react'
import { Fonts } from '../../constant/fonts'
import { Size } from '../../constant/size'
import { Color } from '../../constant/color'


export default function MyTextWithoutTheme(props: any) {
    return (
        <Text {...props} style={[{ fontFamily: Fonts.ubuntu_regular, color: Color.black, fontSize: Size.body }, props.style]}>{props.children}</Text>
    )
}

