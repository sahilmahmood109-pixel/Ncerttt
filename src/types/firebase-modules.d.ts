declare module 'firebase/app' {
  export interface FirebaseOptions {
    apiKey?: string;
    authDomain?: string;
    databaseURL?: string;
    projectId?: string;
    storageBucket?: string;
    messagingSenderId?: string;
    appId?: string;
    measurementId?: string;
    [key: string]: unknown;
  }
  export interface FirebaseApp {
    readonly name: string;
    readonly options: FirebaseOptions;
  }
  export function initializeApp(options: FirebaseOptions, name?: string): FirebaseApp;
  export function getApps(): FirebaseApp[];
  export function getApp(name?: string): FirebaseApp;
}

declare module 'firebase/auth' {
  import type { FirebaseApp } from 'firebase/app';

  export interface UserInfo {
    readonly displayName: string | null;
    readonly email: string | null;
    readonly phoneNumber: string | null;
    readonly photoURL: string | null;
    readonly providerId: string;
    readonly uid: string;
  }

  export interface User extends UserInfo {
    readonly emailVerified: boolean;
    readonly isAnonymous: boolean;
    readonly tenantId: string | null;
    readonly providerData: UserInfo[];
    readonly metadata?: {
      creationTime?: string;
      lastSignInTime?: string;
    };
    getIdToken(forceRefresh?: boolean): Promise<string>;
    reload(): Promise<void>;
  }

  export interface UserCredential {
    user: User;
    providerId: string | null;
    operationType: string;
  }

  export interface AuthCredential {
    readonly providerId: string;
    readonly signInMethod: string;
  }

  export interface Auth {
    readonly app: FirebaseApp;
    readonly currentUser: User | null;
    authStateReady(): Promise<void>;
  }

  export class GoogleAuthProvider {
    setCustomParameters(customOAuthParameters: Record<string, string>): GoogleAuthProvider;
    static credential(idToken?: string | null, accessToken?: string | null): AuthCredential;
  }

  export type Unsubscribe = () => void;

  export function getAuth(app?: FirebaseApp): Auth;
  export function onAuthStateChanged(
    auth: Auth,
    nextOrObserver: (user: User | null) => void,
    error?: (error: Error) => void,
    completed?: () => void
  ): Unsubscribe;
  export function signInWithPopup(auth: Auth, provider: GoogleAuthProvider): Promise<UserCredential>;
  export function signInWithRedirect(auth: Auth, provider: GoogleAuthProvider): Promise<never>;
  export function getRedirectResult(auth: Auth): Promise<UserCredential | null>;
  export function signInWithCredential(auth: Auth, credential: AuthCredential): Promise<UserCredential>;
  export function signInWithEmailAndPassword(
    auth: Auth,
    email: string,
    password: string
  ): Promise<UserCredential>;
  export function createUserWithEmailAndPassword(
    auth: Auth,
    email: string,
    password: string
  ): Promise<UserCredential>;
  export function sendEmailVerification(user: User): Promise<void>;
  export function sendPasswordResetEmail(auth: Auth, email: string): Promise<void>;
  export function updateProfile(
    user: User,
    profile: { displayName?: string | null; photoURL?: string | null }
  ): Promise<void>;
  export function signOut(auth: Auth): Promise<void>;
}

declare module 'firebase/firestore' {
  import type { FirebaseApp } from 'firebase/app';

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  export type DocumentData = Record<string, any>;

  export interface Firestore {
    readonly app: FirebaseApp;
    readonly type: string;
  }

  export interface FirestoreSettings {
    experimentalAutoDetectLongPolling?: boolean;
    experimentalForceLongPolling?: boolean;
    [key: string]: unknown;
  }

  export interface DocumentReference<T = DocumentData> {
    readonly id: string;
    readonly path: string;
    readonly type: 'document';
    readonly _type?: T;
  }

  export interface CollectionReference<T = DocumentData> extends Query<T> {
    readonly id: string;
    readonly path: string;
  }

  export interface Query<T = DocumentData> {
    readonly type: 'query' | 'collection';
    readonly _type?: T;
  }

  export interface QueryConstraint {
    readonly type: string;
  }

  export class DocumentSnapshot<T = DocumentData> {
    readonly id: string;
    readonly ref: DocumentReference<T>;
    exists(): this is QueryDocumentSnapshot<T>;
    data(): T | undefined;
  }

  export class QueryDocumentSnapshot<T = DocumentData> extends DocumentSnapshot<T> {
    data(): T;
  }

