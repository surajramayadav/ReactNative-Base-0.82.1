import React from 'react'
import Wrapper from '../../components/wrapper/warpper'
import Header from '../../components/header/header'
import { NavigationProp } from '@react-navigation/core'
import { FlatList, StyleSheet, Switch, View } from 'react-native'
import { Size } from '../../constant/size'
import { Color } from '../../constant/color'
import Vector from '../../components/icon/vector'
import useThemeColors from '../../hooks/useThemeColors'
import VirtualizedList from '../../components/virtualizesList/virtualizedList'
import NormalButton from '../../components/button/normalButton'
import Text from '../../components/global/MyText'
import Divider from '../../components/divider/divider'
import AsyncStorage from '@react-native-async-storage/async-storage'

interface Props {
    navigation: NavigationProp<any, any>
}



export default function Setting({ navigation }: Props) {

    const { txt, isDark, settheme, theme, bg } = useThemeColors()

    const renderItem = (number: any, data: any) => {
        const { item, index } = data
        return (
            <View>
                <View style={styles.row}>
                    <View style={[styles.box, { backgroundColor: bg }]}>
                        <Vector name={item.iconName} icon={item.icon} size={Size.RPFont(2.5)} color={txt} />
                        <Text style={styles.txt}>{item.title}</Text>
                    </View>
                    <Vector name="right" icon="AntDesign" size={Size.RPFont(2)} color={txt} />
                </View>
                {number != index + 1 && <Divider />}
            </View>
        )
    }

    const headerFirstScreen = () => {
        navigation.goBack()
    }
    return (
        <Wrapper>
            <Header back={true} rightNull={true} title="Settings" screen1={headerFirstScreen} />
            <View style={[styles.container, { backgroundColor: isDark ? Color.black : Color.lightGray }]}>
                <VirtualizedList>
                    {/* ===============Theme =======================*/}
                    <View style={styles.boxContainer}>
                        <View style={[styles.box, { borderRadius: 10, backgroundColor: bg }]}>
                            <View style={styles.box}>
                                <Vector name='moon' icon='Feather' size={Size.RPFont(2.5)} color={txt} />
                                <Text style={styles.txt}>Dark Mode</Text>
                            </View>
                            <Switch
                                style={styles.switch}
                                value={theme}
                                trackColor={{ true: Color.green }}
                                onChange={() => settheme(!theme)}
                            />
                        </View>
                        {/* =================User Data ==================*/}
                        <View style={[styles.box, { borderRadius: 10, marginTop: Size.RPFont(2), backgroundColor: bg }]}>
                            <FlatList
                                data={userData}
                                keyExtractor={(item: any) => item.id}
                                renderItem={(data: any) => renderItem(userData.length, data)} />
                        </View>
                        {/* ================Account Data=================== */}
                        <View style={{ marginLeft: Size.RPFont(2), marginTop: Size.RPFont(2) }}>
                            <Text style={styles.accountText}>Account</Text>
                        </View>
                        <View style={[styles.box, { borderRadius: 10, marginTop: Size.RPFont(2), backgroundColor: bg }]}>
                            <FlatList
                                data={accountData}
                                keyExtractor={(item: any) => item.id}
                                renderItem={(data: any) => renderItem(accountData.length, data)} />
                        </View>
                    </View>
                    <View style={{ marginBottom: Size.RPFont(3) }}>
                        <NormalButton press={async () => {
                            await AsyncStorage.clear()
                            navigation.reset({
                                index: 0, // Navigate to the first screen in the stack
                                routes: [{ name: "PhoneNumber" }] // Route you want to navigate to
                            });
                        }} title="Log Out" />
                    </View>
                </VirtualizedList>

            </View>
        </Wrapper>
    )
}

const styles = StyleSheet.create({
    container: {
        flex: 1,

    },
    boxContainer: {
        flex: 1,
        margin: Size.RPFont(2),
    },
    box: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        padding: 10,

    },
    txt: {
        marginLeft: Size.RPFont(2),
        fontSize: Size.body
    },
    row: {
        width: Size.RPWidth(85),
        flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingTop: Size.RPFont(1)
    },
    accountText: {
        fontSize: Size.RPFont(2)
    },
    divider: { marginTop: 10, borderWidth: 0.4, borderColor: Color.lightGray },
    switch: {
    }
})


const userData = [
    {
        id: 1,
        iconName: "user",
        icon: "Feather",
        title: "Profile",
    },
    {
        id: 2,
        iconName: "sliders",
        icon: "FontAwesome",
        title: "Preferences",
    },
    {
        id: 3,
        iconName: "bell-badge-outline",
        icon: "MaterialCommunityIcons",
        title: "Notifications",
    },
]


const accountData = [
    {
        id: 1,
        iconName: "settings",
        icon: "Feather",
        title: "Account Settings",
    },
    {
        id: 2,
        iconName: "folder-information-outline",
        icon: "MaterialCommunityIcons",
        title: "Privacy Settings",
    },
    {
        id: 3,
        iconName: "report",
        icon: "Octicons",
        title: "Safety & Reporting",
    },
    {
        id: 4,
        iconName: "credit-card",
        icon: "Octicons",
        title: "Billing & Subscription",
    },
    {
        id: 5,
        iconName: "help-circle",
        icon: "Feather",
        title: "Help Center",
    },
    {
        id: 6,
        iconName: "infocirlceo",
        icon: "AntDesign",
        title: "About Us",
    },

]