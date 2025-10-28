import { View, Text, ImageBackground, StyleSheet } from 'react-native'
import React from 'react'
import { Size } from '../../constant/size'
import { Color } from '../../constant/color'
import FloatingButton from '../button/floatingButton'
import FloatingGradient from '../button/floatingGradient'
import { Fonts } from '../../constant/fonts'

interface Props {
    chatData: any,
    index: number,
}

export default function Swiper({ chatData, index, }: Props) {
    console.log("@@@@@@@@@@@@@@",chatData[index])
    return (
        <ImageBackground
            borderRadius={20} source={{uri:chatData[index].photo[0].url}} style={styles.bgImgContainer}>
            <View style={styles.bgImgContainer}>
                <View style={styles.imgsubContainer}>
                    <View>
                        <View style={{ height: 20, borderEndWidth: 4, borderTopLeftRadius: 10, borderTopRightRadius: 10, borderColor: 'white' }} />
                        <View style={{ height: 20, borderEndWidth: 4, borderColor: 'grey' }} />
                        <View style={{ height: 20, borderEndWidth: 4, borderColor: 'grey' }} />
                        <View style={{ height: 20, borderEndWidth: 4, borderBottomLeftRadius: 10, borderBottomRightRadius: 10, borderColor: 'grey' }} />
                    </View>
                    <FloatingButton name='share' icon='Feather' size={20} color={Color.black} whsize={40} />
                </View>
                <View style={styles.imgBgBottomContainer}>
                    <Text style={styles.imgTxtTitle}>{chatData[index].name} | {chatData[index].age}</Text>
                    <View>
                        <View style={{ marginVertical: Size.RPFont(2) }}>
                            <FloatingButton name='close' icon='AntDesign' size={20} color={Color.black} whsize={50} />
                        </View>
                        <View style={{ marginBottom: Size.RPFont(2) }}>
                            <FloatingGradient name='gift' icon='AntDesign' size={20} color={Color.white} whsize={50} />
                        </View>
                        <FloatingButton name='check' icon='AntDesign' size={20} color={Color.black} whsize={50} />
                    </View>
                </View>
            </View>
        </ImageBackground>
    )
}


const styles = StyleSheet.create({

    bgImgContainer: {
        flex: 1, height: Size.RPHeight(70), width: Size.RPWidth(95), shadowColor: '#000',
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.8,
        shadowRadius: 1,
    },
    imgsubContainer: { flex: 1, marginTop: Size.RPFont(2), marginHorizontal: Size.RPFont(2), flexDirection: 'row', justifyContent: 'space-between', },

    imgTxtTitle: { fontSize: Size.small, color: Color.white, fontFamily: Fonts.ubuntu_bold, textTransform: 'capitalize' },
    imgBgBottomContainer: { margin: Size.RPFont(2), flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-end' },

})