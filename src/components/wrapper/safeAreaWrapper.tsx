import React from 'react'
import { StatusBar } from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'
import { Color } from '../../constant/color'
import useThemeColors from '../../hooks/useThemeColors'

interface Props {
    children?: any,
    bg?: boolean
}

export default function SafeAreaWrapper({ children, bg = true }: Props) {
    const { isDark } = useThemeColors()
    return (
        <SafeAreaView edges={["top"]} style={{ flex: 1, backgroundColor: bg ? Color.primary : isDark ? Color.black : Color.white }}>
            <StatusBar backgroundColor={bg ? Color.primary : isDark ? Color.black : Color.white} barStyle={bg ? 'light-content' : 'dark-content'} />
            {children}
        </SafeAreaView>
    )
}

