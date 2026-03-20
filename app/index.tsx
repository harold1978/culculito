import CalculatorButton from '@/components/CalculatorButton'
import ThemeText from '@/components/ThemeText'
import { Colors } from '@/constants/theme'
import { useCalculator } from '@/hooks/useCalculator'
import { globalS } from '@/styles/global-styles'
import React from 'react'
import { View } from 'react-native'

const Calculadora = () => {
    const { formula, buildNumber } = useCalculator();
    return (
        <View style={globalS.calculatorContainer}>
            <View style={{ paddingHorizontal: 30, paddingBottom: 20 }}>
                <ThemeText variant='h1' adjustsFontSizeToFit numberOfLines={1}>
                    {formula}
                </ThemeText>
                <ThemeText variant='h2'>250</ThemeText>
            </View>
            { /*fila de botones*/}
            <View style={globalS.row}>
                <CalculatorButton label='C' blackText onPress={() => console.log('C')} />
                <CalculatorButton label='+/-' blackText onPress={() => console.log('+/-%')} />
                <CalculatorButton label='del' blackText onPress={() => console.log('DEL')} />
                <CalculatorButton label='/' color={Colors.orange} onPress={() => console.log('/')} />
            </View>
            <View style={globalS.row}>
                <CalculatorButton label='7' onPress={() => buildNumber('7')} />
                <CalculatorButton label='8' onPress={() => buildNumber('8')} />
                <CalculatorButton label='9' onPress={() => buildNumber('9')} />
                <CalculatorButton label='x' color={Colors.orange} onPress={() => console.log('X')} />
            </View>
            <View style={globalS.row}>
                <CalculatorButton label='4' onPress={() => buildNumber('4')} />
                <CalculatorButton label='5' onPress={() => buildNumber('5')} />
                <CalculatorButton label='6' onPress={() => buildNumber('6')} />
                <CalculatorButton label='-' color={Colors.orange} onPress={() => console.log('-')} />
            </View>
            <View style={globalS.row}>
                <CalculatorButton label='1' onPress={() => buildNumber('1')} />
                <CalculatorButton label='2' onPress={() => buildNumber('2')} />
                <CalculatorButton label='3' onPress={() => buildNumber('3')} />
                <CalculatorButton label='+' color={Colors.orange} onPress={() => console.log('+')} />
            </View>
            <View style={globalS.row}>
                <CalculatorButton label='0' doblesize onPress={() => buildNumber('0')} />
                <CalculatorButton label='.' onPress={() => buildNumber('.')} />
                <CalculatorButton label='=' color={Colors.orange} onPress={() => console.log('=')} />
            </View>


        </View>
    )
}

export default Calculadora