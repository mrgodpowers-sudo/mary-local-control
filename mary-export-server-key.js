'use strict';

const crypto = require('node:crypto');
const fs = require('node:fs');
const path = require('node:path');
const { cloudDir } = require('./mary-paths');

const sourcePath = path.join(
  cloudDir,
  'data',
  'default_key.pub.pem'
);
const outputPath = path.join(
  cloudDir,
  'data',
  'default_key.pub.der'
);

if (!fs.existsSync(sourcePath)) {
  throw new Error('The local-cloud public key has not been generated yet.');
}

const publicKey = crypto.createPublicKey(fs.readFileSync(sourcePath));
const der = publicKey.export({ type: 'spki', format: 'der' });

fs.writeFileSync(outputPath, der, { mode: 0o600 });
console.log(`Exported ${der.length} bytes to ${outputPath}`);
