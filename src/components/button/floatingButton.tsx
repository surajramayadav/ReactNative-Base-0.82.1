import React from 'react'

import { Color } from '../../constant/color'
import Vector from '../icon/vector'
import { Pressable, View } from 'react-native'
import { logger } from '../../log/log'

export default function FloatingButton(props: any) {
    const size = props.whsize ? props.whsize : 60
    const opacity = props.opacity ? props.opacity : 0.4
    const borderWidth = props.borderWidth ? props.borderWidth : 0

    const press = () => {
        try {
            props.press()
        } catch (error) {
            logger(error)
        }
    }
    return (
        <Pressable onPress={() => press()} style={{}}>
            <View
                style={{ width: size, height: size, borderRadius: 50, alignItems: 'center', justifyContent: 'center', opacity: opacity, backgroundColor: Color.white, borderWidth: borderWidth }}
            />
            <View style={{ position: 'absolute', width: size, height: size, alignItems: 'center', justifyContent: 'center' }}>
                <Vector name={props.name} icon={props.icon} size={props.size} color={props.color} styles={{ opacity: 1 }} />

            </View>

        </Pressable >

    )
}
