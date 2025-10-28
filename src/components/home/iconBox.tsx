import { View, Text, StyleSheet } from 'react-native'
import React from 'react'
import { Size } from '../../constant/size'
import { Color } from '../../constant/color'
// import Vector from '../icon/vector'
import useThemeColors from '../../hooks/useThemeColors'

interface Props {
    data: any
    size?: number
    index: number
}

export default function IconBox({ data, size = 20, index }: Props) {
    const { isDark } = useThemeColors()
    return (
        <View style={[styles.boxContainer, { borderRadius: 10, marginLeft: index % 2 == 1 ? Size.RPFont(1) : 0, backgroundColor: isDark ? Color.primaryblack : Color.lightGray }]}>
            <View style={styles.box}>
                {/* <Vector name={data.name} icon={data.icon} size={size} color={data.color} styles={{ marginRight: Size.RPFont(1) }} /> */}
                <Text style={{ fontSize: Size.RPFont(1.5), color: isDark ? Color.white : Color.darkGray, textTransform: 'capitalize' }}>{data}</Text>
            </View>
        </View>
    )
}

const styles = StyleSheet.create({
    boxContainer: { flexDirection: 'row', marginTop: Size.RPFont(2), },
    box: { width: Size.RPWidth(45), height: Size.RPHeight(7), alignItems: 'center', justifyContent: 'center', flexDirection: 'row' },
})