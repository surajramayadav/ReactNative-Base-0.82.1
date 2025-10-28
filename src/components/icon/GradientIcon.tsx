import React from 'react';
import MaskedView from '@react-native-masked-view/masked-view';
import LinearGradient from 'react-native-linear-gradient';
import { Color } from '../../constant/color';
import Vector from './vector';
import { Size } from '../../constant/size';


const GradientIcon = (props: any) => {
    return (
        <MaskedView maskElement={<Vector {...props} />}>
            <LinearGradient
                colors={Size.isAndroid() ? [Color.primary, Color.middle, Color.secondary] : [Color.secondary, Color.middle, Color.primary,]}
                locations={Size.isAndroid() ? [0.4, 0.5, 0.8] : [0.7, 0.2, 0.3]}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 1 }}
            >

                <Vector
                    name={props.name}
                    icon={props.icon}
                    color={props.color}
                    size={props.size}
                    styles={{
                        opacity: 0,
                    }}
                />
            </LinearGradient>
        </MaskedView>
    );
};

export default GradientIcon;