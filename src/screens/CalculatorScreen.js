import React, { useState, useEffect } from 'react';
import {
    View,
    StyleSheet,
    Alert,
    Platform,
    NativeModules // Ensure this is here
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import Display from '../components/Display';
import CalcButton from '../components/CalcButton';
import { COLORS } from '../constants/theme';

// Safely get our custom module
const UsageModule = NativeModules && NativeModules.UsageModule
    ? NativeModules.UsageModule
    : null;

const buttons = [
    ['C', 'V', '⌫', '/'],
    ['7', '8', '9', '*'],
    ['4', '5', '6', '-'],
    ['1', '2', '3', '+'],
    ['+/-', '0', '.', '%'],
    ['='],
];

const CalculatorScreen = () => {
    const [input, setInput] = useState('');
    const [result, setResult] = useState('');

    // ... (Your existing useEffect for calculation logic) ...
    useEffect(() => {
        try {
            if (input) {
                let formattedInput = input
                    .replace(/(\d)\(/g, '$1*(')
                    .replace(/\)(\d)/g, ')*$1')
                    .replace(/\)\(/g, ')*(')
                    .replace(/%/g, '/100');

                const lastChar = input.slice(-1);
                if (['+', '-', '*', '/', '(', '.'].includes(lastChar)) return;

                const evalResult = new Function(`return ${formattedInput}`)();
                if (isFinite(evalResult)) setResult(evalResult.toString());
            } else {
                setResult('');
            }
        } catch (e) {
            setResult('');
        }
    }, [input]);

    const handleVButton = async () => {
        if (Platform.OS !== 'android') {
            Alert.alert("Error", "Only available on Android");
            return;
        }

        if (!UsageModule) {
            Alert.alert("Error", "Native Module 'UsageModule' not found. Did you rebuild the app?");
            return;
        }

        try {
            const hasPermission = await UsageModule.checkForPermission();
            if (!hasPermission) {
                Alert.alert("Permission Required", "Please allow Usage Access.", [
                    { text: "Open Settings", onPress: () => UsageModule.openSettings() }
                ]);
                return;
            }

            const timeMs = await UsageModule.getSettingsUsage();
            if (timeMs > 0) {
                const minutes = Math.floor(timeMs / 60000);
                const seconds = ((timeMs % 60000) / 1000).toFixed(0);
                Alert.alert("Settings Usage", `Time spent in Settings today: ${minutes}m ${seconds}s`);
            } else {
                Alert.alert("No Data", "Please open the Settings app for a few seconds first.");
            }
        } catch (e) {
            console.error(e);
        }
    };

    const handlePress = (btn) => {
        if (btn === 'C') {
            setInput('');
            setResult('');
        } else if (btn === '⌫') {
            setInput(prev => prev.slice(0, -1));
        } else if (btn === 'V') {
            handleVButton();
        } else if (btn === '=') {
            if (result) {
                setInput(result);
                setResult('');
            }
        } else if (btn === '+/-') {
            if (input) {
                if (input.startsWith('-')) setInput(input.substring(1));
                else setInput('-' + input);
            }
        } else {
            setInput(prev => prev + btn);
        }
    };

    return (
        <SafeAreaView style={styles.container}>
            <Display input={input} result={result} />
            <View style={styles.buttonsContainer}>
                {buttons.map((row, rowIndex) => (
                    <View key={rowIndex} style={styles.row}>
                        {row.map((btn) => (
                            <CalcButton
                                key={btn}
                                label={btn}
                                onPress={handlePress}
                                customStyle={[
                                    btn === '=' && styles.equalsBtn,
                                    ['/', '*', '-', '+'].includes(btn) && styles.operatorBtn,
                                    btn === 'C' && { backgroundColor: COLORS.clear },
                                    btn === '⌫' && { backgroundColor: COLORS.delete },
                                    btn === 'V' && { backgroundColor: '#7B1FA2' }
                                ]}
                                textStyle={[
                                    btn === '=' && { fontSize: 32 },
                                    btn === 'C' && { color: '#000' },
                                ]}
                            />
                        ))}
                    </View>
                ))}
            </View>
        </SafeAreaView>
    );
};

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: COLORS.bg, justifyContent: 'space-between' },
    buttonsContainer: { paddingHorizontal: 10, paddingBottom: 20 },
    row: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 10 },
    operatorBtn: { backgroundColor: COLORS.operator },
    equalsBtn: { backgroundColor: COLORS.equals, flex: 1, marginLeft: 5 },
});

export default CalculatorScreen;