import { FlatList, Pressable, StyleSheet, View } from 'react-native'
import React from 'react'
import Header from '../../components/header/header'
import Wrapper from '../../components/wrapper/warpper'
import { girl1, girl2, girl3, girl4 } from '../../assets/image'
import { Size } from '../../constant/size'
import { Color } from '../../constant/color'
import { Fonts } from '../../constant/fonts'

import VirtualizedList from '../../components/virtualizesList/virtualizedList'
import Vector from '../../components/icon/vector'
import Swiper from '../../components/home/swiper'
import Box from '../../components/home/box'
import IconBox from '../../components/home/iconBox'
import FloatingButton from '../../components/button/floatingButton'
import FloatingGradient from '../../components/button/floatingGradient'
import Text from '../../components/global/MyText'
import FastImageLoad from '../../components/fastImage/FastImageLoad'
import Modal from "react-native-modal";
import ViewImage from '../../components/home/viewImage'
import useHomeController from '../../view-controllers/useHomeController'
import CustomLoader from '../../components/loader/customLoader'

const Home = () => {

    const { viewProfile, viewProfileData, setviewProfile, index, viewImage, headerFirstScreen, headerSecondScreen,
        getUsers, userData, isLoading ,setindex} = useHomeController()



    const renderBox = ({ item, index }: any) => {
        return (
            <IconBox size={20} data={item} index={index} />
        )
    }



    React.useEffect(() => {
        getUsers()
    }, [])



    

    return (
        <Wrapper>

            <Header drawer={true} filter={true} title="Instant" screen1={headerFirstScreen} screen2={headerSecondScreen} />
           
            <Modal isVisible={viewProfile} animationIn={'zoomIn'} animationOut={'zoomOut'} swipeDirection={["left", 'right']} onSwipeMove={() => setviewProfile(false)}
                onBackButtonPress={() => setviewProfile(false)}
                onBackdropPress={() => setviewProfile(false)} style={{ margin: 0 }}>
                <ViewImage viewProfileData={viewProfileData} />
            </Modal>



        </Wrapper>
    )
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
    imgContainer: { flex: 1, marginTop: Size.RPFont(2), marginHorizontal: Size.RPFont(2), justifyContent: 'space-between', },
    subContainer: { alignItems: 'center', marginTop: Size.RPFont(2) },
    imgBgBottomContainer: { margin: Size.RPFont(2), flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-end' },
    subheading: { marginTop: Size.RPFont(3), flexDirection: 'row', alignItems: 'center', marginLeft: Size.RPFont(2) },
    box: { width: Size.RPWidth(95), height: Size.RPHeight(10), backgroundColor: Color.lightGray, borderRadius: 10, },
    question: { marginLeft: Size.RPFont(2), marginTop: Size.RPFont(1.5), fontSize: Size.RPFont(2.5), textTransform: 'capitalize', width: Size.RPWidth(85), },
    fastimage: { width: Size.RPWidth(95), height: Size.RPHeight(70), borderRadius: 20 }


})

const chatData = [
    {
        photo: [{ uri: "https://images.pexels.com/photos/18285325/pexels-photo-18285325/free-photo-of-a-woman-with-long-black-hair-and-a-grey-coat.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2" },
        { uri: "https://images.pexels.com/photos/16784239/pexels-photo-16784239/free-photo-of-fashion.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2" },
        { uri: "https://images.pexels.com/photos/1642228/pexels-photo-1642228.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2" },
        { uri: "https://images.pexels.com/photos/1084554/pexels-photo-1084554.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2" }],
        name: "zehra",
        status: "I have reached a point in life where I feel it is no longer necessary to try & impress anyone. If they like me the way I am, good & if they don’t, it’s their loss.",
        unread: 10,
        age: 24,
        time: "12.45",
        basic:
            { height: "5'10", sign: "cancer", smoke: "No", interested: "Women", lookingFor: "Relationship", kids: "None" },

        interest: [
            { id: 1, title: "photography", name: "camera", icon: "Entypo", color: Color.secondary },
            { id: 2, title: "dancing", name: "human-female-dance", icon: "MaterialCommunityIcons", color: Color.darkGray },
            { id: 3, title: "arts", name: "image", icon: "Feather", color: Color.primary },
            { id: 4, title: "being productive", name: "code-working", icon: "Ionicons", color: Color.yellow },
            { id: 5, title: "music", name: "headphones", icon: "Feather", color: Color.green },
            { id: 6, title: "shopping", name: "shopping-bag", icon: "Feather", color: Color.red },
        ],
        id: 1,

    },
    {
        img: girl2,
        name: "zehra",
        status: "I have reached a point in life where I feel it is no longer necessary to try & impress anyone. If they like me the way I am, good & if they don’t, it’s their loss.",
        unread: 10,
        time: "12.45 ",
        basic:
            { height: "5'10", sign: "cancer", smoke: "no", interested: "women", lookingFor: "relationship", kids: "none" },
        interest: [
            { id: 1, title: "photography", name: "camera", icon: "Entypo", color: Color.secondary },
            { id: 2, title: "dancing", name: "human-female-dance", icon: "MaterialCommunityIcons", color: Color.darkGray },
            { id: 3, title: "arts", name: "image", icon: "Feather", color: Color.primary },
            { id: 4, title: "being productive", name: "code-working", icon: "Ionicons", color: Color.yellow },
            { id: 5, title: "music", name: "headphones", icon: "Feather", color: Color.green },
            { id: 6, title: "shopping", name: "shopping-bag", icon: "Feather", color: Color.red },
        ],
        age: 24,
        id: 2,
    },
    {
        img: girl3,
        name: "zehra",
        status: "I have reached a point in life where I feel it is no longer necessary to try & impress anyone. If they like me the way I am, good & if they don’t, it’s their loss.",
        unread: 10,
        time: "12.45",
        basic:
            { height: "5'10", sign: "cancer", smoke: "no", interested: "women", lookingFor: "relationship", kids: "none" },
        age: 24,
        id: 3
    },
    {
        img: girl4,
        name: "zehra",
        status: "I have reached a point in life where I feel it is no longer necessary to try & impress anyone. If they like me the way I am, good & if they don’t, it’s their loss.",
        unread: 10,
        time: "12.45 ",
        basic:
            { height: "5'10", sign: "cancer", smoke: "no", interested: "women", lookingFor: "relationship", kids: "none" },
        age: 24,
        id: 4
    },
    {
        img: girl1,
        name: "zehra",
        status: "I have reached a point in life where I feel it is no longer necessary to try & impress anyone. If they like me the way I am, good & if they don’t, it’s their loss.",
        unread: 10,
        time: "12.45",
        age: 24,
        id: 5,
    },
    {
        img: girl2,
        name: "zehra",
        status: "I have reached a point in life where I feel it is no longer necessary to try & impress anyone. If they like me the way I am, good & if they don’t, it’s their loss.",
        unread: 10,
        time: "12.45",
        age: 24,
        id: 6,
    },
    {
        img: girl3,
        name: "zehra",
        status: "I have reached a point in life where I feel it is no longer necessary to try & impress anyone. If they like me the way I am, good & if they don’t, it’s their loss.",
        unread: 10,
        time: "12.45",
        age: 24,
        id: 7
    },
    {
        img: girl4,
        name: "zehra",
        status: "I have reached a point in life where I feel it is no longer necessary to try & impress anyone. If they like me the way I am, good & if they don’t, it’s their loss.",
        unread: 10,
        time: "12.45",
        age: 24,
        id: 8
    },
]



export default Home