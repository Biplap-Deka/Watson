#include "AudioDecoder.h"

namespace facebook::react {

AudioDecoder::AudioDecoder(std::shared_ptr<CallInvoker> jsInvoker)
    : NativeAudioDecoderCxxSpec(std::move(jsInvoker)) {}

std::vector<double> AudioDecoder::decodeLC3(jsi::Runtime& rt, std::string base64Data) {
  // TODO: Implement LC3 decoding using liblc3
  // 1. Decode base64Data to bytes
  // 2. Pass bytes to lc3_decode
  // 3. Convert PCM output to vector<double>
  
  return {}; // Placeholder
}

} // namespace facebook::react
