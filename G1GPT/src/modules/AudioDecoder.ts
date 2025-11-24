import { NativeModules } from 'react-native';

interface AudioDecoderInterface {
    decodeLC3(base64Data: string): Promise<number[]>; // Returns PCM data
}

const { AudioDecoder } = NativeModules;

export default AudioDecoder as AudioDecoderInterface;
