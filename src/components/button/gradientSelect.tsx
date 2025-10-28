import React from 'react'
import MaskedView from '@react-native-masked-view/masked-view'
import LinearGradient from 'react-native-linear-gradient'
import { Size } from '../../constant/size'
import { Color } from '../../constant/color'
import { Text, View } from 'react-native'

export default function GradientSelect(props: any) {
    return (
        <MaskedView maskElement={<View {...props} />}>
            <LinearGradient
                colors={Size.isAndroid() ? [Color.primary, Color.middle, Color.secondary] : [Color.secondary, Color.middle, Color.primary,]}
                locations={Size.isAndroid() ? [0, 0.3, 0.6] : [1, 0.3, 0.0]}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 1 }}
            >


            </LinearGradient>
        </MaskedView>
    )
}