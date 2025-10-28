import { Pressable, View } from 'react-native'
import React from 'react'
import { Size } from '../../constant/size'
import { Color } from '../../constant/color'
import useThemeColors from '../../hooks/useThemeColors'


interface Props {
    data: any,
    selected: any
}

export default function RadioButton({ data, selected = [] }: Props) {
    const { bg } = useThemeColors()
    return (

        <View style={{
            height: Size.RPFont(2), width: Size.RPFont(2),
            borderRadius: Size.RPFont(5), borderWidth: 1, borderColor: Color.darkGray,
            alignItems: 'center', justifyContent: 'center'
        }}>
            <View style={{
                height: Size.RPFont(1.3), width: Size.RPFont(1.3),
                borderRadius: Size.RPFont(5), backgroundColor: selected.includes(data.id) ? Color.primary : bg
            }} />

        </View>
    )
}