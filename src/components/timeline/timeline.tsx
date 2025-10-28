import React from 'react'
import { View } from 'react-native'
import { Size } from '../../constant/size'
import { Color } from '../../constant/color'
import GradientTimeline from './gradientTimeline'

interface Props {
    size: number
}

export default function TimeLine({ size }: Props) {
    const greySize = 80 - size
    return (
        <View style={{ flexDirection: 'row', margin: 20 }}>
            <GradientTimeline size={size} />
            <View style={{
                width: Size.RPWidth(greySize),
                borderTopRightRadius: 10, borderBottomRightRadius: 10,
                backgroundColor: Color.lightGray, height: Size.RPHeight(1)
            }} />
        </View >
    )
}
