import { BleManager, Device, Service, Characteristic, BleError } from 'react-native-ble-plx';
import { Platform, PermissionsAndroid } from 'react-native';

// TODO: Update these with actual UUIDs after discovery
const G1_SERVICE_UUID = '00000001-0000-1000-8000-00805f9b34fb'; // Placeholder
const G1_RX_CHAR_UUID = '00000002-0000-1000-8000-00805f9b34fb'; // Placeholder
const G1_TX_CHAR_UUID = '00000003-0000-1000-8000-00805f9b34fb'; // Placeholder

class BluetoothManagerService {
    private manager: BleManager;
    private leftDevice: Device | null = null;
    private rightDevice: Device | null = null;
    private statusListeners: ((status: string) => void)[] = [];
    private status: string = 'Disconnected';

    constructor() {
        this.manager = new BleManager();
    }

    public onStatusChange(callback: (status: string) => void) {
        this.statusListeners.push(callback);
        return {
            remove: () => {
                this.statusListeners = this.statusListeners.filter(cb => cb !== callback);
            }
        };
    }

    private updateStatus(newStatus: string) {
        this.status = newStatus;
        this.statusListeners.forEach(cb => cb(newStatus));
    }

    public async requestPermissions(): Promise<boolean> {
        if (Platform.OS === 'android') {
            const granted = await PermissionsAndroid.requestMultiple([
                PermissionsAndroid.PERMISSIONS.ACCESS_FINE_LOCATION,
                PermissionsAndroid.PERMISSIONS.BLUETOOTH_SCAN,
                PermissionsAndroid.PERMISSIONS.BLUETOOTH_CONNECT,
            ]);
            return (
                granted['android.permission.ACCESS_FINE_LOCATION'] === PermissionsAndroid.RESULTS.GRANTED &&
                granted['android.permission.BLUETOOTH_SCAN'] === PermissionsAndroid.RESULTS.GRANTED &&
                granted['android.permission.BLUETOOTH_CONNECT'] === PermissionsAndroid.RESULTS.GRANTED
            );
        }
        return true;
    }

    public async scanAndConnect() {
        const hasPermissions = await this.requestPermissions();
        if (!hasPermissions) {
            throw new Error('Bluetooth permissions not granted');
        }

        this.updateStatus('Scanning...');

        this.manager.startDeviceScan(null, null, (error, device) => {
            if (error) {
                console.error(error);
                this.updateStatus('Error Scanning');
                return;
            }

            if (device && device.name?.includes('G1')) { // Adjust filter based on actual device name
                this.connectToDevice(device);
            }
        });
    }

    private async connectToDevice(device: Device) {
        // Basic logic to connect to both arms. 
        // Real implementation needs to distinguish Left/Right and handle Dual Sync.
        try {
            this.manager.stopDeviceScan();
            this.updateStatus(`Connecting to ${device.name}...`);

            const connectedDevice = await device.connect();
            await connectedDevice.discoverAllServicesAndCharacteristics();

            // TODO: Determine if Left or Right based on advertising data or characteristics
            // For now, assume single connection for demo
            this.leftDevice = connectedDevice;
            this.updateStatus('Connected');

            this.setupNotifications(connectedDevice);

        } catch (error) {
            console.error(error);
            this.updateStatus('Connection Failed');
        }
    }

    private async setupNotifications(device: Device) {
        // Monitor for TouchBar events or Audio Data
        // device.monitorCharacteristicForService(...)
    }

    public async sendText(text: string) {
        if (!this.leftDevice) return;
        // Implement text sending protocol (packetizing)
    }
}

export const BluetoothManager = new BluetoothManagerService();
