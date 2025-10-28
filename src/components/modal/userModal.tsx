import { View, StyleSheet, Pressable, FlatList } from 'react-native'
import React from 'react'
import { Size } from '../../constant/size'
import { Color } from '../../constant/color'
import VirtualizedList from '../virtualizesList/virtualizedList';
import Vector from '../icon/vector';
import useThemeColors from '../../hooks/useThemeColors';
import Box from '../home/box';
import { Fonts } from '../../constant/fonts';
import FastImageLoad from '../fastImage/FastImageLoad';
import FloatingButton from '../button/floatingButton';
import IconBox from '../home/iconBox';
import { NavigationProp } from '@react-navigation/native';
import Text from '../global/MyText'
import Modal from "react-native-modal";
import ViewImage from '../home/viewImage';


interface Props {
    navigation: NavigationProp<any, any>
    hideProfile: Function
    profileData: any
    index: number,
}

export default function UserViewProfile({ hideProfile, profileData, index }: Props) {
    const { txt, isDark } = useThemeColors()
    const [viewProfile, setviewProfile] = React.useState(false)
    const [viewProfileData, setviewProfileData] = React.useState("")

    const renderBox = ({ item, index }: any) => {
        return (
            <IconBox size={20} data={item} index={index} />
        )
    }


    const viewImage = (url: string) => {
        setviewProfileData(url)
        setviewProfile(true)
    }



    return (

        <View style={{ flex: 1 }}>
            <Pressable onPress={() => hideProfile(false)} style={{ flex: 0.2, }} />

            <View style={{ flex: 0.8, backgroundColor: isDark ? Color.black : Color.white, borderTopRightRadius: 20, borderTopLeftRadius: 20 }}>

                <View style={{}}>
                    <VirtualizedList>
                        <View style={styles.subContainer}>
                            {/*============== ImageBackgroud==================== */}
                            <Pressable onPress={() => viewImage(profileData[index].img[0].uri)}>
                                <FastImageLoad url={profileData[index].img[0].uri} styles={styles.fastimage} />
                                <View style={{ position: 'absolute', height: Size.RPHeight(70), width: Size.RPWidth(95) }}>
                                    <View style={{
                                        flexDirection: 'row', justifyContent: 'flex-end', marginTop: Size.RPFont(2),
                                    }}>
                                        <View style={{ marginRight: Size.RPFont(2) }}>
                                            <FloatingButton name='close' icon='AntDesign' size={20} color={Color.black} whsize={40} press={hideProfile} />
                                        </View>
                                    </View>
                                    <View style={{ flex: 1, justifyContent: 'flex-end', marginBottom: Size.RPFont(2), }}>
                                        <Text style={styles.imgTxtTitle}>{profileData[index].name} | {profileData[index].age}</Text>
                                    </View>

                                </View>
                            </Pressable>
                            {/* =========================userData =========================*/}
                            <View style={{ margin: Size.RPFont(1.5), marginTop: Size.RPFont(3) }}>
                                {/* ==========status==============  */}
                                <View style={{ marginHorizontal: Size.RPFont(2) }}>
                                    <Text style={{ textAlign: 'justify', lineHeight: 25 }}>{profileData[index].status}</Text>
                                </View>
                                <View style={styles.subheading}>
                                    <Vector name="github" icon='Feather' size={15} color={txt} styles={{ marginRight: Size.RPFont(1) }} />
                                    <Text style={{ fontSize: Size.RPFont(2), fontFamily: Fonts.ubuntu_bold }}>My Basic</Text>
                                </View>
                                <Box title1='Height' title2='Sign' data1={profileData[index].basic?.height} data2={profileData[index].basic?.sign} />
                                <Box title1='Smoke' title2='Interested in' data1={profileData[index].basic?.smoke} data2={profileData[index].basic?.interested} />
                                <Box title1='Looking for' title2='Kids' data1={profileData[index].basic?.lookingFor} data2={profileData[index].basic?.kids} />

                                {/* =======================user Second Image============================ */}

                                <View style={{ marginVertical: Size.RPFont(3) }}>
                                    <Pressable onPress={() => viewImage(profileData[index].img[1].uri)}>
                                        <FastImageLoad url={profileData[index].img[1].uri} styles={styles.fastimage} />
                                    </Pressable>
                                </View>

                                {/* ================user interest================== */}

                                <View style={styles.subheading}>
                                    <Vector name="heart" icon='Feather' size={15} color={txt} styles={{ marginRight: Size.RPFont(1) }} />
                                    <Text style={{ fontSize: Size.RPFont(2), fontFamily: Fonts.ubuntu_bold }}>Interest</Text>
                                </View>
                                <FlatList
                                    numColumns={2}
                                    data={profileData[index].interest}
                                    keyExtractor={(item: any) => item.id}
                                    renderItem={renderBox}
                                />

                                {/* =======================user Third Image============================ */}

                                <View style={{ marginVertical: Size.RPFont(3) }}>
                                    <Pressable onPress={() => viewImage(profileData[index].img[2].uri)}>
                                        <FastImageLoad url={profileData[index].img[2].uri} styles={styles.fastimage} />
                                    </Pressable>
                                </View>

                                {/*=================== questions ====================*/}

                                <View style={[styles.box, { backgroundColor: isDark ? Color.primaryblack : Color.lightGray }]}>
                                    <Text style={{ fontSize: Size.RPFont(1.5), marginLeft: Size.RPFont(2), color: isDark ? Color.white : Color.darkGray, marginTop: Size.RPFont(1) }}>Favourite quality in a person</Text>
                                    <Text numberOfLines={1} style={styles.question}>Intelligence, health, happy, kind</Text>
                                </View>


                                {/* =======================user Fourth Image============================ */}

                                <View style={{ marginVertical: Size.RPFont(3) }}>
                                    <Pressable onPress={() => viewImage(profileData[index].img[3].uri)}>
                                        <FastImageLoad url={profileData[index].img[3].uri} styles={styles.fastimage} />
                                    </Pressable>
                                </View>

                                {/*=================== Location ====================*/}

                                <View style={[styles.box, { backgroundColor: isDark ? Color.primaryblack : Color.lightGray }]}>
                                    <Text style={{ fontSize: Size.RPFont(1.5), marginLeft: Size.RPFont(2), color: isDark ? Color.white : Color.darkGray, marginTop: Size.RPFont(1), }}>{profileData[index].name}'s location...</Text>
                                    <Text style={{ marginLeft: Size.RPFont(2), marginTop: Size.RPFont(1.5), fontSize: Size.RPFont(2.5), textTransform: 'capitalize' }}>26 miles Away</Text>
                                </View>

                                {/*==================== like dislike button ========================*/}



                                <View style={{ alignItems: 'center', justifyContent: 'center', marginVertical: Size.RPFont(2) }}>
                                    <Text style={{ color: Color.darkGray }}>Hide & Report</Text>
                                </View>



                            </View>
                        </View>


                    </VirtualizedList>
                </View>

            </View>
            <Modal isVisible={viewProfile} animationIn={'zoomIn'} animationOut={'zoomOut'} swipeDirection={["left", 'right']} onSwipeMove={() => setviewProfile(false)}
                onBackButtonPress={() => setviewProfile(false)}
                onBackdropPress={() => setviewProfile(false)} style={{ margin: 0 }}>
                <ViewImage viewProfileData={viewProfileData} />
            </Modal>

        </View>
    )
}

const styles = StyleSheet.create({
    imgContainer: { flex: 1, marginTop: Size.RPFont(2), marginHorizontal: Size.RPFont(2), justifyContent: 'space-between', },
    subContainer: { alignItems: 'center', },
    imgBgBottomContainer: { margin: Size.RPFont(2), flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-end' },
    subheading: { marginTop: Size.RPFont(3), flexDirection: 'row', alignItems: 'center', marginLeft: Size.RPFont(2) },
    box: { width: Size.RPWidth(95), height: Size.RPHeight(10), backgroundColor: Color.lightGray, borderRadius: 10, },
    imgTxtTitle: { fontSize: Size.small, color: Color.white, fontFamily: Fonts.ubuntu_bold, textTransform: 'capitalize', marginLeft: Size.RPFont(2) },
    question: { marginLeft: Size.RPFont(2), marginTop: Size.RPFont(1.5), fontSize: Size.RPFont(2.5), textTransform: 'capitalize', width: Size.RPWidth(85), },
    fastimage: { width: Size.RPWidth(95), height: Size.RPHeight(70), borderRadius: 20 }

})