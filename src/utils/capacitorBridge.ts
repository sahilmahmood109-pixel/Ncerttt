/**
 * Lightweight zero-dependency bridge for Capacitor & Capgo SocialLogin.
 * Delegates to the native `window.Capacitor` bridge when running inside an Android APK,
 * and safely acts as a web no-op in browsers/PWA without pulling in @capacitor/* or native-run.
 */

interface NativeCapacitorGlobal {
  isNativePlatform?: () => boolean;
  Plugins?: {
    CapacitorHttp?: {
      post: (options: Record<string, unknown>) => Promise<{ status: number; data: unknown }>;
    };
    SocialLogin?: {
      initialize: (options: Record<string, unknown>) => Promise<void>;
      login: (options: Record<string, unknown>) => Promise<{ result?: Record<string, unknown> }>;
      logout: (options: Record<string, unknown>) => Promise<void>;
    };
  };
}

function getNativeGlobal(): NativeCapacitorGlobal | undefined {
  if (typeof window === 'undefined') return undefined;
  return (window as unknown as { Capacitor?: NativeCapacitorGlobal }).Capacitor;
}

export const Capacitor = {
  isNativePlatform(): boolean {
    try {
      const cap = getNativeGlobal();
      return Boolean(cap && typeof cap.isNativePlatform === 'function' && cap.isNativePlatform());
    } catch {
      return false;
    }
  },
};

export const CapacitorHttp = {
  async post(options: {
    url: string;
    headers?: Record<string, string>;
    data?: unknown;
    connectTimeout?: number;
    readTimeout?: number;
  }): Promise<{ status: number; data: unknown }> {
    const plugin = getNativeGlobal()?.Plugins?.CapacitorHttp;
    if (!plugin?.post) {
      throw new Error('CapacitorHttp native plugin is not available.');
    }
    return plugin.post(options);
  },
};

interface SocialLoginResult {
  result: {
    idToken?: string | null;
    accessToken?: { token?: string } | null;
    [key: string]: unknown;
  };
}

export const SocialLogin = {
  async initialize(options: Record<string, unknown>): Promise<void> {
    const plugin = getNativeGlobal()?.Plugins?.SocialLogin;
    if (!plugin?.initialize) return;
    await plugin.initialize(options);
  },
  async login(options: Record<string, unknown>): Promise<SocialLoginResult> {
    const plugin = getNativeGlobal()?.Plugins?.SocialLogin;
    if (!plugin?.login) {
      throw new Error('Native Google Sign-In plugin is not available.');
    }
    const res = await plugin.login(options);
    return { result: (res?.result ?? {}) as SocialLoginResult['result'] };
  },
  async logout(options: Record<string, unknown>): Promise<void> {
    const plugin = getNativeGlobal()?.Plugins?.SocialLogin;
    if (!plugin?.logout) return;
    await plugin.logout(options);
  },
};
