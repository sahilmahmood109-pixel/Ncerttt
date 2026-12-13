import { useCallback, useEffect, useRef, useState } from 'react';
import type React from 'react';
import { Capacitor, SocialLogin } from '../utils/capacitorBridge';
import {
  GoogleAuthProvider,
  User,
  createUserWithEmailAndPassword,
  onAuthStateChanged,
  sendPasswordResetEmail,
  signInWithCredential,
  signInWithEmailAndPassword,
  signInWithPopup,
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

export interface UseAuthOptions {
  setToastMessage: (msg: string | null) => void;
  handleSyncFailure: (err: unknown) => void;
  onSyncRetry: () => void;
  onSignedOut: () => void;
  onSignedInDetected: (user: User) => void;
}

export function useAuth({
  setToastMessage,
  handleSyncFailure,
  onSyncRetry,
  onSignedOut,
  onSignedInDetected,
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

  const nativeSocialInitRef = useRef(false);

  const onSignedOutRef = useRef(onSignedOut);
  onSignedOutRef.current = onSignedOut;
  const onSignedInDetectedRef = useRef(onSignedInDetected);
  onSignedInDetectedRef.current = onSignedInDetected;
  const setToastMessageRef = useRef(setToastMessage);
  setToastMessageRef.current = setToastMessage;
  const onSyncRetryRef = useRef(onSyncRetry);
  onSyncRetryRef.current = onSyncRetry;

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

  const handleSignIn = async () => {
    setAuthBusy(true);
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
        const res = await SocialLogin.login({
          provider: 'google',
          options: {
            style: 'standard',
          },
        });
        const idToken =
          res.result.responseType === 'online' ? res.result.idToken : null;
        if (!idToken) {
          throw new Error('Missing Google ID token from native sign-in.');
        }
        const credential = GoogleAuthProvider.credential(idToken);
        const cred = await signInWithCredential(auth, credential);
        signedInUser = cred.user;
      } else {
        const cred = await signInWithPopup(auth, googleProvider);
        signedInUser = cred.user;
      }
      if (signedInUser) {
        await syncUserSignupDirectoryRecord(signedInUser, {
          providerHint: 'google',
        }).catch((err) => {
          console.error('Google signup directory sync failed:', err);
        });
      }
      setShowAuthModal(false);
      setAuthFormError(null);
      setToastMessage('Signed in — cloud sync is active.');
    } catch (err) {
      const code = String((err as { code?: string })?.code ?? '');
      const message = String(err instanceof Error ? err.message : err).toLowerCase();
      const wasCancelled =
        code === 'auth/popup-closed-by-user' ||
        code === 'auth/cancelled-popup-request' ||
        code === 'USER_CANCELLED' ||
        message.includes('cancel');
      if (!wasCancelled) {
        if (Capacitor.isNativePlatform()) {
          setShowAuthModal(true);
          setAuthFormError(
            'Native Google Sign-In is restricted on Starter Tier projects. Sign in with your email & password below to sync across devices!'
          );
        } else {
          setToastMessage('Sign-in could not be completed. Please allow popups and try again.');
        }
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
    handleSignIn,
    handleEmailAuth,
    handlePasswordReset,
    handleSignOut,
    handleRefreshAuthUser,
  };
}
