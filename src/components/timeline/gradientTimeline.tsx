import { View, Text } from 'react-native'
import React from 'react'
import LinearGradient from 'react-native-linear-gradient'
import { Size } from '../../constant/size'
import { Color } from '../../constant/color'

interface Props {
    size: number
}

export default function GradientTimeline({ size }: Props) {
    return (
        <View>
            <LinearGradient
                style={{
                    width: Size.RPWidth(size), height: Size.RPHeight(1),
                    borderTopLeftRadius: 10, borderBottomLeftRadius: 10,
                    borderTopRightRadius: size == 80 ? 10 : 0, borderBottomRightRadius: size == 80 ? 10 : 0
                }}
                colors={Size.isAndroid() ? [Color.primary, Color.middle, Color.secondary] : [Color.secondary, Color.middle, Color.primary,]}
                locations={Size.isAndroid() ? [0.3, 0.5, 0.8] : [0.9, 0.1, 0.5]}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 1 }}
            >
            </LinearGradient>

        </View>
    )
}