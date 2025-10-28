import { FlatList, View } from 'react-native'
import React from 'react'
import { logger } from '../../log/log'


interface Props {
    children: any
}

export default function VirtualizedList({ children, }: Props) {


    return (
        <FlatList
            data={[]}
            keyExtractor={() => "key"}
            renderItem={null}
            ListHeaderComponent={
                <View style={{}}>{children}</View>
            }
        />
    )

}