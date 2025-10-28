import React from 'react'
import { Pressable, StyleSheet, View, Modal } from 'react-native'
import Vector from '../icon/vector'
import { Size } from '../../constant/size'
import { Fonts } from '../../constant/fonts'

import useThemeColors from '../../hooks/useThemeColors'
import Text from '../global/MyText'
import { goBack, navigationTo } from '../../function/navigate'
import { NavigationProp } from '@react-navigation/core'
import { Color } from '../../constant/color'

interface Props {
    navigation: NavigationProp<any, any>
    screen1?: string,
    screen2?: string,
    setting?: boolean,
    title: string,
    filter?: boolean
    back?: boolean
    cross?: boolean
    drawer?: boolean
    iconColor: string
    background: string
    txtColor: string
    search?: boolean
}

export default function HeaderWithoutTheme({ navigation, screen1 = "", setting = false, title, filter = false, back = false, screen2 = "", cross = false, drawer = false, iconColor, background, txtColor, search }: Props) {
    return (
        <View style={[styles.container, { backgroundColor: background }]}>
            <Pressable onPress={() => {
                if (screen1 == "") {
                    goBack(navigation)
                } else {
                    navigationTo(navigation, screen1)
                }
            }}>
                {drawer && <Vector name='list-ul'
                    icon='FontAwesome5'
                    color={iconColor}
                    size={Size.RPFont(3)} />}
                {setting && <Vector name='settings'
                    icon='Feather'
                    color={iconColor}
                    size={Size.RPFont(3)} />}
                {back && <Vector name='arrowleft'
                    icon='AntDesign'
                    color={iconColor}
                    size={Size.RPFont(3)} />}
            </Pressable>
            <View>
                <Text style={[styles.txt, { color: txtColor }]}>{title}</Text>
            </View>

            <Pressable onPress={() => {
                if (screen2 == "") {
                    goBack(navigation)
                } else {
                    navigationTo(navigation, screen2)
                }
            }}>
                {filter && <Vector name='sliders'
                    icon='Feather'
                    color={iconColor}
                    size={Size.RPFont(3)} />}
                {cross && <Vector name='close'
                    icon='AntDesign'
                    color={iconColor}
                    size={Size.RPFont(3)} />}
                {search && <Vector name='search1'
                    icon='AntDesign'
                    color={iconColor}
                    size={Size.RPFont(3)} />}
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