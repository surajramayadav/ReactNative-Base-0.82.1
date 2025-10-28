import { View, StyleSheet, Switch, FlatList } from 'react-native'
import React from 'react'
import Wrapper from '../../components/wrapper/warpper'
import Header from '../../components/header/header'
import { NavigationProp } from '@react-navigation/native'
import useThemeColors from '../../hooks/useThemeColors'
import { Size } from '../../constant/size'
import { Color } from '../../constant/color'
import VirtualizedList from '../../components/virtualizesList/virtualizedList'
import Divider from '../../components/divider/divider'
import Slider from '@react-native-community/slider'
import Text from '../../components/global/MyText'
interface Props {
    navigation: NavigationProp<any, any>
}

export default function Filter({ navigation }: Props) {

    const { isDark, bg } = useThemeColors()
    const [FormData, setFormData] = React.useState<any>({
        men: false,
        women: false,
        nonbinary: false,
        everyone: false,
        location: 4,
        locationSee: false,
        age: 28,
        ageSee: false,
        height: 173,
        heightSee: false
    })

    const renderItem = (number: any, data: any) => {
        const { item, index } = data

        return (
            <View>
                <View style={styles.row}>
                    <Text style={styles.txt}>{item.title}</Text>
                    <Switch
                        style={styles.switch}
                        value={true}
                        trackColor={{ true: Color.green }}
                    // onChange={callFunction}
                    />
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
            <Header back={true} rightNull={true} title="Narrow Your Search" screen1={headerFirstScreen} />
            <View style={[styles.container, { backgroundColor: isDark ? Color.black : Color.lightGray }]}>
                <VirtualizedList>
                    {/* ===============Theme =======================*/}


                    <View style={styles.boxContainer}>
                        <View style={{ marginLeft: Size.RPFont(2), marginTop: Size.RPFont(1) }}>
                            <Text style={styles.accountText}>Who do you want to date</Text>
                        </View>

                        {/* =================User Data ==================*/}
                        <View style={[styles.box, { borderRadius: 10, marginTop: Size.RPFont(2), backgroundColor: bg }]}>
                            <FlatList
                                data={date}
                                keyExtractor={(item: any) => item.id}
                                renderItem={(data: any) => renderItem(date.length, data)} />
                        </View>
                        {/* ================Location Data=================== */}
                        <View style={{ marginLeft: Size.RPFont(2), marginTop: Size.RPFont(2) }}>
                            <Text style={styles.accountText}>Location</Text>
                        </View>

                        <View style={[styles.distance, { borderRadius: 10, marginTop: Size.RPFont(2), backgroundColor: bg }]}>
                            <Text style={styles.txt}>{`Upto ${FormData.location} miles away`}</Text>
                            <Slider
                                style={styles.slider}
                                value={FormData.location}
                                minimumValue={0}
                                maximumValue={20}
                                step={1}
                                minimumTrackTintColor={Color.penBlue}
                                maximumTrackTintColor={Size.isAndroid() ? Color.darkGray : Color.lightGray}
                                thumbTintColor={Color.penBlue}
                                // onValueChange={(e) => }
                                onSlidingComplete={(e) => setFormData({ ...FormData, location: e })}
                            />
                            <Divider />
                            <View style={styles.row}>
                                <Text style={styles.txt}>See people slightly further</Text>
                                <Switch
                                    style={styles.switch}
                                    value={FormData.locationSee}
                                    trackColor={{ true: Color.green }}
                                    onChange={() => setFormData({ ...FormData, locationSee: !FormData.locationSee })}
                                />
                            </View>
                        </View>
                        {/* ================age Data=================== */}
                        <View style={{ marginLeft: Size.RPFont(2), marginTop: Size.RPFont(2) }}>
                            <Text style={styles.accountText}>Preferred age range</Text>
                        </View>
                        <View style={[styles.distance, { borderRadius: 10, marginTop: Size.RPFont(2), backgroundColor: bg }]}>
                            <Text style={styles.txt}>{`Between 18 and ${FormData.age}`}</Text>
                            <Slider
                                style={styles.slider}
                                value={FormData.age}
                                minimumValue={0}
                                maximumValue={50}
                                minimumTrackTintColor={Color.penBlue}
                                maximumTrackTintColor={Size.isAndroid() ? Color.darkGray : Color.lightGray}
                                thumbTintColor={Color.penBlue}
                                onSlidingComplete={(e) => setFormData({ ...FormData, age: e })}
                                step={1}
                            />
                            <Divider />
                            <View style={styles.row}>
                                <Text style={styles.txt}>This is a deal breaker</Text>
                                <Switch
                                    style={styles.switch}
                                    value={FormData.ageSee}
                                    trackColor={{ true: Color.green }}
                                    onChange={() => setFormData({ ...FormData, ageSee: !FormData.ageSee })}
                                />
                            </View>
                        </View>

                        {/* ================height Data=================== */}
                        <View style={{ marginLeft: Size.RPFont(2), marginTop: Size.RPFont(2) }}>
                            <Text style={styles.accountText}>Preferred height</Text>
                        </View>
                        <View style={[styles.distance, { borderRadius: 10, marginTop: Size.RPFont(2), backgroundColor: bg }]}>
                            <Text style={styles.txt}>{`Between 0 and ${FormData.height}`}</Text>
                            <Slider
                                style={styles.slider}
                                minimumValue={0}
                                value={FormData.height}
                                maximumValue={200}
                                minimumTrackTintColor={Color.penBlue}
                                maximumTrackTintColor={Size.isAndroid() ? Color.darkGray : Color.lightGray}
                                thumbTintColor={Color.penBlue}
                                step={1}
                                onSlidingComplete={(e) => setFormData({ ...FormData, height: e })}
                            />
                            <Divider />
                            <View style={styles.row}>
                                <Text style={styles.txt}>This is a deal breaker</Text>
                                <Switch
                                    style={styles.switch}
                                    value={FormData.heightSee}
                                    trackColor={{ true: Color.green }}
                                    onChange={() => setFormData({ ...FormData, heightSee: !FormData.heightSee })}
                                />
                            </View>
                        </View>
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
        flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingTop: Size.RPFont(1), paddingBottom: Size.RPFont(1)
    },
    accountText: {
        fontSize: Size.RPFont(2)
    },
    switch: {
    },
    distance: {
        flexDirection: 'column',
        justifyContent: 'center',
        padding: 10,
    },
    slider: { width: Size.RPWidth(80), height: Size.RPHeight(10), marginVertical: Size.isAndroid() ? Size.RPFont(-1) : Size.RPFont(2), marginLeft: Size.RPFont(2), }

})

const date = [
    { id: 1, title: "Men", key: "men" },
    { id: 2, title: "Women", key: "women" },
    { id: 3, title: "Non-binary", key: "non" },
    { id: 4, title: "Open to dating everyone", key: "everyone" }

]