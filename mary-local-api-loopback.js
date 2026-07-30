'use strict';

// spark-server's device protocol must be reachable from Mary's LAN, but its
// HTTP management API should remain local to this PC. The upstream server
// does not currently expose an HTTP bind-address setting, so this preload
// narrows only HTTP Server.listen() calls to the loopback interface.

const http = require('node:http');

const originalListen = http.Server.prototype.listen;

http.Server.prototype.listen = function listenOnLoopback(...args) {
  const expectedPort = Number(process.env.NODE_PORT || 8080);
  const first = args[0];

  if (typeof first === 'object' && first !== null) {
    if (Number(first.port) === expectedPort) {
      args[0] = { ...first, host: '127.0.0.1' };
    }
  } else if (Number(first) === expectedPort) {
    if (typeof args[1] === 'function' || args[1] === undefined) {
      args.splice(1, 0, '127.0.0.1');
    } else {
      args[1] = '127.0.0.1';
    }
  }

  return originalListen.apply(this, args);
};
