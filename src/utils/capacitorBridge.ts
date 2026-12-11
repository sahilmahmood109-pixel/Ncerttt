/**
 * Lightweight zero-dependency bridge for Capacitor & Capgo SocialLogin.
 * Delegates to the native `window.Capacitor` bridge when running inside an Android APK,
 * and safely acts as a web no-op in browsers/PWA without pulling in @capacitor/* or native-run.
 */

interface NativeCapacitorHttpResponse {
  status: number;
  data: unknown;
  headers?: Record<string, string>;
}

interface NativeCapacitorGlobal {
  isNativePlatform?: () => boolean;
  Plugins?: {
    CapacitorHttp?: {
      post: (options: Record<string, unknown>) => Promise<NativeCapacitorHttpResponse>;
      get?: (options: Record<string, unknown>) => Promise<NativeCapacitorHttpResponse>;
      delete?: (options: Record<string, unknown>) => Promise<NativeCapacitorHttpResponse>;
      request?: (options: Record<string, unknown>) => Promise<NativeCapacitorHttpResponse>;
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
  isAvailable(): boolean {
    try {
      const plugin = getNativeGlobal()?.Plugins?.CapacitorHttp;
      return Boolean(plugin && (typeof plugin.post === 'function' || typeof plugin.request === 'function'));
    } catch {
      return false;
    }
  },
  async post(options: {
    url: string;
    headers?: Record<string, string>;
    data?: unknown;
    connectTimeout?: number;
    readTimeout?: number;
  }): Promise<{ status: number; data: unknown }> {
    const plugin = getNativeGlobal()?.Plugins?.CapacitorHttp;
    if (!plugin) {
      throw new Error('CapacitorHttp native plugin is not available.');
    }
    if (typeof plugin.post === 'function') {
      return plugin.post(options);
    }
    if (typeof plugin.request === 'function') {
      return plugin.request({ ...options, method: 'POST' });
    }
    throw new Error('CapacitorHttp native plugin is not available.');
  },
  async request(options: {
    method: 'GET' | 'POST' | 'DELETE';
    url: string;
    headers?: Record<string, string>;
    data?: unknown;
    connectTimeout?: number;
    readTimeout?: number;
  }): Promise<{ status: number; data: unknown }> {
    const plugin = getNativeGlobal()?.Plugins?.CapacitorHttp;
    if (!plugin) {
      throw new Error('CapacitorHttp native plugin is not available.');
    }
    if (typeof plugin.request === 'function') {
      return plugin.request(options);
    }
    if (options.method === 'GET' && typeof plugin.get === 'function') {
      return plugin.get(options);
    }
    if (options.method === 'DELETE' && typeof plugin.delete === 'function') {
      return plugin.delete(options);
    }
    if (options.method === 'POST' && typeof plugin.post === 'function') {
      return plugin.post(options);
    }
    throw new Error(`CapacitorHttp native ${options.method} is not available.`);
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
