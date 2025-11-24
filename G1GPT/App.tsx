import React, { useEffect, useState } from 'react';
import { StyleSheet, Text, View, Button, ScrollView, SafeAreaView } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { BluetoothManager } from './src/services/BluetoothManager';

export default function App() {
    const [status, setStatus] = useState<string>('Disconnected');
    const [logs, setLogs] = useState<string[]>([]);

    useEffect(() => {
        const subscription = BluetoothManager.onStatusChange((newStatus) => {
            setStatus(newStatus);
            addLog(`Status: ${newStatus}`);
        });

        return () => {
            subscription.remove();
        };
    }, []);

    const addLog = (message: string) => {
        setLogs((prev) => [`[${new Date().toLocaleTimeString()}] ${message}`, ...prev]);
    };

    const handleConnect = async () => {
        addLog('Starting scan...');
        try {
            await BluetoothManager.scanAndConnect();
        } catch (error: any) {
            addLog(`Error: ${error.message}`);
        }
    };

    const handleTestAI = () => {
        addLog('Simulating AI Trigger...');
        // TODO: Implement actual trigger
    };

    return (
        <SafeAreaView style={styles.container}>
            <StatusBar style="auto" />
            <View style={styles.header}>
                <Text style={styles.title}>G1 GPT</Text>
                <Text style={styles.status}>Status: {status}</Text>
            </View>

            <View style={styles.controls}>
                <Button title="Connect to G1" onPress={handleConnect} disabled={status === 'Connected'} />
                <View style={{ height: 10 }} />
                <Button title="Test AI Trigger" onPress={handleTestAI} disabled={status !== 'Connected'} />
            </View>

            <View style={styles.logsContainer}>
                <Text style={styles.logsTitle}>Logs:</Text>
                <ScrollView style={styles.logsScrollView}>
                    {logs.map((log, index) => (
                        <Text key={index} style={styles.logText}>{log}</Text>
                    ))}
                </ScrollView>
            </View>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#fff',
    },
    header: {
        padding: 20,
        alignItems: 'center',
        borderBottomWidth: 1,
        borderBottomColor: '#eee',
    },
    title: {
        fontSize: 24,
        fontWeight: 'bold',
    },
    status: {
        marginTop: 10,
        fontSize: 16,
        color: '#666',
    },
    controls: {
        padding: 20,
    },
    logsContainer: {
        flex: 1,
        padding: 20,
        backgroundColor: '#f5f5f5',
    },
    logsTitle: {
        fontWeight: 'bold',
        marginBottom: 10,
    },
    logsScrollView: {
        flex: 1,
    },
    logText: {
        fontFamily: 'monospace',
        fontSize: 12,
        marginBottom: 5,
    },
});
