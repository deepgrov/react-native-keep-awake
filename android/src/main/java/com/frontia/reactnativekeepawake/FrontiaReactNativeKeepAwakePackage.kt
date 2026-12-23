package com.frontia.reactnativekeepawake

import com.facebook.react.BaseReactPackage
import com.facebook.react.bridge.NativeModule
import com.facebook.react.bridge.ReactApplicationContext
import com.facebook.react.module.model.ReactModuleInfo
import com.facebook.react.module.model.ReactModuleInfoProvider

class FrontiaReactNativeKeepAwakePackage : BaseReactPackage() {
  override fun getModule(name: String, reactContext: ReactApplicationContext): NativeModule? {
    return if (name == FrontiaReactNativeKeepAwakeModule.NAME) {
      FrontiaReactNativeKeepAwakeModule(reactContext)
    } else {
      null
    }
  }

  override fun getReactModuleInfoProvider() = ReactModuleInfoProvider {
    mapOf(
      FrontiaReactNativeKeepAwakeModule.NAME to ReactModuleInfo(
        name = FrontiaReactNativeKeepAwakeModule.NAME,
        className = FrontiaReactNativeKeepAwakeModule.NAME,
        canOverrideExistingModule = false,
        needsEagerInit = false,
        isCxxModule = false,
        isTurboModule = true
      )
    )
  }
}
