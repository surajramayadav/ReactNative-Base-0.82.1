import { View, Pressable } from 'react-native'
import React from 'react'
import { Color } from '../../constant/color'
import { Size } from '../../constant/size'
import Vector from '../icon/vector'
import Divider from '../divider/divider'
import ImagePicker from 'react-native-image-crop-picker';
import Text from '../../components/global/MyText'
import useThemeColors from '../../hooks/useThemeColors'
import { logger } from '../../log/log'

export default function ImagePickerComponent({ closeModal, SavePhoto, selectedImageId, RemoveImage, uploadImage }: any) {

    const { bg } = useThemeColors()
    const openCamera = () => {
        ImagePicker.openCamera({
            width: 300,
            height: 400,
            cropping: true,
            useFrontCamera: true,
        }).then(image => {
            SavePhoto(selectedImageId, image, "camera")
        closeModal()
        }).catch(err => console.log("error", err));
    }

    const openPicker = () => {
        
        ImagePicker.openPicker({
            width: 300,
            height: 400,
            cropping: true,
            multiple: true,
        }).then(images => {
            logger("image",images)
            SavePhoto(selectedImageId, images, "choose")
            closeModal()
        }).catch(err => console.log("error", err));
    }

    const removePick = () => {
        RemoveImage(selectedImageId)
        closeModal()
    }

    return (
        <View style={{
            padding: Size.RPFont(2),
            backgroundColor: bg,
            borderTopLeftRadius: 20, borderTopRightRadius: 20,
        }}>
            <View style={{
                alignSelf: 'center', justifyContent: 'center', height: Size.RPHeight(1),
                width: Size.RPWidth(10), backgroundColor: Color.darkGray, borderRadius: 50
            }} />


            <View style={{ marginTop: Size.RPFont(2) }}>
                <Pressable onPress={openCamera}>
                    <IconText title="Take photo" iconName="camera" icon="Feather" /></Pressable>
                <Pressable onPress={openPicker}>
                    <IconText title="Choose from library" iconName="photo" icon="FontAwesome" /></Pressable>
                {uploadImage[selectedImageId - 1].url != "" && <Pressable onPress={removePick}>
                    <IconText title="Remove current photo" iconName="delete-outline" icon="MaterialCommunityIcons" red={true} />
                </Pressable>}

            </View>
        </View>
    )
}



const IconText = ({ title, iconName, icon, red = false }: any) => {
    const { txt } = useThemeColors()

    return (
        <View>
            <View style={{ flexDirection: 'row', alignItems: 'center', marginVertical: Size.RPFont(1), }}>
                <Vector name={iconName} icon={icon} size={25} color={red ? Color.red : txt} />
                <Text style={{ marginLeft: Size.RPFont(2), fontSize: Size.RPFont(2.5), color: red ? Color.red : txt }}>{title}</Text>
            </View>
            <Divider />
        </View>
    )
}