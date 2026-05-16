import { db } from '../src/config/firebase.js';
import mockProviders from '../src/data/mockProviders.json' assert { type: 'json' };

async function initializeProviders() {
  console.log('Initializing Firebase with mock provider data...');
  
  for (const provider of mockProviders) {
    await db.collection('providers').doc(provider.id).set(provider);
    console.log(`✓ Added provider: ${provider.name}`);
  }
  
  console.log('\n✅ Firebase initialization complete!');
  process.exit(0);
}

initializeProviders().catch(error => {
  console.error('Initialization failed:', error);
  process.exit(1);
});
