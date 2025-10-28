import { View, Text, StyleSheet } from 'react-native'
import React from 'react'
import { Size } from '../../constant/size'
import { Color } from '../../constant/color'
import useThemeColors from '../../hooks/useThemeColors'

interface Props {

    title1: string
    title2: string
    data1: any
    data2: any
}

export default function Box({ title1, title2, data1, data2 }: Props) {
    const { isDark } = useThemeColors()
    return (
        <View style={styles.boxContainer}>
            <View style={[styles.box, { backgroundColor: isDark ? Color.primaryblack : Color.lightGray }]}>
                <Text style={{ fontSize: Size.RPFont(1.5), color: isDark ? Color.white : Color.darkGray, textTransform: 'capitalize' }}>{title1} : {data1}</Text>
            </View>
            <View style={[styles.box, { backgroundColor: isDark ? Color.primaryblack : Color.lightGray, marginLeft: Size.RPFont(2) }]}>
                <Text style={{ fontSize: Size.RPFont(1.5), color: isDark ? Color.white : Color.darkGray, textTransform: 'capitalize' }}>{title2} : {data2}</Text>
            </View>
        </View>
    )
}

const styles = StyleSheet.create({
    boxContainer: { flexDirection: 'row', marginTop: Size.RPFont(2) },
    box: { width: Size.RPWidth(45), height: Size.RPHeight(7), borderRadius: 10, alignItems: 'center', justifyContent: 'center' },
})