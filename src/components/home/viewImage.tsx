import React from 'react'
import { View } from 'react-native'
import FastImageLoad from '../fastImage/FastImageLoad';

interface Props {
    viewProfileData: any,
}

export default function ViewImage({ viewProfileData }: Props) {

    return (
        <View style={{ flex: 1, }}>
            <FastImageLoad url={viewProfileData} styles={{ flex: 1 }} />
        </View>
    )
}
