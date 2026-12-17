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

interface NativeCapacitorPluginHeader {
  name: string;
  methods?: Array<{ name: string; rtype?: string }>;
}

interface NativeCapacitorGlobal {
  isNativePlatform?: () => boolean;
  PluginHeaders?: NativeCapacitorPluginHeader[];
  registerPlugin?: <T = Record<string, unknown>>(pluginName: string) => T;
  nativePromise?: <T = unknown>(
    pluginName: string,
    methodName: string,
    options?: Record<string, unknown>
  ) => Promise<T>;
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
    [key: string]: Record<string, unknown> | undefined;
  };
}

function getNativeGlobal(): NativeCapacitorGlobal | undefined {
  if (typeof window === 'undefined') return undefined;
  return (window as unknown as { Capacitor?: NativeCapacitorGlobal }).Capacitor;
}

function hasPluginHeader(cap: NativeCapacitorGlobal | undefined, pluginName: string): boolean {
  if (!cap) return false;
  if (cap.Plugins?.[pluginName]) return true;
  if (Array.isArray(cap.PluginHeaders)) {
    return cap.PluginHeaders.some((h) => h?.name === pluginName);
  }
  return false;
}

async function invokeNativePlugin<T = unknown>(
  pluginName: string,
  methodName: string,
  options?: Record<string, unknown>
): Promise<T> {
  const cap = getNativeGlobal();
  if (!cap) {
    throw new Error(`Native plugin "${pluginName}" is not available outside Capacitor.`);
  }

  const existing = cap.Plugins?.[pluginName] as
    | Record<string, (opts?: Record<string, unknown>) => Promise<T>>
    | undefined;
  if (existing && typeof existing[methodName] === 'function') {
    return existing[methodName](options);
  }

  if (typeof cap.registerPlugin === 'function' && hasPluginHeader(cap, pluginName)) {
    try {
      const registered = cap.registerPlugin<
        Record<string, (opts?: Record<string, unknown>) => Promise<T>>
      >(pluginName);
      if (registered && typeof registered[methodName] === 'function') {
        return registered[methodName](options);
      }
    } catch {
      // Fall through to nativePromise below
    }
  }

  if (typeof cap.nativePromise === 'function') {
    if (Array.isArray(cap.PluginHeaders) && !hasPluginHeader(cap, pluginName)) {
      const loaded = cap.PluginHeaders.map((h) => h?.name).filter(Boolean).join(', ');
      throw new Error(
        `Native ${pluginName} plugin is not registered in this APK (loaded plugins: ${loaded || 'none'}).`
      );
    }
    return cap.nativePromise<T>(pluginName, methodName, options ?? {});
  }

  throw new Error(`Native ${pluginName} plugin is not available.`);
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
      const cap = getNativeGlobal();
      const plugin = cap?.Plugins?.CapacitorHttp;
      if (plugin && (typeof plugin.post === 'function' || typeof plugin.request === 'function')) {
        return true;
      }
      return Boolean(
        Capacitor.isNativePlatform() &&
          typeof cap?.nativePromise === 'function' &&
          hasPluginHeader(cap, 'CapacitorHttp')
      );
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
    return invokeNativePlugin<NativeCapacitorHttpResponse>('CapacitorHttp', 'post', options);
  },
  async request(options: {
    method: 'GET' | 'POST' | 'DELETE';
    url: string;
    headers?: Record<string, string>;
    data?: unknown;
    connectTimeout?: number;
    readTimeout?: number;
  }): Promise<{ status: number; data: unknown }> {
    const cap = getNativeGlobal();
    const plugin = cap?.Plugins?.CapacitorHttp;
    if (plugin && typeof plugin.request === 'function') {
      return plugin.request(options);
    }
    if (plugin && options.method === 'GET' && typeof plugin.get === 'function') {
      return plugin.get(options);
    }
    if (plugin && options.method === 'DELETE' && typeof plugin.delete === 'function') {
      return plugin.delete(options);
    }
    if (plugin && options.method === 'POST' && typeof plugin.post === 'function') {
      return plugin.post(options);
    }
    return invokeNativePlugin<NativeCapacitorHttpResponse>('CapacitorHttp', 'request', options);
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
    if (!Capacitor.isNativePlatform()) return;
    await invokeNativePlugin<void>('SocialLogin', 'initialize', options);
  },
  async login(options: Record<string, unknown>): Promise<SocialLoginResult> {
    const res = await invokeNativePlugin<{ result?: Record<string, unknown> }>(
      'SocialLogin',
      'login',
      options
    );
    return { result: (res?.result ?? {}) as SocialLoginResult['result'] };
  },
  async logout(options: Record<string, unknown>): Promise<void> {
    if (!Capacitor.isNativePlatform()) return;
    await invokeNativePlugin<void>('SocialLogin', 'logout', options);
  },
};
