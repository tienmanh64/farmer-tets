/**
 * FarmersCloudAdapter — Future-Ready Auth, Cloud Sync & Mobile Packaging Layer
 *
 * Currently operates in local-first mode (no paid server or API keys required).
 * Designed so the following capabilities can be enabled later without rewriting gameplay:
 *   1. Google Sign-In (Supabase Auth OAuth)
 *   2. Phone Number + SMS OTP Sign-In
 *   3. Setting a Password after OTP verification
 *   4. Multi-device Save Sync via Supabase (conflict resolution by _savedAt)
 *   5. Packaging as native Android / iOS apps (Capacitor / Cordova bridge detection)
 *
 * SECURITY: Never hardcode private API keys, service_role keys, or passwords in public source.
 */
(function (global) {
  'use strict';

  const CONFIG_STORAGE_KEY = 'nong_trai_ban_be_sb_cfg';

  function getPlatformInfo() {
    const isCapacitor = !!(global.Capacitor && global.Capacitor.isNativePlatform && global.Capacitor.isNativePlatform());
    const isCordova = !!global.cordova;
    const isStandalonePWA =
      (global.matchMedia && global.matchMedia('(display-mode: standalone)').matches) ||
      (global.matchMedia && global.matchMedia('(display-mode: fullscreen)').matches) ||
      global.navigator.standalone === true;

    return {
      runtime: isCapacitor ? 'capacitor' : isCordova ? 'cordova' : isStandalonePWA ? 'pwa' : 'web',
      isNativeWrapper: isCapacitor || isCordova,
      isStandalonePWA,
      online: typeof navigator !== 'undefined' ? navigator.onLine : true,
    };
  }

  function getSupabaseConfig() {
    try {
      const raw = localStorage.getItem(CONFIG_STORAGE_KEY);
      if (!raw) return null;
      const cfg = JSON.parse(raw);
      if (cfg && cfg.url && cfg.key) return cfg;
    } catch (e) {}
    return null;
  }

  function notConfiguredResult(featureName) {
    return {
      ok: false,
      code: 'BACKEND_NOT_CONFIGURED',
      message: `Tính năng "${featureName}" cần kết nối máy chủ Supabase. Hiện game đang chạy ở chế độ lưu trực tiếp trên thiết bị.`,
    };
  }

  const FarmersCloudAdapter = {
    version: '1.0.0',
    getPlatformInfo,
    isConfigured() {
      return !!getSupabaseConfig();
    },

    // 1. Google OAuth (Supabase Auth)
    async signInWithGoogle(supabaseClient) {
      if (!supabaseClient) return notConfiguredResult('Đăng nhập Google');
      const redirectTo = global.location.origin + global.location.pathname;
      const { data, error } = await supabaseClient.auth.signInWithOAuth({
        provider: 'google',
        options: { redirectTo },
      });
      return error ? { ok: false, error } : { ok: true, data };
    },

    // 2. Phone + SMS OTP (Supabase Auth + SMS provider such as Twilio/Vonage)
    async sendPhoneOtp(supabaseClient, phoneE164) {
      if (!supabaseClient) return notConfiguredResult('Đăng nhập SĐT + OTP SMS');
      const { data, error } = await supabaseClient.auth.signInWithOtp({ phone: phoneE164 });
      return error ? { ok: false, error } : { ok: true, data };
    },

    async verifyPhoneOtp(supabaseClient, phoneE164, token) {
      if (!supabaseClient) return notConfiguredResult('Xác minh OTP SMS');
      const { data, error } = await supabaseClient.auth.verifyOtp({
        phone: phoneE164,
        token,
        type: 'sms',
      });
      return error ? { ok: false, error } : { ok: true, data };
    },

    // 3. Create password after OTP verification
    async setPasswordAfterOtp(supabaseClient, newPassword) {
      if (!supabaseClient) return notConfiguredResult('Tạo mật khẩu sau xác minh OTP');
      const { data, error } = await supabaseClient.auth.updateUser({ password: newPassword });
      return error ? { ok: false, error } : { ok: true, data };
    },

    // 4. Multi-device sync via Supabase `farm_saves` table
    async syncSaveToCloud(supabaseClient, userId, gameState) {
      if (!supabaseClient || !userId) return notConfiguredResult('Đồng bộ đám mây Supabase');
      const { error } = await supabaseClient.from('farm_saves').upsert({
        user_id: userId,
        save_data: gameState,
        updated_at: new Date().toISOString(),
      });
      return error ? { ok: false, error } : { ok: true };
    },

    async pullSaveFromCloud(supabaseClient, userId) {
      if (!supabaseClient || !userId) return notConfiguredResult('Tải dữ liệu từ Supabase');
      const { data, error } = await supabaseClient
        .from('farm_saves')
        .select('save_data, updated_at')
        .eq('user_id', userId)
        .maybeSingle();
      return error ? { ok: false, error } : { ok: true, data };
    },

    // Conflict resolver: pick newer progress without losing levels
    resolveConflict(localState, remoteState) {
      if (!localState) return remoteState;
      if (!remoteState) return localState;
      const localTs = Number(localState._savedAt) || 0;
      const remoteTs = Number(remoteState._savedAt) || 0;
      return remoteTs > localTs ? remoteState : localState;
    },
  };

  global.FarmersCloudAdapter = FarmersCloudAdapter;
})(window);
