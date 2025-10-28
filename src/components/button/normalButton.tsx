import { View, Pressable, StyleSheet } from 'react-native'
import React from 'react'
import { Size } from '../../constant/size'
import Text from '../../components/global/MyText'
import useThemeColors from '../../hooks/useThemeColors'
import { Color } from '../../constant/color'
interface Props {
    title: string,
    background?: boolean
    txt?: boolean,
    press?: Function
}

export default function NormalButton({ title, background = false, txt = false, press = () => { } }: Props) {
    const { bg } = useThemeColors()
    return (
        <Pressable onPress={() => press()}>
            <View style={[styles.container, { backgroundColor: background ? "" : bg, }]}>
                {txt ? <Text style={{ color: Color.white }}>{title}</Text> : <Text>{title}</Text>}
            </View>
        </Pressable>

    )
}

const styles = StyleSheet.create({
    container: {
        justifyContent: 'center',
        alignSelf: 'center',
        alignItems: 'center',
        width: Size.RPWidth(90),
        borderRadius: 10,
        padding: Size.RPFont(2.5),
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.8,
        shadowRadius: 1,
    }
})