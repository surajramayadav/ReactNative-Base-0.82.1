import { View, Text } from 'react-native'
import React from 'react'
import { Color } from '../../constant/color'
import { Size } from '../../constant/size'

interface Props {
    width?: number,
    color?: string
}


export default function Divider({ width = 0.4, color = "" }: Props) {
    return (
        <View style={{ marginVertical: Size.RPFont(0.5), borderWidth: width, borderColor: color == "" ? Color.lightGray : color }} />

    )

}
