'use strict';

const path = require('node:path');
const { SerialPort } = require(
  path.join(__dirname, '.particle-tools', 'node_modules', 'serialport')
);

const portName = process.env.MARY_SERIAL_PORT || 'COM7';
const command = process.argv[2] || 'i';
const timeoutMs = 5000;
const port = new SerialPort({
  path: portName,
  baudRate: 9600,
  autoOpen: false
});

let output = '';
let idleTimer;

function finish(code) {
  clearTimeout(idleTimer);
  clearTimeout(timeoutTimer);
  const closeAndExit = () => {
    if (output) {
      process.stdout.write(output.slice(0, 4096));
    }
    process.exit(code);
  };

  if (port.isOpen) {
    port.close(closeAndExit);
  } else {
    closeAndExit();
  }
}

const timeoutTimer = setTimeout(() => {
  console.error(`No serial response to command ${JSON.stringify(command)}.`);
  finish(2);
}, timeoutMs);

port.on('data', (chunk) => {
  output += chunk.toString('utf8');
  clearTimeout(idleTimer);
  idleTimer = setTimeout(() => finish(0), 400);
});

port.on('error', (error) => {
  console.error(`Serial error: ${error.message}`);
  finish(1);
});

port.open((error) => {
  if (error) {
    console.error(`Unable to open ${portName}: ${error.message}`);
    finish(1);
    return;
  }
  port.write(command);
  port.drain();
});
