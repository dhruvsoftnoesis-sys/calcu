import React from 'react';
import { TouchableOpacity, Text, StyleSheet } from 'react-native';
import { COLORS, SIZES } from '../constants/theme';

const CalcButton = ({ label, onPress, customStyle, textStyle }) => {
    return (
        <TouchableOpacity
            style={[styles.button, customStyle]}
            onPress={() => onPress(label)}
        >
            <Text style={[styles.text, textStyle]}>{label}</Text>
        </TouchableOpacity>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: COLORS.bg,
    },
    button: {
        backgroundColor: COLORS.buttonBg,
        width: SIZES.btnSize,
        height: SIZES.btnSize,
        borderRadius: SIZES.btnSize / 2,
        justifyContent: 'center',
        alignItems: 'center',
        margin: 5,
    },
    text: {
        color: COLORS.text,
        fontSize: 24,
        fontWeight: '500',
    },
});

export default CalcButton;