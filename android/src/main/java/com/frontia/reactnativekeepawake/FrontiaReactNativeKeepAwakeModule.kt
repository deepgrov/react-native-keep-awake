package com.frontia.reactnativekeepawake

import android.view.WindowManager
import com.facebook.react.bridge.LifecycleEventListener
import com.facebook.react.bridge.ReactApplicationContext
import com.facebook.react.bridge.UiThreadUtil

class FrontiaReactNativeKeepAwakeModule(reactContext: ReactApplicationContext) :
  NativeFrontiaReactNativeKeepAwakeSpec(reactContext), LifecycleEventListener {

  // Read and written on the UI thread only.
  private var keepAwake = false

  init {
    reactContext.addLifecycleEventListener(this)
  }

  override fun setKeepAwake(enabled: Boolean) {
    UiThreadUtil.runOnUiThread { apply(enabled) }
  }

  // The flag belongs to the activity window, so a recreated activity starts without it.
  override fun onHostResume() {
    UiThreadUtil.runOnUiThread { if (keepAwake) apply(true) }
  }

  override fun onHostPause() = Unit

  override fun onHostDestroy() = Unit

  override fun invalidate() {
    reactApplicationContext.removeLifecycleEventListener(this)
    UiThreadUtil.runOnUiThread { if (keepAwake) apply(false) }
    super.invalidate()
  }

  private fun apply(enabled: Boolean) {
    keepAwake = enabled
    val window = reactApplicationContext.currentActivity?.window ?: return
    if (enabled) {
      window.addFlags(WindowManager.LayoutParams.FLAG_KEEP_SCREEN_ON)
    } else {
      window.clearFlags(WindowManager.LayoutParams.FLAG_KEEP_SCREEN_ON)
    }
  }

  companion object {
    const val NAME = NativeFrontiaReactNativeKeepAwakeSpec.NAME
  }
}
