import { Platform } from 'react-native';

let firebaseAuth: any;
let createUserWithEmailAndPassword: any;
let signInWithEmailAndPassword: any;
let firestoreDB: any;
let addDoc: any;
let collection: any;
let getDoc: any;
let doc: any;
let query: any;
let where: any;
let getDocs: any;
let onSnapshot: any;
let firebaseApp: any;


if (Platform.OS === 'web') {
  const { initializeApp, getApps } = require('firebase/app');
  const {
    getAuth,
    createUserWithEmailAndPassword: createUserWeb,
    signInWithEmailAndPassword: signInWeb,
  } = require('firebase/auth');
  const {
    getFirestore,
    collection: collectionWeb,
    addDoc: addDocWeb,
    getDoc: getDocWeb,
    doc: docWeb,
    query: queryWeb,
    where: whereWeb,
    getDocs: getDocsWeb,
  } = require('firebase/firestore');

  const firebaseConfig = {
    apiKey: "AIzaSyClv_6cHHa2yZGIpje7_CnD7KWXTMIHkEw",
    authDomain: "test-e950b.firebaseapp.com",
    databaseURL: "https://test-e950b.firebaseio.com",
    projectId: "test-e950b",
    storageBucket: "test-e950b.firebasestorage.app",
    messagingSenderId: "700564530572",
    appId: "1:700564530572:web:38baa45ab83e185afe62a9",
    measurementId: "G-Y5CV8HF89Y"
  };

  const app = getApps().length === 0 ? initializeApp(firebaseConfig) : getApps()[0];
  firebaseApp = app;

  firebaseAuth = getAuth(app);
  createUserWithEmailAndPassword = createUserWeb;
  signInWithEmailAndPassword = signInWeb;

  firestoreDB = getFirestore(app);
  collection = collectionWeb;
  addDoc = addDocWeb;
  getDoc = getDocWeb;
  doc = docWeb;
  query = queryWeb;
  where = whereWeb;
  getDocs = getDocsWeb;

  const { onSnapshot: onSnapshotWeb } = require('firebase/firestore');
  onSnapshot = onSnapshotWeb;

} else {
  const auth = require('@react-native-firebase/auth').default;
  const firestore = require('@react-native-firebase/firestore').default;
  

  firebaseAuth = auth();
  createUserWithEmailAndPassword = firebaseAuth.createUserWithEmailAndPassword;
  signInWithEmailAndPassword = firebaseAuth.signInWithEmailAndPassword;

  firestoreDB = firestore();
  collection = firestoreDB.collection.bind(firestoreDB);
  addDoc = async (ref: any, data: any) => {
    return await ref.add(data);
  };
  doc = (collectionPath: string, docId: string) => firestoreDB.collection(collectionPath).doc(docId);
  getDoc = async (docRef: any) => {
    const snapshot = await docRef.get();
    if (snapshot.exists) {
      return { id: snapshot.id, ...snapshot.data() };
    } else {
      return null;
    }
  };

  // ✅ RN: محاكاة getDocs/query/where
  query = (_ref: any) => _ref;
  where = (field: string, op: any, value: any) => ({ field, op, value });

  getDocs = async (refWithWhere: any) => {
    let colRef = refWithWhere;
    const { field, op, value } = refWithWhere;

    if (field && op && value) {
      colRef = colRef.where(field, op, value);
    }

    const snapshot = await colRef.get();

    const docs = snapshot.docs.map((doc: any) => ({
      id: doc.id,
      ...doc.data()
    }));

    return {
      empty: docs.length === 0,
      docs,
    };
  };
  onSnapshot = firestore().collection('orders').onSnapshot.bind(firestore().collection('orders'));

}

export {
  addDoc, collection, createUserWithEmailAndPassword, doc, firebaseApp, firebaseAuth, firestoreDB, getDoc, getDocs, onSnapshot, query, signInWithEmailAndPassword, where
};

