import { Text } from 'react-native'
import React from 'react'
import useThemeColors from '../../hooks/useThemeColors'
import { Fonts } from '../../constant/fonts'
import { Size } from '../../constant/size'


export default function MyText(props: any) {
    const { txt } = useThemeColors()
    return (
        <Text {...props} style={[{ fontFamily: Fonts.ubuntu_regular, color: txt, fontSize: Size.body }, props.style]}>{props.children}</Text>
    )
}

