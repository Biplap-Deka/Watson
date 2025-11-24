#pragma once

#include <react/bridging/Bridging.h>
#include <jsi/jsi.h>
#include <vector>
#include <string>

// This is a placeholder for the actual C++ implementation
// You will need to link liblc3 here

namespace facebook::react {

class AudioDecoder : public NativeAudioDecoderCxxSpec<AudioDecoder> {
public:
  AudioDecoder(std::shared_ptr<CallInvoker> jsInvoker);

  std::vector<double> decodeLC3(jsi::Runtime& rt, std::string base64Data);
};

} // namespace facebook::react
