import { useCallback, useEffect, useRef, useState } from 'react';
import type React from 'react';
import { Capacitor, SocialLogin } from '../utils/capacitorBridge';
import {
  GoogleAuthProvider,
  User,
  createUserWithEmailAndPassword,
  getRedirectResult,
  onAuthStateChanged,
  sendPasswordResetEmail,
  signInWithCredential,
  signInWithEmailAndPassword,
  signInWithPopup,
  signInWithRedirect,
  signOut,
  updateProfile,
} from 'firebase/auth';
import { auth, firebaseOAuthClientId, googleProvider } from '../firebase';
import {
  ensureUserProfile,
  flushPendingCloudBuffers,
  syncUserSignupDirectoryRecord,
  waitForPendingSignupRegistrations,
} from '../utils/cloudSync';

function isEmbeddedFrame(): boolean {
  try {
    return typeof window !== 'undefined' && window.self !== window.top;
  } catch {
    return true;
  }
}

export interface UseAuthOptions {
  setToastMessage: (msg: string | null) => void;
  handleSyncFailure: (err: unknown) => void;
  onSyncRetry: () => void;
  onSignedOut: () => void;
  onSignedInDetected: (user: User) => void;
  onBeforeSignOut?: () => Promise<void> | void;
}

export function useAuth({
  setToastMessage,
  handleSyncFailure,
  onSyncRetry,
  onSignedOut,
  onSignedInDetected,
  onBeforeSignOut,
}: UseAuthOptions) {
  const [authUser, setAuthUser] = useState<User | null>(null);
  const [authReady, setAuthReady] = useState(false);
  const [authBusy, setAuthBusy] = useState(false);

  const [showAuthModal, setShowAuthModal] = useState(false);
  const [authModalMode, setAuthModalMode] = useState<'signin' | 'signup'>('signin');
  const [authEmail, setAuthEmail] = useState('');
  const [authPassword, setAuthPassword] = useState('');
  const [authName, setAuthName] = useState('');
  const [authFormError, setAuthFormError] = useState<string | null>(null);
  const [authOfferNewTab, setAuthOfferNewTab] = useState(false);

  const nativeSocialInitRef = useRef(false);

  const onSignedOutRef = useRef(onSignedOut);
  onSignedOutRef.current = onSignedOut;
  const onSignedInDetectedRef = useRef(onSignedInDetected);
  const onBeforeSignOutRef = useRef(onBeforeSignOut);
  onBeforeSignOutRef.current = onBeforeSignOut;
  onSignedInDetectedRef.current = onSignedInDetected;
  const setToastMessageRef = useRef(setToastMessage);
  setToastMessageRef.current = setToastMessage;
  const onSyncRetryRef = useRef(onSyncRetry);
  onSyncRetryRef.current = onSyncRetry;
  const handleSyncFailureRef = useRef(handleSyncFailure);
  handleSyncFailureRef.current = handleSyncFailure;

  const formatGoogleAuthError = useCallback(
    (err: unknown, elapsedMs = 9999): { message: string; offerNewTab: boolean; cancelled: boolean } => {
      const code = String((err as { code?: string })?.code ?? '');
      const rawMessage = String(err instanceof Error ? err.message : err);
      const lower = rawMessage.toLowerCase();
      const embedded = isEmbeddedFrame();
      const host = typeof window !== 'undefined' ? window.location.hostname : '';

      if (Capacitor.isNativePlatform()) {
        const detail = [code, rawMessage].filter(Boolean).join(': ');
        const isUserCancelled =
          code === 'USER_CANCELLED' ||
          code === '12501' ||
          lower.includes('user_cancelled') ||
          lower.includes('user cancelled') ||
          lower.includes('canceled by user') ||
          lower.includes('cancelled by user') ||
          lower.includes('activity is cancelled');
        if (isUserCancelled) {
          return { message: '', offerNewTab: false, cancelled: true };
        }
        if (lower.includes('account reauth failed') || code === '16') {
          return {
            message:
              'Android Google Sign-In rejected this APK ([16] Account reauth failed). Add an Android OAuth client in Google Cloud Console (project know-your-ncert-prod) with package com.sahil.knowyourncert and the exact SHA-1 from the latest GitHub Actions APK log, and ensure OAuth consent screen is External (or your Gmail is added as a Test User). Or sign in with Email & Password above.',
            offerNewTab: false,
            cancelled: false,
          };
        }
        if (lower.includes('no credential') || lower.includes('cannot find a matching credential') || lower.includes('16:')) {
          return {
            message: `No Google account credential could be retrieved on this device (${detail || 'NoCredential'}). Check that a Google account is signed in on this phone (and OAuth consent screen allows your account), or use Email & Password above.`,
            offerNewTab: false,
            cancelled: false,
          };
        }
        if (
          lower.includes('developer_error') ||
          lower.includes('developer console') ||
          lower.includes('28444') ||
          lower.includes('28404') ||
          lower.includes('10:') ||
          lower.includes('sha') ||
          lower.includes('missing google id token')
        ) {
          return {
            message: `Android Google Sign-In configuration error (${detail || '10/28444'}). Verify the latest GitHub Actions APK SHA-1 & package com.sahil.knowyourncert match Firebase/Google Cloud Console (project know-your-ncert-prod), or sign in with Email & Password above.`,
            offerNewTab: false,
            cancelled: false,
          };
        }
        return {
          message: `Google Sign-In failed on Android (${detail || 'native error'}). Sign in with your Email & Password above to sync across devices.`,
          offerNewTab: false,
          cancelled: false,
        };
      }

      if (code === 'auth/cancelled-popup-request') {
        return { message: '', offerNewTab: false, cancelled: true };
      }

      if (code === 'auth/popup-closed-by-user') {
        if (elapsedMs < 1500) {
          return {
            message: embedded
              ? 'Your browser blocked or immediately closed the Google Sign-In popup inside this preview frame. Allow popups, open the app in a full browser tab below, or use Email & Password above.'
              : 'The Google Sign-In popup closed immediately. Allow popups for this site or try again.',
            offerNewTab: embedded,
            cancelled: false,
          };
        }
        return { message: '', offerNewTab: false, cancelled: true };
      }

      if (
        code === 'auth/popup-blocked' ||
        code === 'auth/operation-not-supported-in-this-environment'
      ) {
        return {
          message: embedded
            ? 'Your browser blocked the Google Sign-In popup inside this embedded preview. Tap "Open in full browser tab" below to sign in with Google, or use Email & Password above.'
            : 'Popups are blocked in this browser. Allow popups and try again, or use Email & Password above.',
          offerNewTab: embedded,
          cancelled: false,
        };
      }

      if (code === 'auth/unauthorized-domain') {
        return {
          message: `Domain "${host}" is not in Firebase Authorized Domains. Add it in Firebase Console → Authentication → Settings → Authorized domains, or sign in with Email & Password above.`,
          offerNewTab: false,
          cancelled: false,
        };
      }

      if (code === 'auth/operation-not-allowed') {
        return {
          message:
            'Google Sign-In is disabled in Firebase Console → Authentication → Sign-in method → Google.',
          offerNewTab: false,
          cancelled: false,
        };
      }

      if (code === 'auth/account-exists-with-different-credential') {
        return {
          message:
            'An account with this email already exists using Email & Password. Please sign in with your email and password above.',
          offerNewTab: false,
          cancelled: false,
        };
      }

      if (code === 'auth/network-request-failed' || lower.includes('network')) {
        return {
          message: 'Network error while connecting to Google Sign-In. Check your internet connection and try again.',
          offerNewTab: false,
          cancelled: false,
        };
      }

      if (code === 'auth/web-storage-unsupported' || lower.includes('storage')) {
        return {
          message: embedded
            ? 'Browser storage/cookies are restricted inside this embedded frame. Open the app in a full browser tab below to sign in with Google.'
            : 'Third-party cookies/storage are blocked in your browser settings. Enable site data or use Email & Password above.',
          offerNewTab: embedded,
          cancelled: false,
        };
      }

      return {
        message: `Google Sign-In failed${code ? ` (${code})` : ''}. ${rawMessage || 'Please try again or sign in with Email & Password above.'}`,
        offerNewTab: embedded,
        cancelled: false,
      };
    },
    []
  );

  const finalizeGoogleSignIn = useCallback(async (user: User) => {
    if (typeof auth.authStateReady === 'function') {
      await auth.authStateReady().catch(() => undefined);
    }
    const activeUser = auth.currentUser ?? user;
    await activeUser.getIdToken(true).catch(() => undefined);
    setAuthUser(activeUser);

    let registrationError: unknown = null;
    await syncUserSignupDirectoryRecord(activeUser, {
      providerHint: 'google',
    }).catch((err) => {
      registrationError = err;
      console.error('Google signup directory sync failed:', err);
    });
    await ensureUserProfile(activeUser, {
      providerHint: 'google',
    }).catch((err) => {
      console.error('Google profile sync failed:', err);
    });

    setShowAuthModal(false);
    setAuthFormError(null);
    setAuthOfferNewTab(false);
    if (registrationError) {
      handleSyncFailureRef.current(registrationError);
    } else {
      setToastMessageRef.current('Signed in with Google — cloud sync is active.');
    }
  }, []);

  // Firebase Auth listener
  useEffect(() => {
    const unsubAuth = onAuthStateChanged(auth, (user) => {
      setAuthUser(user);
      setAuthReady(true);

      if (!user) {
        onSignedOutRef.current();
      } else {
        onSignedInDetectedRef.current(user);
      }
    });

    return () => unsubAuth();
  }, []);

  // Complete Google redirect sign-in if mobile browser / standalone PWA used redirect fallback
  useEffect(() => {
    if (Capacitor.isNativePlatform()) return;
    let active = true;
    const redirectPendingKey = 'kyn_google_redirect_pending';
    const hadPendingRedirect = (() => {
      try {
        return sessionStorage.getItem(redirectPendingKey) === '1';
      } catch {
        return false;
      }
    })();

    void (async () => {
      try {
        if (typeof auth.authStateReady === 'function') {
          await auth.authStateReady().catch(() => undefined);
        }
        const result = await getRedirectResult(auth);
        try {
          sessionStorage.removeItem(redirectPendingKey);
        } catch {
          // ignore
        }
        if (!active) return;
        if (result?.user) {
          await finalizeGoogleSignIn(result.user);
        } else if (hadPendingRedirect && !auth.currentUser) {
          setShowAuthModal(true);
          setAuthFormError(
            'Google redirect sign-in could not complete because your browser blocked third-party auth storage. Allow site data/popups for this site or sign in with Email & Password above.'
          );
          setAuthOfferNewTab(isEmbeddedFrame());
        }
      } catch (err) {
        try {
          sessionStorage.removeItem(redirectPendingKey);
        } catch {
          // ignore
        }
        if (!active) return;
        console.error('[Google Redirect Sign-In]', err);
        const formatted = formatGoogleAuthError(err);
        if (!formatted.cancelled && formatted.message) {
          setShowAuthModal(true);
          setAuthFormError(formatted.message);
          setAuthOfferNewTab(formatted.offerNewTab);
        }
      }
    })();
    return () => {
      active = false;
    };
  }, [finalizeGoogleSignIn, formatGoogleAuthError]);

  const handleSignIn = async () => {
    setAuthBusy(true);
    setAuthFormError(null);
    setAuthOfferNewTab(false);
    const startedAt = Date.now();
    try {
      let signedInUser: User | null = null;
      if (Capacitor.isNativePlatform()) {
        if (!nativeSocialInitRef.current) {
          await SocialLogin.initialize({
            google: {
              webClientId: firebaseOAuthClientId,
              mode: 'online',
              skipAuthOnlyAuthorizationAfterSignIn: true,
            },
          });
          nativeSocialInitRef.current = true;
        }
        // Use standard Google account picker directly: more reliable across Android OEMs/Family Link,
        // and GoogleProvider.java already clears Credential Manager state and retries once on error [16].
        const res = await SocialLogin.login({
          provider: 'google',
          options: {
            style: 'standard',
          },
        });
        const idToken =
          typeof res.result?.idToken === 'string' && res.result.idToken.trim()
            ? res.result.idToken.trim()
            : null;
        const accessToken =
          typeof res.result?.accessToken?.token === 'string' &&
          res.result.accessToken.token.trim()
            ? res.result.accessToken.token.trim()
            : null;
        if (!idToken && !accessToken) {
          throw new Error('Missing Google ID token from native sign-in.');
        }
        const credential = GoogleAuthProvider.credential(idToken, accessToken);
        const cred = await signInWithCredential(auth, credential);
        signedInUser = cred.user;
      } else {
        try {
          const cred = await signInWithPopup(auth, googleProvider);
          signedInUser = cred.user;
        } catch (popupErr) {
          const popupCode = String((popupErr as { code?: string })?.code ?? '');
          const elapsed = Date.now() - startedAt;
          const shouldFallbackToRedirect =
            !isEmbeddedFrame() &&
            (popupCode === 'auth/popup-blocked' ||
              popupCode === 'auth/operation-not-supported-in-this-environment' ||
              (popupCode === 'auth/popup-closed-by-user' && elapsed < 1200));
          if (shouldFallbackToRedirect) {
            try {
              sessionStorage.setItem('kyn_google_redirect_pending', '1');
            } catch {
              // ignore
            }
            await signInWithRedirect(auth, googleProvider);
            return;
          }
          throw popupErr;
        }
      }
      if (signedInUser) {
        await finalizeGoogleSignIn(signedInUser);
      }
    } catch (err) {
      console.error('[Google Sign-In]', err);
      const elapsed = Date.now() - startedAt;
      const formatted = formatGoogleAuthError(err, elapsed);
      if (!formatted.cancelled && formatted.message) {
        setShowAuthModal(true);
        setAuthFormError(formatted.message);
        setAuthOfferNewTab(formatted.offerNewTab);
        setToastMessageRef.current(formatted.message);
      }
    } finally {
      setAuthBusy(false);
    }
  };

  const handleEmailAuth = async (e: React.FormEvent) => {
    e.preventDefault();
    const trimmedEmail = authEmail.trim();
    const trimmedName = authName.trim();
    if (!trimmedEmail || !authPassword) {
      setAuthFormError('Please enter both your email and password.');
      return;
    }
    if (authPassword.length < 6) {
      setAuthFormError('Password must be at least 6 characters.');
      return;
    }
    setAuthBusy(true);
    setAuthFormError(null);
    try {
      if (authModalMode === 'signup') {
        const cred = await createUserWithEmailAndPassword(auth, trimmedEmail, authPassword);
        if (trimmedName) {
          await updateProfile(cred.user, { displayName: trimmedName }).catch(() => undefined);
          await cred.user.reload().catch(() => undefined);
        }
        if (typeof auth.authStateReady === 'function') {
          await auth.authStateReady().catch(() => undefined);
        }
        const activeUser = auth.currentUser ?? cred.user;
        await activeUser.getIdToken(true).catch(() => undefined);
        setAuthUser(activeUser);

        let registrationError: unknown = null;
        await syncUserSignupDirectoryRecord(activeUser, {
          providerHint: 'password',
          displayNameOverride: trimmedName || undefined,
        }).catch((err) => {
          registrationError = err;
          console.error('Email signup directory registration failed:', err);
        });
        await ensureUserProfile(activeUser, {
          providerHint: 'password',
          displayNameOverride: trimmedName || undefined,
        }).catch((err) => {
          console.error('Email signup profile sync failed:', err);
        });

        if (registrationError) {
          handleSyncFailure(registrationError);
        } else {
          setToastMessage('Account created — cloud sync is active.');
        }
      } else {
        const cred = await signInWithEmailAndPassword(auth, trimmedEmail, authPassword);
        if (typeof auth.authStateReady === 'function') {
          await auth.authStateReady().catch(() => undefined);
        }
        const activeUser = auth.currentUser ?? cred.user;
        await activeUser.getIdToken(true).catch(() => undefined);
        setAuthUser(activeUser);

        let registrationError: unknown = null;
        await syncUserSignupDirectoryRecord(activeUser, {
          providerHint: 'password',
        }).catch((err) => {
          registrationError = err;
          console.error('Email sign-in directory registration failed:', err);
        });
        await ensureUserProfile(activeUser, {
          providerHint: 'password',
        }).catch((err) => {
          console.error('Email sign-in profile sync failed:', err);
        });

        if (registrationError) {
          handleSyncFailure(registrationError);
        } else {
          setToastMessage('Signed in — cloud sync is active.');
        }
      }
      setShowAuthModal(false);
      setAuthOfferNewTab(false);
      setAuthPassword('');
      setAuthName('');
    } catch (err) {
      const code = String((err as { code?: string })?.code ?? '');
      if (code === 'auth/email-already-in-use') {
        setAuthFormError('This email already has an account. Switch to "Sign in" below.');
      } else if (
        code === 'auth/invalid-credential' ||
        code === 'auth/wrong-password' ||
        code === 'auth/user-not-found'
      ) {
        setAuthFormError('Incorrect email or password (or tap "Create account" if new).');
      } else if (code === 'auth/operation-not-allowed') {
        setAuthFormError(
          'Please enable Email/Password in Firebase Console → Authentication → Sign-in method → Add new provider → Email/Password.'
        );
      } else if (code === 'auth/invalid-email') {
        setAuthFormError('Please enter a valid email address.');
      } else {
        setAuthFormError(err instanceof Error ? err.message : 'Could not sign in right now.');
      }
    } finally {
      setAuthBusy(false);
    }
  };

  const handlePasswordReset = async () => {
    const trimmedEmail = authEmail.trim();
    if (!trimmedEmail) {
      setAuthFormError('Enter your email address above first, then tap "Forgot password?".');
      return;
    }
    setAuthBusy(true);
    setAuthFormError(null);
    try {
      await sendPasswordResetEmail(auth, trimmedEmail);
      setToastMessage(`Password reset link sent to ${trimmedEmail}.`);
    } catch {
      setAuthFormError('Could not send reset email. Check the email address and try again.');
    } finally {
      setAuthBusy(false);
    }
  };

  const handleSignOut = async () => {
    setAuthBusy(true);
    try {
      await Promise.all([
        Promise.resolve(onBeforeSignOutRef.current?.()),
        flushPendingCloudBuffers(),
        waitForPendingSignupRegistrations(),
      ]);
      await signOut(auth);
      if (Capacitor.isNativePlatform()) {
        await SocialLogin.logout({ provider: 'google' }).catch(() => undefined);
      }
      setToastMessage('Signed out. Practicing in local mode.');
    } catch {
      setToastMessage('Could not sign out right now.');
    } finally {
      setAuthBusy(false);
    }
  };

  const handleRefreshAuthUser = useCallback(async () => {
    if (!auth.currentUser) return;
    await auth.currentUser.reload();
    await auth.currentUser.getIdToken(true);
    setAuthUser(auth.currentUser);
    onSyncRetryRef.current();
    if (auth.currentUser.emailVerified) {
      setToastMessageRef.current('Admin email verified! Loading admin directory...');
    } else {
      setToastMessageRef.current(
        'Email not verified yet. Please click the link in your inbox first.'
      );
    }
  }, []);

  return {
    authUser,
    setAuthUser,
    authReady,
    authBusy,
    showAuthModal,
    setShowAuthModal,
    authModalMode,
    setAuthModalMode,
    authEmail,
    setAuthEmail,
    authPassword,
    setAuthPassword,
    authName,
    setAuthName,
    authFormError,
    setAuthFormError,
    authOfferNewTab,
    setAuthOfferNewTab,
    handleSignIn,
    handleEmailAuth,
    handlePasswordReset,
    handleSignOut,
    handleRefreshAuthUser,
  };
}
