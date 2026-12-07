import { initializeApp } from 'firebase/app'
import { getFirestore } from 'firebase/firestore'

const firebaseConfig = {
  apiKey: 'AIzaSyB2F_SuJlZg8ofnHh8SjHAaNM0t7IBuyTQ',
  authDomain: 'registromonitorias.firebaseapp.com',
  projectId: 'registromonitorias',
  storageBucket: 'registromonitorias.firebasestorage.app',
  messagingSenderId: '944652011537',
  appId: '1:944652011537:web:14f69ab0fb5d0a193e89b0',
}

const app = initializeApp(firebaseConfig)
// Ambos componentes utilizan la misma conexión a Firestore.
export const db = getFirestore(app)

