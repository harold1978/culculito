import { Colors } from '@/constants/theme';
import { globalS } from '@/styles/global-styles';
import * as Haptics from 'expo-haptics';
import React from 'react';
import { Platform, Pressable, Text } from 'react-native';
interface Props {
    label: string,
    color?: string,
    doblesize?: boolean,
    blackText?: boolean,
    onPress?: () => void,
}
const CalculatorButton = ({ label, color = Colors.darkgray, blackText = false, doblesize = false, onPress }: Props) => {
    const android = Platform.OS === 'android';
    return (
        <Pressable style={({ pressed }) => ({
            ...globalS.button, backgroundColor: color, opacity: pressed ? 0.5 : 1, width: doblesize ? 180 : 80
        })} onPress={() => {
            if (android) {
                Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Heavy);
            }
            onPress!();
        }}>
            <Text style={{ ...globalS.buttonText, color: blackText ? 'black' : 'white' }} >{label}</Text>
        </Pressable >
    )
}

export default CalculatorButton