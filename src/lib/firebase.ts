import { initializeApp } from 'firebase/app';
import { getAuth, GoogleAuthProvider, signInWithPopup, signOut } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';
import { getStorage } from 'firebase/storage';
import firebaseConfig from '../../firebase-applet-config.json';

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app, firebaseConfig.firestoreDatabaseId);
export const auth = getAuth(app);
export const storage = getStorage(app);

let cachedAccessToken: string | null = null;
let isSigningIn = false;

export const loginWithGoogle = async () => {
    isSigningIn = true;
    try {
        const provider = new GoogleAuthProvider();
        provider.addScope('https://www.googleapis.com/auth/keep');
        const result = await signInWithPopup(auth, provider);
        const credential = GoogleAuthProvider.credentialFromResult(result);
        if (credential?.accessToken) {
            cachedAccessToken = credential.accessToken;
        }
        return result;
    } finally {
        isSigningIn = false;
    }
};

export const logout = async () => {
    cachedAccessToken = null;
    return signOut(auth);
};

export const getAccessToken = async (): Promise<string | null> => {
   return cachedAccessToken;
};

export const getIsSigningIn = () => isSigningIn;
