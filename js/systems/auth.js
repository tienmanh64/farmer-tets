/**
 * Authentication & Cloud Sync Architecture (Section 19)
 * Direction: Google Login + Supabase Auth + Supabase Database (NO SMS OTP, NO hardcoded secrets).
 * Runs cleanly in local-testing mode until Supabase project credentials are supplied.
 */
export class AuthManager {
  constructor() {
    this.mode = 'local';
    this.user = null;
  }

  getStatus() {
    return {
      mode: this.mode,
      provider: 'Google (Supabase Auth)',
      synced: false,
      note: 'Đang chạy chế độ lưu cục bộ (IndexedDB + LocalStorage). Sẵn sàng kết nối Google Login & Supabase Database khi cấu hình backend.',
    };
  }

  async signInWithGoogle(supabaseClient) {
    if (!supabaseClient) {
      return { ok: false, message: 'Chưa cấu hình Supabase backend. Tiến trình hiện đang được lưu tự động trên thiết bị.' };
    }
    const { data, error } = await supabaseClient.auth.signInWithOAuth({
      provider: 'google',
      options: { redirectTo: location.origin + location.pathname },
    });
    return error ? { ok: false, error } : { ok: true, data };
  }
}
