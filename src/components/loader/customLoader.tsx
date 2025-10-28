import React from 'react';
import { ActivityIndicator, StyleSheet, View } from 'react-native';
import { Color } from '../../constant/color';
import LinearGradient from 'react-native-linear-gradient';
import { Size } from '../../constant/size';

interface Props {
    loading: boolean
}

const CustomLoader = ({ loading }: Props) => {
    if (!loading) {
        return null;
    }
    return (

        <View style={{
            width: "100%",
            height: "100%",
            justifyContent: 'center',
            alignItems: 'center',
            zIndex: 100,
            position: 'absolute',
            backgroundColor: '#00000090',
        }}>
            <LinearGradient
                colors={Size.isAndroid() ? [Color.primary, Color.middle, Color.secondary] : [Color.secondary, Color.middle, Color.primary,]}
                locations={Size.isAndroid() ? [0, 0.3, 0.7] : [1, 0.3, 0.0]}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 1 }}
                style={{ borderRadius: 10 }}
            >
                <View style={{
                    borderRadius: 10,
                    height: 60,
                    justifyContent: 'center',
                    alignItems: 'center',
                    width: 60
                }}>
                    <ActivityIndicator size="small" color={"#ffffff"} />
                </View>
            </LinearGradient>
        </View>
    )
}

export default CustomLoader;

const styles = StyleSheet.create({

})