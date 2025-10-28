import React from 'react'
import FastImage from 'react-native-fast-image'

interface Props {
  url: any
  styles?: any,
}

export default function FastImageLoad({ url, styles = {} }: Props) {
  return (
    <FastImage
      style={styles}
      source={{
        uri: url,
        priority: FastImage.priority.high,
      }}
    // resizeMode={FastImage.resizeMode.contain}
    />
  )
}