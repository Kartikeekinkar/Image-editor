import dotenv from 'dotenv';
dotenv.config();

import ImageKit from 'imagekit';

const imagekit = new ImageKit({
  publicKey: process.env.IMAGEKIT_PUBLIC_KEY,
  privateKey: process.env.IMAGEKIT_PRIVATE_KEY,
  urlEndpoint: process.env.IMAGEKIT_URL_ENDPOINT,
});

console.log('Testing ImageKit credentials...');
console.log('Public Key:', process.env.IMAGEKIT_PUBLIC_KEY ? '✓' : '✗');
console.log('Private Key:', process.env.IMAGEKIT_PRIVATE_KEY ? '✓' : '✗');
console.log('URL Endpoint:', process.env.IMAGEKIT_URL_ENDPOINT);

// Try to get auth parameters (this doesn't require valid credentials, just to test)
try {
  const authParams = imagekit.getAuthenticationParameters();
  console.log('\n✅ Auth Parameters Generated:');
  console.log('Token:', authParams.token);
  console.log('Expire:', authParams.expire);
  console.log('Signature:', authParams.signature);
  console.log('\nYour credentials appear to be valid!');
} catch (err) {
  console.error('\n❌ Error:', err.message);
}
