import { View, Pressable, StyleSheet } from 'react-native'
import React from 'react'
import { Size } from '../../constant/size'
import Text from '../../components/global/MyText'
import useThemeColors from '../../hooks/useThemeColors'
import Vector from '../icon/vector'
interface Props {
    title: string,
    bgColor: string
    press?: Function
    iconName: string,
    icon: string,
    iconSize?: number,
    iconColor: string
    iconsStyle?: any
    txtColor: string
}

export default function IconButton({ bgColor, txtColor, title, press = () => { }, iconName, icon, iconSize = 20, iconColor, iconsStyle = {} }: Props) {
    const { bg } = useThemeColors()
    return (
        <Pressable onPress={() => press()}>
            <View style={[styles.container, { backgroundColor: bgColor }]}>
                <Vector name={iconName} icon={icon} size={iconSize} color={iconColor} styles={iconsStyle} />
                <Text style={{ color: txtColor }}>{title}</Text>
            </View>
        </Pressable>

    )
}

const styles = StyleSheet.create({
    container: {
        flexDirection: 'row',
        justifyContent: 'center',
        alignSelf: 'center',
        alignItems: 'center',
        width: Size.RPWidth(90),
        borderRadius: 10,
        padding: Size.RPFont(2),
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.8,
        shadowRadius: 1,
    }
})