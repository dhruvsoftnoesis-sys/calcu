import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { COLORS } from '../constants/theme';


const Display = ({ input, result }) => (

    <View style={styles.container}>
        <Text style={styles.inputText} numberOfLines={1} adjustsFontSizeToFit>
            {input || '0'}
        </Text>
        <Text style={styles.resultText}>
            {result ? `= ${result}` : ''}
        </Text>
    </View>

);

const styles = StyleSheet.create({
    container1: {
        flex: 1,
        backgroundColor: COLORS.bg,
    },
    container: {
        padding: 30,
        justifyContent: 'flex-end',
        alignItems: 'flex-end',
        height: '35%',
    },
    inputText: {
        fontSize: 50,
        color: COLORS.textSecondary,
    },
    resultText: {
        fontSize: 40,
        color: COLORS.text,
        marginTop: 10,
    },
});

export default Display;