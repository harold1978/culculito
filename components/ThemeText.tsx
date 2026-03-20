import { globalS } from '@/styles/global-styles';
import React from 'react';
import { Text, type TextProps } from 'react-native';


interface ThemeTextProps extends TextProps {
    variant?: 'h1' | 'h2';
}

const ThemeText = ({ children, variant, ...rest }: ThemeTextProps) => {
    return (
        <Text style={[{ color: 'red' },
        variant === 'h1' && globalS.mainResult,
        variant === 'h2' && globalS.subResult
        ]} {...rest}>{children}</Text>
    )
}

export default ThemeText