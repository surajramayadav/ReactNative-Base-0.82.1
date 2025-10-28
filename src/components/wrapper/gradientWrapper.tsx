
import React from 'react'
import LinearGradient from 'react-native-linear-gradient';
import { Color } from '../../constant/color';
export default function GradientWrapper({ children, }: any) {
    return (
        <LinearGradient
            style={{ flex: 1 }}
            colors={[Color.primary, Color.middle, Color.secondary]}
            locations={[0.3, 0.4, 0.7]}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
        >
            {children}
        </LinearGradient>
    )
}