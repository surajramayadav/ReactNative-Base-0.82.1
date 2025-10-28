import { View, TextInput, FlatList, Pressable } from 'react-native'
import React from 'react'
import { Color } from '../../constant/color'
import { Size } from '../../constant/size'
import Vector from '../icon/vector'
import { countryCode } from '../../json/countryCode'
import Divider from '../divider/divider'
import Text from '../global/MyTextWithoutTheme'

interface Props {
    getCountryCodeData: Function
}

export default function CountryCode({ getCountryCodeData }: Props) {

    const [outline, setoutline] = React.useState(false)
    const [sortcountryCode, setsortcountryCode] = React.useState(countryCode)

    const renderCountryCode = ({ item }: any) => {
        return (
            <>
                <Pressable onPress={() => getCountryCodeData(item)} style={{ flexDirection: 'row', alignItems: 'center' }}>
                    <Text style={{ fontSize: 20 }}>{item.Unicode}</Text>
                    <Text style={{ marginLeft: Size.RPFont(2) }}>{item.Name}</Text>
                </Pressable>
                <Divider />
            </>
        )
    }

    React.useEffect(() => {
        sortCountryCodeData()
    }, [])

    const sortCountryCodeData = () => {
        sortcountryCode.sort((a, b) => a.Name.localeCompare(b.Name));
        setsortcountryCode(sortcountryCode)
    }


    const searchCountry = (txt: string) => {

        const regex = new RegExp(txt, 'i'); // 'i' flag for case-insensitive matching
        const searchData = countryCode.filter(country => regex.test(country.Name));
        if (searchData.length > 0) {
            setsortcountryCode(searchData)
        } else {
            setsortcountryCode([])
        }

    }

    return (
        <View style={{
            flex: 0.7, justifyContent: 'flex-end', backgroundColor: Color.white,
            borderTopLeftRadius: 20, borderTopRightRadius: 20
        }}>
            <View style={{ marginTop: Size.RPFont(2) }}>
                <Text style={{ fontSize: Size.small, textAlign: 'center' }}>Select Country</Text>
                <View style={{
                    flexDirection: 'row', alignItems: 'center', margin: Size.RPFont(2),
                    borderWidth: 1, padding: Size.RPFont(0.5), paddingLeft: Size.RPFont(1), borderRadius: 10, width: Size.RPWidth(90),
                    borderColor: outline ? Color.primary : Color.darkGray
                }}>
                    <Vector name='search1' icon='AntDesign' size={20} color={Color.black} />
                    <View style={{ marginLeft: Size.RPFont(1), width: Size.RPWidth(70) }}>
                        <TextInput
                            placeholderTextColor={Color.darkGray}
                            style={{ color: Color.black }}
                            placeholder='Enter country name'
                            onFocus={() => setoutline(true)}
                            onBlur={() => setoutline(false)}
                            onChangeText={(e) => searchCountry(e)}
                        />
                    </View>
                </View>
            </View>
            <FlatList
                data={sortcountryCode}
                keyboardShouldPersistTaps="handled"
                keyExtractor={(item: any) => item.Name}
                renderItem={renderCountryCode}
                contentContainerStyle={{ marginTop: Size.RPFont(2), marginHorizontal: Size.RPFont(2) }}
                ItemSeparatorComponent={() => <View style={{ margin: Size.RPFont(1) }} />}
                ListEmptyComponent={() => <Text style={{ textAlign: 'center' }}>
                    Country not found</Text>}
            />
        </View>
    )
}