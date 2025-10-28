import { View, StyleSheet, Text } from 'react-native'
import React from 'react'
import SafeAreaWrapper from '../../../components/wrapper/safeAreaWrapper';
import GradientWrapper from '../../../components/wrapper/gradientWrapper';
import { Color } from '../../../constant/color';
import { Fonts } from '../../../constant/fonts';
import { Size } from '../../../constant/size';
import AsyncStorage from '@react-native-async-storage/async-storage';

export default function Splash(props: any) {

    const checkLoginStatus = async () => {
        const isLogin = JSON.parse(await AsyncStorage.getItem('isLogin') || 'false');
        console.log(isLogin)
        setTimeout(() => {
            // if (isLogin) {
            props.navigation.replace('Home')
            // } else {
            //     props.navigation.replace('PhoneNumber')
            // }
        }, 3000);
    }
    React.useEffect(() => {
        checkLoginStatus()
    }, [])

    return (
        <SafeAreaWrapper>
            <GradientWrapper>
                <View style={styles.container} >
                    <Text style={styles.txt}>Instant</Text>
                </View>
            </GradientWrapper>
        </SafeAreaWrapper>
    );
};


const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
    },
    txt: {
        fontSize: Size.large,
        color: Color.white,
        fontFamily: Fonts.ubuntu_medium
    }

});
