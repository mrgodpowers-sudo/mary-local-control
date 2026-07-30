'use strict';

const path = require('node:path');

const codeRoot = __dirname;

function configuredDataRoot(environment = process.env) {
  const configured = String(environment.MARY_DATA_DIR || '').trim();
  return configured ? path.resolve(configured) : codeRoot;
}

const dataRoot = configuredDataRoot();
const cloudDir = path.join(dataRoot, 'local-cloud');

module.exports = {
  cloudDir,
  codeRoot,
  configuredDataRoot,
  dataRoot
};
