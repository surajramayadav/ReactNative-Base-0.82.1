import React from 'react'
import LinearGradient from 'react-native-linear-gradient'
import { Size } from '../../constant/size'
import { Color } from '../../constant/color'
import Vector from '../icon/vector'
import { Pressable } from 'react-native'

export default function FloatingGradient(props: any) {
    const size = props.whsize ? props.whsize : 60
    return (
        <Pressable onPress={() => props.press()}>
            <LinearGradient
                style={{ width: size, height: size, borderRadius: 50, alignItems: 'center', justifyContent: 'center' }}
                colors={Size.isAndroid() ? [Color.primary, Color.middle, Color.secondary] : [Color.secondary, Color.middle, Color.primary,]}
                locations={Size.isAndroid() ? [0.3, 0.5, 0.8] : [1, 0.3, 0.0]}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 1 }}
            >
                <Vector name={props.name} icon={props.icon} size={props.size} color={props.color} />
            </LinearGradient>
        </Pressable>
    )
}