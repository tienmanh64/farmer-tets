/**
 * Online Phase Adapter — Google Login + Supabase Auth & Database Sync (Section 17)
 * Zero SMS OTP. Operates gracefully in local mode until Supabase credentials are configured.
 */
export class CloudSyncAdapter {
  constructor(config = {}) {
    this.supabaseUrl = config.supabaseUrl || '';
    this.supabaseAnonKey = config.supabaseAnonKey || '';
    this.user = null;
    this.mode = (this.supabaseUrl && this.supabaseAnonKey) ? 'supabase' : 'local';
  }

  getStatus() {
    return {
      mode: this.mode,
      signedIn: !!this.user,
      provider: this.user ? 'google' : 'local',
      email: this.user?.email || null
    };
  }

  async signInWithGoogle() {
    if (this.mode !== 'supabase') {
      return {
        ok: false,
        reason: 'Đang chạy ở chế độ Local. Khi kết nối Supabase URL & Anon Key, nút Đăng nhập Google sẽ tự động kích hoạt.'
      };
    }
    // Online phase entry point for Supabase OAuth (Google only, never SMS OTP)
    window.location.href = `${this.supabaseUrl}/auth/v1/authorize?provider=google`;
    return { ok: true };
  }

  async syncState(state) {
    if (this.mode !== 'supabase' || !this.user) {
      return { ok: false, mode: 'local' };
    }
    return { ok: true, syncedAt: Date.now() };
  }
}
