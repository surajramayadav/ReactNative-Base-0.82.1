import React from 'react'
import { Pressable, StyleSheet, View, } from 'react-native'
import Vector from '../icon/vector'
import { Size } from '../../constant/size'
import { Fonts } from '../../constant/fonts'
import useThemeColors from '../../hooks/useThemeColors'
import Text from '../global/MyText'
import { Color } from '../../constant/color'

interface Props {
    background?: boolean
    screen1?: Function,
    screen2?: Function,
    setting?: boolean,
    title: string,
    filter?: boolean
    back?: boolean
    cross?: boolean
    drawer?: boolean
    search?: boolean
    rightNull?: boolean
    skip?: boolean

}

export default function Header(
    { background = true, screen1 = () => { }, setting = false, title, filter = false, back = false, screen2 = () => { },
        cross = false, drawer = false, search = false, rightNull = false, skip = false }: Props) {
    const { txt, isDark } = useThemeColors()
    return (
        <View style={[styles.container, { backgroundColor: background ? isDark ? Color.black : Color.white : Color.white }]}>
            <Pressable onPress={() => {
                screen1()
            }}>
                {drawer && <Vector name='list-ul'
                    icon='FontAwesome5'
                    color={background ? txt : Color.black}
                    size={Size.RPFont(3)} />}
                {setting && <Vector name='settings'
                    icon='Feather'
                    color={background ? txt : Color.black}
                    size={Size.RPFont(3)} />}
                {back && <Vector name='arrowleft'
                    icon='AntDesign'
                    color={background ? txt : Color.black}
                    size={Size.RPFont(3)} />}
            </Pressable>
            <View>
                <Text style={[styles.txt, { color: background ? txt : Color.black }]}>{title}</Text>
            </View>

            <Pressable onPress={() => {
                screen2()
            }}>
                {filter && <Vector name='sliders'
                    icon='Feather'
                    color={background ? txt : Color.black}
                    size={Size.RPFont(3)} />}
                {cross && <Vector name='close'
                    icon='AntDesign'
                    color={background ? txt : Color.black}
                    size={Size.RPFont(3)} />}
                {search && <Vector name='search1'
                    icon='AntDesign'
                    color={background ? txt : Color.black}
                    size={Size.RPFont(3)} />}
                {skip && <Text style={{ color: Color.penBlue, fontSize: Size.RPFont(2) }}>Skip</Text>}
                {rightNull && <View style={{ height: Size.RPFont(3), width: Size.RPFont(4) }} />}
            </Pressable>

        </View>
    )
}

const styles = StyleSheet.create({
    container: {

        alignItems: 'center',
        justifyContent: 'space-between',
        flexDirection: 'row',
        padding: Size.RPFont(1),
    },
    txt: {
        fontSize: Size.RPFont(2.5),
        fontFamily: Fonts.ubuntu_medium,
    },
    image: {
        width: Size.RPWidth(6), height: Size.RPHeight(3),
        resizeMode: 'contain'
    }

})