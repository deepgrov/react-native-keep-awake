#import "FrontiaReactNativeKeepAwake.h"

#import <UIKit/UIKit.h>

@implementation FrontiaReactNativeKeepAwake {
  // Read and written on the main queue only.
  BOOL _keepAwake;
}

- (void)setKeepAwake:(BOOL)enabled
{
  dispatch_async(dispatch_get_main_queue(), ^{
    [self apply:enabled];
  });
}

- (void)invalidate
{
  dispatch_async(dispatch_get_main_queue(), ^{
    if (self->_keepAwake) {
      [self apply:NO];
    }
  });
}

- (void)apply:(BOOL)enabled
{
  _keepAwake = enabled;
  UIApplication.sharedApplication.idleTimerDisabled = enabled;
}

- (std::shared_ptr<facebook::react::TurboModule>)getTurboModule:
    (const facebook::react::ObjCTurboModule::InitParams &)params
{
  return std::make_shared<facebook::react::NativeFrontiaReactNativeKeepAwakeSpecJSI>(params);
}

+ (NSString *)moduleName
{
  return @"FrontiaReactNativeKeepAwake";
}

@end
