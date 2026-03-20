import { useEffect, useRef, useState } from "react";

enum Operator {
    add = '+',
    sub = '-',
    mul = '*',
    div = '/',
}

export const useCalculator = () => {
    const [formula, setformula] = useState('0');
    const [number, setnumber] = useState('0');
    const [prevNumber, setprevNumber] = useState('0');
    const lastOperation = useRef<Operator>();
    useEffect(() => {
        setformula(number);
    }, [number])

    const buildNumber = (num: string) => {
        if (number.includes('.') && num === '.') return;
        if (number.startsWith('0') || number.startsWith('-0')) {
            if (num === '.') {
                return setnumber(number + num);
            }
            if (num === '0' && number.includes('.')) {
                return setnumber(number + num);
            }
            if (num !== '0' && !number.includes('.')) {
                return setnumber(num);
            }
            if (num === '0' && !number.includes('.')) {
                return;
            }
        }
        setnumber(number + num);
    }
    return {
        //props
        formula,
        number,
        prevNumber,

        //methods
        buildNumber
    }
}

