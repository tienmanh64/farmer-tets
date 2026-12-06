/**
 * Future-ready Cloud & Auth Adapter (Google Login, Phone+OTP SMS, Password after OTP,
 * Supabase multi-device sync, Capacitor/Cordova mobile wrapper detection).
 * Zero hardcoded API keys or secrets.
 */
export const CloudAdapter = {
  version: '1.0.0',
  getPlatformInfo() {
    const isCapacitor = !!(window.Capacitor?.isNativePlatform?.());
    const isCordova = !!window.cordova;
    const isPWA =
      window.matchMedia?.('(display-mode: standalone)').matches ||
      window.matchMedia?.('(display-mode: fullscreen)').matches ||
      window.navigator.standalone === true;
    return {
      runtime: isCapacitor ? 'capacitor' : isCordova ? 'cordova' : isPWA ? 'pwa' : 'web',
      online: navigator.onLine,
    };
  },
  notReady(feature) {
    return {
      ok: false,
      code: 'BACKEND_NOT_CONFIGURED',
      message: `${feature} cần kết nối Supabase ở giai đoạn mở rộng. Hiện tiến trình đang lưu an toàn trực tiếp trên thiết bị.`,
    };
  },
  async signInWithGoogle(sb) {
    if (!sb) return this.notReady('Đăng nhập Google');
    return sb.auth.signInWithOAuth({ provider: 'google', options: { redirectTo: location.origin + location.pathname } });
  },
  async sendPhoneOtp(sb, phone) {
    if (!sb) return this.notReady('Đăng nhập SĐT + OTP SMS');
    return sb.auth.signInWithOtp({ phone });
  },
  async verifyPhoneOtp(sb, phone, token) {
    if (!sb) return this.notReady('Xác minh OTP');
    return sb.auth.verifyOtp({ phone, token, type: 'sms' });
  },
  async setPasswordAfterOtp(sb, password) {
    if (!sb) return this.notReady('Tạo mật khẩu sau OTP');
    return sb.auth.updateUser({ password });
  },
  resolveConflict(localState, remoteState) {
    if (!localState) return remoteState;
    if (!remoteState) return localState;
    return (remoteState._savedAt || 0) > (localState._savedAt || 0) ? remoteState : localState;
  },
};
