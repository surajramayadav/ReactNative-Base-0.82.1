import React from 'react'
import { StatusBar } from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'
import useThemeColors from '../../hooks/useThemeColors'
import { Color } from '../../constant/color'

interface Props {
    children?: any,
    background?: boolean
}

export default function Wrapper({ children, background = true }: Props) {
    const { bg, isDark }: any = useThemeColors()
    return (
        <SafeAreaView edges={["top"]} style={{ flex: 1, backgroundColor: background ? isDark ? Color.black : Color.white : Color.white }}>
            <StatusBar backgroundColor={background ? isDark ? Color.black : Color.white : Color.white} barStyle={background ? isDark ? "light-content" : 'dark-content' : 'dark-content'} />
            {children}
        </SafeAreaView>
    )
}