  export interface QuerySnapshot<T = DocumentData> {
    readonly docs: QueryDocumentSnapshot<T>[];
    readonly empty: boolean;
    readonly size: number;
    forEach(callback: (result: QueryDocumentSnapshot<T>) => void): void;
  }

  export interface SetOptions {
    merge?: boolean;
    mergeFields?: Array<string>;
  }

  export interface Transaction {
    get<T = DocumentData>(documentRef: DocumentReference<T>): Promise<DocumentSnapshot<T>>;
    set<T = DocumentData>(
      documentRef: DocumentReference<T>,
      data: Partial<T> | DocumentData,
      options?: SetOptions
    ): Transaction;
    update<T = DocumentData>(
      documentRef: DocumentReference<T>,
      data: Partial<T> | DocumentData
    ): Transaction;
    delete<T = DocumentData>(documentRef: DocumentReference<T>): Transaction;
  }

  export interface WriteBatch {
    set<T = DocumentData>(
      documentRef: DocumentReference<T>,
      data: Partial<T> | DocumentData,
      options?: SetOptions
    ): WriteBatch;
    update<T = DocumentData>(
      documentRef: DocumentReference<T>,
      data: Partial<T> | DocumentData
    ): WriteBatch;
    delete<T = DocumentData>(documentRef: DocumentReference<T>): WriteBatch;
    commit(): Promise<void>;
  }

  export type WhereFilterOp =
    | '<'
    | '<='
    | '=='
    | '!='
    | '>='
    | '>'
    | 'array-contains'
    | 'in'
    | 'array-contains-any'
    | 'not-in';

  export type Unsubscribe = () => void;

  export interface FirestoreError extends Error {
    code: string;
  }

  export function getFirestore(app?: FirebaseApp, databaseId?: string): Firestore;
  export function initializeFirestore(
    app: FirebaseApp,
    settings: FirestoreSettings,
    databaseId?: string
  ): Firestore;
  export function disableNetwork(firestore: Firestore): Promise<void>;
  export function enableNetwork(firestore: Firestore): Promise<void>;
  export function doc(firestore: Firestore, path: string, ...pathSegments: string[]): DocumentReference;
  export function doc(
    reference: CollectionReference | DocumentReference,
    path?: string,
    ...pathSegments: string[]
  ): DocumentReference;
  export function collection(
    firestore: Firestore,
    path: string,
    ...pathSegments: string[]
  ): CollectionReference;
  export function collection(
    reference: CollectionReference | DocumentReference,
    path: string,
    ...pathSegments: string[]
  ): CollectionReference;
  export function query<T = DocumentData>(
    query: Query<T>,
    ...queryConstraints: QueryConstraint[]
  ): Query<T>;
  export function where(fieldPath: string, opStr: WhereFilterOp, value: unknown): QueryConstraint;
  export function orderBy(fieldPath: string, directionStr?: 'asc' | 'desc'): QueryConstraint;
  export function limit(limit: number): QueryConstraint;
  export function getDoc<T = DocumentData>(
    reference: DocumentReference<T>
  ): Promise<DocumentSnapshot<T>>;
  export function getDocFromServer<T = DocumentData>(
    reference: DocumentReference<T>
  ): Promise<DocumentSnapshot<T>>;
  export function getDocs<T = DocumentData>(query: Query<T>): Promise<QuerySnapshot<T>>;
  export function getDocsFromServer<T = DocumentData>(query: Query<T>): Promise<QuerySnapshot<T>>;
  export function setDoc<T = DocumentData>(
    reference: DocumentReference<T>,
    data: Partial<T> | DocumentData,
    options?: SetOptions
  ): Promise<void>;
  export function updateDoc<T = DocumentData>(
    reference: DocumentReference<T>,
    data: Partial<T> | DocumentData
  ): Promise<void>;
  export function deleteDoc<T = DocumentData>(reference: DocumentReference<T>): Promise<void>;
  export function onSnapshot<T = DocumentData>(
    reference: DocumentReference<T>,
    onNext: (snapshot: DocumentSnapshot<T>) => void,
    onError?: (error: FirestoreError) => void
  ): Unsubscribe;
  export function onSnapshot<T = DocumentData>(
    query: Query<T>,
    onNext: (snapshot: QuerySnapshot<T>) => void,
    onError?: (error: FirestoreError) => void
  ): Unsubscribe;
  export function runTransaction<T>(
    firestore: Firestore,
    updateFunction: (transaction: Transaction) => Promise<T>
  ): Promise<T>;
  export function writeBatch(firestore: Firestore): WriteBatch;
  export function serverTimestamp(): unknown;
}
