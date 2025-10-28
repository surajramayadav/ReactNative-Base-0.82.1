import { Pressable, View } from 'react-native'
import React from 'react'
import Vector from '../icon/vector'
import useThemeColors from '../../hooks/useThemeColors'
import FastImageLoad from '../fastImage/FastImageLoad'
import { Size } from '../../constant/size'
import { Color } from '../../constant/color'
import Text from '../global/MyText'
import { goBack } from '../../function/navigate'
import { NavigationProp } from '@react-navigation/native'

interface Props {
    navigation: NavigationProp<any, any>
    press: Function
}

export default function ChatHeader({ navigation, press }: Props) {
    const { txt } = useThemeColors()
    return (
        <View style={{
            flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', padding: Size.RPFont(1), borderBottomWidth: 0.3, borderColor: Color.lightGray
        }}>
            <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                <Pressable onPress={() => goBack(navigation)}>
                    <Vector name='left' icon='AntDesign' size={20} color={txt} styles={{ marginRight: Size.RPFont(1) }} />
                </Pressable>
                <Pressable onPress={() => press()}>
                    <FastImageLoad
                        url={"https://images.pexels.com/photos/1084554/pexels-photo-1084554.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2"}
                        styles={{ height: 50, width: 50, borderRadius: 50, marginRight: Size.RPFont(1) }} />
                </Pressable>
                <Pressable onPress={() => press()}>
                    <Text style={{ marginLeft: Size.RPFont(1) }}>Amara</Text>
                </Pressable>

            </View>
            <View>
                <Vector name='dots-three-vertical' icon='Entypo' size={20} color={txt} />
            </View>
        </View>
    )
}
