#!/usr/bin/env node
"use strict";
var __create = Object.create;
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __getProtoOf = Object.getPrototypeOf;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __commonJS = (cb, mod) => function __require() {
  try {
    return mod || (0, cb[__getOwnPropNames(cb)[0]])((mod = { exports: {} }).exports, mod), mod.exports;
  } catch (e) {
    throw mod = 0, e;
  }
};
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, { get: all[name], enumerable: true });
};
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(
  // If the importer is in node compatibility mode or this is not an ESM
  // file that has been converted to a CommonJS file using a Babel-
  // compatible transform (i.e. "__esModule" has not been set), then set
  // "default" to the CommonJS "module.exports" for node compatibility.
  isNodeMode || !mod || !mod.__esModule ? __defProp(target, "default", { value: mod, enumerable: true }) : target,
  mod
));

// node_modules/.pnpm/ws@8.23.1/node_modules/ws/lib/constants.js
var require_constants = __commonJS({
  "node_modules/.pnpm/ws@8.23.1/node_modules/ws/lib/constants.js"(exports2, module2) {
    "use strict";
    var BINARY_TYPES = ["nodebuffer", "arraybuffer", "fragments"];
    var hasBlob = typeof Blob !== "undefined";
    if (hasBlob) BINARY_TYPES.push("blob");
    module2.exports = {
      BINARY_TYPES,
      CLOSE_TIMEOUT: 3e4,
      EMPTY_BUFFER: Buffer.alloc(0),
      GUID: "258EAFA5-E914-47DA-95CA-C5AB0DC85B11",
      hasBlob,
      kForOnEventAttribute: /* @__PURE__ */ Symbol("kIsForOnEventAttribute"),
      kListener: /* @__PURE__ */ Symbol("kListener"),
      kStatusCode: /* @__PURE__ */ Symbol("status-code"),
      kWebSocket: /* @__PURE__ */ Symbol("websocket"),
      NOOP: () => {
      }
    };
  }
});

// node_modules/.pnpm/ws@8.23.1/node_modules/ws/lib/buffer-util.js
var require_buffer_util = __commonJS({
  "node_modules/.pnpm/ws@8.23.1/node_modules/ws/lib/buffer-util.js"(exports2, module2) {
    "use strict";
    var { websocketMask, websocketUnmask } = require("http");
    var {
      types: { isAnyArrayBuffer }
    } = require("util");
    var { EMPTY_BUFFER } = require_constants();
    var FastBuffer = Buffer[Symbol.species];
    function concat(list, totalLength) {
      if (list.length === 0) return EMPTY_BUFFER;
      if (list.length === 1) return list[0];
      const target = Buffer.allocUnsafe(totalLength);
      let offset = 0;
      for (let i = 0; i < list.length; i++) {
        const buf = list[i];
        target.set(buf, offset);
        offset += buf.length;
      }
      if (offset < totalLength) {
        return new FastBuffer(target.buffer, target.byteOffset, offset);
      }
      return target;
    }
    function _mask(source, mask, output, offset, length) {
      for (let i = 0; i < length; i++) {
        output[offset + i] = source[i] ^ mask[i & 3];
      }
    }
    function _unmask(buffer, mask) {
      for (let i = 0; i < buffer.length; i++) {
        buffer[i] ^= mask[i & 3];
      }
    }
    function toArrayBuffer(buf) {
      if (buf.length === buf.buffer.byteLength) {
        return buf.buffer;
      }
      return buf.buffer.slice(buf.byteOffset, buf.byteOffset + buf.length);
    }
    function toBuffer(data) {
      toBuffer.readOnly = true;
      if (Buffer.isBuffer(data)) return data;
      let buf;
      if (isAnyArrayBuffer(data)) {
        buf = new FastBuffer(data);
      } else if (ArrayBuffer.isView(data)) {
        buf = new FastBuffer(data.buffer, data.byteOffset, data.byteLength);
      } else {
        buf = Buffer.from(data);
        toBuffer.readOnly = false;
      }
      return buf;
    }
    module2.exports = {
      concat,
      mask: _mask,
      toArrayBuffer,
      toBuffer,
      unmask: _unmask
    };
    if (websocketMask) {
      module2.exports.mask = function(source, mask, output, offset, length) {
        if (length < 24) _mask(source, mask, output, offset, length);
        else websocketMask(source, mask, output, offset, length);
      };
      module2.exports.unmask = function(buffer, mask) {
        if (buffer.length < 24) _unmask(buffer, mask);
        else websocketUnmask(buffer, mask);
      };
    } else if (!process.env.WS_NO_BUFFER_UTIL) {
      try {
        const bufferUtil = require("bufferutil");
        module2.exports.mask = function(source, mask, output, offset, length) {
          if (length < 48) _mask(source, mask, output, offset, length);
          else bufferUtil.mask(source, mask, output, offset, length);
        };
        module2.exports.unmask = function(buffer, mask) {
          if (buffer.length < 32) _unmask(buffer, mask);
          else bufferUtil.unmask(buffer, mask);
        };
      } catch (e) {
      }
    }
  }
});

// node_modules/.pnpm/ws@8.23.1/node_modules/ws/lib/limiter.js
var require_limiter = __commonJS({
  "node_modules/.pnpm/ws@8.23.1/node_modules/ws/lib/limiter.js"(exports2, module2) {
    "use strict";
    var kDone = /* @__PURE__ */ Symbol("kDone");
    var kRun = /* @__PURE__ */ Symbol("kRun");
    var Limiter = class {
      /**
       * Creates a new `Limiter`.
       *
       * @param {Number} [concurrency=Infinity] The maximum number of jobs allowed
       *     to run concurrently
       */
      constructor(concurrency) {
        this[kDone] = () => {
          this.pending--;
          this[kRun]();
        };
        this.concurrency = concurrency || Infinity;
        this.jobs = [];
        this.pending = 0;
      }
      /**
       * Adds a job to the queue.
       *
       * @param {Function} job The job to run
       * @public
       */
      add(job) {
        this.jobs.push(job);
        this[kRun]();
      }
      /**
       * Removes a job from the queue and runs it if possible.
       *
       * @private
       */
      [kRun]() {
        if (this.pending === this.concurrency) return;
        if (this.jobs.length) {
          const job = this.jobs.shift();
          this.pending++;
          job(this[kDone]);
        }
      }
    };
    module2.exports = Limiter;
  }
});

// node_modules/.pnpm/ws@8.23.1/node_modules/ws/lib/permessage-deflate.js
var require_permessage_deflate = __commonJS({
  "node_modules/.pnpm/ws@8.23.1/node_modules/ws/lib/permessage-deflate.js"(exports2, module2) {
    "use strict";
    var zlib2 = require("zlib");
    var bufferUtil = require_buffer_util();
    var Limiter = require_limiter();
    var { kStatusCode } = require_constants();
    var FastBuffer = Buffer[Symbol.species];
    var TRAILER = Buffer.from([0, 0, 255, 255]);
    var kPerMessageDeflate = /* @__PURE__ */ Symbol("permessage-deflate");
    var kTotalLength = /* @__PURE__ */ Symbol("total-length");
    var kCallback = /* @__PURE__ */ Symbol("callback");
    var kBuffers = /* @__PURE__ */ Symbol("buffers");
    var kError = /* @__PURE__ */ Symbol("error");
    var windowBitsRegex = /^(?:[89]|1[0-5])$/;
    var zlibLimiter;
    var PerMessageDeflate2 = class {
      /**
       * Creates a PerMessageDeflate instance.
       *
       * @param {Object} [options] Configuration options
       * @param {(Boolean|Number)} [options.clientMaxWindowBits] Advertise support
       *     for, or request, a custom client window size
       * @param {Boolean} [options.clientNoContextTakeover=false] Advertise/
       *     acknowledge disabling of client context takeover
       * @param {Number} [options.concurrencyLimit=10] The number of concurrent
       *     calls to zlib
       * @param {Boolean} [options.isServer=false] Create the instance in either
       *     server or client mode
       * @param {Number} [options.maxPayload=0] The maximum allowed message length
       * @param {(Boolean|Number)} [options.serverMaxWindowBits] Request/confirm the
       *     use of a custom server window size
       * @param {Boolean} [options.serverNoContextTakeover=false] Request/accept
       *     disabling of server context takeover
       * @param {Number} [options.threshold=1024] Size (in bytes) below which
       *     messages should not be compressed if context takeover is disabled
       * @param {Object} [options.zlibDeflateOptions] Options to pass to zlib on
       *     deflate
       * @param {Object} [options.zlibInflateOptions] Options to pass to zlib on
       *     inflate
       */
      constructor(options) {
        this._options = options || {};
        this._threshold = this._options.threshold !== void 0 ? this._options.threshold : 1024;
        this._maxPayload = this._options.maxPayload | 0;
        this._isServer = !!this._options.isServer;
        this._deflate = null;
        this._inflate = null;
        this.params = null;
        if (!zlibLimiter) {
          const concurrency = this._options.concurrencyLimit !== void 0 ? this._options.concurrencyLimit : 10;
          zlibLimiter = new Limiter(concurrency);
        }
      }
      /**
       * @type {String}
       */
      static get extensionName() {
        return "permessage-deflate";
      }
      /**
       * Create an extension negotiation offer.
       *
       * @return {Object} Extension parameters
       * @public
       */
      offer() {
        const params = {};
        if (this._options.serverNoContextTakeover) {
          params.server_no_context_takeover = true;
        }
        if (this._options.clientNoContextTakeover) {
          params.client_no_context_takeover = true;
        }
        if (this._options.serverMaxWindowBits) {
          params.server_max_window_bits = this._options.serverMaxWindowBits;
        }
        if (this._options.clientMaxWindowBits) {
          params.client_max_window_bits = this._options.clientMaxWindowBits;
        } else if (this._options.clientMaxWindowBits == null) {
          params.client_max_window_bits = true;
        }
        return params;
      }
      /**
       * Accept an extension negotiation offer/response.
       *
       * @param {Array} configurations The extension negotiation offers/response
       * @return {Object} Accepted configuration
       * @public
       */
      accept(configurations) {
        configurations = this.normalizeParams(configurations);
        this.params = this._isServer ? this.acceptAsServer(configurations) : this.acceptAsClient(configurations);
        return this.params;
      }
      /**
       * Releases all resources used by the extension.
       *
       * @public
       */
      cleanup() {
        if (this._inflate) {
          this._inflate.close();
          this._inflate = null;
        }
        if (this._deflate) {
          const callback = this._deflate[kCallback];
          this._deflate.close();
          this._deflate = null;
          if (callback) {
            callback(
              new Error(
                "The deflate stream was closed while data was being processed"
              )
            );
          }
        }
      }
      /**
       *  Accept an extension negotiation offer.
       *
       * @param {Array} offers The extension negotiation offers
       * @return {Object} Accepted configuration
       * @private
       */
      acceptAsServer(offers) {
        const opts = this._options;
        const accepted = offers.find((params) => {
          if (opts.serverNoContextTakeover === false && params.server_no_context_takeover || params.server_max_window_bits && (opts.serverMaxWindowBits === false || typeof opts.serverMaxWindowBits === "number" && opts.serverMaxWindowBits > params.server_max_window_bits) || typeof opts.clientMaxWindowBits === "number" && (typeof params.client_max_window_bits === "number" ? opts.clientMaxWindowBits > params.client_max_window_bits : !params.client_max_window_bits)) {
            return false;
          }
          return true;
        });
        if (!accepted) {
          throw new Error("None of the extension offers can be accepted");
        }
        if (opts.serverNoContextTakeover) {
          accepted.server_no_context_takeover = true;
        }
        if (opts.clientNoContextTakeover) {
          accepted.client_no_context_takeover = true;
        }
        if (typeof opts.serverMaxWindowBits === "number") {
          accepted.server_max_window_bits = opts.serverMaxWindowBits;
        }
        if (typeof opts.clientMaxWindowBits === "number") {
          accepted.client_max_window_bits = opts.clientMaxWindowBits;
        } else if (accepted.client_max_window_bits === true || opts.clientMaxWindowBits === false) {
          delete accepted.client_max_window_bits;
        }
        return accepted;
      }
      /**
       * Accept the extension negotiation response.
       *
       * @param {Array} response The extension negotiation response
       * @return {Object} Accepted configuration
       * @private
       */
      acceptAsClient(response) {
        const params = response[0];
        if (this._options.clientNoContextTakeover === false && params.client_no_context_takeover) {
          throw new Error('Unexpected parameter "client_no_context_takeover"');
        }
        if (!params.client_max_window_bits) {
          if (typeof this._options.clientMaxWindowBits === "number") {
            params.client_max_window_bits = this._options.clientMaxWindowBits;
          }
        } else if (this._options.clientMaxWindowBits === false || typeof this._options.clientMaxWindowBits === "number" && params.client_max_window_bits > this._options.clientMaxWindowBits) {
          throw new Error(
            'Unexpected or invalid parameter "client_max_window_bits"'
          );
        }
        return params;
      }
      /**
       * Normalize parameters.
       *
       * @param {Array} configurations The extension negotiation offers/response
       * @return {Array} The offers/response with normalized parameters
       * @private
       */
      normalizeParams(configurations) {
        configurations.forEach((params) => {
          Object.keys(params).forEach((key) => {
            let value = params[key];
            if (value.length > 1) {
              throw new Error(`Parameter "${key}" must have only a single value`);
            }
            value = value[0];
            if (key === "client_max_window_bits") {
              if (value !== true) {
                if (!windowBitsRegex.test(value)) {
                  throw new TypeError(
                    `Invalid value for parameter "${key}": ${value}`
                  );
                }
                value = +value;
              } else if (!this._isServer) {
                throw new TypeError(
                  `Invalid value for parameter "${key}": ${value}`
                );
              }
            } else if (key === "server_max_window_bits") {
              if (!windowBitsRegex.test(value)) {
                throw new TypeError(
                  `Invalid value for parameter "${key}": ${value}`
                );
              }
              value = +value;
            } else if (key === "client_no_context_takeover" || key === "server_no_context_takeover") {
              if (value !== true) {
                throw new TypeError(
                  `Invalid value for parameter "${key}": ${value}`
                );
              }
            } else {
              throw new Error(`Unknown parameter "${key}"`);
            }
            params[key] = value;
          });
        });
        return configurations;
      }
      /**
       * Decompress data. Concurrency limited.
       *
       * @param {Buffer} data Compressed data
       * @param {Boolean} fin Specifies whether or not this is the last fragment
       * @param {Function} callback Callback
       * @public
       */
      decompress(data, fin, callback) {
        zlibLimiter.add((done) => {
          this._decompress(data, fin, (err, result) => {
            done();
            callback(err, result);
          });
        });
      }
      /**
       * Compress data. Concurrency limited.
       *
       * @param {(Buffer|String)} data Data to compress
       * @param {Boolean} fin Specifies whether or not this is the last fragment
       * @param {Function} callback Callback
       * @public
       */
      compress(data, fin, callback) {
        zlibLimiter.add((done) => {
          this._compress(data, fin, (err, result) => {
            done();
            callback(err, result);
          });
        });
      }
      /**
       * Decompress data.
       *
       * @param {Buffer} data Compressed data
       * @param {Boolean} fin Specifies whether or not this is the last fragment
       * @param {Function} callback Callback
       * @private
       */
      _decompress(data, fin, callback) {
        const endpoint = this._isServer ? "client" : "server";
        if (!this._inflate) {
          const key = `${endpoint}_max_window_bits`;
          const windowBits = typeof this.params[key] !== "number" ? zlib2.Z_DEFAULT_WINDOWBITS : this.params[key];
          this._inflate = zlib2.createInflateRaw({
            ...this._options.zlibInflateOptions,
            windowBits
          });
          this._inflate[kPerMessageDeflate] = this;
          this._inflate[kTotalLength] = 0;
          this._inflate[kBuffers] = [];
          this._inflate.on("error", inflateOnError);
          this._inflate.on("data", inflateOnData);
        }
        this._inflate[kCallback] = callback;
        this._inflate.write(data);
        if (fin) this._inflate.write(TRAILER);
        this._inflate.flush(() => {
          const err = this._inflate[kError];
          if (err) {
            this._inflate.close();
            this._inflate = null;
            callback(err);
            return;
          }
          const data2 = bufferUtil.concat(
            this._inflate[kBuffers],
            this._inflate[kTotalLength]
          );
          if (this._inflate._readableState.endEmitted) {
            this._inflate.close();
            this._inflate = null;
          } else {
            this._inflate[kTotalLength] = 0;
            this._inflate[kBuffers] = [];
            if (fin && this.params[`${endpoint}_no_context_takeover`]) {
              this._inflate.reset();
            }
          }
          callback(null, data2);
        });
      }
      /**
       * Compress data.
       *
       * @param {(Buffer|String)} data Data to compress
       * @param {Boolean} fin Specifies whether or not this is the last fragment
       * @param {Function} callback Callback
       * @private
       */
      _compress(data, fin, callback) {
        const endpoint = this._isServer ? "server" : "client";
        if (!this._deflate) {
          const key = `${endpoint}_max_window_bits`;
          const windowBits = typeof this.params[key] !== "number" ? zlib2.Z_DEFAULT_WINDOWBITS : this.params[key];
          this._deflate = zlib2.createDeflateRaw({
            ...this._options.zlibDeflateOptions,
            windowBits
          });
          this._deflate[kTotalLength] = 0;
          this._deflate[kBuffers] = [];
          this._deflate.on("data", deflateOnData);
        }
        this._deflate[kCallback] = callback;
        this._deflate.write(data);
        this._deflate.flush(zlib2.Z_SYNC_FLUSH, () => {
          if (!this._deflate) {
            return;
          }
          let data2 = bufferUtil.concat(
            this._deflate[kBuffers],
            this._deflate[kTotalLength]
          );
          if (fin) {
            data2 = new FastBuffer(data2.buffer, data2.byteOffset, data2.length - 4);
          }
          this._deflate[kCallback] = null;
          this._deflate[kTotalLength] = 0;
          this._deflate[kBuffers] = [];
          if (fin && this.params[`${endpoint}_no_context_takeover`]) {
            this._deflate.reset();
          }
          callback(null, data2);
        });
      }
    };
    module2.exports = PerMessageDeflate2;
    function deflateOnData(chunk) {
      this[kBuffers].push(chunk);
      this[kTotalLength] += chunk.length;
    }
    function inflateOnData(chunk) {
      this[kTotalLength] += chunk.length;
      if (this[kPerMessageDeflate]._maxPayload < 1 || this[kTotalLength] <= this[kPerMessageDeflate]._maxPayload) {
        this[kBuffers].push(chunk);
        return;
      }
      this[kError] = new RangeError("Max payload size exceeded");
      this[kError].code = "WS_ERR_UNSUPPORTED_MESSAGE_LENGTH";
      this[kError][kStatusCode] = 1009;
      this.removeListener("data", inflateOnData);
      this.reset();
    }
    function inflateOnError(err) {
      this[kPerMessageDeflate]._inflate = null;
      if (this[kError]) {
        this[kCallback](this[kError]);
        return;
      }
      err[kStatusCode] = 1007;
      this[kCallback](err);
    }
  }
});

// node_modules/.pnpm/ws@8.23.1/node_modules/ws/lib/validation.js
var require_validation = __commonJS({
  "node_modules/.pnpm/ws@8.23.1/node_modules/ws/lib/validation.js"(exports2, module2) {
    "use strict";
    var { isUtf8 } = require("buffer");
    var { hasBlob } = require_constants();
    var tokenChars = [
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      // 0 - 15
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      // 16 - 31
      0,
      1,
      0,
      1,
      1,
      1,
      1,
      1,
      0,
      0,
      1,
      1,
      0,
      1,
      1,
      0,
      // 32 - 47
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      0,
      0,
      0,
      0,
      0,
      0,
      // 48 - 63
      0,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      // 64 - 79
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      0,
      0,
      0,
      1,
      1,
      // 80 - 95
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      // 96 - 111
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      0,
      1,
      0,
      1,
      0
      // 112 - 127
    ];
    function isValidStatusCode(code) {
      return code >= 1e3 && code <= 1014 && code !== 1004 && code !== 1005 && code !== 1006 || code >= 3e3 && code <= 4999;
    }
    function _isValidUTF8(buf) {
      const len = buf.length;
      let i = 0;
      while (i < len) {
        if ((buf[i] & 128) === 0) {
          i++;
        } else if ((buf[i] & 224) === 192) {
          if (i + 1 === len || (buf[i + 1] & 192) !== 128 || (buf[i] & 254) === 192) {
            return false;
          }
          i += 2;
        } else if ((buf[i] & 240) === 224) {
          if (i + 2 >= len || (buf[i + 1] & 192) !== 128 || (buf[i + 2] & 192) !== 128 || buf[i] === 224 && (buf[i + 1] & 224) === 128 || // Overlong
          buf[i] === 237 && (buf[i + 1] & 224) === 160) {
            return false;
          }
          i += 3;
        } else if ((buf[i] & 248) === 240) {
          if (i + 3 >= len || (buf[i + 1] & 192) !== 128 || (buf[i + 2] & 192) !== 128 || (buf[i + 3] & 192) !== 128 || buf[i] === 240 && (buf[i + 1] & 240) === 128 || // Overlong
          buf[i] === 244 && buf[i + 1] > 143 || buf[i] > 244) {
            return false;
          }
          i += 4;
        } else {
          return false;
        }
      }
      return true;
    }
    function isBlob(value) {
      return hasBlob && typeof value === "object" && typeof value.arrayBuffer === "function" && typeof value.type === "string" && typeof value.stream === "function" && (value[Symbol.toStringTag] === "Blob" || value[Symbol.toStringTag] === "File");
    }
    module2.exports = {
      isBlob,
      isValidStatusCode,
      isValidUTF8: _isValidUTF8,
      tokenChars
    };
    if (isUtf8) {
      module2.exports.isValidUTF8 = function(buf) {
        return buf.length < 24 ? _isValidUTF8(buf) : isUtf8(buf);
      };
    } else if (!process.env.WS_NO_UTF_8_VALIDATE) {
      try {
        const isValidUTF8 = require("utf-8-validate");
        module2.exports.isValidUTF8 = function(buf) {
          return buf.length < 32 ? _isValidUTF8(buf) : isValidUTF8(buf);
        };
      } catch (e) {
      }
    }
  }
});

// node_modules/.pnpm/ws@8.23.1/node_modules/ws/lib/receiver.js
var require_receiver = __commonJS({
  "node_modules/.pnpm/ws@8.23.1/node_modules/ws/lib/receiver.js"(exports2, module2) {
    "use strict";
    var { Writable: Writable2 } = require("stream");
    var PerMessageDeflate2 = require_permessage_deflate();
    var {
      BINARY_TYPES,
      EMPTY_BUFFER,
      kStatusCode,
      kWebSocket
    } = require_constants();
    var { concat, toArrayBuffer, unmask } = require_buffer_util();
    var { isValidStatusCode, isValidUTF8 } = require_validation();
    var FastBuffer = Buffer[Symbol.species];
    var GET_INFO = 0;
    var GET_PAYLOAD_LENGTH_16 = 1;
    var GET_PAYLOAD_LENGTH_64 = 2;
    var GET_MASK = 3;
    var GET_DATA = 4;
    var INFLATING = 5;
    var DEFER_EVENT = 6;
    var Receiver2 = class extends Writable2 {
      /**
       * Creates a Receiver instance.
       *
       * @param {Object} [options] Options object
       * @param {Boolean} [options.allowSynchronousEvents=true] Specifies whether
       *     any of the `'message'`, `'ping'`, and `'pong'` events can be emitted
       *     multiple times in the same tick
       * @param {String} [options.binaryType=nodebuffer] The type for binary data
       * @param {Object} [options.extensions] An object containing the negotiated
       *     extensions
       * @param {Boolean} [options.isServer=false] Specifies whether to operate in
       *     client or server mode
       * @param {Number} [options.maxBufferedChunks=0] The maximum number of
       *     buffered data chunks
       * @param {Number} [options.maxFragments=0] The maximum number of message
       *     fragments
       * @param {Number} [options.maxPayload=0] The maximum allowed message length
       * @param {Boolean} [options.skipUTF8Validation=false] Specifies whether or
       *     not to skip UTF-8 validation for text and close messages
       */
      constructor(options = {}) {
        super();
        this._allowSynchronousEvents = options.allowSynchronousEvents !== void 0 ? options.allowSynchronousEvents : true;
        this._binaryType = options.binaryType || BINARY_TYPES[0];
        this._extensions = options.extensions || {};
        this._isServer = !!options.isServer;
        this._maxBufferedChunks = options.maxBufferedChunks | 0;
        this._maxFragments = options.maxFragments | 0;
        this._maxPayload = options.maxPayload | 0;
        this._skipUTF8Validation = !!options.skipUTF8Validation;
        this[kWebSocket] = void 0;
        this._bufferedBytes = 0;
        this._buffers = [];
        this._compressed = false;
        this._payloadLength = 0;
        this._mask = void 0;
        this._fragmented = 0;
        this._masked = false;
        this._fin = false;
        this._opcode = 0;
        this._totalPayloadLength = 0;
        this._messageLength = 0;
        this._numFragments = 0;
        this._fragments = [];
        this._errored = false;
        this._loop = false;
        this._state = GET_INFO;
      }
      /**
       * Implements `Writable.prototype._write()`.
       *
       * @param {Buffer} chunk The chunk of data to write
       * @param {String} encoding The character encoding of `chunk`
       * @param {Function} cb Callback
       * @private
       */
      _write(chunk, encoding, cb) {
        if (this._opcode === 8 && this._state == GET_INFO) return cb();
        if (this._maxBufferedChunks > 0 && this._buffers.length >= this._maxBufferedChunks) {
          cb(
            this.createError(
              RangeError,
              "Too many buffered chunks",
              false,
              1008,
              "WS_ERR_TOO_MANY_BUFFERED_PARTS"
            )
          );
          return;
        }
        this._bufferedBytes += chunk.length;
        this._buffers.push(chunk);
        this.startLoop(cb);
      }
      /**
       * Consumes `n` bytes from the buffered data.
       *
       * @param {Number} n The number of bytes to consume
       * @return {Buffer} The consumed bytes
       * @private
       */
      consume(n) {
        this._bufferedBytes -= n;
        if (n === this._buffers[0].length) return this._buffers.shift();
        if (n < this._buffers[0].length) {
          const buf = this._buffers[0];
          this._buffers[0] = new FastBuffer(
            buf.buffer,
            buf.byteOffset + n,
            buf.length - n
          );
          return new FastBuffer(buf.buffer, buf.byteOffset, n);
        }
        const dst = Buffer.allocUnsafe(n);
        do {
          const buf = this._buffers[0];
          const offset = dst.length - n;
          if (n >= buf.length) {
            dst.set(this._buffers.shift(), offset);
          } else {
            dst.set(new Uint8Array(buf.buffer, buf.byteOffset, n), offset);
            this._buffers[0] = new FastBuffer(
              buf.buffer,
              buf.byteOffset + n,
              buf.length - n
            );
          }
          n -= buf.length;
        } while (n > 0);
        return dst;
      }
      /**
       * Starts the parsing loop.
       *
       * @param {Function} cb Callback
       * @private
       */
      startLoop(cb) {
        this._loop = true;
        do {
          switch (this._state) {
            case GET_INFO:
              this.getInfo(cb);
              break;
            case GET_PAYLOAD_LENGTH_16:
              this.getPayloadLength16(cb);
              break;
            case GET_PAYLOAD_LENGTH_64:
              this.getPayloadLength64(cb);
              break;
            case GET_MASK:
              this.getMask();
              break;
            case GET_DATA:
              this.getData(cb);
              break;
            case INFLATING:
            case DEFER_EVENT:
              this._loop = false;
              return;
          }
        } while (this._loop);
        if (!this._errored) cb();
      }
      /**
       * Reads the first two bytes of a frame.
       *
       * @param {Function} cb Callback
       * @private
       */
      getInfo(cb) {
        if (this._bufferedBytes < 2) {
          this._loop = false;
          return;
        }
        let buf = this._buffers[0];
        if (buf.length > 2) {
          this._bufferedBytes -= 2;
          this._buffers[0] = new FastBuffer(
            buf.buffer,
            buf.byteOffset + 2,
            buf.length - 2
          );
        } else {
          buf = this.consume(2);
        }
        if ((buf[0] & 48) !== 0) {
          const error2 = this.createError(
            RangeError,
            "RSV2 and RSV3 must be clear",
            true,
            1002,
            "WS_ERR_UNEXPECTED_RSV_2_3"
          );
          cb(error2);
          return;
        }
        const compressed = (buf[0] & 64) === 64;
        if (compressed && !this._extensions[PerMessageDeflate2.extensionName]) {
          const error2 = this.createError(
            RangeError,
            "RSV1 must be clear",
            true,
            1002,
            "WS_ERR_UNEXPECTED_RSV_1"
          );
          cb(error2);
          return;
        }
        this._fin = (buf[0] & 128) === 128;
        this._opcode = buf[0] & 15;
        this._payloadLength = buf[1] & 127;
        if (this._opcode === 0) {
          if (compressed) {
            const error2 = this.createError(
              RangeError,
              "RSV1 must be clear",
              true,
              1002,
              "WS_ERR_UNEXPECTED_RSV_1"
            );
            cb(error2);
            return;
          }
          if (!this._fragmented) {
            const error2 = this.createError(
              RangeError,
              "invalid opcode 0",
              true,
              1002,
              "WS_ERR_INVALID_OPCODE"
            );
            cb(error2);
            return;
          }
          this._opcode = this._fragmented;
        } else if (this._opcode === 1 || this._opcode === 2) {
          if (this._fragmented) {
            const error2 = this.createError(
              RangeError,
              `invalid opcode ${this._opcode}`,
              true,
              1002,
              "WS_ERR_INVALID_OPCODE"
            );
            cb(error2);
            return;
          }
          this._compressed = compressed;
        } else if (this._opcode > 7 && this._opcode < 11) {
          if (!this._fin) {
            const error2 = this.createError(
              RangeError,
              "FIN must be set",
              true,
              1002,
              "WS_ERR_EXPECTED_FIN"
            );
            cb(error2);
            return;
          }
          if (compressed) {
            const error2 = this.createError(
              RangeError,
              "RSV1 must be clear",
              true,
              1002,
              "WS_ERR_UNEXPECTED_RSV_1"
            );
            cb(error2);
            return;
          }
          if (this._payloadLength > 125 || this._opcode === 8 && this._payloadLength === 1) {
            const error2 = this.createError(
              RangeError,
              `invalid payload length ${this._payloadLength}`,
              true,
              1002,
              "WS_ERR_INVALID_CONTROL_PAYLOAD_LENGTH"
            );
            cb(error2);
            return;
          }
        } else {
          const error2 = this.createError(
            RangeError,
            `invalid opcode ${this._opcode}`,
            true,
            1002,
            "WS_ERR_INVALID_OPCODE"
          );
          cb(error2);
          return;
        }
        if (!this._fin && !this._fragmented) this._fragmented = this._opcode;
        this._masked = (buf[1] & 128) === 128;
        if (this._isServer) {
          if (!this._masked) {
            const error2 = this.createError(
              RangeError,
              "MASK must be set",
              true,
              1002,
              "WS_ERR_EXPECTED_MASK"
            );
            cb(error2);
            return;
          }
        } else if (this._masked) {
          const error2 = this.createError(
            RangeError,
            "MASK must be clear",
            true,
            1002,
            "WS_ERR_UNEXPECTED_MASK"
          );
          cb(error2);
          return;
        }
        if (this._payloadLength === 126) this._state = GET_PAYLOAD_LENGTH_16;
        else if (this._payloadLength === 127) this._state = GET_PAYLOAD_LENGTH_64;
        else this.haveLength(cb);
      }
      /**
       * Gets extended payload length (7+16).
       *
       * @param {Function} cb Callback
       * @private
       */
      getPayloadLength16(cb) {
        if (this._bufferedBytes < 2) {
          this._loop = false;
          return;
        }
        this._payloadLength = this.consume(2).readUInt16BE(0);
        this.haveLength(cb);
      }
      /**
       * Gets extended payload length (7+64).
       *
       * @param {Function} cb Callback
       * @private
       */
      getPayloadLength64(cb) {
        if (this._bufferedBytes < 8) {
          this._loop = false;
          return;
        }
        const buf = this.consume(8);
        const num = buf.readUInt32BE(0);
        if (num > Math.pow(2, 53 - 32) - 1) {
          const error2 = this.createError(
            RangeError,
            "Unsupported WebSocket frame: payload length > 2^53 - 1",
            false,
            1009,
            "WS_ERR_UNSUPPORTED_DATA_PAYLOAD_LENGTH"
          );
          cb(error2);
          return;
        }
        this._payloadLength = num * Math.pow(2, 32) + buf.readUInt32BE(4);
        this.haveLength(cb);
      }
      /**
       * Payload length has been read.
       *
       * @param {Function} cb Callback
       * @private
       */
      haveLength(cb) {
        if (this._payloadLength && this._opcode < 8) {
          this._totalPayloadLength += this._payloadLength;
          if (this._totalPayloadLength > this._maxPayload && this._maxPayload > 0) {
            const error2 = this.createError(
              RangeError,
              "Max payload size exceeded",
              false,
              1009,
              "WS_ERR_UNSUPPORTED_MESSAGE_LENGTH"
            );
            cb(error2);
            return;
          }
        }
        if (this._masked) this._state = GET_MASK;
        else this._state = GET_DATA;
      }
      /**
       * Reads mask bytes.
       *
       * @private
       */
      getMask() {
        if (this._bufferedBytes < 4) {
          this._loop = false;
          return;
        }
        this._mask = this.consume(4);
        this._state = GET_DATA;
      }
      /**
       * Reads data bytes.
       *
       * @param {Function} cb Callback
       * @private
       */
      getData(cb) {
        let data = EMPTY_BUFFER;
        if (this._payloadLength) {
          if (this._bufferedBytes < this._payloadLength) {
            this._loop = false;
            return;
          }
          data = this.consume(this._payloadLength);
          if (this._masked && (this._mask[0] | this._mask[1] | this._mask[2] | this._mask[3]) !== 0) {
            unmask(data, this._mask);
          }
        }
        this._mask = void 0;
        if (this._opcode > 7) {
          this.controlMessage(data, cb);
          return;
        }
        if (this._maxFragments > 0 && ++this._numFragments > this._maxFragments) {
          const error2 = this.createError(
            RangeError,
            "Too many message fragments",
            false,
            1008,
            "WS_ERR_TOO_MANY_BUFFERED_PARTS"
          );
          cb(error2);
          return;
        }
        if (this._compressed) {
          this._state = INFLATING;
          this.decompress(data, cb);
          return;
        }
        if (data.length) {
          this._messageLength = this._totalPayloadLength;
          this._fragments.push(data);
        }
        this.dataMessage(cb);
      }
      /**
       * Decompresses data.
       *
       * @param {Buffer} data Compressed data
       * @param {Function} cb Callback
       * @private
       */
      decompress(data, cb) {
        const perMessageDeflate = this._extensions[PerMessageDeflate2.extensionName];
        perMessageDeflate.decompress(data, this._fin, (err, buf) => {
          if (err) return cb(err);
          if (buf.length) {
            this._messageLength += buf.length;
            if (this._messageLength > this._maxPayload && this._maxPayload > 0) {
              const error2 = this.createError(
                RangeError,
                "Max payload size exceeded",
                false,
                1009,
                "WS_ERR_UNSUPPORTED_MESSAGE_LENGTH"
              );
              cb(error2);
              return;
            }
            this._fragments.push(buf);
          }
          this.dataMessage(cb);
          if (this._state === GET_INFO) this.startLoop(cb);
        });
      }
      /**
       * Handles a data message.
       *
       * @param {Function} cb Callback
       * @private
       */
      dataMessage(cb) {
        if (!this._fin) {
          this._state = GET_INFO;
          return;
        }
        const messageLength = this._messageLength;
        const fragments = this._fragments;
        this._totalPayloadLength = 0;
        this._messageLength = 0;
        this._fragmented = 0;
        this._numFragments = 0;
        this._fragments = [];
        if (this._opcode === 2) {
          let data;
          if (this._binaryType === "nodebuffer") {
            data = concat(fragments, messageLength);
          } else if (this._binaryType === "arraybuffer") {
            data = toArrayBuffer(concat(fragments, messageLength));
          } else if (this._binaryType === "blob") {
            data = new Blob(fragments);
          } else {
            data = fragments;
          }
          if (this._allowSynchronousEvents) {
            this.emit("message", data, true);
            this._state = GET_INFO;
          } else {
            this._state = DEFER_EVENT;
            setImmediate(() => {
              this.emit("message", data, true);
              this._state = GET_INFO;
              this.startLoop(cb);
            });
          }
        } else {
          const buf = concat(fragments, messageLength);
          if (!this._skipUTF8Validation && !isValidUTF8(buf)) {
            const error2 = this.createError(
              Error,
              "invalid UTF-8 sequence",
              true,
              1007,
              "WS_ERR_INVALID_UTF8"
            );
            cb(error2);
            return;
          }
          if (this._state === INFLATING || this._allowSynchronousEvents) {
            this.emit("message", buf, false);
            this._state = GET_INFO;
          } else {
            this._state = DEFER_EVENT;
            setImmediate(() => {
              this.emit("message", buf, false);
              this._state = GET_INFO;
              this.startLoop(cb);
            });
          }
        }
      }
      /**
       * Handles a control message.
       *
       * @param {Buffer} data Data to handle
       * @return {(Error|RangeError|undefined)} A possible error
       * @private
       */
      controlMessage(data, cb) {
        if (this._opcode === 8) {
          if (data.length === 0) {
            this._loop = false;
            this.emit("conclude", 1005, EMPTY_BUFFER);
            this.end();
          } else {
            const code = data.readUInt16BE(0);
            if (!isValidStatusCode(code)) {
              const error2 = this.createError(
                RangeError,
                `invalid status code ${code}`,
                true,
                1002,
                "WS_ERR_INVALID_CLOSE_CODE"
              );
              cb(error2);
              return;
            }
            const buf = new FastBuffer(
              data.buffer,
              data.byteOffset + 2,
              data.length - 2
            );
            if (!this._skipUTF8Validation && !isValidUTF8(buf)) {
              const error2 = this.createError(
                Error,
                "invalid UTF-8 sequence",
                true,
                1007,
                "WS_ERR_INVALID_UTF8"
              );
              cb(error2);
              return;
            }
            this._loop = false;
            this.emit("conclude", code, buf);
            this.end();
          }
          this._state = GET_INFO;
          return;
        }
        if (this._allowSynchronousEvents) {
          this.emit(this._opcode === 9 ? "ping" : "pong", data);
          this._state = GET_INFO;
        } else {
          this._state = DEFER_EVENT;
          setImmediate(() => {
            this.emit(this._opcode === 9 ? "ping" : "pong", data);
            this._state = GET_INFO;
            this.startLoop(cb);
          });
        }
      }
      /**
       * Builds an error object.
       *
       * @param {function(new:Error|RangeError)} ErrorCtor The error constructor
       * @param {String} message The error message
       * @param {Boolean} prefix Specifies whether or not to add a default prefix to
       *     `message`
       * @param {Number} statusCode The status code
       * @param {String} errorCode The exposed error code
       * @return {(Error|RangeError)} The error
       * @private
       */
      createError(ErrorCtor, message, prefix, statusCode, errorCode) {
        this._loop = false;
        this._errored = true;
        const err = new ErrorCtor(
          prefix ? `Invalid WebSocket frame: ${message}` : message
        );
        Error.captureStackTrace(err, this.createError);
        err.code = errorCode;
        err[kStatusCode] = statusCode;
        return err;
      }
    };
    module2.exports = Receiver2;
  }
});

// node_modules/.pnpm/ws@8.23.1/node_modules/ws/lib/sender.js
var require_sender = __commonJS({
  "node_modules/.pnpm/ws@8.23.1/node_modules/ws/lib/sender.js"(exports2, module2) {
    "use strict";
    var { Duplex } = require("stream");
    var { randomFillSync } = require("crypto");
    var {
      types: { isUint8Array }
    } = require("util");
    var PerMessageDeflate2 = require_permessage_deflate();
    var { EMPTY_BUFFER, kWebSocket, NOOP } = require_constants();
    var { isBlob, isValidStatusCode } = require_validation();
    var { mask: applyMask, toBuffer } = require_buffer_util();
    var kByteLength = /* @__PURE__ */ Symbol("kByteLength");
    var maskBuffer = Buffer.alloc(4);
    var RANDOM_POOL_SIZE = 8 * 1024;
    var randomPool;
    var randomPoolPointer = RANDOM_POOL_SIZE;
    var DEFAULT = 0;
    var DEFLATING = 1;
    var GET_BLOB_DATA = 2;
    var Sender2 = class _Sender {
      /**
       * Creates a Sender instance.
       *
       * @param {Duplex} socket The connection socket
       * @param {Object} [extensions] An object containing the negotiated extensions
       * @param {Function} [generateMask] The function used to generate the masking
       *     key
       */
      constructor(socket, extensions, generateMask) {
        this._extensions = extensions || {};
        if (generateMask) {
          this._generateMask = generateMask;
          this._maskBuffer = Buffer.alloc(4);
        }
        this._socket = socket;
        this._firstFragment = true;
        this._compress = false;
        this._bufferedBytes = 0;
        this._queue = [];
        this._state = DEFAULT;
        this.onerror = NOOP;
        this[kWebSocket] = void 0;
      }
      /**
       * Frames a piece of data according to the HyBi WebSocket protocol.
       *
       * @param {(Buffer|String)} data The data to frame
       * @param {Object} options Options object
       * @param {Boolean} [options.fin=false] Specifies whether or not to set the
       *     FIN bit
       * @param {Function} [options.generateMask] The function used to generate the
       *     masking key
       * @param {Boolean} [options.mask=false] Specifies whether or not to mask
       *     `data`
       * @param {Buffer} [options.maskBuffer] The buffer used to store the masking
       *     key
       * @param {Number} options.opcode The opcode
       * @param {Boolean} [options.readOnly=false] Specifies whether `data` can be
       *     modified
       * @param {Boolean} [options.rsv1=false] Specifies whether or not to set the
       *     RSV1 bit
       * @return {(Buffer|String)[]} The framed data
       * @public
       */
      static frame(data, options) {
        let mask;
        let merge2 = false;
        let offset = 2;
        let skipMasking = false;
        if (options.mask) {
          mask = options.maskBuffer || maskBuffer;
          if (options.generateMask) {
            options.generateMask(mask);
          } else {
            if (randomPoolPointer === RANDOM_POOL_SIZE) {
              if (randomPool === void 0) {
                randomPool = Buffer.alloc(RANDOM_POOL_SIZE);
              }
              randomFillSync(randomPool, 0, RANDOM_POOL_SIZE);
              randomPoolPointer = 0;
            }
            mask[0] = randomPool[randomPoolPointer++];
            mask[1] = randomPool[randomPoolPointer++];
            mask[2] = randomPool[randomPoolPointer++];
            mask[3] = randomPool[randomPoolPointer++];
          }
          skipMasking = (mask[0] | mask[1] | mask[2] | mask[3]) === 0;
          offset = 6;
        }
        let dataLength;
        if (typeof data === "string") {
          if ((!options.mask || skipMasking) && options[kByteLength] !== void 0) {
            dataLength = options[kByteLength];
          } else {
            data = Buffer.from(data);
            dataLength = data.length;
          }
        } else {
          dataLength = data.length;
          merge2 = options.mask && options.readOnly && !skipMasking;
        }
        let payloadLength = dataLength;
        if (dataLength >= 65536) {
          offset += 8;
          payloadLength = 127;
        } else if (dataLength > 125) {
          offset += 2;
          payloadLength = 126;
        }
        const target = Buffer.allocUnsafe(merge2 ? dataLength + offset : offset);
        target[0] = options.fin ? options.opcode | 128 : options.opcode;
        if (options.rsv1) target[0] |= 64;
        target[1] = payloadLength;
        if (payloadLength === 126) {
          target.writeUInt16BE(dataLength, 2);
        } else if (payloadLength === 127) {
          target[2] = target[3] = 0;
          target.writeUIntBE(dataLength, 4, 6);
        }
        if (!options.mask) {
          return dataLength ? [target, data] : [target];
        }
        target[1] |= 128;
        target[offset - 4] = mask[0];
        target[offset - 3] = mask[1];
        target[offset - 2] = mask[2];
        target[offset - 1] = mask[3];
        if (!dataLength) return [target];
        if (skipMasking) return [target, data];
        if (merge2) {
          applyMask(data, mask, target, offset, dataLength);
          return [target];
        }
        applyMask(data, mask, data, 0, dataLength);
        return [target, data];
      }
      /**
       * Sends a close message to the other peer.
       *
       * @param {Number} [code] The status code component of the body
       * @param {(String|Buffer)} [data] The message component of the body
       * @param {Boolean} [mask=false] Specifies whether or not to mask the message
       * @param {Function} [cb] Callback
       * @public
       */
      close(code, data, mask, cb) {
        let buf;
        if (code === void 0) {
          buf = EMPTY_BUFFER;
        } else if (typeof code !== "number" || !isValidStatusCode(code)) {
          throw new TypeError("First argument must be a valid error code number");
        } else if (data === void 0 || !data.length) {
          buf = Buffer.allocUnsafe(2);
          buf.writeUInt16BE(code, 0);
        } else {
          const length = Buffer.byteLength(data);
          if (length > 123) {
            throw new RangeError("The message must not be greater than 123 bytes");
          }
          buf = Buffer.allocUnsafe(2 + length);
          buf.writeUInt16BE(code, 0);
          if (typeof data === "string") {
            buf.write(data, 2);
          } else if (isUint8Array(data)) {
            buf.set(data, 2);
          } else {
            throw new TypeError("Second argument must be a string or a Uint8Array");
          }
        }
        const options = {
          [kByteLength]: buf.length,
          fin: true,
          generateMask: this._generateMask,
          mask,
          maskBuffer: this._maskBuffer,
          opcode: 8,
          readOnly: false,
          rsv1: false
        };
        if (this._state !== DEFAULT) {
          this.enqueue([this.dispatch, buf, false, options, cb]);
        } else {
          this.sendFrame(_Sender.frame(buf, options), cb);
        }
      }
      /**
       * Sends a ping message to the other peer.
       *
       * @param {*} data The message to send
       * @param {Boolean} [mask=false] Specifies whether or not to mask `data`
       * @param {Function} [cb] Callback
       * @public
       */
      ping(data, mask, cb) {
        let byteLength;
        let readOnly;
        if (typeof data === "string") {
          byteLength = Buffer.byteLength(data);
          readOnly = false;
        } else if (isBlob(data)) {
          byteLength = data.size;
          readOnly = false;
        } else {
          data = toBuffer(data);
          byteLength = data.length;
          readOnly = toBuffer.readOnly;
        }
        if (byteLength > 125) {
          throw new RangeError("The data size must not be greater than 125 bytes");
        }
        const options = {
          [kByteLength]: byteLength,
          fin: true,
          generateMask: this._generateMask,
          mask,
          maskBuffer: this._maskBuffer,
          opcode: 9,
          readOnly,
          rsv1: false
        };
        if (isBlob(data)) {
          if (this._state !== DEFAULT) {
            this.enqueue([this.getBlobData, data, false, options, cb]);
          } else {
            this.getBlobData(data, false, options, cb);
          }
        } else if (this._state !== DEFAULT) {
          this.enqueue([this.dispatch, data, false, options, cb]);
        } else {
          this.sendFrame(_Sender.frame(data, options), cb);
        }
      }
      /**
       * Sends a pong message to the other peer.
       *
       * @param {*} data The message to send
       * @param {Boolean} [mask=false] Specifies whether or not to mask `data`
       * @param {Function} [cb] Callback
       * @public
       */
      pong(data, mask, cb) {
        let byteLength;
        let readOnly;
        if (typeof data === "string") {
          byteLength = Buffer.byteLength(data);
          readOnly = false;
        } else if (isBlob(data)) {
          byteLength = data.size;
          readOnly = false;
        } else {
          data = toBuffer(data);
          byteLength = data.length;
          readOnly = toBuffer.readOnly;
        }
        if (byteLength > 125) {
          throw new RangeError("The data size must not be greater than 125 bytes");
        }
        const options = {
          [kByteLength]: byteLength,
          fin: true,
          generateMask: this._generateMask,
          mask,
          maskBuffer: this._maskBuffer,
          opcode: 10,
          readOnly,
          rsv1: false
        };
        if (isBlob(data)) {
          if (this._state !== DEFAULT) {
            this.enqueue([this.getBlobData, data, false, options, cb]);
          } else {
            this.getBlobData(data, false, options, cb);
          }
        } else if (this._state !== DEFAULT) {
          this.enqueue([this.dispatch, data, false, options, cb]);
        } else {
          this.sendFrame(_Sender.frame(data, options), cb);
        }
      }
      /**
       * Sends a data message to the other peer.
       *
       * @param {*} data The message to send
       * @param {Object} options Options object
       * @param {Boolean} [options.binary=false] Specifies whether `data` is binary
       *     or text
       * @param {Boolean} [options.compress=false] Specifies whether or not to
       *     compress `data`
       * @param {Boolean} [options.fin=false] Specifies whether the fragment is the
       *     last one
       * @param {Boolean} [options.mask=false] Specifies whether or not to mask
       *     `data`
       * @param {Function} [cb] Callback
       * @public
       */
      send(data, options, cb) {
        const perMessageDeflate = this._extensions[PerMessageDeflate2.extensionName];
        let opcode = options.binary ? 2 : 1;
        let rsv1 = options.compress;
        let byteLength;
        let readOnly;
        if (typeof data === "string") {
          byteLength = Buffer.byteLength(data);
          readOnly = false;
        } else if (isBlob(data)) {
          byteLength = data.size;
          readOnly = false;
        } else {
          data = toBuffer(data);
          byteLength = data.length;
          readOnly = toBuffer.readOnly;
        }
        if (this._firstFragment) {
          this._firstFragment = false;
          if (rsv1 && perMessageDeflate && perMessageDeflate.params[perMessageDeflate._isServer ? "server_no_context_takeover" : "client_no_context_takeover"]) {
            rsv1 = byteLength >= perMessageDeflate._threshold;
          }
          this._compress = rsv1;
        } else {
          rsv1 = false;
          opcode = 0;
        }
        if (options.fin) this._firstFragment = true;
        const opts = {
          [kByteLength]: byteLength,
          fin: options.fin,
          generateMask: this._generateMask,
          mask: options.mask,
          maskBuffer: this._maskBuffer,
          opcode,
          readOnly,
          rsv1
        };
        if (isBlob(data)) {
          if (this._state !== DEFAULT) {
            this.enqueue([this.getBlobData, data, this._compress, opts, cb]);
          } else {
            this.getBlobData(data, this._compress, opts, cb);
          }
        } else if (this._state !== DEFAULT) {
          this.enqueue([this.dispatch, data, this._compress, opts, cb]);
        } else {
          this.dispatch(data, this._compress, opts, cb);
        }
      }
      /**
       * Gets the contents of a blob as binary data.
       *
       * @param {Blob} blob The blob
       * @param {Boolean} [compress=false] Specifies whether or not to compress
       *     the data
       * @param {Object} options Options object
       * @param {Boolean} [options.fin=false] Specifies whether or not to set the
       *     FIN bit
       * @param {Function} [options.generateMask] The function used to generate the
       *     masking key
       * @param {Boolean} [options.mask=false] Specifies whether or not to mask
       *     `data`
       * @param {Buffer} [options.maskBuffer] The buffer used to store the masking
       *     key
       * @param {Number} options.opcode The opcode
       * @param {Boolean} [options.readOnly=false] Specifies whether `data` can be
       *     modified
       * @param {Boolean} [options.rsv1=false] Specifies whether or not to set the
       *     RSV1 bit
       * @param {Function} [cb] Callback
       * @private
       */
      getBlobData(blob, compress, options, cb) {
        this._bufferedBytes += options[kByteLength];
        this._state = GET_BLOB_DATA;
        blob.arrayBuffer().then((arrayBuffer) => {
          if (this._socket.destroyed) {
            const err = new Error(
              "The socket was closed while the blob was being read"
            );
            process.nextTick(callCallbacks, this, err, cb);
            return;
          }
          this._bufferedBytes -= options[kByteLength];
          const data = toBuffer(arrayBuffer);
          if (!compress) {
            this._state = DEFAULT;
            this.sendFrame(_Sender.frame(data, options), cb);
            this.dequeue();
          } else {
            this.dispatch(data, compress, options, cb);
          }
        }).catch((err) => {
          process.nextTick(onError, this, err, cb);
        });
      }
      /**
       * Dispatches a message.
       *
       * @param {(Buffer|String)} data The message to send
       * @param {Boolean} [compress=false] Specifies whether or not to compress
       *     `data`
       * @param {Object} options Options object
       * @param {Boolean} [options.fin=false] Specifies whether or not to set the
       *     FIN bit
       * @param {Function} [options.generateMask] The function used to generate the
       *     masking key
       * @param {Boolean} [options.mask=false] Specifies whether or not to mask
       *     `data`
       * @param {Buffer} [options.maskBuffer] The buffer used to store the masking
       *     key
       * @param {Number} options.opcode The opcode
       * @param {Boolean} [options.readOnly=false] Specifies whether `data` can be
       *     modified
       * @param {Boolean} [options.rsv1=false] Specifies whether or not to set the
       *     RSV1 bit
       * @param {Function} [cb] Callback
       * @private
       */
      dispatch(data, compress, options, cb) {
        if (!compress) {
          this.sendFrame(_Sender.frame(data, options), cb);
          return;
        }
        const perMessageDeflate = this._extensions[PerMessageDeflate2.extensionName];
        this._bufferedBytes += options[kByteLength];
        this._state = DEFLATING;
        perMessageDeflate.compress(data, options.fin, (_, buf) => {
          if (this._socket.destroyed) {
            const err = new Error(
              "The socket was closed while data was being compressed"
            );
            callCallbacks(this, err, cb);
            return;
          }
          this._bufferedBytes -= options[kByteLength];
          this._state = DEFAULT;
          options.readOnly = false;
          this.sendFrame(_Sender.frame(buf, options), cb);
          this.dequeue();
        });
      }
      /**
       * Executes queued send operations.
       *
       * @private
       */
      dequeue() {
        while (this._state === DEFAULT && this._queue.length) {
          const params = this._queue.shift();
          this._bufferedBytes -= params[3][kByteLength];
          Reflect.apply(params[0], this, params.slice(1));
        }
      }
      /**
       * Enqueues a send operation.
       *
       * @param {Array} params Send operation parameters.
       * @private
       */
      enqueue(params) {
        this._bufferedBytes += params[3][kByteLength];
        this._queue.push(params);
      }
      /**
       * Sends a frame.
       *
       * @param {(Buffer | String)[]} list The frame to send
       * @param {Function} [cb] Callback
       * @private
       */
      sendFrame(list, cb) {
        if (list.length === 2) {
          this._socket.cork();
          this._socket.write(list[0]);
          this._socket.write(list[1], cb);
          this._socket.uncork();
        } else {
          this._socket.write(list[0], cb);
        }
      }
    };
    module2.exports = Sender2;
    function callCallbacks(sender, err, cb) {
      if (typeof cb === "function") cb(err);
      for (let i = 0; i < sender._queue.length; i++) {
        const params = sender._queue[i];
        const callback = params[params.length - 1];
        if (typeof callback === "function") callback(err);
      }
    }
    function onError(sender, err, cb) {
      callCallbacks(sender, err, cb);
      sender.onerror(err);
    }
  }
});

// node_modules/.pnpm/ws@8.23.1/node_modules/ws/lib/event-target.js
var require_event_target = __commonJS({
  "node_modules/.pnpm/ws@8.23.1/node_modules/ws/lib/event-target.js"(exports2, module2) {
    "use strict";
    var { kForOnEventAttribute, kListener } = require_constants();
    var kCode = /* @__PURE__ */ Symbol("kCode");
    var kData = /* @__PURE__ */ Symbol("kData");
    var kError = /* @__PURE__ */ Symbol("kError");
    var kMessage = /* @__PURE__ */ Symbol("kMessage");
    var kReason = /* @__PURE__ */ Symbol("kReason");
    var kTarget = /* @__PURE__ */ Symbol("kTarget");
    var kType = /* @__PURE__ */ Symbol("kType");
    var kWasClean = /* @__PURE__ */ Symbol("kWasClean");
    var Event = class {
      /**
       * Create a new `Event`.
       *
       * @param {String} type The name of the event
       * @throws {TypeError} If the `type` argument is not specified
       */
      constructor(type) {
        this[kTarget] = null;
        this[kType] = type;
      }
      /**
       * @type {*}
       */
      get target() {
        return this[kTarget];
      }
      /**
       * @type {String}
       */
      get type() {
        return this[kType];
      }
    };
    Object.defineProperty(Event.prototype, "target", { enumerable: true });
    Object.defineProperty(Event.prototype, "type", { enumerable: true });
    var CloseEvent = class extends Event {
      /**
       * Create a new `CloseEvent`.
       *
       * @param {String} type The name of the event
       * @param {Object} [options] A dictionary object that allows for setting
       *     attributes via object members of the same name
       * @param {Number} [options.code=0] The status code explaining why the
       *     connection was closed
       * @param {String} [options.reason=''] A human-readable string explaining why
       *     the connection was closed
       * @param {Boolean} [options.wasClean=false] Indicates whether or not the
       *     connection was cleanly closed
       */
      constructor(type, options = {}) {
        super(type);
        this[kCode] = options.code === void 0 ? 0 : options.code;
        this[kReason] = options.reason === void 0 ? "" : options.reason;
        this[kWasClean] = options.wasClean === void 0 ? false : options.wasClean;
      }
      /**
       * @type {Number}
       */
      get code() {
        return this[kCode];
      }
      /**
       * @type {String}
       */
      get reason() {
        return this[kReason];
      }
      /**
       * @type {Boolean}
       */
      get wasClean() {
        return this[kWasClean];
      }
    };
    Object.defineProperty(CloseEvent.prototype, "code", { enumerable: true });
    Object.defineProperty(CloseEvent.prototype, "reason", { enumerable: true });
    Object.defineProperty(CloseEvent.prototype, "wasClean", { enumerable: true });
    var ErrorEvent = class extends Event {
      /**
       * Create a new `ErrorEvent`.
       *
       * @param {String} type The name of the event
       * @param {Object} [options] A dictionary object that allows for setting
       *     attributes via object members of the same name
       * @param {*} [options.error=null] The error that generated this event
       * @param {String} [options.message=''] The error message
       */
      constructor(type, options = {}) {
        super(type);
        this[kError] = options.error === void 0 ? null : options.error;
        this[kMessage] = options.message === void 0 ? "" : options.message;
      }
      /**
       * @type {*}
       */
      get error() {
        return this[kError];
      }
      /**
       * @type {String}
       */
      get message() {
        return this[kMessage];
      }
    };
    Object.defineProperty(ErrorEvent.prototype, "error", { enumerable: true });
    Object.defineProperty(ErrorEvent.prototype, "message", { enumerable: true });
    var MessageEvent = class extends Event {
      /**
       * Create a new `MessageEvent`.
       *
       * @param {String} type The name of the event
       * @param {Object} [options] A dictionary object that allows for setting
       *     attributes via object members of the same name
       * @param {*} [options.data=null] The message content
       */
      constructor(type, options = {}) {
        super(type);
        this[kData] = options.data === void 0 ? null : options.data;
      }
      /**
       * @type {*}
       */
      get data() {
        return this[kData];
      }
    };
    Object.defineProperty(MessageEvent.prototype, "data", { enumerable: true });
    var EventTarget = {
      /**
       * Register an event listener.
       *
       * @param {String} type A string representing the event type to listen for
       * @param {(Function|Object)} handler The listener to add
       * @param {Object} [options] An options object specifies characteristics about
       *     the event listener
       * @param {Boolean} [options.once=false] A `Boolean` indicating that the
       *     listener should be invoked at most once after being added. If `true`,
       *     the listener would be automatically removed when invoked.
       * @public
       */
      addEventListener(type, handler, options = {}) {
        for (const listener of this.listeners(type)) {
          if (!options[kForOnEventAttribute] && listener[kListener] === handler && !listener[kForOnEventAttribute]) {
            return;
          }
        }
        let wrapper;
        if (type === "message") {
          wrapper = function onMessage(data, isBinary) {
            const event = new MessageEvent("message", {
              data: isBinary ? data : data.toString()
            });
            event[kTarget] = this;
            callListener(handler, this, event);
          };
        } else if (type === "close") {
          wrapper = function onClose(code, message) {
            const event = new CloseEvent("close", {
              code,
              reason: message.toString(),
              wasClean: this._closeFrameReceived && this._closeFrameSent
            });
            event[kTarget] = this;
            callListener(handler, this, event);
          };
        } else if (type === "error") {
          wrapper = function onError(error2) {
            const event = new ErrorEvent("error", {
              error: error2,
              message: error2.message
            });
            event[kTarget] = this;
            callListener(handler, this, event);
          };
        } else if (type === "open") {
          wrapper = function onOpen() {
            const event = new Event("open");
            event[kTarget] = this;
            callListener(handler, this, event);
          };
        } else {
          return;
        }
        wrapper[kForOnEventAttribute] = !!options[kForOnEventAttribute];
        wrapper[kListener] = handler;
        if (options.once) {
          this.once(type, wrapper);
        } else {
          this.on(type, wrapper);
        }
      },
      /**
       * Remove an event listener.
       *
       * @param {String} type A string representing the event type to remove
       * @param {(Function|Object)} handler The listener to remove
       * @public
       */
      removeEventListener(type, handler) {
        for (const listener of this.listeners(type)) {
          if (listener[kListener] === handler && !listener[kForOnEventAttribute]) {
            this.removeListener(type, listener);
            break;
          }
        }
      }
    };
    module2.exports = {
      CloseEvent,
      ErrorEvent,
      Event,
      EventTarget,
      MessageEvent
    };
    function callListener(listener, thisArg, event) {
      if (typeof listener === "object" && listener.handleEvent) {
        listener.handleEvent.call(listener, event);
      } else {
        listener.call(thisArg, event);
      }
    }
  }
});

// node_modules/.pnpm/ws@8.23.1/node_modules/ws/lib/extension.js
var require_extension = __commonJS({
  "node_modules/.pnpm/ws@8.23.1/node_modules/ws/lib/extension.js"(exports2, module2) {
    "use strict";
    var { tokenChars } = require_validation();
    function push(dest, name, elem) {
      if (dest[name] === void 0) dest[name] = [elem];
      else dest[name].push(elem);
    }
    function parse2(header) {
      const offers = /* @__PURE__ */ Object.create(null);
      let params = /* @__PURE__ */ Object.create(null);
      let mustUnescape = false;
      let isEscaping = false;
      let inQuotes = false;
      let extensionName;
      let paramName;
      let start = -1;
      let code = -1;
      let end = -1;
      let i = 0;
      for (; i < header.length; i++) {
        code = header.charCodeAt(i);
        if (extensionName === void 0) {
          if (end === -1 && tokenChars[code] === 1) {
            if (start === -1) start = i;
          } else if (i !== 0 && (code === 32 || code === 9)) {
            if (end === -1 && start !== -1) end = i;
          } else if (code === 59 || code === 44) {
            if (start === -1) {
              throw new SyntaxError(`Unexpected character at index ${i}`);
            }
            if (end === -1) end = i;
            const name = header.slice(start, end);
            if (code === 44) {
              push(offers, name, params);
              params = /* @__PURE__ */ Object.create(null);
            } else {
              extensionName = name;
            }
            start = end = -1;
          } else {
            throw new SyntaxError(`Unexpected character at index ${i}`);
          }
        } else if (paramName === void 0) {
          if (end === -1 && tokenChars[code] === 1) {
            if (start === -1) start = i;
          } else if (code === 32 || code === 9) {
            if (end === -1 && start !== -1) end = i;
          } else if (code === 59 || code === 44) {
            if (start === -1) {
              throw new SyntaxError(`Unexpected character at index ${i}`);
            }
            if (end === -1) end = i;
            push(params, header.slice(start, end), true);
            if (code === 44) {
              push(offers, extensionName, params);
              params = /* @__PURE__ */ Object.create(null);
              extensionName = void 0;
            }
            start = end = -1;
          } else if (code === 61 && start !== -1 && end === -1) {
            paramName = header.slice(start, i);
            start = end = -1;
          } else {
            throw new SyntaxError(`Unexpected character at index ${i}`);
          }
        } else {
          if (isEscaping) {
            if (tokenChars[code] !== 1) {
              throw new SyntaxError(`Unexpected character at index ${i}`);
            }
            if (start === -1) start = i;
            else if (!mustUnescape) mustUnescape = true;
            isEscaping = false;
          } else if (inQuotes) {
            if (tokenChars[code] === 1) {
              if (start === -1) start = i;
            } else if (code === 34 && start !== -1) {
              inQuotes = false;
              end = i;
            } else if (code === 92) {
              isEscaping = true;
            } else {
              throw new SyntaxError(`Unexpected character at index ${i}`);
            }
          } else if (code === 34 && header.charCodeAt(i - 1) === 61) {
            inQuotes = true;
          } else if (end === -1 && tokenChars[code] === 1) {
            if (start === -1) start = i;
          } else if (start !== -1 && (code === 32 || code === 9)) {
            if (end === -1) end = i;
          } else if (code === 59 || code === 44) {
            if (start === -1) {
              throw new SyntaxError(`Unexpected character at index ${i}`);
            }
            if (end === -1) end = i;
            let value = header.slice(start, end);
            if (mustUnescape) {
              value = value.replace(/\\/g, "");
              mustUnescape = false;
            }
            push(params, paramName, value);
            if (code === 44) {
              push(offers, extensionName, params);
              params = /* @__PURE__ */ Object.create(null);
              extensionName = void 0;
            }
            paramName = void 0;
            start = end = -1;
          } else {
            throw new SyntaxError(`Unexpected character at index ${i}`);
          }
        }
      }
      if (start === -1 || inQuotes || code === 32 || code === 9) {
        throw new SyntaxError("Unexpected end of input");
      }
      if (end === -1) end = i;
      const token = header.slice(start, end);
      if (extensionName === void 0) {
        push(offers, token, params);
      } else {
        if (paramName === void 0) {
          push(params, token, true);
        } else if (mustUnescape) {
          push(params, paramName, token.replace(/\\/g, ""));
        } else {
          push(params, paramName, token);
        }
        push(offers, extensionName, params);
      }
      return offers;
    }
    function format(extensions) {
      return Object.keys(extensions).map((extension2) => {
        let configurations = extensions[extension2];
        if (!Array.isArray(configurations)) configurations = [configurations];
        return configurations.map((params) => {
          return [extension2].concat(
            Object.keys(params).map((k) => {
              let values = params[k];
              if (!Array.isArray(values)) values = [values];
              return values.map((v) => v === true ? k : `${k}=${v}`).join("; ");
            })
          ).join("; ");
        }).join(", ");
      }).join(", ");
    }
    module2.exports = { format, parse: parse2 };
  }
});

// node_modules/.pnpm/ws@8.23.1/node_modules/ws/lib/websocket.js
var require_websocket = __commonJS({
  "node_modules/.pnpm/ws@8.23.1/node_modules/ws/lib/websocket.js"(exports2, module2) {
    "use strict";
    var EventEmitter = require("events");
    var https = require("https");
    var http2 = require("http");
    var net4 = require("net");
    var querystring = require("querystring");
    var tls = require("tls");
    var { randomBytes, createHash: createHash2 } = require("crypto");
    var { Duplex, Readable: Readable2 } = require("stream");
    var { URL: URL2 } = require("url");
    var PerMessageDeflate2 = require_permessage_deflate();
    var Receiver2 = require_receiver();
    var Sender2 = require_sender();
    var { isBlob } = require_validation();
    var {
      BINARY_TYPES,
      CLOSE_TIMEOUT,
      EMPTY_BUFFER,
      GUID,
      kForOnEventAttribute,
      kListener,
      kStatusCode,
      kWebSocket,
      NOOP
    } = require_constants();
    var {
      EventTarget: { addEventListener, removeEventListener }
    } = require_event_target();
    var { format, parse: parse2 } = require_extension();
    var { toBuffer } = require_buffer_util();
    var kAborted = /* @__PURE__ */ Symbol("kAborted");
    var protocolVersions = [8, 13];
    var readyStates = ["CONNECTING", "OPEN", "CLOSING", "CLOSED"];
    var subprotocolRegex = /^[!#$%&'*+\-.0-9A-Z^_`|a-z~]+$/;
    var WebSocket2 = class _WebSocket extends EventEmitter {
      /**
       * Create a new `WebSocket`.
       *
       * @param {(String|URL)} address The URL to which to connect
       * @param {(String|String[])} [protocols] The subprotocols
       * @param {Object} [options] Connection options
       */
      constructor(address, protocols, options) {
        super();
        this._binaryType = BINARY_TYPES[0];
        this._closeCode = 1006;
        this._closeFrameReceived = false;
        this._closeFrameSent = false;
        this._closeMessage = EMPTY_BUFFER;
        this._closeTimer = null;
        this._errorEmitted = false;
        this._extensions = {};
        this._paused = false;
        this._protocol = "";
        this._readyState = _WebSocket.CONNECTING;
        this._receiver = null;
        this._sender = null;
        this._socket = null;
        if (address !== null) {
          this._bufferedAmount = 0;
          this._isServer = false;
          this._redirects = 0;
          if (protocols === void 0) {
            if (!options || options.protocols === void 0) {
              protocols = [];
            } else if (Array.isArray(options.protocols)) {
              protocols = options.protocols;
            } else {
              protocols = [options.protocols];
            }
          } else if (!Array.isArray(protocols)) {
            if (typeof protocols === "object" && protocols !== null) {
              options = protocols;
              if (options.protocols === void 0) {
                protocols = [];
              } else if (Array.isArray(options.protocols)) {
                protocols = options.protocols;
              } else {
                protocols = [options.protocols];
              }
            } else {
              protocols = [protocols];
            }
          }
          options = initAsClient(this, address, protocols, options);
        } else {
          this._isServer = true;
        }
        if (options.autoPong) {
          this._autoPong = true;
          this._autoPongComplete = () => autoPongComplete(this);
          this._pendingAutoPongs = 0;
          this._maxPendingAutoPongs = options.maxPendingAutoPongs | 0;
        }
        this._closeTimeout = options.closeTimeout;
      }
      /**
       * For historical reasons, the custom "nodebuffer" type is used by the default
       * instead of "blob".
       *
       * @type {String}
       */
      get binaryType() {
        return this._binaryType;
      }
      set binaryType(type) {
        if (!BINARY_TYPES.includes(type)) return;
        this._binaryType = type;
        if (this._receiver) this._receiver._binaryType = type;
      }
      /**
       * @type {Number}
       */
      get bufferedAmount() {
        if (!this._socket) return this._bufferedAmount;
        return this._socket._writableState.length + this._sender._bufferedBytes;
      }
      /**
       * @type {String}
       */
      get extensions() {
        return Object.keys(this._extensions).join();
      }
      /**
       * @type {Boolean}
       */
      get isPaused() {
        return this._paused;
      }
      /**
       * @type {Function}
       */
      /* istanbul ignore next */
      get onclose() {
        return null;
      }
      /**
       * @type {Function}
       */
      /* istanbul ignore next */
      get onerror() {
        return null;
      }
      /**
       * @type {Function}
       */
      /* istanbul ignore next */
      get onopen() {
        return null;
      }
      /**
       * @type {Function}
       */
      /* istanbul ignore next */
      get onmessage() {
        return null;
      }
      /**
       * @type {String}
       */
      get protocol() {
        return this._protocol;
      }
      /**
       * @type {Number}
       */
      get readyState() {
        return this._readyState;
      }
      /**
       * @type {String}
       */
      get url() {
        return this._url;
      }
      /**
       * Set up the socket and the internal resources.
       *
       * @param {Duplex} socket The network socket between the server and client
       * @param {Buffer} head The first packet of the upgraded stream
       * @param {Object} options Options object
       * @param {Boolean} [options.allowSynchronousEvents=false] Specifies whether
       *     any of the `'message'`, `'ping'`, and `'pong'` events can be emitted
       *     multiple times in the same tick
       * @param {Function} [options.generateMask] The function used to generate the
       *     masking key
       * @param {Number} [options.maxBufferedChunks=0] The maximum number of
       *     buffered data chunks
       * @param {Number} [options.maxFragments=0] The maximum number of message
       *     fragments
       * @param {Number} [options.maxPayload=0] The maximum allowed message size
       * @param {Boolean} [options.skipUTF8Validation=false] Specifies whether or
       *     not to skip UTF-8 validation for text and close messages
       * @private
       */
      setSocket(socket, head, options) {
        const receiver = new Receiver2({
          allowSynchronousEvents: options.allowSynchronousEvents,
          binaryType: this.binaryType,
          extensions: this._extensions,
          isServer: this._isServer,
          maxBufferedChunks: options.maxBufferedChunks,
          maxFragments: options.maxFragments,
          maxPayload: options.maxPayload,
          skipUTF8Validation: options.skipUTF8Validation
        });
        const sender = new Sender2(socket, this._extensions, options.generateMask);
        this._receiver = receiver;
        this._sender = sender;
        this._socket = socket;
        receiver[kWebSocket] = this;
        sender[kWebSocket] = this;
        socket[kWebSocket] = this;
        receiver.on("conclude", receiverOnConclude);
        receiver.on("drain", receiverOnDrain);
        receiver.on("error", receiverOnError);
        receiver.on("message", receiverOnMessage);
        receiver.on("ping", receiverOnPing);
        receiver.on("pong", receiverOnPong);
        sender.onerror = senderOnError;
        if (socket.setTimeout) socket.setTimeout(0);
        if (socket.setNoDelay) socket.setNoDelay();
        if (head.length > 0) socket.unshift(head);
        socket.on("close", socketOnClose);
        socket.on("data", socketOnData);
        socket.on("end", socketOnEnd);
        socket.on("error", socketOnError);
        this._readyState = _WebSocket.OPEN;
        this.emit("open");
      }
      /**
       * Emit the `'close'` event.
       *
       * @private
       */
      emitClose() {
        if (!this._socket) {
          this._readyState = _WebSocket.CLOSED;
          this.emit("close", this._closeCode, this._closeMessage);
          return;
        }
        if (this._extensions[PerMessageDeflate2.extensionName]) {
          this._extensions[PerMessageDeflate2.extensionName].cleanup();
        }
        this._receiver.removeAllListeners();
        this._readyState = _WebSocket.CLOSED;
        this.emit("close", this._closeCode, this._closeMessage);
      }
      /**
       * Start a closing handshake.
       *
       *          +----------+   +-----------+   +----------+
       *     - - -|ws.close()|-->|close frame|-->|ws.close()|- - -
       *    |     +----------+   +-----------+   +----------+     |
       *          +----------+   +-----------+         |
       * CLOSING  |ws.close()|<--|close frame|<--+-----+       CLOSING
       *          +----------+   +-----------+   |
       *    |           |                        |   +---+        |
       *                +------------------------+-->|fin| - - - -
       *    |         +---+                      |   +---+
       *     - - - - -|fin|<---------------------+
       *              +---+
       *
       * @param {Number} [code] Status code explaining why the connection is closing
       * @param {(String|Buffer)} [data] The reason why the connection is
       *     closing
       * @public
       */
      close(code, data) {
        if (this.readyState === _WebSocket.CLOSED) return;
        if (this.readyState === _WebSocket.CONNECTING) {
          const msg = "WebSocket was closed before the connection was established";
          abortHandshake(this, this._req, msg);
          return;
        }
        if (this.readyState === _WebSocket.CLOSING) {
          if (this._closeFrameSent && (this._closeFrameReceived || this._receiver._writableState.errorEmitted)) {
            this._socket.end();
          }
          return;
        }
        this._sender.close(code, data, !this._isServer, (err) => {
          if (err) return;
          this._closeFrameSent = true;
          if (this._closeFrameReceived || this._receiver._writableState.errorEmitted) {
            this._socket.end();
          }
        });
        this._readyState = _WebSocket.CLOSING;
        setCloseTimer(this);
      }
      /**
       * Pause the socket.
       *
       * @public
       */
      pause() {
        if (this.readyState === _WebSocket.CONNECTING || this.readyState === _WebSocket.CLOSED) {
          return;
        }
        this._paused = true;
        this._socket.pause();
      }
      /**
       * Send a ping.
       *
       * @param {*} [data] The data to send
       * @param {Boolean} [mask] Indicates whether or not to mask `data`
       * @param {Function} [cb] Callback which is executed when the ping is sent
       * @public
       */
      ping(data, mask, cb) {
        if (this.readyState === _WebSocket.CONNECTING) {
          throw new Error("WebSocket is not open: readyState 0 (CONNECTING)");
        }
        if (typeof data === "function") {
          cb = data;
          data = mask = void 0;
        } else if (typeof mask === "function") {
          cb = mask;
          mask = void 0;
        }
        if (typeof data === "number") data = data.toString();
        if (this.readyState !== _WebSocket.OPEN) {
          sendAfterClose(this, data, cb);
          return;
        }
        if (mask === void 0) mask = !this._isServer;
        this._sender.ping(data || EMPTY_BUFFER, mask, cb);
      }
      /**
       * Send a pong.
       *
       * @param {*} [data] The data to send
       * @param {Boolean} [mask] Indicates whether or not to mask `data`
       * @param {Function} [cb] Callback which is executed when the pong is sent
       * @public
       */
      pong(data, mask, cb) {
        if (this.readyState === _WebSocket.CONNECTING) {
          throw new Error("WebSocket is not open: readyState 0 (CONNECTING)");
        }
        if (typeof data === "function") {
          cb = data;
          data = mask = void 0;
        } else if (typeof mask === "function") {
          cb = mask;
          mask = void 0;
        }
        if (typeof data === "number") data = data.toString();
        if (this.readyState !== _WebSocket.OPEN) {
          sendAfterClose(this, data, cb);
          return;
        }
        if (mask === void 0) mask = !this._isServer;
        this._sender.pong(data || EMPTY_BUFFER, mask, cb);
      }
      /**
       * Resume the socket.
       *
       * @public
       */
      resume() {
        if (this.readyState === _WebSocket.CONNECTING || this.readyState === _WebSocket.CLOSED) {
          return;
        }
        this._paused = false;
        if (!this._receiver._writableState.needDrain) this._socket.resume();
      }
      /**
       * Send a data message.
       *
       * @param {*} data The message to send
       * @param {Object} [options] Options object
       * @param {Boolean} [options.binary] Specifies whether `data` is binary or
       *     text
       * @param {Boolean} [options.compress] Specifies whether or not to compress
       *     `data`
       * @param {Boolean} [options.fin=true] Specifies whether the fragment is the
       *     last one
       * @param {Boolean} [options.mask] Specifies whether or not to mask `data`
       * @param {Function} [cb] Callback which is executed when data is written out
       * @public
       */
      send(data, options, cb) {
        if (this.readyState === _WebSocket.CONNECTING) {
          throw new Error("WebSocket is not open: readyState 0 (CONNECTING)");
        }
        if (typeof options === "function") {
          cb = options;
          options = {};
        }
        if (typeof data === "number") data = data.toString();
        if (this.readyState !== _WebSocket.OPEN) {
          sendAfterClose(this, data, cb);
          return;
        }
        const opts = {
          binary: typeof data !== "string",
          mask: !this._isServer,
          compress: true,
          fin: true,
          ...options
        };
        if (!this._extensions[PerMessageDeflate2.extensionName]) {
          opts.compress = false;
        }
        this._sender.send(data || EMPTY_BUFFER, opts, cb);
      }
      /**
       * Forcibly close the connection.
       *
       * @public
       */
      terminate() {
        if (this.readyState === _WebSocket.CLOSED) return;
        if (this.readyState === _WebSocket.CONNECTING) {
          const msg = "WebSocket was closed before the connection was established";
          abortHandshake(this, this._req, msg);
          return;
        }
        if (this._socket) {
          this._readyState = _WebSocket.CLOSING;
          this._socket.destroy();
        }
      }
    };
    Object.defineProperty(WebSocket2, "CONNECTING", {
      enumerable: true,
      value: readyStates.indexOf("CONNECTING")
    });
    Object.defineProperty(WebSocket2.prototype, "CONNECTING", {
      enumerable: true,
      value: readyStates.indexOf("CONNECTING")
    });
    Object.defineProperty(WebSocket2, "OPEN", {
      enumerable: true,
      value: readyStates.indexOf("OPEN")
    });
    Object.defineProperty(WebSocket2.prototype, "OPEN", {
      enumerable: true,
      value: readyStates.indexOf("OPEN")
    });
    Object.defineProperty(WebSocket2, "CLOSING", {
      enumerable: true,
      value: readyStates.indexOf("CLOSING")
    });
    Object.defineProperty(WebSocket2.prototype, "CLOSING", {
      enumerable: true,
      value: readyStates.indexOf("CLOSING")
    });
    Object.defineProperty(WebSocket2, "CLOSED", {
      enumerable: true,
      value: readyStates.indexOf("CLOSED")
    });
    Object.defineProperty(WebSocket2.prototype, "CLOSED", {
      enumerable: true,
      value: readyStates.indexOf("CLOSED")
    });
    [
      "binaryType",
      "bufferedAmount",
      "extensions",
      "isPaused",
      "protocol",
      "readyState",
      "url"
    ].forEach((property) => {
      Object.defineProperty(WebSocket2.prototype, property, { enumerable: true });
    });
    ["open", "error", "close", "message"].forEach((method) => {
      Object.defineProperty(WebSocket2.prototype, `on${method}`, {
        enumerable: true,
        get() {
          for (const listener of this.listeners(method)) {
            if (listener[kForOnEventAttribute]) return listener[kListener];
          }
          return null;
        },
        set(handler) {
          for (const listener of this.listeners(method)) {
            if (listener[kForOnEventAttribute]) {
              this.removeListener(method, listener);
              break;
            }
          }
          if (typeof handler !== "function") return;
          this.addEventListener(method, handler, {
            [kForOnEventAttribute]: true
          });
        }
      });
    });
    WebSocket2.prototype.addEventListener = addEventListener;
    WebSocket2.prototype.removeEventListener = removeEventListener;
    module2.exports = WebSocket2;
    function initAsClient(websocket, address, protocols, options) {
      const opts = {
        allowSynchronousEvents: true,
        autoPong: true,
        closeTimeout: CLOSE_TIMEOUT,
        protocolVersion: protocolVersions[1],
        maxBufferedChunks: 256 * 1024,
        maxFragments: 16 * 1024,
        maxPayload: 100 * 1024 * 1024,
        maxPendingAutoPongs: 60,
        skipUTF8Validation: false,
        perMessageDeflate: true,
        followRedirects: false,
        maxRedirects: 10,
        ...options,
        socketPath: void 0,
        hostname: void 0,
        protocol: void 0,
        protocols: void 0,
        timeout: void 0,
        method: "GET",
        host: void 0,
        path: void 0,
        port: void 0
      };
      if (!protocolVersions.includes(opts.protocolVersion)) {
        throw new RangeError(
          `Unsupported protocol version: ${opts.protocolVersion} (supported versions: ${protocolVersions.join(", ")})`
        );
      }
      let parsedUrl;
      if (address instanceof URL2) {
        parsedUrl = address;
      } else {
        try {
          parsedUrl = new URL2(address);
        } catch {
          throw new SyntaxError(`Invalid URL: ${address}`);
        }
      }
      if (parsedUrl.protocol === "http:" || parsedUrl.protocol === "https:") {
        parsedUrl = new URL2(parsedUrl);
        parsedUrl.protocol = parsedUrl.protocol === "http:" ? "ws:" : "wss:";
      }
      websocket._url = parsedUrl.href;
      const isSecure = parsedUrl.protocol === "wss:";
      const isIpcUrl = parsedUrl.protocol === "ws+unix:";
      let invalidUrlMessage;
      if (parsedUrl.protocol !== "ws:" && !isSecure && !isIpcUrl) {
        invalidUrlMessage = `The URL's protocol must be one of "ws:", "wss:", "http:", "https:", or "ws+unix:"`;
      } else if (isIpcUrl && !parsedUrl.pathname) {
        invalidUrlMessage = "The URL's pathname is empty";
      } else if (parsedUrl.hash) {
        invalidUrlMessage = "The URL contains a fragment identifier";
      }
      if (invalidUrlMessage) {
        const err = new SyntaxError(invalidUrlMessage);
        if (websocket._redirects === 0) {
          throw err;
        } else {
          emitErrorAndClose(websocket, err);
          return;
        }
      }
      const defaultPort = isSecure ? 443 : 80;
      const key = randomBytes(16).toString("base64");
      const request = isSecure ? https.request : http2.request;
      const protocolSet = /* @__PURE__ */ new Set();
      let perMessageDeflate;
      opts.createConnection = opts.createConnection || (isSecure ? tlsConnect : netConnect);
      opts.defaultPort = opts.defaultPort || defaultPort;
      opts.port = parsedUrl.port || defaultPort;
      opts.host = parsedUrl.hostname.startsWith("[") ? parsedUrl.hostname.slice(1, -1) : parsedUrl.hostname;
      opts.headers = {
        ...opts.headers,
        "Sec-WebSocket-Version": opts.protocolVersion,
        "Sec-WebSocket-Key": key,
        Connection: "Upgrade",
        Upgrade: "websocket"
      };
      opts.path = parsedUrl.pathname + parsedUrl.search;
      opts.timeout = opts.handshakeTimeout;
      if (opts.perMessageDeflate) {
        perMessageDeflate = new PerMessageDeflate2({
          ...opts.perMessageDeflate,
          isServer: false,
          maxPayload: opts.maxPayload
        });
        opts.headers["Sec-WebSocket-Extensions"] = format({
          [PerMessageDeflate2.extensionName]: perMessageDeflate.offer()
        });
      }
      if (protocols.length) {
        for (const protocol of protocols) {
          if (typeof protocol !== "string" || !subprotocolRegex.test(protocol) || protocolSet.has(protocol)) {
            throw new SyntaxError(
              "An invalid or duplicated subprotocol was specified"
            );
          }
          protocolSet.add(protocol);
        }
        opts.headers["Sec-WebSocket-Protocol"] = protocols.join(",");
      }
      if (opts.origin) {
        if (opts.protocolVersion < 13) {
          opts.headers["Sec-WebSocket-Origin"] = opts.origin;
        } else {
          opts.headers.Origin = opts.origin;
        }
      }
      if (parsedUrl.username || parsedUrl.password) {
        const username = querystring.unescape(parsedUrl.username);
        const password = querystring.unescape(parsedUrl.password);
        opts.auth = `${username}:${password}`;
      }
      if (isIpcUrl) {
        const i = opts.path.indexOf(":");
        if (i === -1) {
          opts.socketPath = opts.path;
          opts.path = "";
        } else {
          opts.socketPath = opts.path.slice(0, i);
          opts.path = opts.path.slice(i + 1);
        }
      }
      let req;
      if (opts.followRedirects) {
        if (websocket._redirects === 0) {
          websocket._originalIpc = isIpcUrl;
          websocket._originalSecure = isSecure;
          websocket._originalHostOrSocketPath = isIpcUrl ? opts.socketPath : parsedUrl.host;
          const headers = options && options.headers;
          options = { ...options, headers: {} };
          if (headers) {
            for (const [key2, value] of Object.entries(headers)) {
              options.headers[key2.toLowerCase()] = value;
            }
          }
        } else if (websocket.listenerCount("redirect") === 0) {
          const isSameHost = isIpcUrl ? websocket._originalIpc ? opts.socketPath === websocket._originalHostOrSocketPath : false : websocket._originalIpc ? false : parsedUrl.host === websocket._originalHostOrSocketPath;
          if (!isSameHost || websocket._originalSecure && !isSecure) {
            delete opts.headers.authorization;
            delete opts.headers.cookie;
            if (!isSameHost) delete opts.headers.host;
            opts.auth = void 0;
          }
        }
        if (opts.auth && !options.headers.authorization) {
          options.headers.authorization = "Basic " + Buffer.from(opts.auth).toString("base64");
        }
        try {
          req = websocket._req = request(opts);
        } catch (err) {
          if (websocket._redirects === 0) throw err;
          emitErrorAndClose(websocket, err);
          return;
        }
        if (websocket._redirects) {
          websocket.emit("redirect", websocket.url, req);
        }
      } else {
        req = websocket._req = request(opts);
      }
      if (opts.timeout) {
        req.on("timeout", () => {
          abortHandshake(websocket, req, "Opening handshake has timed out");
        });
      }
      req.on("error", (err) => {
        if (req === null || req[kAborted]) return;
        req = websocket._req = null;
        emitErrorAndClose(websocket, err);
      });
      req.on("response", (res) => {
        const location = res.headers.location;
        const statusCode = res.statusCode;
        if (location && opts.followRedirects && statusCode >= 300 && statusCode < 400) {
          if (++websocket._redirects > opts.maxRedirects) {
            abortHandshake(websocket, req, "Maximum redirects exceeded");
            return;
          }
          req.abort();
          let addr;
          try {
            addr = new URL2(location, address);
          } catch (e) {
            const err = new SyntaxError(`Invalid URL: ${location}`);
            emitErrorAndClose(websocket, err);
            return;
          }
          initAsClient(websocket, addr, protocols, options);
        } else if (!websocket.emit("unexpected-response", req, res)) {
          abortHandshake(
            websocket,
            req,
            `Unexpected server response: ${res.statusCode}`
          );
        }
      });
      req.on("upgrade", (res, socket, head) => {
        websocket.emit("upgrade", res);
        if (websocket.readyState !== WebSocket2.CONNECTING) return;
        req = websocket._req = null;
        const upgrade = res.headers.upgrade;
        if (upgrade === void 0 || upgrade.toLowerCase() !== "websocket") {
          abortHandshake(websocket, socket, "Invalid Upgrade header");
          return;
        }
        const digest = createHash2("sha1").update(key + GUID).digest("base64");
        if (res.headers["sec-websocket-accept"] !== digest) {
          abortHandshake(websocket, socket, "Invalid Sec-WebSocket-Accept header");
          return;
        }
        const serverProt = res.headers["sec-websocket-protocol"];
        let protError;
        if (serverProt !== void 0) {
          if (!protocolSet.size) {
            protError = "Server sent a subprotocol but none was requested";
          } else if (!protocolSet.has(serverProt)) {
            protError = "Server sent an invalid subprotocol";
          }
        } else if (protocolSet.size) {
          protError = "Server sent no subprotocol";
        }
        if (protError) {
          abortHandshake(websocket, socket, protError);
          return;
        }
        if (serverProt) websocket._protocol = serverProt;
        const secWebSocketExtensions = res.headers["sec-websocket-extensions"];
        if (secWebSocketExtensions !== void 0) {
          if (!perMessageDeflate) {
            const message = "Server sent a Sec-WebSocket-Extensions header but no extension was requested";
            abortHandshake(websocket, socket, message);
            return;
          }
          let extensions;
          try {
            extensions = parse2(secWebSocketExtensions);
          } catch (err) {
            const message = "Invalid Sec-WebSocket-Extensions header";
            abortHandshake(websocket, socket, message);
            return;
          }
          const extensionNames = Object.keys(extensions);
          if (extensionNames.length !== 1 || extensionNames[0] !== PerMessageDeflate2.extensionName) {
            const message = "Server indicated an extension that was not requested";
            abortHandshake(websocket, socket, message);
            return;
          }
          try {
            perMessageDeflate.accept(extensions[PerMessageDeflate2.extensionName]);
          } catch (err) {
            const message = "Invalid Sec-WebSocket-Extensions header";
            abortHandshake(websocket, socket, message);
            return;
          }
          websocket._extensions[PerMessageDeflate2.extensionName] = perMessageDeflate;
        }
        websocket.setSocket(socket, head, {
          allowSynchronousEvents: opts.allowSynchronousEvents,
          generateMask: opts.generateMask,
          maxBufferedChunks: opts.maxBufferedChunks,
          maxFragments: opts.maxFragments,
          maxPayload: opts.maxPayload,
          skipUTF8Validation: opts.skipUTF8Validation
        });
      });
      if (opts.finishRequest) {
        opts.finishRequest(req, websocket);
      } else {
        req.end();
      }
      return opts;
    }
    function emitErrorAndClose(websocket, err) {
      websocket._readyState = WebSocket2.CLOSING;
      websocket._errorEmitted = true;
      websocket.emit("error", err);
      websocket.emitClose();
    }
    function netConnect(options) {
      options.path = options.socketPath;
      return net4.connect(options);
    }
    function tlsConnect(options) {
      options.path = void 0;
      if (!options.servername && options.servername !== "") {
        options.servername = net4.isIP(options.host) ? "" : options.host;
      }
      return tls.connect(options);
    }
    function abortHandshake(websocket, stream, message) {
      websocket._readyState = WebSocket2.CLOSING;
      const err = new Error(message);
      Error.captureStackTrace(err, abortHandshake);
      if (stream.setHeader) {
        stream[kAborted] = true;
        stream.abort();
        if (stream.socket && !stream.socket.destroyed) {
          stream.socket.destroy();
        }
        process.nextTick(emitErrorAndClose, websocket, err);
      } else {
        stream.destroy(err);
        stream.once("error", websocket.emit.bind(websocket, "error"));
        stream.once("close", websocket.emitClose.bind(websocket));
      }
    }
    function sendAfterClose(websocket, data, cb) {
      if (data) {
        const length = isBlob(data) ? data.size : toBuffer(data).length;
        if (websocket._socket) websocket._sender._bufferedBytes += length;
        else websocket._bufferedAmount += length;
      }
      if (cb) {
        const err = new Error(
          `WebSocket is not open: readyState ${websocket.readyState} (${readyStates[websocket.readyState]})`
        );
        process.nextTick(cb, err);
      }
    }
    function receiverOnConclude(code, reason) {
      const websocket = this[kWebSocket];
      websocket._closeFrameReceived = true;
      websocket._closeCode = code;
      if (reason.length === 0) {
        websocket._closeMessage = EMPTY_BUFFER;
      } else {
        websocket._closeMessage = Buffer.allocUnsafeSlow(reason.length);
        websocket._closeMessage.set(reason);
      }
      if (websocket._socket[kWebSocket] === void 0) return;
      websocket._socket.removeListener("data", socketOnData);
      process.nextTick(resume, websocket._socket);
      if (code === 1005) websocket.close();
      else websocket.close(code, reason);
    }
    function receiverOnDrain() {
      const websocket = this[kWebSocket];
      if (!websocket.isPaused) websocket._socket.resume();
    }
    function receiverOnError(err) {
      const websocket = this[kWebSocket];
      if (websocket._socket[kWebSocket] !== void 0) {
        websocket._socket.removeListener("data", socketOnData);
        process.nextTick(resume, websocket._socket);
        websocket.close(err[kStatusCode]);
      }
      if (!websocket._errorEmitted) {
        websocket._errorEmitted = true;
        websocket.emit("error", err);
      }
    }
    function receiverOnFinish() {
      this[kWebSocket].emitClose();
    }
    function receiverOnMessage(data, isBinary) {
      this[kWebSocket].emit("message", data, isBinary);
    }
    function receiverOnPing(data) {
      const websocket = this[kWebSocket];
      if (websocket._autoPong && websocket.readyState === WebSocket2.OPEN) {
        if (websocket._maxPendingAutoPongs > 0 && websocket._pendingAutoPongs >= websocket._maxPendingAutoPongs) {
          websocket.terminate();
        } else {
          websocket._pendingAutoPongs++;
          websocket.pong(data, !this._isServer, websocket._autoPongComplete);
        }
      }
      websocket.emit("ping", data);
    }
    function autoPongComplete(websocket) {
      websocket._pendingAutoPongs--;
    }
    function receiverOnPong(data) {
      this[kWebSocket].emit("pong", data);
    }
    function resume(stream) {
      stream.resume();
    }
    function senderOnError(err) {
      const websocket = this[kWebSocket];
      if (websocket.readyState === WebSocket2.CLOSED) return;
      if (websocket.readyState === WebSocket2.OPEN) {
        websocket._readyState = WebSocket2.CLOSING;
        setCloseTimer(websocket);
      }
      this._socket.end();
      if (!websocket._errorEmitted) {
        websocket._errorEmitted = true;
        websocket.emit("error", err);
      }
    }
    function setCloseTimer(websocket) {
      websocket._closeTimer = setTimeout(
        websocket._socket.destroy.bind(websocket._socket),
        websocket._closeTimeout
      );
    }
    function socketOnClose() {
      const websocket = this[kWebSocket];
      this.removeListener("close", socketOnClose);
      this.removeListener("data", socketOnData);
      this.removeListener("end", socketOnEnd);
      websocket._readyState = WebSocket2.CLOSING;
      if (!this._readableState.endEmitted && !websocket._closeFrameReceived && !websocket._receiver._writableState.errorEmitted && this._readableState.length !== 0) {
        const chunk = this.read(this._readableState.length);
        websocket._receiver.write(chunk);
      }
      websocket._receiver.end();
      this[kWebSocket] = void 0;
      clearTimeout(websocket._closeTimer);
      if (websocket._receiver._writableState.finished || websocket._receiver._writableState.errorEmitted) {
        websocket.emitClose();
      } else {
        websocket._receiver.on("error", receiverOnFinish);
        websocket._receiver.on("finish", receiverOnFinish);
      }
    }
    function socketOnData(chunk) {
      if (!this[kWebSocket]._receiver.write(chunk)) {
        this.pause();
      }
    }
    function socketOnEnd() {
      const websocket = this[kWebSocket];
      websocket._readyState = WebSocket2.CLOSING;
      websocket._receiver.end();
      this.end();
    }
    function socketOnError() {
      const websocket = this[kWebSocket];
      this.removeListener("error", socketOnError);
      this.on("error", NOOP);
      if (websocket) {
        websocket._readyState = WebSocket2.CLOSING;
        this.destroy();
      }
    }
  }
});

// node_modules/.pnpm/ws@8.23.1/node_modules/ws/lib/stream.js
var require_stream = __commonJS({
  "node_modules/.pnpm/ws@8.23.1/node_modules/ws/lib/stream.js"(exports2, module2) {
    "use strict";
    var WebSocket2 = require_websocket();
    var { Duplex } = require("stream");
    function emitClose(stream) {
      stream.emit("close");
    }
    function duplexOnEnd() {
      if (!this.destroyed && this._writableState.finished) {
        this.destroy();
      }
    }
    function duplexOnError(err) {
      this.removeListener("error", duplexOnError);
      this.destroy();
      if (this.listenerCount("error") === 0) {
        this.emit("error", err);
      }
    }
    function createWebSocketStream2(ws, options) {
      let terminateOnDestroy = true;
      const duplex = new Duplex({
        ...options,
        autoDestroy: false,
        emitClose: false,
        objectMode: false,
        writableObjectMode: false
      });
      ws.on("message", function message(msg, isBinary) {
        const data = !isBinary && duplex._readableState.objectMode ? msg.toString() : msg;
        if (!duplex.push(data)) ws.pause();
      });
      ws.once("error", function error2(err) {
        if (duplex.destroyed) return;
        terminateOnDestroy = false;
        duplex.destroy(err);
      });
      ws.once("close", function close() {
        if (duplex.destroyed) return;
        duplex.push(null);
      });
      duplex._destroy = function(err, callback) {
        if (ws.readyState === ws.CLOSED) {
          callback(err);
          process.nextTick(emitClose, duplex);
          return;
        }
        let called = false;
        ws.once("error", function error2(err2) {
          called = true;
          callback(err2);
        });
        ws.once("close", function close() {
          if (!called) callback(err);
          process.nextTick(emitClose, duplex);
        });
        if (terminateOnDestroy) ws.terminate();
      };
      duplex._final = function(callback) {
        if (ws.readyState === ws.CONNECTING) {
          ws.once("open", function open3() {
            duplex._final(callback);
          });
          return;
        }
        if (ws._socket === null) return;
        if (ws._socket._writableState.finished) {
          callback();
          if (duplex._readableState.endEmitted) duplex.destroy();
        } else {
          ws._socket.once("finish", function finish() {
            callback();
          });
          ws.close();
        }
      };
      duplex._read = function() {
        if (ws.isPaused) ws.resume();
      };
      duplex._write = function(chunk, encoding, callback) {
        if (ws.readyState === ws.CONNECTING) {
          ws.once("open", function open3() {
            duplex._write(chunk, encoding, callback);
          });
          return;
        }
        ws.send(chunk, callback);
      };
      duplex.on("end", duplexOnEnd);
      duplex.on("error", duplexOnError);
      return duplex;
    }
    module2.exports = createWebSocketStream2;
  }
});

// node_modules/.pnpm/ws@8.23.1/node_modules/ws/lib/subprotocol.js
var require_subprotocol = __commonJS({
  "node_modules/.pnpm/ws@8.23.1/node_modules/ws/lib/subprotocol.js"(exports2, module2) {
    "use strict";
    var { tokenChars } = require_validation();
    function parse2(header) {
      const protocols = /* @__PURE__ */ new Set();
      let start = -1;
      let end = -1;
      let i = 0;
      for (i; i < header.length; i++) {
        const code = header.charCodeAt(i);
        if (end === -1 && tokenChars[code] === 1) {
          if (start === -1) start = i;
        } else if (i !== 0 && (code === 32 || code === 9)) {
          if (end === -1 && start !== -1) end = i;
        } else if (code === 44) {
          if (start === -1) {
            throw new SyntaxError(`Unexpected character at index ${i}`);
          }
          if (end === -1) end = i;
          const protocol2 = header.slice(start, end);
          if (protocols.has(protocol2)) {
            throw new SyntaxError(`The "${protocol2}" subprotocol is duplicated`);
          }
          protocols.add(protocol2);
          start = end = -1;
        } else {
          throw new SyntaxError(`Unexpected character at index ${i}`);
        }
      }
      if (start === -1 || end !== -1) {
        throw new SyntaxError("Unexpected end of input");
      }
      const protocol = header.slice(start, i);
      if (protocols.has(protocol)) {
        throw new SyntaxError(`The "${protocol}" subprotocol is duplicated`);
      }
      protocols.add(protocol);
      return protocols;
    }
    module2.exports = { parse: parse2 };
  }
});

// node_modules/.pnpm/ws@8.23.1/node_modules/ws/lib/websocket-server.js
var require_websocket_server = __commonJS({
  "node_modules/.pnpm/ws@8.23.1/node_modules/ws/lib/websocket-server.js"(exports2, module2) {
    "use strict";
    var EventEmitter = require("events");
    var http2 = require("http");
    var { Duplex } = require("stream");
    var { createHash: createHash2 } = require("crypto");
    var extension2 = require_extension();
    var PerMessageDeflate2 = require_permessage_deflate();
    var subprotocol2 = require_subprotocol();
    var WebSocket2 = require_websocket();
    var { CLOSE_TIMEOUT, GUID, kWebSocket } = require_constants();
    var keyRegex = /^[+/0-9A-Za-z]{22}==$/;
    var RUNNING = 0;
    var CLOSING = 1;
    var CLOSED = 2;
    var WebSocketServer2 = class extends EventEmitter {
      /**
       * Create a `WebSocketServer` instance.
       *
       * @param {Object} options Configuration options
       * @param {Boolean} [options.allowSynchronousEvents=true] Specifies whether
       *     any of the `'message'`, `'ping'`, and `'pong'` events can be emitted
       *     multiple times in the same tick
       * @param {Boolean} [options.autoPong=true] Specifies whether or not to
       *     automatically send a pong in response to a ping
       * @param {Number} [options.backlog=511] The maximum length of the queue of
       *     pending connections
       * @param {Boolean} [options.clientTracking=true] Specifies whether or not to
       *     track clients
       * @param {Number} [options.closeTimeout=30000] Duration in milliseconds to
       *     wait for the closing handshake to finish after `websocket.close()` is
       *     called
       * @param {Function} [options.handleProtocols] A hook to handle protocols
       * @param {String} [options.host] The hostname where to bind the server
       * @param {Number} [options.maxBufferedChunks=262144] The maximum number of
       *     buffered data chunks
       * @param {Number} [options.maxFragments=16384] The maximum number of message
       *     fragments
       * @param {Number} [options.maxPayload=104857600] The maximum allowed message
       *     size
       * @param {Number} [options.maxPendingAutoPongs=60] The maximum number of
       *     pending automatic pongs
       * @param {Boolean} [options.noServer=false] Enable no server mode
       * @param {String} [options.path] Accept only connections matching this path
       * @param {(Boolean|Object)} [options.perMessageDeflate=false] Enable/disable
       *     permessage-deflate
       * @param {Number} [options.port] The port where to bind the server
       * @param {(http.Server|https.Server)} [options.server] A pre-created HTTP/S
       *     server to use
       * @param {Boolean} [options.skipUTF8Validation=false] Specifies whether or
       *     not to skip UTF-8 validation for text and close messages
       * @param {Function} [options.verifyClient] A hook to reject connections
       * @param {Function} [options.WebSocket=WebSocket] Specifies the `WebSocket`
       *     class to use. It must be the `WebSocket` class or class that extends it
       * @param {Function} [callback] A listener for the `listening` event
       */
      constructor(options, callback) {
        super();
        options = {
          allowSynchronousEvents: true,
          autoPong: true,
          maxBufferedChunks: 256 * 1024,
          maxFragments: 16 * 1024,
          maxPayload: 100 * 1024 * 1024,
          maxPendingAutoPongs: 60,
          skipUTF8Validation: false,
          perMessageDeflate: false,
          handleProtocols: null,
          clientTracking: true,
          closeTimeout: CLOSE_TIMEOUT,
          verifyClient: null,
          noServer: false,
          backlog: null,
          // use default (511 as implemented in net.js)
          server: null,
          host: null,
          path: null,
          port: null,
          WebSocket: WebSocket2,
          ...options
        };
        if (options.port == null && !options.server && !options.noServer || options.port != null && (options.server || options.noServer) || options.server && options.noServer) {
          throw new TypeError(
            'One and only one of the "port", "server", or "noServer" options must be specified'
          );
        }
        if (options.port != null) {
          this._server = http2.createServer((req, res) => {
            const body = http2.STATUS_CODES[426];
            res.writeHead(426, {
              "Content-Length": body.length,
              "Content-Type": "text/plain"
            });
            res.end(body);
          });
          this._server.listen(
            options.port,
            options.host,
            options.backlog,
            callback
          );
        } else if (options.server) {
          this._server = options.server;
        }
        if (this._server) {
          const emitConnection = this.emit.bind(this, "connection");
          this._removeListeners = addListeners(this._server, {
            listening: this.emit.bind(this, "listening"),
            error: this.emit.bind(this, "error"),
            upgrade: (req, socket, head) => {
              this.handleUpgrade(req, socket, head, emitConnection);
            }
          });
        }
        if (options.perMessageDeflate === true) options.perMessageDeflate = {};
        if (options.clientTracking) {
          this.clients = /* @__PURE__ */ new Set();
          this._shouldEmitClose = false;
        }
        this.options = options;
        this._state = RUNNING;
      }
      /**
       * Returns the bound address, the address family name, and port of the server
       * as reported by the operating system if listening on an IP socket.
       * If the server is listening on a pipe or UNIX domain socket, the name is
       * returned as a string.
       *
       * @return {(Object|String|null)} The address of the server
       * @public
       */
      address() {
        if (this.options.noServer) {
          throw new Error('The server is operating in "noServer" mode');
        }
        if (!this._server) return null;
        return this._server.address();
      }
      /**
       * Stop the server from accepting new connections and emit the `'close'` event
       * when all existing connections are closed.
       *
       * @param {Function} [cb] A one-time listener for the `'close'` event
       * @public
       */
      close(cb) {
        if (this._state === CLOSED) {
          if (cb) {
            this.once("close", () => {
              cb(new Error("The server is not running"));
            });
          }
          process.nextTick(emitClose, this);
          return;
        }
        if (cb) this.once("close", cb);
        if (this._state === CLOSING) return;
        this._state = CLOSING;
        if (this.options.noServer || this.options.server) {
          if (this._server) {
            this._removeListeners();
            this._removeListeners = this._server = null;
          }
          if (this.clients) {
            if (!this.clients.size) {
              process.nextTick(emitClose, this);
            } else {
              this._shouldEmitClose = true;
            }
          } else {
            process.nextTick(emitClose, this);
          }
        } else {
          const server = this._server;
          this._removeListeners();
          this._removeListeners = this._server = null;
          server.close(() => {
            emitClose(this);
          });
        }
      }
      /**
       * See if a given request should be handled by this server instance.
       *
       * @param {http.IncomingMessage} req Request object to inspect
       * @return {Boolean} `true` if the request is valid, else `false`
       * @public
       */
      shouldHandle(req) {
        if (this.options.path) {
          const index = req.url.indexOf("?");
          const pathname = index !== -1 ? req.url.slice(0, index) : req.url;
          if (pathname !== this.options.path) return false;
        }
        return true;
      }
      /**
       * Handle a HTTP Upgrade request.
       *
       * @param {http.IncomingMessage} req The request object
       * @param {Duplex} socket The network socket between the server and client
       * @param {Buffer} head The first packet of the upgraded stream
       * @param {Function} cb Callback
       * @public
       */
      handleUpgrade(req, socket, head, cb) {
        socket.on("error", socketOnError);
        const key = req.headers["sec-websocket-key"];
        const upgrade = req.headers.upgrade;
        const version2 = req.headers["sec-websocket-version"];
        if (req.method !== "GET") {
          const message = "Invalid HTTP method";
          abortHandshakeOrEmitwsClientError(this, req, socket, 405, message);
          return;
        }
        if (upgrade === void 0 || upgrade.toLowerCase() !== "websocket") {
          const message = "Invalid Upgrade header";
          abortHandshakeOrEmitwsClientError(this, req, socket, 400, message);
          return;
        }
        if (key === void 0 || !keyRegex.test(key)) {
          const message = "Missing or invalid Sec-WebSocket-Key header";
          abortHandshakeOrEmitwsClientError(this, req, socket, 400, message);
          return;
        }
        if (version2 !== "13" && version2 !== "8") {
          const message = "Missing or invalid Sec-WebSocket-Version header";
          abortHandshakeOrEmitwsClientError(this, req, socket, 400, message, {
            "Sec-WebSocket-Version": "13, 8"
          });
          return;
        }
        if (!this.shouldHandle(req)) {
          abortHandshake(socket, 400);
          return;
        }
        const secWebSocketProtocol = req.headers["sec-websocket-protocol"];
        let protocols = /* @__PURE__ */ new Set();
        if (secWebSocketProtocol !== void 0) {
          try {
            protocols = subprotocol2.parse(secWebSocketProtocol);
          } catch (err) {
            const message = "Invalid Sec-WebSocket-Protocol header";
            abortHandshakeOrEmitwsClientError(this, req, socket, 400, message);
            return;
          }
        }
        const secWebSocketExtensions = req.headers["sec-websocket-extensions"];
        const extensions = {};
        if (this.options.perMessageDeflate && secWebSocketExtensions !== void 0) {
          const perMessageDeflate = new PerMessageDeflate2({
            ...this.options.perMessageDeflate,
            isServer: true,
            maxPayload: this.options.maxPayload
          });
          try {
            const offers = extension2.parse(secWebSocketExtensions);
            if (offers[PerMessageDeflate2.extensionName]) {
              perMessageDeflate.accept(offers[PerMessageDeflate2.extensionName]);
              extensions[PerMessageDeflate2.extensionName] = perMessageDeflate;
            }
          } catch (err) {
            const message = "Invalid or unacceptable Sec-WebSocket-Extensions header";
            abortHandshakeOrEmitwsClientError(this, req, socket, 400, message);
            return;
          }
        }
        if (this.options.verifyClient) {
          const info = {
            origin: req.headers[`${version2 === "8" ? "sec-websocket-origin" : "origin"}`],
            secure: !!(req.socket.authorized || req.socket.encrypted),
            req
          };
          if (this.options.verifyClient.length === 2) {
            this.options.verifyClient(info, (verified, code, message, headers) => {
              if (!verified) {
                return abortHandshake(socket, code || 401, message, headers);
              }
              this.completeUpgrade(
                extensions,
                key,
                protocols,
                req,
                socket,
                head,
                cb
              );
            });
            return;
          }
          if (!this.options.verifyClient(info)) return abortHandshake(socket, 401);
        }
        this.completeUpgrade(extensions, key, protocols, req, socket, head, cb);
      }
      /**
       * Upgrade the connection to WebSocket.
       *
       * @param {Object} extensions The accepted extensions
       * @param {String} key The value of the `Sec-WebSocket-Key` header
       * @param {Set} protocols The subprotocols
       * @param {http.IncomingMessage} req The request object
       * @param {Duplex} socket The network socket between the server and client
       * @param {Buffer} head The first packet of the upgraded stream
       * @param {Function} cb Callback
       * @throws {Error} If called more than once with the same socket
       * @private
       */
      completeUpgrade(extensions, key, protocols, req, socket, head, cb) {
        if (!socket.readable || !socket.writable) return socket.destroy();
        if (socket[kWebSocket]) {
          throw new Error(
            "server.handleUpgrade() was called more than once with the same socket, possibly due to a misconfiguration"
          );
        }
        if (this._state > RUNNING) return abortHandshake(socket, 503);
        const digest = createHash2("sha1").update(key + GUID).digest("base64");
        const headers = [
          "HTTP/1.1 101 Switching Protocols",
          "Upgrade: websocket",
          "Connection: Upgrade",
          `Sec-WebSocket-Accept: ${digest}`
        ];
        const ws = new this.options.WebSocket(null, void 0, this.options);
        if (protocols.size) {
          const protocol = this.options.handleProtocols ? this.options.handleProtocols(protocols, req) : protocols.values().next().value;
          if (protocol) {
            headers.push(`Sec-WebSocket-Protocol: ${protocol}`);
            ws._protocol = protocol;
          }
        }
        if (extensions[PerMessageDeflate2.extensionName]) {
          const params = extensions[PerMessageDeflate2.extensionName].params;
          const value = extension2.format({
            [PerMessageDeflate2.extensionName]: [params]
          });
          headers.push(`Sec-WebSocket-Extensions: ${value}`);
          ws._extensions = extensions;
        }
        this.emit("headers", headers, req);
        socket.write(headers.concat("\r\n").join("\r\n"));
        socket.removeListener("error", socketOnError);
        ws.setSocket(socket, head, {
          allowSynchronousEvents: this.options.allowSynchronousEvents,
          maxBufferedChunks: this.options.maxBufferedChunks,
          maxFragments: this.options.maxFragments,
          maxPayload: this.options.maxPayload,
          skipUTF8Validation: this.options.skipUTF8Validation
        });
        if (this.clients) {
          this.clients.add(ws);
          ws.on("close", () => {
            this.clients.delete(ws);
            if (this._shouldEmitClose && !this.clients.size) {
              process.nextTick(emitClose, this);
            }
          });
        }
        cb(ws, req);
      }
    };
    module2.exports = WebSocketServer2;
    function addListeners(server, map) {
      for (const event of Object.keys(map)) server.on(event, map[event]);
      return function removeListeners() {
        for (const event of Object.keys(map)) {
          server.removeListener(event, map[event]);
        }
      };
    }
    function emitClose(server) {
      server._state = CLOSED;
      server.emit("close");
    }
    function socketOnError() {
      this.destroy();
    }
    function abortHandshake(socket, code, message, headers) {
      message = message || http2.STATUS_CODES[code];
      headers = {
        Connection: "close",
        "Content-Type": "text/html",
        "Content-Length": Buffer.byteLength(message),
        ...headers
      };
      socket.once("finish", socket.destroy);
      socket.end(
        `HTTP/1.1 ${code} ${http2.STATUS_CODES[code]}\r
` + Object.keys(headers).map((h) => `${h}: ${headers[h]}`).join("\r\n") + "\r\n\r\n" + message
      );
    }
    function abortHandshakeOrEmitwsClientError(server, req, socket, code, message, headers) {
      if (server.listenerCount("wsClientError")) {
        const err = new Error(message);
        Error.captureStackTrace(err, abortHandshakeOrEmitwsClientError);
        server.emit("wsClientError", err, socket, req);
      } else {
        abortHandshake(socket, code, message, headers);
      }
    }
  }
});

// packages/gateway/src/cli.ts
var import_node_fs14 = __toESM(require("node:fs"), 1);
var import_node_path17 = __toESM(require("node:path"), 1);

// packages/shared/dist/index.js
var DANMO_HOST_REPO = "jier-tech/danmo-host";
var DANMO_HOST_REPO_URL = `https://github.com/${DANMO_HOST_REPO}`;
var DANMO_HOST_RELEASES_URL = `${DANMO_HOST_REPO_URL}/releases/latest`;
var DANMO_HOST_RAW_BASE_URL = `https://raw.githubusercontent.com/${DANMO_HOST_REPO}/main`;
var DEFAULT_IDLE_TIMEOUT_MS = 5 * 60 * 1e3;
var DEFAULT_DEV_PORT = 17890;
var DEFAULT_DEV_TOKEN = "danmo-dev-token";
function isDeepSeekOfficialMissingApiKey(message) {
  return /\bno API key for provider route ["']?deepseek-official(?=["'\s;]|$)/i.test(message);
}
var IPV4_LOOPBACK_RE = /^127\.(?:25[0-5]|2[0-4]\d|1?\d?\d)\.(?:25[0-5]|2[0-4]\d|1?\d?\d)\.(?:25[0-5]|2[0-4]\d|1?\d?\d)$/;
function normalizeLoopbackHostForTunnel(rawHost) {
  const bare = String(rawHost ?? "").trim().replace(/^\[|\]$/g, "").replace(/\.$/, "").toLowerCase();
  if (!bare)
    return null;
  if (bare === "localhost")
    return "localhost";
  if (bare === "0.0.0.0")
    return "127.0.0.1";
  if (bare === "::1" || bare === "0:0:0:0:0:0:0:1")
    return "::1";
  if (bare === "::" || bare === "0:0:0:0:0:0:0:0")
    return "::1";
  if (IPV4_LOOPBACK_RE.test(bare))
    return bare;
  return null;
}
var DANMO_VERSION = "0.1.0";
var GATEWAY_PROTOCOL = 1;
var BROWSER_TOOL_DEFINITIONS = [
  {
    name: "browser_get_active_tab",
    description: "Return metadata (tabId, title, url, status) of the currently active Chrome tab.",
    inputSchema: {
      type: "object",
      properties: {},
      additionalProperties: false
    }
  },
  {
    name: "browser_get_dom",
    description: "Extract readable text, title, URL, selected text, and interactive link/heading summary from the active Chrome tab DOM.",
    inputSchema: {
      type: "object",
      properties: {
        maxLength: {
          type: "number",
          description: "Maximum number of characters of body text to return (default 8000)."
        },
        selector: {
          type: "string",
          description: "Optional CSS selector to scope extraction."
        }
      },
      additionalProperties: false
    }
  },
  {
    name: "browser_screenshot",
    description: "Capture a PNG screenshot of the visible area of the active Chrome tab as a data URL.",
    inputSchema: {
      type: "object",
      properties: {
        format: {
          type: "string",
          enum: ["png", "jpeg"],
          description: "Image format (default png)."
        }
      },
      additionalProperties: false
    }
  },
  {
    name: "browser_navigate",
    description: "Navigate the active Chrome tab to a target http/https URL.",
    inputSchema: {
      type: "object",
      properties: {
        url: {
          type: "string",
          description: "Target URL starting with http:// or https://."
        }
      },
      required: ["url"],
      additionalProperties: false
    }
  },
  {
    name: "browser_cdp_eval",
    description: "Execute a JavaScript expression in the active tab via Chrome DevTools Protocol (chrome.debugger Runtime.evaluate).",
    inputSchema: {
      type: "object",
      properties: {
        expression: {
          type: "string",
          description: "JavaScript expression to evaluate in the page context."
        }
      },
      required: ["expression"],
      additionalProperties: false
    }
  }
];

// packages/gateway/src/gateway-server.ts
var import_node_crypto12 = __toESM(require("node:crypto"), 1);
var import_node_fs12 = __toESM(require("node:fs"), 1);
var import_node_http = __toESM(require("node:http"), 1);
var import_node_net3 = __toESM(require("node:net"), 1);

// node_modules/.pnpm/ws@8.23.1/node_modules/ws/wrapper.mjs
var import_stream = __toESM(require_stream(), 1);
var import_extension = __toESM(require_extension(), 1);
var import_permessage_deflate = __toESM(require_permessage_deflate(), 1);
var import_receiver = __toESM(require_receiver(), 1);
var import_sender = __toESM(require_sender(), 1);
var import_subprotocol = __toESM(require_subprotocol(), 1);
var import_websocket = __toESM(require_websocket(), 1);
var import_websocket_server = __toESM(require_websocket_server(), 1);
var wrapper_default = import_websocket.default;

// node_modules/.pnpm/@agentclientprotocol+sdk@2.12.1_zod@4.6.7/node_modules/@agentclientprotocol/sdk/dist/core/jsonrpc.js
var CANCEL_REQUEST_METHOD = "$/cancel_request";
function treatSessionNotFoundAsSuccess(method, response, success) {
  if (method !== "session/close" && method !== "session/delete") {
    return response;
  }
  return response.catch((error2) => {
    if (error2 instanceof RequestError && error2.code === -32002) {
      return success();
    }
    throw error2;
  });
}
function isRequestMessage(value) {
  return isJsonRpcEnvelope(value) && "id" in value && typeof value["method"] === "string" && isJsonRpcId(value["id"]);
}
function isResponseMessage(value) {
  if (!isJsonRpcEnvelope(value) || "method" in value) {
    return false;
  }
  if (!("id" in value) || !isJsonRpcId(value["id"])) {
    return false;
  }
  const hasResult = Object.hasOwn(value, "result");
  const hasError = Object.hasOwn(value, "error");
  if (hasResult === hasError) {
    return false;
  }
  return !hasError || isErrorResponse(value["error"]);
}
function isNotificationMessage(value) {
  return isJsonRpcEnvelope(value) && !("id" in value) && typeof value["method"] === "string";
}
function isRecord(value) {
  return typeof value === "object" && value !== null;
}
function isJsonRpcEnvelope(value) {
  return isRecord(value) && value["jsonrpc"] === "2.0";
}
function isJsonRpcId(value) {
  return value === null || typeof value === "string" || typeof value === "number" && Number.isFinite(value);
}
function isResponseShapedMessage(value) {
  return isRecord(value) && !("method" in value) && ("id" in value || "result" in value || "error" in value);
}
function cancelRequestId(params) {
  if (!isRecord(params) || !isJsonRpcId(params["requestId"])) {
    return void 0;
  }
  return params["requestId"];
}
function isErrorResponse(value) {
  return isRecord(value) && typeof value["code"] === "number" && Number.isInteger(value["code"]) && typeof value["message"] === "string";
}
var Handled = {
  /**
   * Marks a message as handled.
   */
  yes() {
    return { handled: true };
  },
  /**
   * Leaves a message unhandled so later handlers can process it.
   */
  no(message, retry = false) {
    return { handled: false, message, retry };
  }
};
var taskChannel;
var tasksAwaited = [];
function openTaskChannel() {
  const { port1: receiver, port2: sender } = new MessageChannel();
  const channel = { sender, receiver };
  receiver.onmessage = () => {
    tasksAwaited.shift()?.();
    if (tasksAwaited.length > 0) {
      return;
    }
    if (channel.receiver.unref) {
      channel.receiver.unref();
    } else {
      channel.receiver.close();
      taskChannel = void 0;
    }
  };
  return channel;
}
function nextTask() {
  return new Promise((resolve) => {
    if (typeof MessageChannel !== "function") {
      if (typeof setImmediate === "function") {
        setImmediate(resolve);
      } else {
        setTimeout(resolve, 0);
      }
      return;
    }
    taskChannel ??= openTaskChannel();
    if (tasksAwaited.push(resolve) === 1) {
      taskChannel.receiver.ref?.();
    }
    taskChannel.sender.postMessage(void 0);
  });
}
function rejectedPromise(error2) {
  const promise = Promise.reject(error2);
  promise.catch(() => {
  });
  return promise;
}
function errorDetails(error2) {
  if (error2 instanceof Error) {
    return error2.message;
  }
  if (typeof error2 === "object" && error2 != null && "message" in error2 && typeof error2.message === "string") {
    return error2.message;
  }
  return void 0;
}
function isZodError(error2) {
  return typeof error2 === "object" && error2 !== null && "name" in error2 && error2.name === "ZodError" && "issues" in error2 && Array.isArray(error2.issues) && "format" in error2 && typeof error2.format === "function";
}
function describeInvalidMessage(message) {
  if (Array.isArray(message)) {
    return { type: "array" };
  }
  if (isRecord(message)) {
    return { type: "object", keys: Object.keys(message) };
  }
  return { type: message === null ? "null" : typeof message };
}
function errorToResult(error2) {
  if (error2 instanceof RequestError) {
    return error2.toResult();
  }
  if (isZodError(error2)) {
    return RequestError.invalidParams(error2.format()).toResult();
  }
  const details = errorDetails(error2);
  try {
    return RequestError.internalError(details ? JSON.parse(details) : {}).toResult();
  } catch {
    return RequestError.internalError({ details }).toResult();
  }
}
function requestCancelledError(reason) {
  if (reason instanceof RequestError && reason.code === -32800) {
    return reason;
  }
  return RequestError.requestCancelled(reason);
}
function errorToRequestResult(error2, signal) {
  const requestCancelled = abortErrorToRequestCancelled(error2, signal);
  return requestCancelled ? requestCancelled.toResult() : errorToResult(error2);
}
function abortErrorToRequestCancelled(error2, signal) {
  if (!signal.aborted || !isAbortError(error2)) {
    return void 0;
  }
  return requestCancelledError(signal.reason);
}
function isAbortError(error2) {
  if (typeof error2 !== "object" || error2 === null) {
    return false;
  }
  const maybeAbortError = error2;
  return maybeAbortError.name === "AbortError" || maybeAbortError.code === "ABORT_ERR";
}
var RequestResponder = class {
  id;
  sendResult;
  signal;
  finishRequest;
  didRespond = false;
  constructor(id, sendResult, signal = new AbortController().signal, finishRequest) {
    this.id = id;
    this.sendResult = sendResult;
    this.signal = signal;
    this.finishRequest = finishRequest;
  }
  /**
   * Whether this request has already received a response.
   */
  get responded() {
    return this.didRespond;
  }
  /**
   * Sends a successful JSON-RPC response.
   */
  respond(response) {
    return this.respondWithResult({ result: response ?? null });
  }
  /**
   * Sends an error JSON-RPC response.
   */
  respondWithError(error2) {
    const errorResponse = error2 instanceof RequestError ? error2.toErrorResponse() : error2;
    return this.respondWithResult({ error: errorResponse });
  }
  /**
   * Sends a complete JSON-RPC result payload.
   */
  respondWithResult(result) {
    if (this.didRespond) {
      return rejectedPromise(new Error("JSON-RPC request already responded"));
    }
    this.didRespond = true;
    return this.sendResult(result).finally(() => {
      this.finishRequest?.();
    });
  }
};
var nullIdResponders = /* @__PURE__ */ new WeakSet();
var HandlerRegistration = class {
  disposeHandler;
  active = true;
  constructor(disposeHandler) {
    this.disposeHandler = disposeHandler;
  }
  /**
   * Unregisters the associated handler.
   */
  dispose() {
    if (!this.active) {
      return;
    }
    this.active = false;
    this.disposeHandler();
  }
  /**
   * Supports explicit resource management with `using`.
   */
  [Symbol.dispose]() {
    this.dispose();
  }
  /**
   * Returns this registration for call sites that intentionally keep it active.
   */
  runIndefinitely() {
    return this;
  }
};
var ConnectionContext = class {
  connection;
  constructor(connection) {
    this.connection = connection;
  }
  /**
   * Sends a request over the connection.
   */
  sendRequest(method, params, mapResponse, options) {
    return this.connection.sendRequest(method, params, mapResponse, options);
  }
  /**
   * Sends a notification over the connection.
   */
  sendNotification(method, params) {
    return this.connection.sendNotification(method, params);
  }
  /**
   * Sends a protocol-level request cancellation notification.
   */
  sendCancelRequest(requestId) {
    return this.connection.sendCancelRequest(requestId);
  }
  /**
   * Registers a handler that can be disposed independently.
   */
  addDynamicHandler(handler) {
    return this.connection.addDynamicHandler(handler);
  }
  /**
   * AbortSignal that aborts when the connection closes.
   *
   * Unless `close()` closed the connection, notifications received before it
   * closed can still reach their handlers after the signal aborts.
   */
  get signal() {
    return this.connection.signal;
  }
  /**
   * Promise that resolves when the connection closes.
   *
   * Unless `close()` closed the connection, notifications received before it
   * closed can still reach their handlers after this resolves.
   */
  get closed() {
    return this.connection.closed;
  }
};
var Connection = class {
  pendingResponses = /* @__PURE__ */ new Map();
  incomingRequests = /* @__PURE__ */ new Map();
  nextRequestId = 0;
  staticHandlers = [];
  dynamicHandlers = /* @__PURE__ */ new Set();
  fallbackHandlers = [];
  stream;
  writeQueue = Promise.resolve();
  abortController = new AbortController();
  closedPromise;
  retryQueue = [];
  context = new ConnectionContext(this);
  receiveReader;
  // Whether `close()` closed the connection. Otherwise the peer ended its
  // stream, or reading or writing failed, and the notifications received
  // before then are still dispatched: the peer sent them before it went away.
  closedLocally = false;
  constructor(requestHandlerOrStream, notificationHandlerOrHandlers, streamOrOptions, options) {
    if (typeof requestHandlerOrStream === "function") {
      const requestHandler = requestHandlerOrStream;
      const notificationHandler = notificationHandlerOrHandlers;
      const stream2 = streamOrOptions;
      this.initialize(stream2, [
        ...options?.handlers ?? [],
        this.legacyHandler(requestHandler, notificationHandler)
      ], options);
      return;
    }
    const stream = requestHandlerOrStream;
    const handlers = notificationHandlerOrHandlers;
    const connectionOptions = streamOrOptions;
    this.initialize(stream, [...connectionOptions?.handlers ?? [], ...handlers], connectionOptions);
  }
  /**
   * Creates a builder for configuring a handler-based connection.
   */
  static builder() {
    return new ConnectionBuilder();
  }
  /**
   * Runs an operation while the connection is open, then closes the connection.
   *
   * If the stream closes before `op` settles, the returned promise rejects with
   * the connection close reason.
   */
  runUntil(op) {
    let opSettled = false;
    const opPromise = Promise.resolve().then(() => op(this.context)).finally(() => {
      opSettled = true;
    });
    const closedPromise = this.closed.then(() => {
      if (opSettled) {
        return new Promise(() => {
        });
      }
      throw this.closedReason();
    });
    return Promise.race([opPromise, closedPromise]).finally(() => {
      opSettled = true;
      this.close();
    });
  }
  /**
   * Adds a handler after the connection has started.
   *
   * Any messages queued with `Handled.no(message, true)` are retried after the
   * handler is added.
   */
  addDynamicHandler(handler) {
    this.dynamicHandlers.add(handler);
    if (this.retryQueue.length > 0) {
      for (const message of this.retryQueue.splice(0)) {
        void this.processIncomingMessage(message).catch((error2) => this.shutdown(error2));
      }
    }
    return new HandlerRegistration(() => {
      this.dynamicHandlers.delete(handler);
    });
  }
  /**
   * AbortSignal that aborts when the connection closes.
   *
   * Unless `close()` closed the connection, notifications received before it
   * closed can still reach their handlers after the signal aborts.
   */
  get signal() {
    return this.abortController.signal;
  }
  /**
   * Promise that resolves when the connection closes.
   *
   * Unless `close()` closed the connection, notifications received before it
   * closed can still reach their handlers after this resolves.
   */
  get closed() {
    return this.closedPromise;
  }
  /** @internal */
  getContext() {
    return this.context;
  }
  /**
   * Sends a JSON-RPC request.
   *
   * `mapResponse` can convert the raw result before the returned promise
   * resolves.
   */
  sendRequest(method, params, mapResponse, options = {}) {
    if (this.abortController.signal.aborted) {
      return rejectedPromise(this.closedReason());
    }
    const request = this.prepareRequest(method, params, mapResponse, options);
    const requestSent = this.sendMessage(request.message);
    void requestSent.catch(() => {
    });
    if (options.cancellationSignal?.aborted) {
      request.cancel();
    }
    return request.response;
  }
  /**
   * Sends a protocol-level request cancellation notification.
   */
  sendCancelRequest(requestId) {
    return this.sendNotification(CANCEL_REQUEST_METHOD, { requestId });
  }
  /**
   * Sends a JSON-RPC notification.
   */
  sendNotification(method, params) {
    if (this.abortController.signal.aborted) {
      return rejectedPromise(this.closedReason());
    }
    return this.sendMessage({ jsonrpc: "2.0", method, params });
  }
  prepareRequest(method, params, mapResponse, options = {}) {
    const id = this.nextRequestId++;
    let cancel = () => {
    };
    const response = new Promise((resolve, reject) => {
      const pendingResponse = {
        resolve: (value) => {
          try {
            resolve(mapResponse ? mapResponse(value) : value);
          } catch (error2) {
            reject(error2);
          }
        },
        reject
      };
      cancel = () => {
        if (pendingResponse.cancellationSent) {
          return;
        }
        pendingResponse.cancellationSent = true;
        pendingResponse.cleanup?.();
        void this.sendCancelRequest(id).catch(() => {
        });
        if (options.stopWaitingOnCancel) {
          pendingResponse.abandoned = true;
          reject(requestCancelledError(options.cancellationSignal?.reason));
        }
      };
      options.cancellationSignal?.addEventListener("abort", cancel, {
        once: true
      });
      pendingResponse.cleanup = () => {
        options.cancellationSignal?.removeEventListener("abort", cancel);
      };
      this.pendingResponses.set(id, pendingResponse);
    });
    response.catch(() => {
    });
    return {
      message: { jsonrpc: "2.0", id, method, params },
      response,
      cancel: () => cancel()
    };
  }
  /**
   * Closes the connection and rejects pending requests. Messages received but
   * not yet dispatched are dropped. Does nothing once the connection is closed.
   */
  close(error2) {
    if (this.abortController.signal.aborted) {
      return;
    }
    this.closedLocally = true;
    this.shutdown(error2);
  }
  /**
   * Closes the connection because its peer closed, as when the peer ends its
   * stream: notifications already received are still dispatched.
   *
   * @internal
   */
  closeFromPeer(error2) {
    this.shutdown(error2);
  }
  shutdown(error2) {
    if (this.abortController.signal.aborted) {
      return;
    }
    const closeError = error2 ?? new Error("ACP connection closed");
    this.abortController.abort(closeError);
    for (const pendingResponse of this.pendingResponses.values()) {
      pendingResponse.cleanup?.();
      pendingResponse.reject(closeError);
    }
    this.pendingResponses.clear();
    for (const controller of this.incomingRequests.values()) {
      controller.abort(closeError);
    }
    this.incomingRequests.clear();
    void this.receiveReader?.cancel(closeError).catch(() => {
    });
  }
  initialize(stream, handlers, options) {
    this.stream = stream;
    this.staticHandlers = handlers;
    this.fallbackHandlers = [...options?.fallbackHandlers ?? []];
    this.closedPromise = new Promise((resolve) => {
      this.abortController.signal.addEventListener("abort", () => resolve());
    });
    void nextTask();
    void this.receive();
  }
  legacyHandler(requestHandler, notificationHandler) {
    return {
      handleMessage: async (message, cx) => {
        if (message.kind === "request") {
          const result = await requestHandler(message.method, message.params, cx);
          await message.responder.respond(result);
        } else {
          await notificationHandler(message.method, message.params, cx);
        }
        return Handled.yes();
      }
    };
  }
  async receive() {
    let closeError = void 0;
    try {
      const reader = this.stream.readable.getReader();
      this.receiveReader = reader;
      try {
        while (!this.abortController.signal.aborted) {
          const { value: message, done } = await reader.read();
          if (this.abortController.signal.aborted) {
            break;
          }
          if (done) {
            break;
          }
          this.receiveUnvalidatedMessage(message);
          await nextTask();
        }
      } finally {
        if (this.receiveReader === reader) {
          this.receiveReader = void 0;
        }
        reader.releaseLock();
      }
    } catch (error2) {
      closeError = error2;
    } finally {
      this.shutdown(closeError);
    }
  }
  receiveUnvalidatedMessage(message) {
    if (Array.isArray(message)) {
      void this.sendMessage(protocolErrorResponse(RequestError.invalidRequest(void 0, "JSON-RPC batches are not supported"))).catch(() => {
      });
      return;
    }
    if (!isRequestMessage(message) && !isNotificationMessage(message) && !isResponseShapedMessage(message)) {
      void this.sendMessage(protocolErrorResponse(RequestError.invalidRequest(message))).catch(() => {
      });
      return;
    }
    this.receiveMessage(message);
  }
  receiveMessage(message) {
    if (this.abortController.signal.aborted) {
      return Promise.resolve();
    }
    if (!isRecord(message)) {
      console.error("Invalid message", describeInvalidMessage(message));
      return Promise.resolve();
    }
    if ("method" in message) {
      if (!("id" in message)) {
        this.handleProtocolNotification(message);
      }
      return this.processIncomingMessage(this.toIncomingMessage(message)).catch((error2) => this.shutdown(error2));
    } else if ("id" in message) {
      this.handleResponse(message);
    } else {
      console.error("Invalid message", describeInvalidMessage(message));
    }
    return Promise.resolve();
  }
  // Once the connection is closed, a request can no longer be answered, so
  // only notifications are still dispatched, unless `close()` closed it.
  dispatchStopped(message) {
    return this.abortController.signal.aborted && (this.closedLocally || message.kind === "request");
  }
  async processIncomingMessage(message) {
    if (this.dispatchStopped(message)) {
      return;
    }
    let current = message;
    let retry = false;
    try {
      for (const handler of [
        ...this.staticHandlers,
        ...this.dynamicHandlers.values(),
        ...this.fallbackHandlers
      ]) {
        if (this.dispatchStopped(current)) {
          return;
        }
        const result = await handler.handleMessage(current, this.context) ?? {
          handled: true
        };
        if (result.handled) {
          return;
        }
        current = result.message ?? current;
        retry = retry || Boolean(result.retry);
      }
      if (retry) {
        this.retryQueue.push(current);
      } else if (current.kind === "request") {
        await current.responder.respondWithError(RequestError.methodNotFound(current.method));
      }
    } catch (error2) {
      if (this.dispatchStopped(current)) {
        return;
      }
      if (current.kind === "request" && !current.responder.responded) {
        await current.responder.respondWithResult(errorToRequestResult(error2, current.responder.signal));
      } else {
        const response = errorToResult(error2);
        if ("error" in response) {
          console.error("Error handling notification", {
            method: message.method,
            code: response.error.code,
            message: response.error.message
          });
        }
      }
    }
  }
  toIncomingMessage(message) {
    if ("id" in message) {
      const abortController = new AbortController();
      this.incomingRequests.set(message.id, abortController);
      const finishRequest = () => {
        if (this.incomingRequests.get(message.id) === abortController) {
          this.incomingRequests.delete(message.id);
        }
      };
      const responder = new RequestResponder(message.id, (result) => {
        const response = {
          jsonrpc: "2.0",
          id: nullIdResponders.has(responder) ? null : message.id,
          ...result
        };
        return this.sendMessage(response);
      }, abortController.signal, finishRequest);
      return {
        kind: "request",
        method: message.method,
        params: message.params,
        raw: message,
        signal: abortController.signal,
        responder
      };
    }
    return {
      kind: "notification",
      method: message.method,
      params: message.params,
      raw: message
    };
  }
  handleResponse(response) {
    const pendingResponse = this.pendingResponses.get(response.id);
    if (pendingResponse) {
      this.pendingResponses.delete(response.id);
      pendingResponse.cleanup?.();
      if (pendingResponse.abandoned) {
        return;
      }
      if (!isResponseMessage(response)) {
        pendingResponse.reject(RequestError.invalidRequest(response));
      } else if ("result" in response) {
        pendingResponse.resolve(response.result);
      } else {
        const { code, message, data } = response.error;
        pendingResponse.reject(new RequestError(code, message, data));
      }
    } else {
      console.error("Got response to unknown request", response.id);
    }
  }
  handleProtocolNotification(message) {
    if (message.method !== CANCEL_REQUEST_METHOD) {
      return;
    }
    const requestId = cancelRequestId(message.params);
    if (requestId === void 0) {
      return;
    }
    const controller = this.incomingRequests.get(requestId);
    if (!controller || controller.signal.aborted) {
      return;
    }
    controller.abort(RequestError.requestCancelled({ requestId }));
  }
  closedReason() {
    return this.abortController.signal.reason ?? new Error("ACP connection closed");
  }
  async sendMessage(message) {
    if (this.abortController.signal.aborted) {
      return rejectedPromise(this.closedReason());
    }
    this.writeQueue = this.writeQueue.then(async () => {
      if (this.abortController.signal.aborted) {
        throw this.closedReason();
      }
      const writer = this.stream.writable.getWriter();
      try {
        await writer.write(message);
      } finally {
        writer.releaseLock();
      }
    }).catch((error2) => {
      this.shutdown(error2);
      throw error2;
    });
    return this.writeQueue;
  }
};
var ConnectionBuilder = class {
  handlers = [];
  fallbackHandlers = [];
  connectionName;
  /**
   * Sets a diagnostic name used by handlers created from this builder.
   */
  name(name) {
    this.connectionName = name;
    return this;
  }
  /**
   * Adds a raw JSON-RPC handler to the handler chain.
   */
  withHandler(handler) {
    this.handlers.push(handler);
    return this;
  }
  /**
   * Adds a fallback after static and dynamic handlers. Each connection snapshots
   * this registration alongside the builder's other handlers.
   */
  withFallbackHandler(handler) {
    this.fallbackHandlers.push(handler);
    return this;
  }
  /**
   * Adds a handler that can inspect every incoming request or notification.
   *
   * Observer callbacks that return void pass the message through to later
   * handlers. Return `Handled.yes()` to stop dispatch explicitly.
   */
  onReceiveMessage(handler) {
    return this.withHandler({
      handleMessage: async (message, cx) => await handler(message, cx) ?? Handled.no(message),
      describe: () => this.connectionName ?? "onReceiveMessage"
    });
  }
  /**
   * Adds a typed request handler for one method.
   */
  onReceiveRequest(method, parse2, handler) {
    return this.withHandler({
      handleMessage: async (message, cx) => {
        if (message.kind !== "request" || message.method !== method) {
          return Handled.no(message);
        }
        const request = parse2(message.params);
        return await handler(request, message.responder, cx) ?? Handled.yes();
      },
      describe: () => `${this.connectionName ?? "request"}:${method}`
    });
  }
  /**
   * Adds a typed notification handler for one method.
   */
  onReceiveNotification(method, parse2, handler) {
    return this.withHandler({
      handleMessage: async (message, cx) => {
        if (message.kind !== "notification" || message.method !== method) {
          return Handled.no(message);
        }
        const notification = parse2(message.params);
        return await handler(notification, cx) ?? Handled.yes();
      },
      describe: () => `${this.connectionName ?? "notification"}:${method}`
    });
  }
  /**
   * Connects the configured handlers to a stream.
   */
  connect(stream, options) {
    return new Connection(stream, this.handlers, {
      ...options,
      fallbackHandlers: [
        ...options?.fallbackHandlers ?? [],
        ...this.fallbackHandlers
      ]
    });
  }
  /**
   * Connects to a stream for the lifetime of `op`, then closes the connection.
   */
  connectWith(stream, op, options) {
    return this.connect(stream, options).runUntil(op);
  }
};
var RequestError = class _RequestError extends Error {
  code;
  /**
   * Additional JSON-RPC error data.
   */
  data;
  constructor(code, message, data) {
    super(message);
    this.code = code;
    this.name = "RequestError";
    this.data = data;
  }
  /**
   * Invalid JSON was received by the server. An error occurred on the server while parsing the JSON text.
   */
  static parseError(data, additionalMessage) {
    return new _RequestError(-32700, `Parse error${additionalMessage ? `: ${additionalMessage}` : ""}`, data);
  }
  /**
   * The JSON sent is not a valid Request object.
   */
  static invalidRequest(data, additionalMessage) {
    return new _RequestError(-32600, `Invalid request${additionalMessage ? `: ${additionalMessage}` : ""}`, data);
  }
  /**
   * The method does not exist / is not available.
   */
  static methodNotFound(method) {
    return new _RequestError(-32601, `"Method not found": ${method}`, {
      method
    });
  }
  /**
   * Invalid method parameter(s).
   */
  static invalidParams(data, additionalMessage) {
    return new _RequestError(-32602, `Invalid params${additionalMessage ? `: ${additionalMessage}` : ""}`, data);
  }
  /**
   * Internal JSON-RPC error.
   */
  static internalError(data, additionalMessage) {
    return new _RequestError(-32603, `Internal error${additionalMessage ? `: ${additionalMessage}` : ""}`, data);
  }
  /**
   * Execution of the request was aborted.
   */
  static requestCancelled(data, additionalMessage) {
    return new _RequestError(-32800, `Request cancelled${additionalMessage ? `: ${additionalMessage}` : ""}`, data);
  }
  /**
   * Authentication required.
   */
  static authRequired(data, additionalMessage) {
    return new _RequestError(-32e3, `Authentication required${additionalMessage ? `: ${additionalMessage}` : ""}`, data);
  }
  /**
   * A referenced resource, such as a session or file, does not exist.
   *
   * For an unknown or inactive session, prefer
   * {@link RequestError.sessionNotFound}, which sets `data.sessionId` as the
   * protocol expects.
   */
  static resourceNotFound(uri) {
    return new _RequestError(-32002, `Resource not found${uri ? `: ${uri}` : ""}`, uri && { uri });
  }
  /**
   * The session named by a session-scoped request does not exist or is not
   * active on this connection.
   *
   * Produces a `-32002` (Resource not found) error with `data.sessionId` set
   * to the requested session ID.
   */
  static sessionNotFound(sessionId) {
    return new _RequestError(-32002, "Resource not found", {
      sessionId
    });
  }
  /**
   * No supported protocol version is at or below the requested version.
   *
   * Produces a `-32022` error whose data lists the `requested` version and the
   * `supported` versions.
   */
  static unsupportedProtocolVersion(requested, supported) {
    return new _RequestError(-32022, "Unsupported protocol version", {
      requested,
      supported: [...supported]
    });
  }
  /**
   * Converts this error to a JSON-RPC result object.
   */
  toResult() {
    return {
      error: {
        code: this.code,
        message: this.message,
        data: this.data
      }
    };
  }
  /**
   * Converts this error to a JSON-RPC error response payload.
   */
  toErrorResponse() {
    return {
      code: this.code,
      message: this.message,
      data: this.data
    };
  }
};
function protocolErrorResponse(error2) {
  return {
    jsonrpc: "2.0",
    id: null,
    error: error2.toErrorResponse()
  };
}

// node_modules/.pnpm/@agentclientprotocol+sdk@2.12.1_zod@4.6.7/node_modules/@agentclientprotocol/sdk/dist/core/stream-limits.js
var DEFAULT_MAX_MESSAGE_BYTES = 32 * 1024 * 1024;
var MessageTooLargeError = class extends Error {
  maxMessageBytes;
  constructor(maxMessageBytes) {
    super(`Incoming ACP data exceeds the configured ${maxMessageBytes} byte limit`);
    this.maxMessageBytes = maxMessageBytes;
    this.name = "MessageTooLargeError";
  }
};
function resolveMaxMessageBytes(value) {
  const maxMessageBytes = value ?? DEFAULT_MAX_MESSAGE_BYTES;
  if (!Number.isSafeInteger(maxMessageBytes) || maxMessageBytes <= 0) {
    throw new RangeError("maxMessageBytes must be a positive safe integer");
  }
  return maxMessageBytes;
}
var MessageBuffer = class {
  #buffer = new Uint8Array(0);
  #length = 0;
  #maxMessageBytes;
  constructor(maxMessageBytes) {
    this.#maxMessageBytes = resolveMaxMessageBytes(maxMessageBytes);
  }
  get byteLength() {
    return this.#length;
  }
  get lastByte() {
    return this.#buffer[this.#length - 1];
  }
  #checkAppend(byteLength) {
    if (byteLength > this.#maxMessageBytes - this.#length) {
      this.clear();
      throw new MessageTooLargeError(this.#maxMessageBytes);
    }
  }
  append(bytes) {
    this.#checkAppend(bytes.byteLength);
    const length = this.#length + bytes.byteLength;
    if (length > this.#buffer.byteLength) {
      const capacity = Math.min(this.#maxMessageBytes, Math.max(length, this.#buffer.byteLength * 2, 1024));
      const buffer = new Uint8Array(capacity);
      buffer.set(this.#buffer.subarray(0, this.#length));
      this.#buffer = buffer;
    }
    this.#buffer.set(bytes, this.#length);
    this.#length = length;
  }
  take() {
    const bytes = this.#buffer.subarray(0, this.#length);
    this.clear();
    return bytes;
  }
  clear() {
    this.#buffer = new Uint8Array(0);
    this.#length = 0;
  }
};

// node_modules/.pnpm/@agentclientprotocol+sdk@2.12.1_zod@4.6.7/node_modules/@agentclientprotocol/sdk/dist/core/line-buffer.js
var newline = 10;
var carriageReturn = 13;
var LineBuffer = class {
  /** Bytes of the current (incomplete) line, carried across chunks. */
  #pending;
  #maxMessageBytes;
  #splitOnCarriageReturn;
  /** Whether the last line ended at a CR whose LF may start the next chunk. */
  #afterCarriageReturn = false;
  constructor(maxMessageBytes, { splitOnCarriageReturn = false } = {}) {
    this.#maxMessageBytes = resolveMaxMessageBytes(maxMessageBytes);
    this.#pending = new MessageBuffer(Math.min(Number.MAX_SAFE_INTEGER, this.#maxMessageBytes + 1));
    this.#splitOnCarriageReturn = splitOnCarriageReturn;
  }
  /**
   * Consumes a chunk, yielding each complete line without its line ending.
   */
  *push(chunk) {
    let start = 0;
    if (this.#afterCarriageReturn && chunk.byteLength > 0) {
      this.#afterCarriageReturn = false;
      if (chunk[0] === newline) {
        start = 1;
      }
    }
    let newlineIndex = chunk.indexOf(newline, start);
    let carriageReturnIndex = this.#splitOnCarriageReturn ? chunk.indexOf(carriageReturn, start) : -1;
    while (newlineIndex !== -1 || carriageReturnIndex !== -1) {
      if (carriageReturnIndex === -1 || newlineIndex !== -1 && newlineIndex < carriageReturnIndex) {
        yield this.#takeLine(chunk.subarray(start, newlineIndex));
        start = newlineIndex + 1;
        newlineIndex = chunk.indexOf(newline, start);
      } else {
        yield this.#takeLine(chunk.subarray(start, carriageReturnIndex));
        start = carriageReturnIndex + 1;
        if (start === chunk.byteLength) {
          this.#afterCarriageReturn = true;
        } else if (chunk[start] === newline) {
          start++;
          newlineIndex = chunk.indexOf(newline, start);
        }
        carriageReturnIndex = chunk.indexOf(carriageReturn, start);
      }
    }
    if (start < chunk.byteLength) {
      const tail = chunk.subarray(start);
      this.#checkLine(tail);
      this.#pending.append(tail);
    }
  }
  /**
   * Returns the trailing unterminated line and resets the buffer, or
   * undefined if no bytes are buffered.
   */
  flush() {
    this.#afterCarriageReturn = false;
    if (this.#pending.byteLength === 0) {
      return void 0;
    }
    return stripCarriageReturn(this.#pending.take());
  }
  clear() {
    this.#afterCarriageReturn = false;
    this.#pending.clear();
  }
  #takeLine(tail) {
    this.#checkLine(tail);
    if (this.#pending.byteLength === 0) {
      return stripCarriageReturn(tail);
    }
    this.#pending.append(tail);
    return stripCarriageReturn(this.#pending.take());
  }
  #checkLine(tail) {
    const lastByte = tail.byteLength > 0 ? tail[tail.byteLength - 1] : this.#pending.lastByte;
    const byteLength = this.#pending.byteLength + tail.byteLength - (lastByte === carriageReturn ? 1 : 0);
    if (byteLength > this.#maxMessageBytes) {
      this.clear();
      throw new MessageTooLargeError(this.#maxMessageBytes);
    }
  }
};
function stripCarriageReturn(line) {
  return line[line.byteLength - 1] === carriageReturn ? line.subarray(0, -1) : line;
}

// node_modules/.pnpm/@agentclientprotocol+sdk@2.12.1_zod@4.6.7/node_modules/@agentclientprotocol/sdk/dist/core/stream.js
function failureAfterQueued() {
  let waiting;
  return {
    fail(controller, error2) {
      if (waiting) {
        return;
      }
      if ((controller.desiredSize ?? 1) > 0) {
        controller.error(error2);
      } else {
        waiting = { error: error2 };
      }
    },
    pull(controller) {
      if (waiting) {
        controller.error(waiting.error);
      }
    }
  };
}
function ndJsonStream(output, input, options = {}) {
  const maxMessageBytes = resolveMaxMessageBytes(options.maxMessageBytes);
  const textEncoder = new TextEncoder();
  const textDecoder = new TextDecoder();
  let cancelled = false;
  let inputReader;
  let outputWrite = Promise.resolve();
  const failure2 = failureAfterQueued();
  const writeJson = (message) => {
    const content = JSON.stringify(message) + "\n";
    const write = outputWrite.then(async () => {
      const writer = output.getWriter();
      try {
        await writer.write(textEncoder.encode(content));
      } finally {
        writer.releaseLock();
      }
    });
    outputWrite = write.catch(() => {
    });
    return write;
  };
  const readable = new ReadableStream({
    async start(controller) {
      const lines = new LineBuffer(maxMessageBytes);
      const enqueueLine = async (lineBytes) => {
        const trimmedLine = textDecoder.decode(lineBytes).trim();
        if (!trimmedLine) {
          return;
        }
        let message;
        try {
          message = JSON.parse(trimmedLine);
        } catch {
          await writeJson(protocolErrorResponse(RequestError.parseError()));
          return;
        }
        if (Array.isArray(message)) {
          await writeJson(protocolErrorResponse(RequestError.invalidRequest(void 0, "JSON-RPC batches are not supported")));
        } else if (isRecord(message)) {
          controller.enqueue(message);
        } else {
          await writeJson(protocolErrorResponse(RequestError.invalidRequest(message)));
        }
      };
      const reader = input.getReader();
      inputReader = reader;
      try {
        while (true) {
          const { value, done } = await reader.read();
          if (cancelled) {
            return;
          }
          if (done) {
            break;
          }
          if (!value) {
            continue;
          }
          for (const line of lines.push(value)) {
            await enqueueLine(line);
            if (cancelled) {
              return;
            }
          }
        }
        if (cancelled) {
          return;
        }
        const lastLine = lines.flush();
        if (lastLine) {
          await enqueueLine(lastLine);
        }
      } catch (err) {
        if (cancelled) {
          return;
        }
        failure2.fail(controller, err);
        void reader.cancel(err).catch(() => {
        });
        return;
      } finally {
        lines.clear();
        if (inputReader === reader) {
          inputReader = void 0;
        }
        reader.releaseLock();
      }
      if (cancelled) {
        return;
      }
      controller.close();
    },
    pull(controller) {
      failure2.pull(controller);
    },
    cancel(reason) {
      cancelled = true;
      return inputReader?.cancel(reason);
    }
  });
  const writable = new WritableStream({
    write(message) {
      return writeJson(message);
    }
  });
  return { readable, writable };
}

// node_modules/.pnpm/@agentclientprotocol+sdk@2.12.1_zod@4.6.7/node_modules/@agentclientprotocol/sdk/dist/v1/schema/index.js
var AGENT_METHODS = {
  initialize: "initialize",
  authenticate: "authenticate",
  session_new: "session/new",
  session_load: "session/load",
  session_set_mode: "session/set_mode",
  session_set_config_option: "session/set_config_option",
  session_prompt: "session/prompt",
  session_cancel: "session/cancel",
  session_list: "session/list",
  session_delete: "session/delete",
  session_resume: "session/resume",
  session_close: "session/close",
  logout: "logout"
};
var CLIENT_METHODS = {
  session_request_permission: "session/request_permission",
  session_update: "session/update",
  fs_write_text_file: "fs/write_text_file",
  fs_read_text_file: "fs/read_text_file",
  terminal_create: "terminal/create",
  terminal_output: "terminal/output",
  terminal_release: "terminal/release",
  terminal_wait_for_exit: "terminal/wait_for_exit",
  terminal_kill: "terminal/kill",
  elicitation_create: "elicitation/create",
  elicitation_complete: "elicitation/complete"
};
var PROTOCOL_VERSION = 1;

// node_modules/.pnpm/zod@4.6.7/node_modules/zod/v4/core/util.js
var util_exports = {};
__export(util_exports, {
  BIGINT_FORMAT_RANGES: () => BIGINT_FORMAT_RANGES,
  CONSTANT_CATCH: () => CONSTANT_CATCH,
  Class: () => Class,
  NUMBER_FORMAT_RANGES: () => NUMBER_FORMAT_RANGES,
  aborted: () => aborted,
  allowsEval: () => allowsEval,
  assert: () => assert,
  assertEqual: () => assertEqual,
  assertIs: () => assertIs,
  assertNever: () => assertNever,
  assertNotEqual: () => assertNotEqual,
  assignProp: () => assignProp,
  attachSchema: () => attachSchema,
  base64ToUint8Array: () => base64ToUint8Array,
  base64urlToUint8Array: () => base64urlToUint8Array,
  cached: () => cached,
  captureStackTrace: () => captureStackTrace,
  cleanEnum: () => cleanEnum,
  cleanRegex: () => cleanRegex,
  clone: () => clone,
  cloneDef: () => cloneDef,
  codePointLength: () => codePointLength,
  constantCatch: () => constantCatch,
  createTransparentProxy: () => createTransparentProxy,
  defineLazy: () => defineLazy,
  defineLazyInternal: () => defineLazyInternal,
  derived: () => derived,
  esc: () => esc,
  escapeRegex: () => escapeRegex,
  explicitlyAborted: () => explicitlyAborted,
  extend: () => extend,
  finalizeIssue: () => finalizeIssue,
  floatSafeRemainder: () => floatSafeRemainder,
  getElementAtPath: () => getElementAtPath,
  getEnumValues: () => getEnumValues,
  getLengthableOrigin: () => getLengthableOrigin,
  getParsedType: () => getParsedType,
  getSizableOrigin: () => getSizableOrigin,
  hexToUint8Array: () => hexToUint8Array,
  hide: () => hide,
  installLazyProp: () => installLazyProp,
  isObject: () => isObject,
  isPlainObject: () => isPlainObject,
  issue: () => issue,
  joinValues: () => joinValues,
  jsonStringifyReplacer: () => jsonStringifyReplacer,
  members: () => members,
  merge: () => merge,
  mergeDefs: () => mergeDefs,
  normalizeParams: () => normalizeParams,
  nullish: () => nullish,
  numKeys: () => numKeys,
  objectClone: () => objectClone,
  omit: () => omit,
  optionalKeys: () => optionalKeys,
  own: () => own,
  parsedType: () => parsedType,
  partial: () => partial,
  pick: () => pick,
  prefixIssues: () => prefixIssues,
  primitiveTypes: () => primitiveTypes,
  promiseAllObject: () => promiseAllObject,
  propertyKeyTypes: () => propertyKeyTypes,
  randomString: () => randomString,
  rawShape: () => rawShape,
  required: () => required,
  safeExtend: () => safeExtend,
  shallowClone: () => shallowClone,
  sizeCaps: () => sizeCaps,
  slugify: () => slugify,
  stringifyPrimitive: () => stringifyPrimitive,
  toZod: () => toZod,
  uint8ArrayToBase64: () => uint8ArrayToBase64,
  uint8ArrayToBase64url: () => uint8ArrayToBase64url,
  uint8ArrayToHex: () => uint8ArrayToHex,
  unwrapMessage: () => unwrapMessage
});
function assertEqual(val) {
  return val;
}
function assertNotEqual(val) {
  return val;
}
function toZod() {
  return (schema) => schema;
}
function assertIs(_arg) {
}
function assertNever(_x) {
  throw new Error("Unexpected value in exhaustive check");
}
function assert(_) {
}
function getEnumValues(entries) {
  const numericValues = Object.values(entries).filter((v) => typeof v === "number");
  const values = Object.entries(entries).filter(([k, _]) => numericValues.indexOf(+k) === -1).map(([_, v]) => v);
  return values;
}
function joinValues(array2, separator = "|") {
  return array2.map((val) => stringifyPrimitive(val)).join(separator);
}
function jsonStringifyReplacer(_, value) {
  if (typeof value === "bigint")
    return value.toString();
  return value;
}
var Cached = class {
  constructor(getter) {
    this._getter = getter;
    this._value = void 0;
  }
  get value() {
    const getter = this._getter;
    if (getter !== void 0) {
      this._value = getter();
      this._getter = void 0;
    }
    return this._value;
  }
};
function cached(getter) {
  return new Cached(getter);
}
function nullish(input) {
  return input === null || input === void 0;
}
function cleanRegex(source) {
  const start = source.startsWith("^") ? 1 : 0;
  const end = source.endsWith("$") ? source.length - 1 : source.length;
  return source.slice(start, end);
}
function floatSafeRemainder(val, step) {
  const ratio = val / step;
  const roundedRatio = Math.round(ratio);
  const tolerance = 4 * Number.EPSILON * Math.max(Math.abs(ratio), 1);
  if (Math.abs(ratio - roundedRatio) < tolerance)
    return 0;
  return ratio - roundedRatio;
}
var EVALUATING = /* @__PURE__ */ Symbol("evaluating");
function defineLazy(object2, key, getter) {
  let value = void 0;
  Object.defineProperty(object2, key, {
    get() {
      if (value === EVALUATING) {
        return void 0;
      }
      if (value === void 0) {
        value = EVALUATING;
        value = getter();
      }
      return value;
    },
    set(v) {
      Object.defineProperty(object2, key, {
        value: v
        // configurable: true,
      });
    },
    configurable: true
  });
}
function objectClone(obj) {
  return Object.create(Object.getPrototypeOf(obj), Object.getOwnPropertyDescriptors(obj));
}
function assignProp(target, prop, value) {
  Object.defineProperty(target, prop, {
    value,
    writable: true,
    enumerable: true,
    configurable: true
  });
}
function rawShape(def) {
  const desc = Object.getOwnPropertyDescriptor(def, "shape");
  return desc?.get ? desc.get.raw : desc?.value;
}
function sourceShape(schema) {
  return rawShape(schema._zod.def) ?? schema._zod.def.shape;
}
function deferProp(target, key, getter) {
  Object.defineProperty(target, key, {
    get() {
      const value = getter();
      assignProp(this, key, value);
      return value;
    },
    enumerable: true,
    configurable: true
  });
}
function putProp(target, key, value) {
  if (key in target)
    assignProp(target, key, value);
  else
    target[key] = value;
}
function mirrorShape(target, source, keys, wrap) {
  const raw = sourceShape(source);
  for (const key of keys) {
    const desc = Object.getOwnPropertyDescriptor(raw, key);
    if (!desc.enumerable)
      continue;
    if (desc.get) {
      deferProp(target, key, () => {
        const value = source._zod.def.shape[key];
        return wrap ? wrap(value, key) : value;
      });
    } else
      putProp(target, key, wrap ? wrap(desc.value, key) : desc.value);
  }
}
function mirrorProps(target, source) {
  for (const key of Reflect.ownKeys(source)) {
    const desc = Object.getOwnPropertyDescriptor(source, key);
    if (!desc.enumerable)
      continue;
    if (desc.get)
      deferProp(target, key, () => source[key]);
    else
      putProp(target, key, desc.value);
  }
}
function mergeDefs(...defs) {
  const mergedDescriptors = {};
  for (const def of defs) {
    const descriptors = Object.getOwnPropertyDescriptors(def);
    Object.assign(mergedDescriptors, descriptors);
  }
  return Object.defineProperties({}, mergedDescriptors);
}
function cloneDef(schema) {
  return mergeDefs(schema._zod.def);
}
function getElementAtPath(obj, path18) {
  if (!path18)
    return obj;
  return path18.reduce((acc, key) => acc?.[key], obj);
}
function promiseAllObject(promisesObj) {
  const keys = Object.keys(promisesObj);
  const promises = keys.map((key) => promisesObj[key]);
  return Promise.all(promises).then((results) => {
    const resolvedObj = {};
    for (let i = 0; i < keys.length; i++) {
      resolvedObj[keys[i]] = results[i];
    }
    return resolvedObj;
  });
}
function randomString(length = 10) {
  const chars = "abcdefghijklmnopqrstuvwxyz";
  let str = "";
  for (let i = 0; i < length; i++) {
    str += chars[Math.floor(Math.random() * chars.length)];
  }
  return str;
}
function esc(str) {
  return JSON.stringify(str);
}
function slugify(input) {
  return input.toLowerCase().trim().replace(/[^\w\s-]/g, "").replace(/[\s_-]+/g, "-").replace(/^-+|-+$/g, "");
}
var captureStackTrace = "captureStackTrace" in Error ? Error.captureStackTrace : (..._args) => {
};
function isObject(data) {
  return typeof data === "object" && data !== null && !Array.isArray(data);
}
var allowsEval = /* @__PURE__ */ cached(() => {
  if (globalConfig.jitless) {
    return false;
  }
  if (typeof navigator !== "undefined" && navigator?.userAgent?.includes("Cloudflare")) {
    return false;
  }
  try {
    const F = Function;
    new F("");
    return true;
  } catch (_) {
    return false;
  }
});
function isPlainObject(o) {
  if (isObject(o) === false)
    return false;
  const ctor = o.constructor;
  if (ctor === void 0)
    return true;
  if (typeof ctor !== "function")
    return true;
  const prot = ctor.prototype;
  if (isObject(prot) === false)
    return false;
  if (Object.prototype.hasOwnProperty.call(prot, "isPrototypeOf") === false) {
    return false;
  }
  return true;
}
function shallowClone(o) {
  if (isPlainObject(o))
    return { ...o };
  if (Array.isArray(o))
    return [...o];
  if (o instanceof Map)
    return new Map(o);
  if (o instanceof Set)
    return new Set(o);
  return o;
}
function numKeys(data) {
  let keyCount = 0;
  for (const key in data) {
    if (Object.prototype.hasOwnProperty.call(data, key)) {
      keyCount++;
    }
  }
  return keyCount;
}
var getParsedType = (data) => {
  const t = typeof data;
  switch (t) {
    case "undefined":
      return "undefined";
    case "string":
      return "string";
    case "number":
      return Number.isNaN(data) ? "nan" : "number";
    case "boolean":
      return "boolean";
    case "function":
      return "function";
    case "bigint":
      return "bigint";
    case "symbol":
      return "symbol";
    case "object":
      if (Array.isArray(data)) {
        return "array";
      }
      if (data === null) {
        return "null";
      }
      if (data.then && typeof data.then === "function" && data.catch && typeof data.catch === "function") {
        return "promise";
      }
      if (typeof Map !== "undefined" && data instanceof Map) {
        return "map";
      }
      if (typeof Set !== "undefined" && data instanceof Set) {
        return "set";
      }
      if (typeof Date !== "undefined" && data instanceof Date) {
        return "date";
      }
      if (typeof File !== "undefined" && data instanceof File) {
        return "file";
      }
      return "object";
    default:
      throw new Error(`Unknown data type: ${t}`);
  }
};
var propertyKeyTypes = /* @__PURE__ */ new Set(["string", "number", "symbol"]);
var primitiveTypes = /* @__PURE__ */ new Set([
  "string",
  "number",
  "bigint",
  "boolean",
  "symbol",
  "undefined"
]);
function escapeRegex(str) {
  return str.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}
function clone(inst, def, params) {
  const cl = new inst._zod.constr(def ?? inst._zod.def);
  if (!def || params?.parent)
    cl._zod.parent = inst;
  return cl;
}
function normalizeParams(_params) {
  const params = _params;
  if (!params)
    return {};
  if (typeof params === "string")
    return { error: () => params };
  if (params?.message !== void 0) {
    if (params?.error !== void 0)
      throw new Error("Cannot specify both `message` and `error` params");
    params.error = params.message;
  }
  delete params.message;
  if (typeof params.error === "string")
    return { ...params, error: () => params.error };
  return params;
}
function createTransparentProxy(getter) {
  let target;
  return new Proxy({}, {
    get(_, prop, receiver) {
      target ?? (target = getter());
      return Reflect.get(target, prop, receiver);
    },
    set(_, prop, value, receiver) {
      target ?? (target = getter());
      return Reflect.set(target, prop, value, receiver);
    },
    has(_, prop) {
      target ?? (target = getter());
      return Reflect.has(target, prop);
    },
    deleteProperty(_, prop) {
      target ?? (target = getter());
      return Reflect.deleteProperty(target, prop);
    },
    ownKeys(_) {
      target ?? (target = getter());
      return Reflect.ownKeys(target);
    },
    getOwnPropertyDescriptor(_, prop) {
      target ?? (target = getter());
      return Reflect.getOwnPropertyDescriptor(target, prop);
    },
    defineProperty(_, prop, descriptor) {
      target ?? (target = getter());
      return Reflect.defineProperty(target, prop, descriptor);
    }
  });
}
function stringifyPrimitive(value) {
  if (typeof value === "bigint")
    return value.toString() + "n";
  if (typeof value === "string")
    return `"${value}"`;
  return `${value}`;
}
function optionalKeys(shape) {
  return Object.keys(shape).filter((k) => {
    return shape[k]._zod.optin !== void 0 && shape[k]._zod.optout === "optional";
  });
}
var NUMBER_FORMAT_RANGES = /* @__PURE__ */ (() => ({
  safeint: [Number.MIN_SAFE_INTEGER, Number.MAX_SAFE_INTEGER],
  int32: [-2147483648, 2147483647],
  uint32: [0, 4294967295],
  float32: [-34028234663852886e22, 34028234663852886e22],
  float64: [-Number.MAX_VALUE, Number.MAX_VALUE]
}))();
var BIGINT_FORMAT_RANGES = {
  int64: [/* @__PURE__ */ BigInt("-9223372036854775808"), /* @__PURE__ */ BigInt("9223372036854775807")],
  uint64: [/* @__PURE__ */ BigInt(0), /* @__PURE__ */ BigInt("18446744073709551615")]
};
function pick(schema, mask) {
  const currDef = schema._zod.def;
  const checks = currDef.checks;
  const hasChecks = checks && checks.length > 0;
  if (hasChecks) {
    throw new Error(".pick() cannot be used on object schemas containing refinements");
  }
  const newShape = {};
  mirrorShape(newShape, schema, maskedKeys(schema, mask));
  return clone(schema, mergeDefs(currDef, { shape: newShape, checks: [] }));
}
function maskedKeys(schema, mask) {
  const raw = sourceShape(schema);
  const keys = [];
  for (const key of Reflect.ownKeys(mask)) {
    if (!Object.getOwnPropertyDescriptor(raw, key)?.enumerable) {
      throw new Error(`Unrecognized key: "${String(key)}"`);
    }
    if (mask[key])
      keys.push(key);
  }
  return keys;
}
function omit(schema, mask) {
  const currDef = schema._zod.def;
  const checks = currDef.checks;
  const hasChecks = checks && checks.length > 0;
  if (hasChecks) {
    throw new Error(".omit() cannot be used on object schemas containing refinements");
  }
  const omitted = new Set(maskedKeys(schema, mask));
  const newShape = {};
  mirrorShape(newShape, schema, Reflect.ownKeys(sourceShape(schema)).filter((key) => !omitted.has(key)));
  return clone(schema, mergeDefs(currDef, { shape: newShape, checks: [] }));
}
function extend(schema, shape) {
  if (!isPlainObject(shape)) {
    throw new Error("Invalid input to extend: expected a plain object");
  }
  const checks = schema._zod.def.checks;
  const hasChecks = checks && checks.length > 0;
  if (hasChecks) {
    const existingShape = sourceShape(schema);
    for (const key of Reflect.ownKeys(shape)) {
      if (Object.getOwnPropertyDescriptor(existingShape, key) !== void 0) {
        throw new Error("Cannot overwrite keys on object schemas containing refinements. Use `.safeExtend()` instead.");
      }
    }
  }
  return clone(schema, mergeDefs(schema._zod.def, { shape: extended(schema, shape) }));
}
function extended(schema, shape) {
  const newShape = {};
  mirrorShape(newShape, schema, Reflect.ownKeys(sourceShape(schema)));
  mirrorProps(newShape, shape);
  return newShape;
}
function safeExtend(schema, shape) {
  if (!isPlainObject(shape)) {
    throw new Error("Invalid input to safeExtend: expected a plain object");
  }
  return clone(schema, mergeDefs(schema._zod.def, { shape: extended(schema, shape) }));
}
function merge(a, b) {
  if (!b?._zod?.def) {
    throw new Error("Invalid input to merge: expected an object schema. To merge a plain shape, use `.extend()`.");
  }
  if (a._zod.def.checks?.length) {
    throw new Error(".merge() cannot be used on object schemas containing refinements. Use .safeExtend() instead.");
  }
  const newShape = {};
  mirrorShape(newShape, a, Reflect.ownKeys(sourceShape(a)));
  mirrorShape(newShape, b, Reflect.ownKeys(sourceShape(b)));
  const def = mergeDefs(a._zod.def, {
    shape: newShape,
    get catchall() {
      return b._zod.def.catchall;
    },
    checks: b._zod.def.checks ?? []
  });
  return clone(a, def);
}
function partial(Class2, schema, mask, name = "partial") {
  const currDef = schema._zod.def;
  const checks = currDef.checks;
  const hasChecks = checks && checks.length > 0;
  if (hasChecks) {
    throw new Error(`.${name}() cannot be used on object schemas containing refinements`);
  }
  const selected = mask ? new Set(maskedKeys(schema, mask)) : void 0;
  const newShape = {};
  mirrorShape(newShape, schema, Reflect.ownKeys(sourceShape(schema)), Class2 && ((value, key) => selected && !selected.has(key) ? value : new Class2({ type: "optional", innerType: value })));
  return clone(schema, mergeDefs(schema._zod.def, { shape: newShape, checks: [] }));
}
function required(Class2, schema, mask) {
  const selected = mask ? new Set(maskedKeys(schema, mask)) : void 0;
  const newShape = {};
  mirrorShape(newShape, schema, Reflect.ownKeys(sourceShape(schema)), (value, key) => (
    // overwrite with non-optional
    selected && !selected.has(key) ? value : new Class2({ type: "nonoptional", innerType: value })
  ));
  return clone(schema, mergeDefs(schema._zod.def, { shape: newShape }));
}
function aborted(x, startIndex = 0) {
  if (x.aborted === true)
    return true;
  for (let i = startIndex; i < x.issues.length; i++) {
    if (x.issues[i]?.continue !== true) {
      return true;
    }
  }
  return false;
}
function explicitlyAborted(x, startIndex = 0) {
  if (x.aborted === true)
    return true;
  for (let i = startIndex; i < x.issues.length; i++) {
    if (x.issues[i]?.continue === false) {
      return true;
    }
  }
  return false;
}
function prefixIssues(path18, issues) {
  return issues.map((iss) => {
    var _a3;
    (_a3 = iss).path ?? (_a3.path = []);
    iss.path.unshift(path18);
    return iss;
  });
}
function unwrapMessage(message) {
  return typeof message === "string" ? message : message?.message;
}
function sizeCaps(defChecks) {
  const caps = [];
  for (const ch of defChecks ?? []) {
    const d = ch._zod.def;
    if (!/_(length|size)$|_equals$/.test(d.check))
      break;
    const max = d.maximum ?? d.length ?? d.size;
    if (max >= 0)
      caps.push([max, ch]);
  }
  return caps;
}
function attachSchema(issues, start, inst) {
  var _a3;
  for (let i = start; i < issues.length; i++) {
    (_a3 = issues[i]).schema ?? (_a3.schema = inst);
  }
}
function finalizeIssue(iss, ctx, config2) {
  var _a3;
  const traits = iss.inst?._zod?.traits;
  if (traits?.has("$ZodType")) {
    if (traits.has("$ZodCheck"))
      (_a3 = iss).schema ?? (_a3.schema = iss.inst);
    else
      iss.schema = iss.inst;
  }
  const schemaError = iss.schema !== iss.inst ? iss.schema?._zod.def?.error : void 0;
  const message = iss.message ? iss.message : unwrapMessage(iss.inst?._zod.def?.error?.(iss)) ?? unwrapMessage(schemaError?.(iss)) ?? unwrapMessage(ctx?.error?.(iss)) ?? unwrapMessage(config2.customError?.(iss)) ?? unwrapMessage(config2.localeError?.(iss)) ?? "Invalid input";
  const full = {};
  for (const k of Object.keys(iss)) {
    if (k === "inst" || k === "schema" || k === "continue" || k === "input" || k === "__proto__")
      continue;
    full[k] = iss[k];
  }
  full.path ?? (full.path = []);
  full.message = message;
  if (ctx?.reportInput) {
    full.input = iss.input;
  }
  return full;
}
function getSizableOrigin(input) {
  if (input instanceof Set)
    return "set";
  if (input instanceof Map)
    return "map";
  if (input instanceof File)
    return "file";
  return "unknown";
}
var highSurrogate = /[\uD800-\uDBFF]/;
function codePointLength(str) {
  const units = str.length;
  if (!highSurrogate.test(str))
    return units;
  let count = units;
  for (let i = 0; i < units - 1; i++) {
    if ((str.charCodeAt(i) & 64512) === 55296 && (str.charCodeAt(i + 1) & 64512) === 56320) {
      count--;
      i++;
    }
  }
  return count;
}
function getLengthableOrigin(input) {
  if (Array.isArray(input))
    return "array";
  if (typeof input === "string")
    return "string";
  return "unknown";
}
function parsedType(data) {
  const t = typeof data;
  switch (t) {
    case "number": {
      return Number.isNaN(data) ? "nan" : "number";
    }
    case "object": {
      if (data === null) {
        return "null";
      }
      if (Array.isArray(data)) {
        return "array";
      }
      const obj = data;
      if (obj && Object.getPrototypeOf(obj) !== Object.prototype && "constructor" in obj && obj.constructor) {
        return obj.constructor.name;
      }
    }
  }
  return t;
}
function issue(...args) {
  const [iss, input, inst] = args;
  if (typeof iss === "string") {
    return {
      message: iss,
      code: "custom",
      input,
      inst
    };
  }
  return { ...iss };
}
function cleanEnum(obj) {
  return Object.entries(obj).filter(([k, _]) => {
    return Number.isNaN(Number.parseInt(k, 10));
  }).map((el) => el[1]);
}
function base64ToUint8Array(base642) {
  const binaryString = atob(base642);
  const bytes = new Uint8Array(binaryString.length);
  for (let i = 0; i < binaryString.length; i++) {
    bytes[i] = binaryString.charCodeAt(i);
  }
  return bytes;
}
function uint8ArrayToBase64(bytes) {
  let binaryString = "";
  for (let i = 0; i < bytes.length; i++) {
    binaryString += String.fromCharCode(bytes[i]);
  }
  return btoa(binaryString);
}
function base64urlToUint8Array(base64url2) {
  const base642 = base64url2.replace(/-/g, "+").replace(/_/g, "/");
  const padding = "=".repeat((4 - base642.length % 4) % 4);
  return base64ToUint8Array(base642 + padding);
}
function uint8ArrayToBase64url(bytes) {
  return uint8ArrayToBase64(bytes).replace(/\+/g, "-").replace(/\//g, "_").replace(/=/g, "");
}
function hexToUint8Array(hex) {
  const cleanHex = hex.replace(/^0x/, "");
  if (cleanHex.length % 2 !== 0) {
    throw new Error("Invalid hex string length");
  }
  const bytes = new Uint8Array(cleanHex.length / 2);
  for (let i = 0; i < cleanHex.length; i += 2) {
    bytes[i / 2] = Number.parseInt(cleanHex.slice(i, i + 2), 16);
  }
  return bytes;
}
function uint8ArrayToHex(bytes) {
  return Array.from(bytes).map((b) => b.toString(16).padStart(2, "0")).join("");
}
var Class = class {
  constructor(..._args) {
  }
};
function members(proto, table) {
  for (const key in table) {
    const desc = Object.getOwnPropertyDescriptor(table, key);
    if (desc.get)
      Object.defineProperty(proto, key, { ...desc, enumerable: false });
    else
      defineBound(proto, key, desc.value);
  }
}
function own(inst, key, value, enumerable = true) {
  Object.defineProperty(inst, key, { configurable: true, writable: true, enumerable, value });
  return value;
}
function hide(inst, key, value) {
  return own(inst, key, value, false);
}
// @__NO_SIDE_EFFECTS__
function derived(computes, table) {
  for (const key in computes) {
    const compute = computes[key];
    Object.defineProperty(table, key, {
      configurable: true,
      enumerable: true,
      get() {
        return own(this, key, compute(this));
      },
      set(value) {
        own(this, key, value);
      }
    });
  }
  return table;
}
function defineBound(proto, key, fn) {
  Object.defineProperty(proto, key, {
    configurable: true,
    get() {
      return this == null ? fn : own(this, key, fn.bind(this));
    },
    set(value) {
      own(this, key, value);
    }
  });
}
function claim(inst, sentinel) {
  const proto = Object.getPrototypeOf(inst);
  return sentinel in proto ? void 0 : proto;
}
var installing;
var broke = false;
var breaker = {
  configurable: true,
  get() {
    broke = true;
    return void 0;
  }
};
function defineLazyInternal(inst, key, compute) {
  const proto = Object.getPrototypeOf(inst._zod);
  if (key in proto && installing !== inst._zod) {
    installing = void 0;
    return;
  }
  installing = inst._zod;
  Object.defineProperty(proto, key, {
    configurable: true,
    get() {
      Object.defineProperty(this, key, breaker);
      const outer = broke;
      broke = false;
      try {
        const value = compute(this);
        if (broke)
          delete this[key];
        else
          Object.defineProperty(this, key, { configurable: true, writable: true, value });
        broke = broke || outer;
        return value;
      } catch (err) {
        delete this[key];
        broke = broke || outer;
        throw err;
      }
    },
    set(value) {
      Object.defineProperty(this, key, { configurable: true, writable: true, value });
    }
  });
}
function installLazyProp(inst, key, make, enumerable) {
  const proto = claim(inst, key);
  if (!proto)
    return;
  Object.defineProperty(proto, key, {
    configurable: true,
    get() {
      const desc = { configurable: true, writable: true, enumerable, value: void 0 };
      Object.defineProperty(this, key, desc);
      desc.value = make(this);
      Object.defineProperty(this, key, desc);
      return desc.value;
    },
    set(value) {
      Object.defineProperty(this, key, { configurable: true, writable: true, enumerable, value });
    }
  });
}
var CONSTANT_CATCH = "~constantCatch";
function constantCatch(value) {
  const fn = () => value;
  fn[CONSTANT_CATCH] = true;
  return fn;
}

// node_modules/.pnpm/zod@4.6.7/node_modules/zod/v4/core/core.js
var _a;
var NEVER = /* @__PURE__ */ Object.freeze({
  status: "aborted"
});
var _zodDesc = { value: void 0, enumerable: false };
var _E = "captureStackTrace" in Error ? Error : null;
function newError(Definition) {
  const E = _E;
  if (E) {
    const saved = E.stackTraceLimit;
    if (typeof saved === "number") {
      try {
        E.stackTraceLimit = 0;
      } catch {
        _E = null;
        return new Definition();
      }
      try {
        return new Definition();
      } finally {
        E.stackTraceLimit = saved;
      }
    }
  }
  return new Definition();
}
// @__NO_SIDE_EFFECTS__
function $constructor(name, initializer3, proto, params) {
  const zodProto = {};
  function Internals(def) {
    this.def = def;
    this.constr = _;
    this.traits = /* @__PURE__ */ new Set();
  }
  Internals.prototype = zodProto;
  const protoMembers = proto;
  const initialized = protoMembers && /* @__PURE__ */ new WeakSet();
  function init(inst, def) {
    if (!inst._zod) {
      _zodDesc.value = new Internals(def);
      try {
        Object.defineProperty(inst, "_zod", _zodDesc);
      } finally {
        _zodDesc.value = void 0;
      }
    } else if (inst._zod.traits.has(name)) {
      return;
    }
    inst._zod.traits.add(name);
    initializer3(inst, def);
    if (initialized) {
      const own2 = Object.getPrototypeOf(inst);
      const ctorProto = inst._zod.constr.prototype;
      let up = own2;
      while (up && up !== ctorProto)
        up = Object.getPrototypeOf(up);
      const target = up ?? own2;
      if (!initialized.has(target)) {
        initialized.add(target);
        members(target, protoMembers);
      }
    }
    const proto2 = _.prototype;
    for (const k in proto2) {
      if (!Object.prototype.hasOwnProperty.call(proto2, k))
        continue;
      if (!(k in inst)) {
        inst[k] = proto2[k].bind(inst);
      }
    }
  }
  const Parent = params?.Parent ?? Object;
  class Definition extends Parent {
  }
  Object.defineProperty(Definition, "name", { value: name });
  function _(def) {
    const inst = params?.Parent ? newError(Definition) : this;
    init(inst, def);
    const deferred = inst._zod.deferred;
    if (deferred) {
      for (const fn of deferred) {
        fn();
      }
      inst._zod.deferred = void 0;
    }
    const pp = globalThis.__zod_globalConfig?.postProcessor;
    if (pp)
      pp(inst);
    return inst;
  }
  Object.defineProperty(_, "init", { value: init });
  Object.defineProperty(_, Symbol.hasInstance, {
    value: (inst) => {
      if (params?.Parent && inst instanceof params.Parent)
        return true;
      return inst?._zod?.traits?.has(name);
    }
  });
  Object.defineProperty(_, "name", { value: name });
  return _;
}
var $ZodAsyncError = class extends Error {
  constructor() {
    super(`Encountered Promise during synchronous parse. Use .parseAsync() instead.`);
  }
};
var $ZodEncodeError = class extends Error {
  constructor(name) {
    super(`Encountered unidirectional transform during encode: ${name}`);
    this.name = "ZodEncodeError";
  }
};
(_a = globalThis).__zod_globalConfig ?? (_a.__zod_globalConfig = {});
var globalConfig = globalThis.__zod_globalConfig;
function config(newConfig) {
  if (newConfig)
    Object.assign(globalConfig, newConfig);
  return globalConfig;
}

// node_modules/.pnpm/zod@4.6.7/node_modules/zod/v4/core/errors.js
function _getMessage() {
  const internals = this._zod;
  internals.message ?? (internals.message = JSON.stringify(internals.def, jsonStringifyReplacer, 2));
  return internals.message;
}
function _setMessage(value) {
  this._zod.message = value;
}
var _messageDesc = {
  get: _getMessage,
  set: _setMessage,
  enumerable: true,
  configurable: true
};
var _issuesDesc = { value: void 0, enumerable: false };
var _installedToString = /* @__PURE__ */ new WeakSet([Object.prototype, Error.prototype]);
var initializer = (inst, def) => {
  inst.name = "$ZodError";
  _issuesDesc.value = def;
  Object.defineProperty(inst, "issues", _issuesDesc);
  _issuesDesc.value = void 0;
  Object.defineProperty(inst, "message", _messageDesc);
  const proto = Object.getPrototypeOf(inst);
  if (!_installedToString.has(proto)) {
    _installedToString.add(proto);
    Object.defineProperty(proto, "toString", {
      configurable: true,
      enumerable: false,
      get() {
        const value = () => this.message;
        Object.defineProperty(this, "toString", { value, configurable: true, writable: true });
        return value;
      },
      set(value) {
        Object.defineProperty(this, "toString", { value, configurable: true, writable: true });
      }
    });
  }
};
var $ZodError = $constructor("$ZodError", initializer);
var $ZodRealError = $constructor("$ZodError", initializer, void 0, {
  Parent: Error
});
function node(obj, key, make) {
  if (!Object.prototype.hasOwnProperty.call(obj, key)) {
    if (key === "__proto__") {
      Object.defineProperty(obj, key, { value: make(), writable: true, enumerable: true, configurable: true });
    } else {
      obj[key] = make();
    }
  }
  return obj[key];
}
function flattenError(error2, mapper = (issue2) => issue2.message) {
  const fieldErrors = {};
  const formErrors = [];
  for (const sub of error2.issues) {
    if (sub.path.length > 0) {
      node(fieldErrors, sub.path[0], () => []).push(mapper(sub));
    } else {
      formErrors.push(mapper(sub));
    }
  }
  return { formErrors, fieldErrors };
}
function formatError(error2, mapper = (issue2) => issue2.message) {
  const fieldErrors = { _errors: [] };
  const processError = (error3, path18 = []) => {
    for (const issue2 of error3.issues) {
      if (issue2.code === "invalid_union" && issue2.errors.length) {
        issue2.errors.map((issues) => processError({ issues }, [...path18, ...issue2.path]));
      } else if (issue2.code === "invalid_key") {
        processError({ issues: issue2.issues }, [...path18, ...issue2.path]);
      } else if (issue2.code === "invalid_element") {
        processError({ issues: issue2.issues }, [...path18, ...issue2.path]);
      } else {
        const fullpath = [...path18, ...issue2.path];
        if (fullpath.length === 0) {
          fieldErrors._errors.push(mapper(issue2));
        } else {
          let curr = fieldErrors;
          let i = 0;
          while (i < fullpath.length) {
            const el = fullpath[i];
            const terminal = i === fullpath.length - 1;
            if (el === "_errors") {
              if (terminal)
                curr._errors.push(mapper(issue2));
              i++;
              continue;
            }
            if (!Object.prototype.hasOwnProperty.call(curr, el)) {
              Object.defineProperty(curr, el, {
                value: { _errors: [] },
                enumerable: true,
                writable: true,
                configurable: true
              });
            }
            const node2 = curr[el];
            if (terminal) {
              node2._errors.push(mapper(issue2));
            }
            curr = node2;
            i++;
          }
        }
      }
    }
  };
  processError(error2);
  return fieldErrors;
}

// node_modules/.pnpm/zod@4.6.7/node_modules/zod/v4/core/parse.js
function finalizeParams(callee, params) {
  return { callee: params?.callee ?? callee, Err: params?.Err };
}
var _parse = (_Err) => {
  const fn = (schema, value, _ctx, _params) => {
    const ctx = _ctx ? { ..._ctx, async: false } : { async: false };
    const result = schema._zod.run({ value, issues: [] }, ctx);
    if (result instanceof Promise) {
      throw new $ZodAsyncError();
    }
    if (result.issues.length) {
      const e = new (_params?.Err ?? _Err)(result.issues.map((iss) => finalizeIssue(iss, ctx, config())));
      captureStackTrace(e, _params?.callee ?? fn);
      throw e;
    }
    return result.value;
  };
  return fn;
};
var _parseAsync = (_Err) => {
  const fn = async (schema, value, _ctx, params) => {
    const ctx = _ctx ? { ..._ctx, async: true } : { async: true };
    let result = schema._zod.run({ value, issues: [] }, ctx);
    if (result instanceof Promise)
      result = await result;
    if (result.issues.length) {
      const e = new (params?.Err ?? _Err)(result.issues.map((iss) => finalizeIssue(iss, ctx, config())));
      captureStackTrace(e, params?.callee ?? fn);
      throw e;
    }
    return result.value;
  };
  return fn;
};
var _safeParse = (_Err) => (schema, value, _ctx) => {
  const ctx = _ctx ? { ..._ctx, async: false } : { async: false };
  const result = schema._zod.run({ value, issues: [] }, ctx);
  if (result instanceof Promise) {
    throw new $ZodAsyncError();
  }
  return result.issues.length ? failure(_Err, result.issues, ctx) : { success: true, data: result.value };
};
function failure(Err, issues, ctx) {
  let error2;
  return {
    success: false,
    get error() {
      if (!error2) {
        error2 = new Err(issues.map((iss) => finalizeIssue(iss, ctx, config())));
        issues = void 0;
        ctx = void 0;
      }
      return error2;
    },
    set error(e) {
      error2 = e;
      issues = void 0;
      ctx = void 0;
    }
  };
}
var _safeParseAsync = (_Err) => async (schema, value, _ctx) => {
  const ctx = _ctx ? { ..._ctx, async: true } : { async: true };
  let result = schema._zod.run({ value, issues: [] }, ctx);
  if (result instanceof Promise)
    result = await result;
  return result.issues.length ? failure(_Err, result.issues, ctx) : { success: true, data: result.value };
};
var COMPILE_INVALID = /* @__PURE__ */ Symbol.for("zod.compile.invalid");
var COMPILE_FALLBACK = /* @__PURE__ */ Symbol.for("zod.compile.fallback");
var validate = ((schema, value, _ctx) => {
  const validator = schema._zod.bag.validator;
  if (validator !== void 0) {
    if (validator(value) !== COMPILE_INVALID)
      return true;
    if (validator.definite === true && _ctx === void 0)
      return false;
  }
  return validateFallback(schema, value, _ctx);
});
function validateFallback(schema, value, _ctx) {
  const ctx = _ctx ? { ..._ctx, async: false, abortEarly: true } : { async: false, abortEarly: true };
  const fallbackRun = schema._zod.bag.fallbackRun;
  let result;
  if (fallbackRun) {
    ctx[COMPILE_FALLBACK] = true;
    result = fallbackRun({ value, issues: [] }, ctx);
  } else {
    result = schema._zod.run({ value, issues: [] }, ctx);
  }
  if (result instanceof Promise) {
    throw new $ZodAsyncError();
  }
  return result.issues.length === 0;
}
var validateAsync = async (schema, value, _ctx) => {
  const ctx = _ctx ? { ..._ctx, async: true, abortEarly: true } : { async: true, abortEarly: true };
  let result = schema._zod.run({ value, issues: [] }, ctx);
  if (result instanceof Promise)
    result = await result;
  return result.issues.length === 0;
};
var _encode = (_Err) => {
  const parse2 = _parse(_Err);
  const fn = (schema, value, _ctx, _params) => {
    const ctx = _ctx ? { ..._ctx, direction: "backward" } : { direction: "backward" };
    return parse2(schema, value, ctx, finalizeParams(fn, _params));
  };
  return fn;
};
var _decode = (_Err) => {
  const parse2 = _parse(_Err);
  const fn = (schema, value, _ctx, _params) => {
    return parse2(schema, value, _ctx, finalizeParams(fn, _params));
  };
  return fn;
};
var _encodeAsync = (_Err) => {
  const parseAsync2 = _parseAsync(_Err);
  const fn = async (schema, value, _ctx, _params) => {
    const ctx = _ctx ? { ..._ctx, direction: "backward" } : { direction: "backward" };
    return await parseAsync2(schema, value, ctx, finalizeParams(fn, _params));
  };
  return fn;
};
var _decodeAsync = (_Err) => {
  const parseAsync2 = _parseAsync(_Err);
  const fn = async (schema, value, _ctx, _params) => {
    return await parseAsync2(schema, value, _ctx, finalizeParams(fn, _params));
  };
  return fn;
};
var _safeEncode = (_Err) => (schema, value, _ctx) => {
  const ctx = _ctx ? { ..._ctx, direction: "backward" } : { direction: "backward" };
  return _safeParse(_Err)(schema, value, ctx);
};
var _safeDecode = (_Err) => (schema, value, _ctx) => {
  return _safeParse(_Err)(schema, value, _ctx);
};
var _safeEncodeAsync = (_Err) => async (schema, value, _ctx) => {
  const ctx = _ctx ? { ..._ctx, direction: "backward" } : { direction: "backward" };
  return _safeParseAsync(_Err)(schema, value, ctx);
};
var _safeDecodeAsync = (_Err) => async (schema, value, _ctx) => {
  return _safeParseAsync(_Err)(schema, value, _ctx);
};

// node_modules/.pnpm/zod@4.6.7/node_modules/zod/v4/core/regexes.js
var cuid = /^[cC][0-9a-z]{6,}$/;
var cuid2 = /^[0-9a-z]+$/;
var ulid = /^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/;
var xid = /^[0-9a-vA-V]{20}$/;
var ksuid = /^[A-Za-z0-9]{27}$/;
var nanoid = /^[a-zA-Z0-9_-]{21}$/;
function nanoidOfLength(length) {
  return new RegExp(`^[a-zA-Z0-9_-]{${length}}$`);
}
var duration = /^P(?:(\d+W)|(?!.*W)(?=\d|T\d)(\d+Y)?(\d+M)?(\d+D)?(T(?=\d)(\d+H)?(\d+M)?(\d+([.,]\d+)?S)?)?)$/;
var guid = /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/;
var uuid = (version2) => {
  if (!version2)
    return /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/;
  return new RegExp(`^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-${version2}[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$`);
};
var email = /^(?:[A-Za-z0-9_'+\-]+\.)*[A-Za-z0-9_'+\-]*[A-Za-z0-9_+-]@(?:[A-Za-z0-9][A-Za-z0-9\-]*\.)+[A-Za-z]{2,}$/;
var _emoji = `^(?=[\\s\\S]*[\\p{Extended_Pictographic}\\p{Regional_Indicator}\\u20E3])[\\p{Extended_Pictographic}\\p{Emoji_Component}]+$`;
function emoji() {
  return new RegExp(_emoji, "u");
}
var ipv4 = /^(?:(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])$/;
var ipv6 = /^(([0-9a-fA-F]{1,4}:){7}[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,7}:|([0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,5}(:[0-9a-fA-F]{1,4}){1,2}|([0-9a-fA-F]{1,4}:){1,4}(:[0-9a-fA-F]{1,4}){1,3}|([0-9a-fA-F]{1,4}:){1,3}(:[0-9a-fA-F]{1,4}){1,4}|([0-9a-fA-F]{1,4}:){1,2}(:[0-9a-fA-F]{1,4}){1,5}|[0-9a-fA-F]{1,4}:((:[0-9a-fA-F]{1,4}){1,6})|:((:[0-9a-fA-F]{1,4}){1,7}|:))$/;
var cidrv4 = /^((25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\/([0-9]|[1-2][0-9]|3[0-2])$/;
var cidrv6 = /^(([0-9a-fA-F]{1,4}:){7}[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,7}:|([0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,5}(:[0-9a-fA-F]{1,4}){1,2}|([0-9a-fA-F]{1,4}:){1,4}(:[0-9a-fA-F]{1,4}){1,3}|([0-9a-fA-F]{1,4}:){1,3}(:[0-9a-fA-F]{1,4}){1,4}|([0-9a-fA-F]{1,4}:){1,2}(:[0-9a-fA-F]{1,4}){1,5}|[0-9a-fA-F]{1,4}:((:[0-9a-fA-F]{1,4}){1,6})|:((:[0-9a-fA-F]{1,4}){1,7}|:))\/(12[0-8]|1[01][0-9]|[1-9]?[0-9])$/;
var base64 = /^$|^(?:[0-9a-zA-Z+/]{4})*(?:(?:[0-9a-zA-Z+/]{2}==)|(?:[0-9a-zA-Z+/]{3}=))?$/;
var base64url = /^(?:[A-Za-z0-9_-]{4})*(?:[A-Za-z0-9_-]{2,3})?$/;
var httpProtocol = /^https?$/;
var e164 = /^\+[1-9]\d{6,14}$/;
var dateSource = `(?:(?:\\d\\d[2468][048]|\\d\\d[13579][26]|\\d\\d0[48]|[02468][048]00|[13579][26]00)-02-29|\\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\\d|30)|(?:02)-(?:0[1-9]|1\\d|2[0-8])))`;
function anchor(source) {
  return new RegExp(`^${source}$`);
}
var date = /* @__PURE__ */ anchor(dateSource);
function timeSource(args) {
  const hhmm = `(?:[01]\\d|2[0-3]):[0-5]\\d`;
  const regex = typeof args.precision === "number" ? args.precision === -1 ? `${hhmm}` : args.precision === 0 ? `${hhmm}:[0-5]\\d` : `${hhmm}:[0-5]\\d\\.\\d{${args.precision}}` : args.seconds ? `${hhmm}:[0-5]\\d(?:\\.\\d+)?` : `${hhmm}(?::[0-5]\\d(?:\\.\\d+)?)?`;
  return regex;
}
function time(args) {
  return new RegExp(`^${timeSource(args)}$`);
}
function datetime(args) {
  const opts = ["Z"];
  if (args.offset)
    opts.push(`([+-](?:[01]\\d|2[0-3]):[0-5]\\d)`);
  const qualified = `${timeSource({ precision: args.precision, seconds: true })}(?:${opts.join("|")})`;
  const timeRegex = args.local ? `${qualified}|${timeSource({ precision: args.precision })}` : qualified;
  return new RegExp(`^${dateSource}T(?:${timeRegex})$`);
}
var anyString = /^[\s\S]{0,}$/;
var integer = /^-?\d+$/;
var number = /^-?\d+(?:\.\d+)?$/;
var boolean = /^(?:true|false)$/i;
var _null = /^null$/i;
var lowercase = /^[^A-Z]*$/;
var uppercase = /^[^a-z]*$/;

// node_modules/.pnpm/zod@4.6.7/node_modules/zod/v4/core/checks.js
var $ZodCheck = /* @__PURE__ */ $constructor("$ZodCheck", (inst, def) => {
  var _a3;
  inst._zod ?? (inst._zod = {});
  inst._zod.def = def;
  (_a3 = inst._zod).onattach ?? (_a3.onattach = []);
});
var _whenHasLength = (payload) => {
  const val = payload.value;
  return !nullish(val) && val.length !== void 0;
};
var numericOriginMap = {
  number: "number",
  bigint: "bigint",
  object: "date"
};
var $ZodCheckLessThan = /* @__PURE__ */ $constructor("$ZodCheckLessThan", (inst, def) => {
  $ZodCheck.init(inst, def);
  const origin = numericOriginMap[typeof def.value];
  inst._zod.check = (payload) => {
    if (def.inclusive ? payload.value <= def.value : payload.value < def.value) {
      return;
    }
    payload.issues.push({
      origin: numericOriginMap[typeof payload.value] ?? origin,
      code: "too_big",
      maximum: typeof def.value === "object" ? def.value.getTime() : def.value,
      input: payload.value,
      inclusive: def.inclusive,
      inst,
      continue: !def.abort
    });
  };
});
var $ZodCheckGreaterThan = /* @__PURE__ */ $constructor("$ZodCheckGreaterThan", (inst, def) => {
  $ZodCheck.init(inst, def);
  const origin = numericOriginMap[typeof def.value];
  inst._zod.check = (payload) => {
    if (def.inclusive ? payload.value >= def.value : payload.value > def.value) {
      return;
    }
    payload.issues.push({
      origin: numericOriginMap[typeof payload.value] ?? origin,
      code: "too_small",
      minimum: typeof def.value === "object" ? def.value.getTime() : def.value,
      input: payload.value,
      inclusive: def.inclusive,
      inst,
      continue: !def.abort
    });
  };
});
var $ZodCheckMultipleOf = /* @__PURE__ */ $constructor("$ZodCheckMultipleOf", (inst, def) => {
  $ZodCheck.init(inst, def);
  inst._zod.check = (payload) => {
    if (typeof payload.value !== typeof def.value)
      throw new Error("Cannot mix number and bigint in multiple_of check.");
    const isMultiple = typeof payload.value === "bigint" ? (
      // `value % 0n` throws, and nothing is a multiple of zero — the number branch already fails this way via NaN
      def.value !== BigInt(0) && payload.value % def.value === BigInt(0)
    ) : floatSafeRemainder(payload.value, def.value) === 0;
    if (isMultiple)
      return;
    payload.issues.push({
      origin: typeof payload.value,
      code: "not_multiple_of",
      divisor: def.value,
      input: payload.value,
      inst,
      continue: !def.abort
    });
  };
});
var $ZodCheckNumberFormat = /* @__PURE__ */ $constructor("$ZodCheckNumberFormat", (inst, def) => {
  $ZodCheck.init(inst, def);
  def.format = def.format || "float64";
  const isInt = def.format?.includes("int");
  const origin = isInt ? "int" : "number";
  const [minimum, maximum] = NUMBER_FORMAT_RANGES[def.format];
  inst._zod.check = (payload) => {
    const input = payload.value;
    if (isInt) {
      if (!Number.isInteger(input)) {
        payload.issues.push({
          expected: origin,
          format: def.format,
          code: "invalid_type",
          continue: false,
          input,
          inst
        });
        return;
      }
      if (!Number.isSafeInteger(input)) {
        if (input > 0) {
          payload.issues.push({
            input,
            code: "too_big",
            maximum: Number.MAX_SAFE_INTEGER,
            note: "Integers must be within the safe integer range.",
            inst,
            origin,
            inclusive: true,
            continue: !def.abort
          });
        } else {
          payload.issues.push({
            input,
            code: "too_small",
            minimum: Number.MIN_SAFE_INTEGER,
            note: "Integers must be within the safe integer range.",
            inst,
            origin,
            inclusive: true,
            continue: !def.abort
          });
        }
        return;
      }
    }
    if (input < minimum) {
      payload.issues.push({
        origin: "number",
        input,
        code: "too_small",
        minimum,
        inclusive: true,
        inst,
        continue: !def.abort
      });
    }
    if (input > maximum) {
      payload.issues.push({
        origin: "number",
        input,
        code: "too_big",
        maximum,
        inclusive: true,
        inst,
        continue: !def.abort
      });
    }
  };
});
var $ZodCheckMaxLength = /* @__PURE__ */ $constructor("$ZodCheckMaxLength", (inst, def) => {
  var _a3;
  $ZodCheck.init(inst, def);
  (_a3 = inst._zod.def).when ?? (_a3.when = _whenHasLength);
  inst._zod.check = (payload) => {
    const input = payload.value;
    const units = input.length;
    const length = typeof input === "string" && units > def.maximum ? codePointLength(input) : units;
    if (length <= def.maximum)
      return;
    const origin = getLengthableOrigin(input);
    payload.issues.push({
      origin,
      code: "too_big",
      maximum: def.maximum,
      inclusive: true,
      input,
      inst,
      continue: !def.abort
    });
  };
});
var $ZodCheckMinLength = /* @__PURE__ */ $constructor("$ZodCheckMinLength", (inst, def) => {
  var _a3;
  $ZodCheck.init(inst, def);
  (_a3 = inst._zod.def).when ?? (_a3.when = _whenHasLength);
  inst._zod.check = (payload) => {
    const input = payload.value;
    const units = input.length;
    const length = typeof input === "string" && units >= def.minimum && units < def.minimum * 2 ? codePointLength(input) : units;
    if (length >= def.minimum)
      return;
    const origin = getLengthableOrigin(input);
    payload.issues.push({
      origin,
      code: "too_small",
      minimum: def.minimum,
      inclusive: true,
      input,
      inst,
      continue: !def.abort
    });
  };
});
var $ZodCheckLengthEquals = /* @__PURE__ */ $constructor("$ZodCheckLengthEquals", (inst, def) => {
  var _a3;
  $ZodCheck.init(inst, def);
  (_a3 = inst._zod.def).when ?? (_a3.when = _whenHasLength);
  inst._zod.check = (payload) => {
    const input = payload.value;
    const units = input.length;
    const length = typeof input === "string" && units >= def.length && units <= def.length * 2 ? codePointLength(input) : units;
    if (length === def.length)
      return;
    const origin = getLengthableOrigin(input);
    const tooBig = length > def.length;
    payload.issues.push({
      origin,
      ...tooBig ? { code: "too_big", maximum: def.length } : { code: "too_small", minimum: def.length },
      inclusive: true,
      exact: true,
      input: payload.value,
      inst,
      continue: !def.abort
    });
  };
});
var $ZodCheckStringFormat = /* @__PURE__ */ $constructor("$ZodCheckStringFormat", (inst, def) => {
  var _a3, _b;
  $ZodCheck.init(inst, def);
  if (def.pattern)
    (_a3 = inst._zod).check ?? (_a3.check = (payload) => {
      def.pattern.lastIndex = 0;
      if (def.pattern.test(payload.value))
        return;
      payload.issues.push({
        origin: "string",
        code: "invalid_format",
        format: def.format,
        input: payload.value,
        ...def.pattern ? { pattern: def.pattern.toString() } : {},
        inst,
        continue: !def.abort
      });
    });
  else
    (_b = inst._zod).check ?? (_b.check = () => {
    });
});
var $ZodCheckRegex = /* @__PURE__ */ $constructor("$ZodCheckRegex", (inst, def) => {
  $ZodCheckStringFormat.init(inst, def);
  inst._zod.check = (payload) => {
    def.pattern.lastIndex = 0;
    if (def.pattern.test(payload.value))
      return;
    payload.issues.push({
      origin: "string",
      code: "invalid_format",
      format: "regex",
      input: payload.value,
      pattern: def.pattern.toString(),
      inst,
      continue: !def.abort
    });
  };
});
var $ZodCheckLowerCase = /* @__PURE__ */ $constructor("$ZodCheckLowerCase", (inst, def) => {
  def.pattern ?? (def.pattern = lowercase);
  $ZodCheckStringFormat.init(inst, def);
});
var $ZodCheckUpperCase = /* @__PURE__ */ $constructor("$ZodCheckUpperCase", (inst, def) => {
  def.pattern ?? (def.pattern = uppercase);
  $ZodCheckStringFormat.init(inst, def);
});
var $ZodCheckIncludes = /* @__PURE__ */ $constructor("$ZodCheckIncludes", (inst, def) => {
  $ZodCheck.init(inst, def);
  const escapedRegex = escapeRegex(def.includes);
  const pattern = new RegExp(typeof def.position === "number" ? `^.{${def.position},}${escapedRegex}` : escapedRegex);
  def.pattern = pattern;
  inst._zod.check = (payload) => {
    if (payload.value.includes(def.includes, def.position))
      return;
    payload.issues.push({
      origin: "string",
      code: "invalid_format",
      format: "includes",
      includes: def.includes,
      input: payload.value,
      inst,
      continue: !def.abort
    });
  };
});
var $ZodCheckStartsWith = /* @__PURE__ */ $constructor("$ZodCheckStartsWith", (inst, def) => {
  $ZodCheck.init(inst, def);
  const pattern = new RegExp(`^${escapeRegex(def.prefix)}.*`);
  def.pattern ?? (def.pattern = pattern);
  inst._zod.check = (payload) => {
    if (payload.value.startsWith(def.prefix))
      return;
    payload.issues.push({
      origin: "string",
      code: "invalid_format",
      format: "starts_with",
      prefix: def.prefix,
      input: payload.value,
      inst,
      continue: !def.abort
    });
  };
});
var $ZodCheckEndsWith = /* @__PURE__ */ $constructor("$ZodCheckEndsWith", (inst, def) => {
  $ZodCheck.init(inst, def);
  const pattern = new RegExp(`.*${escapeRegex(def.suffix)}$`);
  def.pattern ?? (def.pattern = pattern);
  inst._zod.check = (payload) => {
    if (payload.value.endsWith(def.suffix))
      return;
    payload.issues.push({
      origin: "string",
      code: "invalid_format",
      format: "ends_with",
      suffix: def.suffix,
      input: payload.value,
      inst,
      continue: !def.abort
    });
  };
});
var $ZodCheckOverwrite = /* @__PURE__ */ $constructor("$ZodCheckOverwrite", (inst, def) => {
  $ZodCheck.init(inst, def);
  inst._zod.check = (payload) => {
    payload.value = def.tx(payload.value);
  };
});

// node_modules/.pnpm/zod@4.6.7/node_modules/zod/v4/core/doc.js
var Doc = class {
  constructor(args = [], closed = {}) {
    this.content = [];
    this.indent = 0;
    this.args = args;
    this.closed = closed;
  }
  // the compiler catches a child's throw and keeps writing into this doc, so the indent has to unwind with it
  indented(fn) {
    this.indent += 1;
    try {
      fn(this);
    } finally {
      this.indent -= 1;
    }
  }
  write(arg) {
    if (typeof arg === "function") {
      arg(this, { execution: "sync" });
      arg(this, { execution: "async" });
      return;
    }
    const content = arg;
    const lines = content.split("\n").filter((x) => x);
    const minIndent = Math.min(...lines.map((x) => x.length - x.trimStart().length));
    const dedented = lines.map((x) => x.slice(minIndent)).map((x) => " ".repeat(this.indent * 2) + x);
    for (const line of dedented) {
      this.content.push(line);
    }
  }
  compile() {
    const F = Function;
    const content = this?.content ?? [``];
    const factory = new F(...Object.keys(this.closed), `return function (${this.args.join(", ")}) {
${content.join("\n")}
};`);
    return factory(...Object.values(this.closed));
  }
};

// node_modules/.pnpm/zod@4.6.7/node_modules/zod/v4/core/versions.js
var version = {
  major: 4,
  minor: 6,
  patch: 7
};

// node_modules/.pnpm/zod@4.6.7/node_modules/zod/v4/core/schemas.js
var $ZodType = /* @__PURE__ */ $constructor("$ZodType", (inst, def) => {
  var _a3;
  inst ?? (inst = {});
  inst._zod.def = def;
  inst._zod.bag = inst._zod.bag || {};
  inst._zod.version = version;
  const defChecks = inst._zod.def.checks;
  const checks = inst._zod.traits.has("$ZodCheck") ? [inst, ...defChecks ?? []] : defChecks?.length ? [...defChecks] : [];
  for (const ch of checks) {
    for (const fn of ch._zod.onattach) {
      fn(inst);
    }
  }
  if (checks.length === 0) {
    (_a3 = inst._zod).deferred ?? (_a3.deferred = []);
    inst._zod.deferred?.push(() => {
      inst._zod.run = inst._zod.parse;
    });
  } else {
    const runChecks = (payload, checks2, ctx) => {
      if (payload.memo)
        return payload;
      let isAborted = aborted(payload);
      let asyncResult;
      for (const ch of checks2) {
        if (ch._zod.def.when) {
          if (explicitlyAborted(payload))
            continue;
          const shouldRun = ch._zod.def.when(payload);
          if (!shouldRun)
            continue;
        } else if (isAborted) {
          continue;
        }
        const currLen = payload.issues.length;
        const _ = ch._zod.check(payload);
        if (_ instanceof Promise && ctx?.async === false) {
          throw new $ZodAsyncError();
        }
        if (asyncResult || _ instanceof Promise) {
          asyncResult = (asyncResult ?? Promise.resolve()).then(async () => {
            await _;
            const nextLen = payload.issues.length;
            if (nextLen === currLen)
              return;
            attachSchema(payload.issues, currLen, inst);
            if (!isAborted)
              isAborted = aborted(payload, currLen);
          });
        } else {
          const nextLen = payload.issues.length;
          if (nextLen === currLen)
            continue;
          attachSchema(payload.issues, currLen, inst);
          if (!isAborted)
            isAborted = aborted(payload, currLen);
        }
      }
      if (asyncResult) {
        return asyncResult.then(() => {
          return payload;
        });
      }
      return payload;
    };
    const handleCanaryResult = (canary, payload, ctx) => {
      if (aborted(canary)) {
        canary.aborted = true;
        return canary;
      }
      const checkResult = runChecks(payload, checks, ctx);
      if (checkResult instanceof Promise) {
        if (ctx.async === false)
          throw new $ZodAsyncError();
        return checkResult.then((checkResult2) => inst._zod.parse(checkResult2, ctx));
      }
      return inst._zod.parse(checkResult, ctx);
    };
    inst._zod.run = (payload, ctx) => {
      if (ctx.skipChecks) {
        return inst._zod.parse(payload, ctx);
      }
      if (ctx.direction === "backward") {
        const canary = inst._zod.parse({ value: payload.value, issues: [] }, { ...ctx, skipChecks: true });
        if (canary instanceof Promise) {
          return canary.then((canary2) => {
            return handleCanaryResult(canary2, payload, ctx);
          });
        }
        return handleCanaryResult(canary, payload, ctx);
      }
      const result = inst._zod.parse(payload, ctx);
      if (result instanceof Promise) {
        if (ctx.async === false)
          throw new $ZodAsyncError();
        return result.then((result2) => runChecks(result2, checks, ctx));
      }
      return runChecks(result, checks, ctx);
    };
  }
}, {
  // Wrappers extend this by installing a richer factory over it; reading it eagerly would defeat the laziness.
  get "~standard"() {
    return hide(this, "~standard", standardProps(this));
  },
  set "~standard"(value) {
    own(this, "~standard", value);
  }
});
var toStandardResult = (r, ctx) => r.issues.length ? { issues: r.issues.map((iss) => finalizeIssue(iss, ctx, config())) } : { value: r.value };
async function validateAsync2(inst, value) {
  const ctx = { async: true };
  return toStandardResult(await inst._zod.run({ value, issues: [] }, ctx), ctx);
}
function standardProps(inst) {
  return {
    validate: (value) => {
      const ctx = { async: false };
      try {
        const r = inst._zod.run({ value, issues: [] }, ctx);
        if (!(r instanceof Promise))
          return toStandardResult(r, ctx);
      } catch (_) {
      }
      return validateAsync2(inst, value);
    },
    vendor: "zod",
    version: 1
  };
}
var $ZodString = /* @__PURE__ */ $constructor("$ZodString", (inst, def) => {
  $ZodType.init(inst, def);
  inst._zod.pattern = def.pattern ?? anyString;
  inst._zod.parse = (payload, _) => {
    if (def.coerce)
      try {
        payload.value = String(payload.value);
      } catch (_2) {
      }
    if (typeof payload.value === "string")
      return payload;
    payload.issues.push({
      expected: "string",
      code: "invalid_type",
      input: payload.value,
      inst
    });
    return payload;
  };
});
var $ZodStringFormat = /* @__PURE__ */ $constructor("$ZodStringFormat", (inst, def) => {
  $ZodCheckStringFormat.init(inst, def);
  $ZodString.init(inst, def);
});
var $ZodGUID = /* @__PURE__ */ $constructor("$ZodGUID", (inst, def) => {
  def.pattern ?? (def.pattern = guid);
  $ZodStringFormat.init(inst, def);
});
var $ZodUUID = /* @__PURE__ */ $constructor("$ZodUUID", (inst, def) => {
  if (def.version) {
    const versionMap = {
      v1: 1,
      v2: 2,
      v3: 3,
      v4: 4,
      v5: 5,
      v6: 6,
      v7: 7,
      v8: 8
    };
    const v = versionMap[def.version];
    if (v === void 0)
      throw new Error(`Invalid UUID version: "${def.version}"`);
    def.pattern ?? (def.pattern = uuid(v));
  } else
    def.pattern ?? (def.pattern = uuid());
  $ZodStringFormat.init(inst, def);
});
var $ZodEmail = /* @__PURE__ */ $constructor("$ZodEmail", (inst, def) => {
  def.pattern ?? (def.pattern = email);
  $ZodStringFormat.init(inst, def);
});
var URL_BAD_FORMAT = 1;
var URL_UNPARSEABLE = 2;
function canParseURL(input) {
  try {
    if (typeof URL !== "undefined" && typeof URL.canParse === "function")
      return URL.canParse(input);
    new URL(input);
    return true;
  } catch {
    return false;
  }
}
function validateURL(trimmed, def) {
  if (!("normalize" in def) && !("hostname" in def) && !("protocol" in def)) {
    return canParseURL(trimmed) || URL_UNPARSEABLE;
  }
  return parseURLObject(trimmed, def);
}
function parseURLObject(trimmed, def) {
  if (!def.normalize && def.protocol?.source === httpProtocol.source && !/^https?:\/\//i.test(trimmed)) {
    return URL_BAD_FORMAT;
  }
  try {
    if (typeof URL !== "undefined") {
      const URLStatic = URL;
      if (typeof URLStatic.parse === "function")
        return URLStatic.parse(trimmed) ?? URL_UNPARSEABLE;
    }
    return new URL(trimmed);
  } catch {
    return URL_UNPARSEABLE;
  }
}
var asciiTabOrNewline = /[\t\n\r]/g;
function stripTabAndNewline(value) {
  return value.replace(asciiTabOrNewline, "");
}
function urlHostnameOk(url2, hostname) {
  hostname.lastIndex = 0;
  return hostname.test(url2.hostname);
}
function urlProtocolOk(url2, protocol) {
  protocol.lastIndex = 0;
  return protocol.test(url2.protocol.endsWith(":") ? url2.protocol.slice(0, -1) : url2.protocol);
}
var $ZodURL = /* @__PURE__ */ $constructor("$ZodURL", (inst, def) => {
  $ZodStringFormat.init(inst, def);
  inst._zod.check = (payload) => {
    try {
      const trimmed = payload.value.trim();
      const url2 = validateURL(trimmed, def);
      if (url2 === URL_BAD_FORMAT) {
        payload.issues.push({
          code: "invalid_format",
          format: "url",
          note: "Invalid URL format",
          input: payload.value,
          inst,
          continue: !def.abort
        });
        return;
      }
      if (url2 === URL_UNPARSEABLE) {
        payload.issues.push({
          code: "invalid_format",
          format: "url",
          input: payload.value,
          inst,
          continue: !def.abort
        });
        return;
      }
      if (url2 === true) {
        payload.value = stripTabAndNewline(trimmed);
        return;
      }
      if (def.hostname && !urlHostnameOk(url2, def.hostname)) {
        payload.issues.push({
          code: "invalid_format",
          format: "url",
          note: "Invalid hostname",
          pattern: def.hostname.source,
          input: payload.value,
          inst,
          continue: !def.abort
        });
      }
      if (def.protocol && !urlProtocolOk(url2, def.protocol)) {
        payload.issues.push({
          code: "invalid_format",
          format: "url",
          note: "Invalid protocol",
          pattern: def.protocol.source,
          input: payload.value,
          inst,
          continue: !def.abort
        });
      }
      payload.value = def.normalize ? url2.href : stripTabAndNewline(trimmed);
      return;
    } catch (_) {
      payload.issues.push({
        code: "invalid_format",
        format: "url",
        input: payload.value,
        inst,
        continue: !def.abort
      });
    }
  };
});
var $ZodEmoji = /* @__PURE__ */ $constructor("$ZodEmoji", (inst, def) => {
  def.pattern ?? (def.pattern = emoji());
  $ZodStringFormat.init(inst, def);
});
var $ZodNanoID = /* @__PURE__ */ $constructor("$ZodNanoID", (inst, def) => {
  if (def.length !== void 0 && (!Number.isInteger(def.length) || def.length < 1))
    throw new Error(`Invalid nanoid length: ${def.length}`);
  def.pattern ?? (def.pattern = def.length === void 0 ? nanoid : nanoidOfLength(def.length));
  $ZodStringFormat.init(inst, def);
});
var $ZodCUID = /* @__PURE__ */ $constructor("$ZodCUID", (inst, def) => {
  def.pattern ?? (def.pattern = cuid);
  $ZodStringFormat.init(inst, def);
});
var $ZodCUID2 = /* @__PURE__ */ $constructor("$ZodCUID2", (inst, def) => {
  def.pattern ?? (def.pattern = cuid2);
  $ZodStringFormat.init(inst, def);
});
var $ZodULID = /* @__PURE__ */ $constructor("$ZodULID", (inst, def) => {
  def.pattern ?? (def.pattern = ulid);
  $ZodStringFormat.init(inst, def);
});
var $ZodXID = /* @__PURE__ */ $constructor("$ZodXID", (inst, def) => {
  def.pattern ?? (def.pattern = xid);
  $ZodStringFormat.init(inst, def);
});
var $ZodKSUID = /* @__PURE__ */ $constructor("$ZodKSUID", (inst, def) => {
  def.pattern ?? (def.pattern = ksuid);
  $ZodStringFormat.init(inst, def);
});
var $ZodISODateTime = /* @__PURE__ */ $constructor("$ZodISODateTime", (inst, def) => {
  def.pattern ?? (def.pattern = datetime(def));
  $ZodStringFormat.init(inst, def);
});
var $ZodISODate = /* @__PURE__ */ $constructor("$ZodISODate", (inst, def) => {
  def.pattern ?? (def.pattern = date);
  $ZodStringFormat.init(inst, def);
});
var $ZodISOTime = /* @__PURE__ */ $constructor("$ZodISOTime", (inst, def) => {
  def.pattern ?? (def.pattern = time(def));
  $ZodStringFormat.init(inst, def);
});
var $ZodISODuration = /* @__PURE__ */ $constructor("$ZodISODuration", (inst, def) => {
  def.pattern ?? (def.pattern = duration);
  $ZodStringFormat.init(inst, def);
});
var $ZodIPv4 = /* @__PURE__ */ $constructor("$ZodIPv4", (inst, def) => {
  def.pattern ?? (def.pattern = ipv4);
  $ZodStringFormat.init(inst, def);
});
var ipv6Alphabet = /^[0-9a-fA-F:.]+$/;
function isValidIPv6(value) {
  if (!ipv6Alphabet.test(value))
    return false;
  return canParseURL(`http://[${value}]`);
}
var $ZodIPv6 = /* @__PURE__ */ $constructor("$ZodIPv6", (inst, def) => {
  def.pattern ?? (def.pattern = ipv6);
  $ZodStringFormat.init(inst, def);
  inst._zod.check = (payload) => {
    if (!isValidIPv6(payload.value)) {
      payload.issues.push({
        code: "invalid_format",
        format: "ipv6",
        input: payload.value,
        inst,
        continue: !def.abort
      });
    }
  };
});
var $ZodCIDRv4 = /* @__PURE__ */ $constructor("$ZodCIDRv4", (inst, def) => {
  def.pattern ?? (def.pattern = cidrv4);
  $ZodStringFormat.init(inst, def);
});
function isValidCIDRv6(value) {
  const parts = value.split("/");
  if (parts.length !== 2)
    return false;
  const [address, prefix] = parts;
  if (!prefix)
    return false;
  const prefixNum = Number(prefix);
  if (`${prefixNum}` !== prefix)
    return false;
  if (prefixNum < 0 || prefixNum > 128)
    return false;
  return isValidIPv6(address);
}
var $ZodCIDRv6 = /* @__PURE__ */ $constructor("$ZodCIDRv6", (inst, def) => {
  def.pattern ?? (def.pattern = cidrv6);
  $ZodStringFormat.init(inst, def);
  inst._zod.check = (payload) => {
    if (!isValidCIDRv6(payload.value)) {
      payload.issues.push({
        code: "invalid_format",
        format: "cidrv6",
        input: payload.value,
        inst,
        continue: !def.abort
      });
    }
  };
});
function isValidBase64(data) {
  if (data === "")
    return true;
  if (/\s/.test(data))
    return false;
  if (data.length % 4 !== 0)
    return false;
  try {
    atob(data);
    return true;
  } catch {
    return false;
  }
}
var base64Charset = /^[0-9a-zA-Z+/]*={0,2}$/;
var $ZodBase64 = /* @__PURE__ */ $constructor("$ZodBase64", (inst, def) => {
  def.pattern ?? (def.pattern = base64Charset);
  $ZodStringFormat.init(inst, def);
  inst._zod.check = (payload) => {
    if (isValidBase64(payload.value))
      return;
    payload.issues.push({
      code: "invalid_format",
      format: "base64",
      input: payload.value,
      inst,
      continue: !def.abort
    });
  };
});
var base64urlCharset = /^[A-Za-z0-9_-]*$/;
function isValidBase64URL(data) {
  if (!base64urlCharset.test(data))
    return false;
  const base642 = data.replace(/[-_]/g, (c) => c === "-" ? "+" : "/");
  const padded = base642.padEnd(Math.ceil(base642.length / 4) * 4, "=");
  return isValidBase64(padded);
}
var $ZodBase64URL = /* @__PURE__ */ $constructor("$ZodBase64URL", (inst, def) => {
  def.pattern ?? (def.pattern = base64urlCharset);
  $ZodStringFormat.init(inst, def);
  inst._zod.check = (payload) => {
    if (isValidBase64URL(payload.value))
      return;
    payload.issues.push({
      code: "invalid_format",
      format: "base64url",
      input: payload.value,
      inst,
      continue: !def.abort
    });
  };
});
var $ZodE164 = /* @__PURE__ */ $constructor("$ZodE164", (inst, def) => {
  def.pattern ?? (def.pattern = e164);
  $ZodStringFormat.init(inst, def);
});
function isValidJWT(token, algorithm = null) {
  try {
    const tokensParts = token.split(".");
    if (tokensParts.length !== 3)
      return false;
    const [header] = tokensParts;
    if (!header)
      return false;
    const parsedHeader = JSON.parse(atob(header));
    if ("typ" in parsedHeader && parsedHeader?.typ !== "JWT")
      return false;
    if (!parsedHeader.alg)
      return false;
    if (algorithm && (!("alg" in parsedHeader) || parsedHeader.alg !== algorithm))
      return false;
    return true;
  } catch {
    return false;
  }
}
var $ZodJWT = /* @__PURE__ */ $constructor("$ZodJWT", (inst, def) => {
  $ZodStringFormat.init(inst, def);
  inst._zod.check = (payload) => {
    if (isValidJWT(payload.value, def.alg))
      return;
    payload.issues.push({
      code: "invalid_format",
      format: "jwt",
      input: payload.value,
      inst,
      continue: !def.abort
    });
  };
});
var $ZodNumber = /* @__PURE__ */ $constructor("$ZodNumber", (inst, def) => {
  $ZodType.init(inst, def);
  inst._zod.pattern = number;
  inst._zod.parse = (payload, _ctx) => {
    if (def.coerce)
      try {
        payload.value = Number(payload.value);
      } catch (_) {
      }
    const input = payload.value;
    if (typeof input === "number" && !Number.isNaN(input) && Number.isFinite(input)) {
      return payload;
    }
    const received = typeof input === "number" ? Number.isNaN(input) ? "NaN" : !Number.isFinite(input) ? String(input) : void 0 : void 0;
    payload.issues.push({
      expected: "number",
      code: "invalid_type",
      input,
      inst,
      ...received ? { received } : {}
    });
    return payload;
  };
});
var $ZodNumberFormat = /* @__PURE__ */ $constructor("$ZodNumberFormat", (inst, def) => {
  $ZodCheckNumberFormat.init(inst, def);
  $ZodNumber.init(inst, def);
});
var $ZodBoolean = /* @__PURE__ */ $constructor("$ZodBoolean", (inst, def) => {
  $ZodType.init(inst, def);
  inst._zod.pattern = boolean;
  inst._zod.parse = (payload, _ctx) => {
    if (def.coerce)
      try {
        payload.value = Boolean(payload.value);
      } catch (_) {
      }
    const input = payload.value;
    if (typeof input === "boolean")
      return payload;
    payload.issues.push({
      expected: "boolean",
      code: "invalid_type",
      input,
      inst
    });
    return payload;
  };
});
var $ZodNull = /* @__PURE__ */ $constructor("$ZodNull", (inst, def) => {
  $ZodType.init(inst, def);
  inst._zod.pattern = _null;
  inst._zod.values = /* @__PURE__ */ new Set([null]);
  inst._zod.parse = (payload, _ctx) => {
    const input = payload.value;
    if (input === null)
      return payload;
    payload.issues.push({
      expected: "null",
      code: "invalid_type",
      input,
      inst
    });
    return payload;
  };
});
var $ZodUnknown = /* @__PURE__ */ $constructor("$ZodUnknown", (inst, def) => {
  $ZodType.init(inst, def);
  inst._zod.parse = (payload) => payload;
});
var $ZodNever = /* @__PURE__ */ $constructor("$ZodNever", (inst, def) => {
  $ZodType.init(inst, def);
  inst._zod.parse = (payload, _ctx) => {
    payload.issues.push({
      expected: "never",
      code: "invalid_type",
      input: payload.value,
      inst
    });
    return payload;
  };
});
function capSize(inst, size) {
  const caps = sizeCaps(inst._zod.def.checks);
  if (!caps.length)
    return;
  const cap = Math.min(...caps.map((c) => c[0]));
  const parse2 = inst._zod.parse;
  inst._zod.parse = (payload, ctx) => {
    const n = size(payload.value);
    if (n > cap && !ctx?.skipChecks && ctx?.direction !== "backward") {
      for (const [max, ch] of sizeCaps(inst._zod.def.checks)) {
        if (n > max && ch._zod.def.when(payload)) {
          const start = payload.issues.length;
          ch._zod.check(payload);
          payload.issues[start].continue = false;
          attachSchema(payload.issues, start, inst);
          return payload;
        }
      }
    }
    return parse2(payload, ctx);
  };
}
var arraySize = (input) => Array.isArray(input) ? input.length : -1;
function handleArrayResult(result, final, index) {
  if (result.issues.length) {
    final.issues.push(...prefixIssues(index, result.issues));
  }
  final.value[index] = result.value;
}
var $ZodArray = /* @__PURE__ */ $constructor("$ZodArray", (inst, def) => {
  $ZodType.init(inst, def);
  const memo2 = globalConfig.memoizer;
  memo2?.attach(inst);
  inst._zod.parse = (payload, ctx) => {
    const input = payload.value;
    if (!Array.isArray(input)) {
      payload.issues.push({
        expected: "array",
        code: "invalid_type",
        input,
        inst
      });
      return payload;
    }
    payload.value = memo2 ? memo2.alloc(inst, payload, Array(input.length), ctx) : Array(input.length);
    const proms = [];
    const abortEarly = ctx?.abortEarly;
    for (let i = 0; i < input.length; i++) {
      const item = input[i];
      const result = def.element._zod.run({
        value: item,
        issues: []
      }, ctx);
      if (result instanceof Promise) {
        proms.push(result.then((result2) => handleArrayResult(result2, payload, i)));
      } else {
        handleArrayResult(result, payload, i);
        if (abortEarly && result.issues.length !== 0 && aborted(result))
          break;
      }
    }
    if (proms.length) {
      return Promise.all(proms).then(() => payload);
    }
    return payload;
  };
  capSize(inst, arraySize);
});
function handlePropertyResult(result, final, key, input, optin, optout) {
  const isPresent = key in input;
  const isOptionalOut = optout === "optional";
  if (!isPresent && isOptionalOut && optin === "optional") {
    return;
  }
  if (result.issues.length) {
    if (optin !== void 0 && isOptionalOut && !isPresent) {
      return;
    }
    final.issues.push(...prefixIssues(key, result.issues));
  }
  if (!isPresent && optin === void 0) {
    if (!result.issues.length) {
      final.issues.push({
        code: "invalid_type",
        expected: "nonoptional",
        input: void 0,
        path: [key]
      });
    }
    return;
  }
  if (result.value === void 0) {
    if (isPresent || optin === "defaulted" && !isOptionalOut) {
      final.value[key] = void 0;
    }
  } else {
    final.value[key] = result.value;
  }
}
var NO_SYMBOL_KEYS = [];
function normalizeDef(def) {
  const keys = Object.keys(def.shape);
  const ownSymbols = Object.getOwnPropertySymbols(def.shape);
  const symbolKeys = ownSymbols.length ? ownSymbols : NO_SYMBOL_KEYS;
  const allKeys = symbolKeys.length ? [...keys, ...symbolKeys] : keys;
  for (const k of allKeys) {
    if (!def.shape?.[k]?._zod?.traits?.has("$ZodType")) {
      throw new Error(`Invalid element at key "${String(k)}": expected a Zod schema`);
    }
  }
  const okeys = optionalKeys(def.shape);
  return {
    ...def,
    allKeys,
    symbolKeys,
    // string-only: handleCatchall matches it against `for...in`, which never yields a symbol
    keySet: new Set(keys),
    numKeys: keys.length,
    optionalKeys: new Set(okeys)
  };
}
function handleCatchall(proms, input, payload, ctx, def, inst, abortEarly) {
  const unrecognized = [];
  const keySet = def.keySet;
  const _catchall = def.catchall._zod;
  const t = _catchall.def.type;
  const optin = _catchall.optin;
  const optout = _catchall.optout;
  let seen = 0;
  for (const key in input) {
    if (abortEarly && payload.issues.length !== seen) {
      if (aborted(payload, seen))
        break;
      seen = payload.issues.length;
    }
    if (keySet.has(key))
      continue;
    if (key === "__proto__") {
      if (t === "never")
        unrecognized.push(key);
      continue;
    }
    if (t === "never") {
      unrecognized.push(key);
      continue;
    }
    const r = _catchall.run({ value: input[key], issues: [] }, ctx);
    if (r instanceof Promise) {
      proms.push(r.then((r2) => handlePropertyResult(r2, payload, key, input, optin, optout)));
    } else {
      handlePropertyResult(r, payload, key, input, optin, optout);
    }
  }
  if (unrecognized.length) {
    payload.issues.push({
      code: "unrecognized_keys",
      keys: unrecognized,
      input,
      inst,
      // Describes the shape of the input, not the validity of the parsed value, so it never aborts. The parse still fails; the schema's own checks just get to run first, and an enclosing intersection can reconcile the key against a sibling operand.
      continue: true
    });
  }
  if (!proms.length)
    return payload;
  return Promise.all(proms).then(() => {
    return payload;
  });
}
var $ZodObject = /* @__PURE__ */ $constructor("$ZodObject", (inst, def) => {
  $ZodType.init(inst, def);
  const desc = Object.getOwnPropertyDescriptor(def, "shape");
  const sh = desc?.get ? desc.get.raw : def.shape ?? {};
  if (sh) {
    const get = () => {
      const newSh = { ...sh };
      Object.defineProperty(def, "shape", { value: newSh });
      get.raw = newSh;
      return newSh;
    };
    get.raw = sh;
    Object.defineProperty(def, "shape", { get });
  }
  const _normalized = cached(() => normalizeDef(def));
  defineLazyInternal(inst, "propValues", (zod) => {
    const shape = zod.def.shape;
    const propValues = {};
    for (const key in shape) {
      const field = shape[key]._zod;
      if (field.values) {
        if (!Object.prototype.hasOwnProperty.call(propValues, key)) {
          assignProp(propValues, key, /* @__PURE__ */ new Set());
        }
        for (const v of field.values)
          propValues[key].add(v);
        if (field.optin !== void 0)
          propValues[key].add(void 0);
      }
    }
    return propValues;
  });
  const isObject2 = isObject;
  const catchall = def.catchall;
  let value;
  const memo2 = globalConfig.memoizer;
  memo2?.attach(inst);
  inst._zod.parse = (payload, ctx) => {
    value ?? (value = _normalized.value);
    const input = payload.value;
    if (!isObject2(input)) {
      payload.issues.push({
        expected: "object",
        code: "invalid_type",
        input,
        inst
      });
      return payload;
    }
    payload.value = memo2 ? memo2.alloc(inst, payload, {}, ctx) : {};
    const proms = [];
    const shape = value.shape;
    const abortEarly = ctx?.abortEarly;
    let seen = payload.issues.length;
    for (const key of value.allKeys) {
      if (abortEarly && payload.issues.length !== seen) {
        if (aborted(payload, seen))
          break;
        seen = payload.issues.length;
      }
      if (key === "__proto__")
        continue;
      const el = shape[key];
      const optin = el._zod.optin;
      const optout = el._zod.optout;
      const r = el._zod.run({ value: input[key], issues: [] }, ctx);
      if (r instanceof Promise) {
        proms.push(r.then((r2) => handlePropertyResult(r2, payload, key, input, optin, optout)));
      } else {
        handlePropertyResult(r, payload, key, input, optin, optout);
      }
    }
    if (!catchall) {
      return proms.length ? Promise.all(proms).then(() => payload) : payload;
    }
    return handleCatchall(proms, input, payload, ctx, _normalized.value, inst, abortEarly === true);
  };
});
var $ZodObjectJIT = /* @__PURE__ */ $constructor("$ZodObjectJIT", (inst, def) => {
  $ZodObject.init(inst, def);
  const superParse = inst._zod.parse;
  const _normalized = cached(() => normalizeDef(def));
  const memo2 = globalConfig.memoizer;
  const generateFastpass = (shape) => {
    const normalized = _normalized.value;
    const syms = normalized.symbolKeys;
    const doc = new Doc(["payload", "ctx"], { shape, inst, memo: memo2, syms });
    const parseStr = (k) => `shape[${k}]._zod.run({ value: input[${k}], issues: [] }, ctx)`;
    const prefixStr = (id, k) => `
          let ${id}_ab = false;
          for (let i = 0; i < ${id}.issues.length; i++) {
            const iss = ${id}.issues[i];
            iss.path = iss.path ? [${k}, ...iss.path] : [${k}];
            payload.issues.push(iss);
            if (iss.continue !== true) ${id}_ab = true;
          }
          if (${id}_ab && ctx && ctx.abortEarly) {
            payload.value = newResult;
            return payload;
          }`;
    doc.write(`const input = payload.value;`);
    const ids = /* @__PURE__ */ Object.create(null);
    let counter = 0;
    for (const key of normalized.allKeys) {
      ids[key] = `key_${counter++}`;
    }
    doc.write(memo2 ? `const newResult = memo.alloc(inst, payload, {}, ctx);` : `const newResult = {};`);
    for (const key of normalized.allKeys) {
      if (key === "__proto__")
        continue;
      const id = ids[key];
      const k = typeof key === "symbol" ? `syms[${syms.indexOf(key)}]` : esc(key);
      const isPresent = `${k} in input`;
      const schema = shape[key];
      const optin = schema?._zod?.optin;
      const isOptionalIn = optin !== void 0;
      const isOptionalOut = schema?._zod?.optout === "optional";
      doc.write(`const ${id} = ${parseStr(k)};`);
      if (isOptionalIn && isOptionalOut) {
        const assign = optin === "optional" ? `${id}_present` : `${id}.value !== undefined || ${id}_present`;
        doc.write(`
        const ${id}_present = ${isPresent};
        if (!${id}.issues.length || ${id}_present) {
          if (${id}.issues.length) {${prefixStr(id, k)}
          }

          if (${assign}) {
            newResult[${k}] = ${id}.value;
          }
        }

      `);
      } else if (!isOptionalIn) {
        doc.write(`
        const ${id}_present = ${isPresent};
        if (${id}.issues.length) {${prefixStr(id, k)}
        }
        if (!${id}_present && !${id}.issues.length) {
          payload.issues.push({
            code: "invalid_type",
            expected: "nonoptional",
            input: undefined,
            path: [${k}]
          });
          if (ctx && ctx.abortEarly) {
            payload.value = newResult;
            return payload;
          }
        }

        if (${id}_present) {
          newResult[${k}] = ${id}.value;
        }

      `);
      } else {
        doc.write(`
        if (${id}.issues.length) {${prefixStr(id, k)}
        }
      `);
        if (optin === "defaulted") {
          doc.write(`newResult[${k}] = ${id}.value;`);
        } else {
          doc.write(`
        if (${id}.value !== undefined || ${isPresent}) {
          newResult[${k}] = ${id}.value;
        }
      `);
        }
      }
    }
    doc.write(`payload.value = newResult;`);
    doc.write(`return payload;`);
    return doc.compile();
  };
  let fastpass;
  const isObject2 = isObject;
  const jit = !globalConfig.jitless;
  const allowsEval2 = allowsEval;
  const fastEnabled = jit && allowsEval2.value;
  const catchall = def.catchall;
  let value;
  inst._zod.parse = (payload, ctx) => {
    value ?? (value = _normalized.value);
    const input = payload.value;
    if (!isObject2(input)) {
      payload.issues.push({
        expected: "object",
        code: "invalid_type",
        input,
        inst
      });
      return payload;
    }
    if (jit && fastEnabled && ctx?.async === false && ctx.jitless !== true) {
      if (!fastpass)
        fastpass = generateFastpass(def.shape);
      payload = fastpass(payload, ctx);
      if (!catchall)
        return payload;
      return handleCatchall([], input, payload, ctx, value, inst, ctx?.abortEarly === true);
    }
    return superParse(payload, ctx);
  };
});
function handleUnionResults(results, final, inst, ctx) {
  for (const result of results) {
    if (result.issues.length === 0) {
      final.value = result.value;
      return final;
    }
  }
  const nonaborted = results.filter((r) => !aborted(r));
  if (nonaborted.length === 1) {
    final.value = nonaborted[0].value;
    return nonaborted[0];
  }
  final.issues.push({
    code: "invalid_union",
    input: final.value,
    inst,
    errors: results.map((result) => result.issues.map((iss) => finalizeIssue(iss, ctx, config())))
  });
  return final;
}
var $ZodUnion = /* @__PURE__ */ $constructor("$ZodUnion", (inst, def) => {
  $ZodType.init(inst, def);
  defineLazyInternal(inst, "optin", (zod) => zod.def.options.some((o) => o._zod.optin === "defaulted") ? "defaulted" : zod.def.options.some((o) => o._zod.optin !== void 0) ? "optional" : void 0);
  defineLazyInternal(inst, "optout", (zod) => zod.def.options.some((o) => o._zod.optout === "optional") ? "optional" : void 0);
  defineLazyInternal(inst, "values", (zod) => {
    if (zod.def.options.every((o) => o._zod.values)) {
      return new Set(zod.def.options.flatMap((option) => Array.from(option._zod.values)));
    }
    return void 0;
  });
  defineLazyInternal(inst, "pattern", (zod) => {
    if (zod.def.options.every((o) => o._zod.pattern)) {
      const patterns = zod.def.options.map((o) => o._zod.pattern);
      return new RegExp(`^(${patterns.map((p) => cleanRegex(p.source)).join("|")})$`);
    }
    return void 0;
  });
  const first = def.options.length === 1 ? def.options[0]._zod.run : null;
  inst._zod.parse = (payload, ctx) => {
    if (first) {
      return first(payload, ctx);
    }
    let async = false;
    const results = [];
    for (const option of def.options) {
      const result = option._zod.run({
        value: payload.value,
        issues: []
      }, ctx);
      if (result instanceof Promise) {
        results.push(result);
        async = true;
      } else {
        if (result.issues.length === 0)
          return result;
        results.push(result);
      }
    }
    if (!async)
      return handleUnionResults(results, payload, inst, ctx);
    return Promise.all(results).then((results2) => {
      return handleUnionResults(results2, payload, inst, ctx);
    });
  };
});
var $ZodIntersection = /* @__PURE__ */ $constructor("$ZodIntersection", (inst, def) => {
  $ZodType.init(inst, def);
  inst._zod.parse = (payload, ctx) => {
    const input = payload.value;
    const left = def.left._zod.run({ value: input, issues: [] }, ctx);
    const right = def.right._zod.run({ value: input, issues: [] }, ctx);
    const async = left instanceof Promise || right instanceof Promise;
    if (async) {
      return Promise.all([left, right]).then(([left2, right2]) => {
        return handleIntersectionResults(payload, left2, right2);
      });
    }
    return handleIntersectionResults(payload, left, right);
  };
});
function mergeValues(a, b) {
  if (a === b) {
    return { valid: true, data: a };
  }
  if (a instanceof Date && b instanceof Date && +a === +b) {
    return { valid: true, data: a };
  }
  if (isPlainObject(a) && isPlainObject(b)) {
    const bKeys = Object.keys(b);
    const sharedKeys = Object.keys(a).filter((key) => bKeys.indexOf(key) !== -1);
    const newObj = { ...a, ...b };
    if (Object.prototype.hasOwnProperty.call(newObj, "__proto__"))
      delete newObj.__proto__;
    for (const key of sharedKeys) {
      if (key === "__proto__")
        continue;
      const sharedValue = mergeValues(a[key], b[key]);
      if (!sharedValue.valid) {
        return {
          valid: false,
          mergeErrorPath: [key, ...sharedValue.mergeErrorPath]
        };
      }
      newObj[key] = sharedValue.data;
    }
    return { valid: true, data: newObj };
  }
  if (Array.isArray(a) && Array.isArray(b)) {
    if (a.length !== b.length) {
      return { valid: false, mergeErrorPath: [] };
    }
    const newArray = [];
    for (let index = 0; index < a.length; index++) {
      const itemA = a[index];
      const itemB = b[index];
      const sharedValue = mergeValues(itemA, itemB);
      if (!sharedValue.valid) {
        return {
          valid: false,
          mergeErrorPath: [index, ...sharedValue.mergeErrorPath]
        };
      }
      newArray.push(sharedValue.data);
    }
    return { valid: true, data: newArray };
  }
  return { valid: false, mergeErrorPath: [] };
}
function handleIntersectionResults(result, left, right) {
  const unrecKeys = /* @__PURE__ */ new Map();
  let unrecIssue;
  const keyIssues = /* @__PURE__ */ new Map();
  const collect = (iss, side) => {
    let keys;
    if (iss.code === "unrecognized_keys" && !iss.path?.length) {
      unrecIssue ?? (unrecIssue = iss);
      keys = iss.keys;
    } else if (iss.code === "invalid_key" && iss.origin === "record" && iss.path?.length === 1) {
      const k = String(iss.path[0]);
      if (!keyIssues.has(k))
        keyIssues.set(k, iss);
      keys = [k];
    } else {
      return false;
    }
    for (const k of keys) {
      if (!unrecKeys.has(k))
        unrecKeys.set(k, {});
      unrecKeys.get(k)[side] = true;
    }
    return true;
  };
  for (const iss of left.issues) {
    if (!collect(iss, "l"))
      result.issues.push(iss);
  }
  for (const iss of right.issues) {
    if (!collect(iss, "r"))
      result.issues.push(iss);
  }
  const bothKeys = [...unrecKeys].filter(([, f]) => f.l && f.r).map(([k]) => k);
  if (bothKeys.length) {
    const aggregated = unrecIssue ? bothKeys.filter((k) => unrecIssue.keys.includes(k)) : [];
    if (aggregated.length)
      result.issues.push({ ...unrecIssue, keys: aggregated });
    for (const k of bothKeys) {
      if (!aggregated.includes(k) && keyIssues.has(k))
        result.issues.push(keyIssues.get(k));
    }
  }
  const merged = mergeValues(left.value, right.value);
  if (!merged.valid) {
    if (aborted(result))
      return result;
    throw new Error(`Unmergable intersection. Error path: ${JSON.stringify(merged.mergeErrorPath)}`);
  }
  result.value = merged.data;
  return result;
}
var $ZodRecord = /* @__PURE__ */ $constructor("$ZodRecord", (inst, def) => {
  $ZodType.init(inst, def);
  const memo2 = globalConfig.memoizer;
  memo2?.attach(inst);
  inst._zod.parse = (payload, ctx) => {
    const input = payload.value;
    if (!isPlainObject(input)) {
      payload.issues.push({
        expected: "record",
        code: "invalid_type",
        input,
        inst
      });
      return payload;
    }
    const proms = [];
    const values = def.keyType._zod.values;
    if (values && !def.partial) {
      payload.value = memo2 ? memo2.alloc(inst, payload, {}, ctx) : {};
      const recordKeys = /* @__PURE__ */ new Set();
      for (const key of values) {
        if (typeof key === "string" || typeof key === "number" || typeof key === "symbol") {
          recordKeys.add(typeof key === "number" ? key.toString() : key);
          if (key === "__proto__")
            continue;
          const keyResult = def.keyType._zod.run({ value: key, issues: [] }, ctx);
          if (keyResult instanceof Promise) {
            throw new Error("Async schemas not supported in object keys currently");
          }
          if (keyResult.issues.length) {
            payload.issues.push({
              code: "invalid_key",
              origin: "record",
              issues: keyResult.issues.map((iss) => finalizeIssue(iss, ctx, config())),
              input: key,
              path: [key],
              inst
            });
            continue;
          }
          const outKey = keyResult.value;
          if (outKey === "__proto__")
            continue;
          const result = def.valueType._zod.run({ value: input[key], issues: [] }, ctx);
          if (result instanceof Promise) {
            proms.push(result.then((result2) => {
              if (result2.issues.length) {
                payload.issues.push(...prefixIssues(key, result2.issues));
              }
              payload.value[outKey] = result2.value;
            }));
          } else {
            if (result.issues.length) {
              payload.issues.push(...prefixIssues(key, result.issues));
            }
            payload.value[outKey] = result.value;
          }
        }
      }
      let unrecognized;
      for (const key in input) {
        if (!recordKeys.has(key)) {
          if (def.mode === "loose") {
            if (key === "__proto__")
              continue;
            payload.value[key] = input[key];
          } else {
            unrecognized = unrecognized ?? [];
            unrecognized.push(key);
          }
        }
      }
      if (unrecognized && unrecognized.length > 0) {
        payload.issues.push({
          code: "unrecognized_keys",
          input,
          inst,
          keys: unrecognized,
          continue: true
        });
      }
    } else {
      payload.value = memo2 ? memo2.alloc(inst, payload, {}, ctx) : {};
      let unrecognized;
      for (const key of Reflect.ownKeys(input)) {
        if (key === "__proto__")
          continue;
        if (!Object.prototype.propertyIsEnumerable.call(input, key))
          continue;
        let keyResult = def.keyType._zod.run({ value: key, issues: [] }, ctx);
        if (keyResult instanceof Promise) {
          throw new Error("Async schemas not supported in object keys currently");
        }
        const checkNumericKey = typeof key === "string" && number.test(key) && keyResult.issues.length;
        if (checkNumericKey) {
          const retryResult = def.keyType._zod.run({ value: Number(key), issues: [] }, ctx);
          if (retryResult instanceof Promise) {
            throw new Error("Async schemas not supported in object keys currently");
          }
          if (retryResult.issues.length === 0) {
            keyResult = retryResult;
          }
        }
        if (keyResult.issues.length) {
          if (def.mode === "loose") {
            payload.value[key] = input[key];
          } else if (values) {
            unrecognized = unrecognized ?? [];
            unrecognized.push(key);
          } else {
            payload.issues.push({
              code: "invalid_key",
              origin: "record",
              issues: keyResult.issues.map((iss) => finalizeIssue(iss, ctx, config())),
              input: key,
              path: [key],
              inst
            });
          }
          continue;
        }
        const outKey = keyResult.value;
        if (outKey === "__proto__")
          continue;
        const result = def.valueType._zod.run({ value: input[key], issues: [] }, ctx);
        if (result instanceof Promise) {
          proms.push(result.then((result2) => {
            if (result2.issues.length) {
              payload.issues.push(...prefixIssues(key, result2.issues));
            }
            payload.value[outKey] = result2.value;
          }));
        } else {
          if (result.issues.length) {
            payload.issues.push(...prefixIssues(key, result.issues));
          }
          payload.value[outKey] = result.value;
        }
      }
      if (unrecognized && unrecognized.length > 0) {
        payload.issues.push({
          code: "unrecognized_keys",
          input,
          inst,
          keys: unrecognized,
          continue: true
        });
      }
    }
    if (proms.length) {
      return Promise.all(proms).then(() => payload);
    }
    return payload;
  };
});
var $ZodEnum = /* @__PURE__ */ $constructor("$ZodEnum", (inst, def) => {
  $ZodType.init(inst, def);
  const values = getEnumValues(def.entries);
  const valuesSet = new Set(values);
  inst._zod.values = valuesSet;
  defineLazyInternal(inst, "pattern", (zod) => {
    const patternValues = getEnumValues(zod.def.entries).filter((k) => propertyKeyTypes.has(typeof k));
    return new RegExp(patternValues.length ? `^(${patternValues.map((o) => escapeRegex(o.toString())).join("|")})$` : "^[^\\s\\S]$");
  });
  inst._zod.parse = (payload, _ctx) => {
    const input = payload.value;
    if (valuesSet.has(input)) {
      return payload;
    }
    payload.issues.push({
      code: "invalid_value",
      values,
      input,
      inst
    });
    return payload;
  };
});
var $ZodLiteral = /* @__PURE__ */ $constructor("$ZodLiteral", (inst, def) => {
  $ZodType.init(inst, def);
  const values = new Set(def.values);
  inst._zod.values = values;
  defineLazyInternal(inst, "pattern", (zod) => {
    const vals = zod.def.values;
    return new RegExp(vals.length ? `^(${vals.map((o) => typeof o === "string" ? escapeRegex(o) : o ? escapeRegex(o.toString()) : String(o)).join("|")})$` : "^[^\\s\\S]$");
  });
  inst._zod.parse = (payload, _ctx) => {
    const input = payload.value;
    if (values.has(input)) {
      return payload;
    }
    payload.issues.push({
      code: "invalid_value",
      values: def.values,
      input,
      inst
    });
    return payload;
  };
});
var $ZodTransform = /* @__PURE__ */ $constructor("$ZodTransform", (inst, def) => {
  $ZodType.init(inst, def);
  inst._zod.optin = "optional";
  globalConfig.memoizer?.guard(inst);
  inst._zod.parse = (payload, ctx) => {
    if (ctx.direction === "backward") {
      throw new $ZodEncodeError(inst.constructor.name);
    }
    const _out = def.transform(payload.value, payload);
    if (ctx.async) {
      const output = _out instanceof Promise ? _out : Promise.resolve(_out);
      return output.then((output2) => {
        payload.value = output2;
        return payload;
      });
    }
    if (_out instanceof Promise) {
      throw new $ZodAsyncError();
    }
    payload.value = _out;
    return payload;
  };
});
function handleOptionalResult(payload, result) {
  payload.value = result.issues.length ? void 0 : result.value;
  return payload;
}
var $ZodOptional = /* @__PURE__ */ $constructor("$ZodOptional", (inst, def) => {
  $ZodType.init(inst, def);
  defineLazyInternal(inst, "optin", (zod) => zod.def.innerType._zod.optin === "defaulted" ? "defaulted" : "optional");
  inst._zod.optout = "optional";
  defineLazyInternal(inst, "values", (zod) => {
    const values = zod.def.innerType._zod.values;
    return values ? /* @__PURE__ */ new Set([...values, void 0]) : void 0;
  });
  defineLazyInternal(inst, "pattern", (zod) => {
    const pattern = zod.def.innerType._zod.pattern;
    return pattern ? new RegExp(`^(${cleanRegex(pattern.source)})?$`) : void 0;
  });
  inst._zod.parse = (payload, ctx) => {
    if (payload.value === void 0) {
      if (def.innerType._zod.optin !== "defaulted")
        return payload;
      const result = def.innerType._zod.run({ value: payload.value, issues: [] }, ctx);
      if (result instanceof Promise)
        return result.then((result2) => handleOptionalResult(payload, result2));
      return handleOptionalResult(payload, result);
    }
    return def.innerType._zod.run(payload, ctx);
  };
});
var $ZodExactOptional = /* @__PURE__ */ $constructor("$ZodExactOptional", (inst, def) => {
  $ZodOptional.init(inst, def);
  defineLazyInternal(inst, "values", (zod) => zod.def.innerType._zod.values);
  defineLazyInternal(inst, "pattern", (zod) => zod.def.innerType._zod.pattern);
  inst._zod.parse = (payload, ctx) => {
    return def.innerType._zod.run(payload, ctx);
  };
});
var $ZodNullable = /* @__PURE__ */ $constructor("$ZodNullable", (inst, def) => {
  $ZodType.init(inst, def);
  defineLazyInternal(inst, "optin", (zod) => zod.def.innerType._zod.optin);
  defineLazyInternal(inst, "optout", (zod) => zod.def.innerType._zod.optout);
  defineLazyInternal(inst, "pattern", (zod) => {
    const pattern = zod.def.innerType._zod.pattern;
    return pattern ? new RegExp(`^(${cleanRegex(pattern.source)}|null)$`) : void 0;
  });
  defineLazyInternal(inst, "values", (zod) => {
    return zod.def.innerType._zod.values ? /* @__PURE__ */ new Set([...zod.def.innerType._zod.values, null]) : void 0;
  });
  inst._zod.parse = (payload, ctx) => {
    if (payload.value === null)
      return payload;
    return def.innerType._zod.run(payload, ctx);
  };
});
var $ZodDefault = /* @__PURE__ */ $constructor("$ZodDefault", (inst, def) => {
  $ZodType.init(inst, def);
  inst._zod.optin = "defaulted";
  defineLazyInternal(inst, "values", (zod) => zod.def.innerType._zod.values);
  inst._zod.parse = (payload, ctx) => {
    if (ctx.direction === "backward") {
      return def.innerType._zod.run(payload, ctx);
    }
    if (payload.value === void 0) {
      payload.value = def.defaultValue;
      return payload;
    }
    const result = def.innerType._zod.run(payload, ctx);
    if (result instanceof Promise) {
      return result.then((result2) => handleDefaultResult(result2, def));
    }
    return handleDefaultResult(result, def);
  };
});
function handleDefaultResult(payload, def) {
  if (payload.value === void 0) {
    payload.value = def.defaultValue;
  }
  return payload;
}
var $ZodPrefault = /* @__PURE__ */ $constructor("$ZodPrefault", (inst, def) => {
  $ZodType.init(inst, def);
  inst._zod.optin = "defaulted";
  defineLazyInternal(inst, "values", (zod) => zod.def.innerType._zod.values);
  inst._zod.parse = (payload, ctx) => {
    if (ctx.direction === "backward") {
      return def.innerType._zod.run(payload, ctx);
    }
    if (payload.value === void 0) {
      payload.value = def.defaultValue;
    }
    return def.innerType._zod.run(payload, ctx);
  };
});
var $ZodNonOptional = /* @__PURE__ */ $constructor("$ZodNonOptional", (inst, def) => {
  $ZodType.init(inst, def);
  defineLazyInternal(inst, "values", (zod) => {
    const v = zod.def.innerType._zod.values;
    return v ? new Set([...v].filter((x) => x !== void 0)) : void 0;
  });
  inst._zod.parse = (payload, ctx) => {
    const result = def.innerType._zod.run(payload, ctx);
    if (result instanceof Promise) {
      return result.then((result2) => handleNonOptionalResult(result2, inst));
    }
    return handleNonOptionalResult(result, inst);
  };
});
function handleNonOptionalResult(payload, inst) {
  if (!payload.issues.length && payload.value === void 0) {
    payload.issues.push({
      code: "invalid_type",
      expected: "nonoptional",
      input: payload.value,
      inst
    });
  }
  return payload;
}
function handleCatchResult(payload, result, def, ctx) {
  if (!result.issues.length) {
    payload.value = result.value;
    if (result.memo)
      payload.memo = true;
    return payload;
  }
  payload.value = def.catchValue({
    ...result,
    value: payload.value,
    error: {
      issues: result.issues.map((iss) => finalizeIssue(iss, ctx, config()))
    },
    input: payload.value
  });
  return payload;
}
var $ZodCatch = /* @__PURE__ */ $constructor("$ZodCatch", (inst, def) => {
  $ZodType.init(inst, def);
  defineLazyInternal(inst, "optin", (zod) => zod.def.innerType._zod.optin === "defaulted" ? "defaulted" : "optional");
  defineLazyInternal(inst, "optout", (zod) => zod.def.innerType._zod.optout);
  defineLazyInternal(inst, "values", (zod) => zod.def.innerType._zod.values);
  inst._zod.parse = (payload, ctx) => {
    if (ctx.direction === "backward") {
      return def.innerType._zod.run(payload, ctx);
    }
    const result = def.innerType._zod.run({ value: payload.value, issues: [] }, ctx);
    if (result instanceof Promise) {
      return result.then((result2) => handleCatchResult(payload, result2, def, ctx));
    }
    return handleCatchResult(payload, result, def, ctx);
  };
});
var $ZodPipe = /* @__PURE__ */ $constructor("$ZodPipe", (inst, def) => {
  $ZodType.init(inst, def);
  defineLazyInternal(inst, "values", (zod) => zod.def.in._zod.values);
  defineLazyInternal(inst, "optin", (zod) => zod.def.in._zod.optin);
  defineLazyInternal(inst, "optout", (zod) => zod.def.out._zod.optout);
  defineLazyInternal(inst, "propValues", (zod) => zod.def.in._zod.propValues);
  inst._zod.parse = (payload, ctx) => {
    if (ctx.direction === "backward") {
      const right = def.out._zod.run(payload, ctx);
      if (right instanceof Promise) {
        return right.then((right2) => handlePipeResult(right2, def.in, ctx));
      }
      return handlePipeResult(right, def.in, ctx);
    }
    const left = def.in._zod.run(payload, ctx);
    if (left instanceof Promise) {
      return left.then((left2) => handlePipeResult(left2, def.out, ctx));
    }
    return handlePipeResult(left, def.out, ctx);
  };
});
function handlePipeResult(left, next, ctx) {
  if (left.issues.some((iss) => iss.code !== "unrecognized_keys")) {
    left.aborted = true;
    return left;
  }
  return next._zod.run({ value: left.value, issues: left.issues }, ctx);
}
var $ZodPreprocess = /* @__PURE__ */ $constructor("$ZodPreprocess", (inst, def) => {
  $ZodPipe.init(inst, def);
});
var $ZodReadonly = /* @__PURE__ */ $constructor("$ZodReadonly", (inst, def) => {
  $ZodType.init(inst, def);
  defineLazyInternal(inst, "propValues", (zod) => zod.def.innerType._zod.propValues);
  defineLazyInternal(inst, "values", (zod) => zod.def.innerType._zod.values);
  defineLazyInternal(inst, "optin", (zod) => zod.def.innerType?._zod?.optin);
  defineLazyInternal(inst, "optout", (zod) => zod.def.innerType?._zod?.optout);
  inst._zod.parse = (payload, ctx) => {
    if (ctx.direction === "backward") {
      return def.innerType._zod.run(payload, ctx);
    }
    const result = def.innerType._zod.run(payload, ctx);
    if (result instanceof Promise) {
      return result.then(handleReadonlyResult);
    }
    return handleReadonlyResult(result);
  };
});
function handleReadonlyResult(payload) {
  if (!payload.memo)
    payload.value = Object.freeze(payload.value);
  return payload;
}
var $ZodCustom = /* @__PURE__ */ $constructor("$ZodCustom", (inst, def) => {
  $ZodCheck.init(inst, def);
  $ZodType.init(inst, def);
  inst._zod.parse = (payload, _) => {
    return payload;
  };
  inst._zod.check = (payload) => {
    const input = payload.value;
    const r = def.fn(input);
    if (r instanceof Promise) {
      return r.then((r2) => handleRefineResult(r2, payload, input, inst));
    }
    handleRefineResult(r, payload, input, inst);
    return;
  };
});
function handleRefineResult(result, payload, input, inst) {
  if (!result) {
    const _iss = {
      code: "custom",
      input,
      inst,
      // incorporates params.error into issue reporting
      path: [...inst._zod.def.path ?? []],
      // incorporates params.error into issue reporting
      continue: !inst._zod.def.abort
      // params: inst._zod.def.params,
    };
    if (inst._zod.def.params)
      _iss.params = inst._zod.def.params;
    payload.issues.push(issue(_iss));
  }
}

// node_modules/.pnpm/zod@4.6.7/node_modules/zod/v4/core/memoizer.js
var $ZodCyclicError = class extends Error {
  constructor() {
    super(`Cannot parse a reference cycle that closes through a transform`);
    this.name = "ZodCyclicError";
  }
};
var STATE = "~memo";
var NO_ISSUES = [];
function isRef(value) {
  return value !== null && typeof value === "object";
}
function cloneIssues(issues) {
  return issues.map((iss) => iss.path ? { ...iss, path: iss.path.slice() } : { ...iss });
}
var recursive = /* @__PURE__ */ new WeakMap();
var NONE = 0;
var ASSUMED = 1;
var PROVEN = 2;
function isRecursive(inst, stack, resolve) {
  const cached2 = recursive.get(inst);
  if (cached2 !== void 0)
    return cached2 ? PROVEN : NONE;
  if (stack.has(inst))
    return PROVEN;
  stack.add(inst);
  let result = NONE;
  const check = (child) => {
    if (result !== PROVEN && child?._zod) {
      const answer = isRecursive(child, stack, resolve);
      if (answer > result)
        result = answer;
    }
  };
  const shape = (sh, spread) => {
    let answer = NONE;
    for (const key of Reflect.ownKeys(sh)) {
      const desc = Object.getOwnPropertyDescriptor(sh, key);
      if (spread && !desc.enumerable)
        continue;
      const child = desc.get ? ASSUMED : desc.value?._zod ? isRecursive(desc.value, stack, resolve) : NONE;
      if (child > answer)
        answer = child;
    }
    return answer;
  };
  const merge2 = (answer) => {
    if (answer > result)
      result = answer;
  };
  const def = inst._zod.def;
  const kind = def.type;
  switch (kind) {
    case "object": {
      const raw = rawShape(def);
      merge2(raw ? shape(raw, true) : ASSUMED);
      check(def.catchall);
      break;
    }
    case "array":
      check(def.element);
      break;
    case "tuple":
      for (const el of def.items)
        check(el);
      check(def.rest);
      break;
    case "record":
    case "map":
      check(def.keyType);
      check(def.valueType);
      break;
    case "set":
      check(def.valueType);
      break;
    case "union":
      for (const el of def.options)
        check(el);
      break;
    case "intersection":
      check(def.left);
      check(def.right);
      break;
    case "optional":
    case "nullable":
    case "default":
    case "prefault":
    case "catch":
    case "readonly":
    case "nonoptional":
    case "promise":
    case "success":
      check(def.innerType);
      break;
    case "pipe":
      check(def.in);
      check(def.out);
      break;
    case "function":
      check(def.input);
      check(def.output);
      break;
    // `$ZodLazy` caches its inner on the def, so a resolved edge is followed exactly
    case "lazy": {
      const inner = def._cachedInner ?? (resolve ? inst._zod.innerType : void 0);
      merge2(inner ? isRecursive(inner, stack, false) : ASSUMED);
      break;
    }
    // a leaf by choice: `parts` are regex fragments, not data positions
    case "template_literal":
    // leaves
    case "string":
    case "number":
    case "int":
    case "boolean":
    case "bigint":
    case "symbol":
    case "undefined":
    case "null":
    case "void":
    case "never":
    case "any":
    case "unknown":
    case "date":
    case "nan":
    case "enum":
    case "literal":
    case "file":
    case "transform":
    case "custom":
      break;
    default: {
      kind;
      for (const key in def) {
        const desc = Object.getOwnPropertyDescriptor(def, key);
        if (!desc || desc.get)
          continue;
        const value = desc.value;
        if (!value || typeof value !== "object")
          continue;
        if (value._zod)
          check(value);
        else if (Array.isArray(value))
          for (const el of value)
            check(el);
      }
    }
  }
  stack.delete(inst);
  return settle(inst, result);
}
function settle(inst, answer) {
  if (answer !== ASSUMED)
    recursive.set(inst, answer === PROVEN);
  return answer;
}
function bucketFor(state, inst) {
  let bucket = state.buckets.get(inst);
  if (!bucket) {
    bucket = /* @__PURE__ */ new WeakMap();
    state.buckets.set(inst, bucket);
  }
  return bucket;
}
var handoff;
var open = [];
var memo = {
  alloc(_inst, payload, empty) {
    const bucket = handoff;
    if (!bucket)
      return empty;
    handoff = void 0;
    const entry = { value: empty, issues: null };
    bucket.set(payload.value, entry);
    open.push(entry);
    return empty;
  },
  guard(inst) {
    var _a3;
    (_a3 = inst._zod).deferred ?? (_a3.deferred = []);
    inst._zod.deferred.push(() => {
      const base = inst._zod.parse;
      const wrapped = (payload, ctx) => {
        if (ctx.direction !== "backward" && isBackEdge(ctx, payload.value))
          throw new $ZodCyclicError();
        return base(payload, ctx);
      };
      inst._zod.parse = wrapped;
      if (inst._zod.run === base)
        inst._zod.run = wrapped;
    });
  },
  attach(inst) {
    var _a3;
    let isRecursiveInst;
    let rechecked = false;
    let lastCtx;
    let lastBucket;
    (_a3 = inst._zod).deferred ?? (_a3.deferred = []);
    inst._zod.deferred.push(() => {
      const base = inst._zod.parse;
      const wrapped = (payload, ctx) => {
        if (isRecursiveInst === void 0) {
          const walked = isRecursive(inst, /* @__PURE__ */ new Set(), false);
          if (walked === NONE) {
            inst._zod.parse = base;
            if (inst._zod.run === wrapped)
              inst._zod.run = base;
            return base(payload, ctx);
          }
          if (walked === PROVEN || rechecked)
            isRecursiveInst = true;
          else
            rechecked = true;
        }
        const input = payload.value;
        if (!isRef(input))
          return base(payload, ctx);
        let state = ctx[STATE];
        if (!state) {
          state = { buckets: /* @__PURE__ */ new WeakMap(), backEdges: void 0 };
          ctx[STATE] = state;
        }
        let bucket;
        if (lastCtx === ctx) {
          bucket = lastBucket;
        } else {
          bucket = bucketFor(state, inst);
          lastCtx = ctx;
          lastBucket = bucket;
        }
        const hit = bucket.get(input);
        if (hit) {
          payload.value = hit.value;
          if (hit.issues) {
            if (hit.issues.length)
              payload.issues.push(...cloneIssues(hit.issues));
          } else {
            payload.memo = true;
            state.backEdges ?? (state.backEdges = /* @__PURE__ */ new WeakSet());
            state.backEdges.add(hit.value);
          }
          return payload;
        }
        handoff = bucket;
        const depth = open.length;
        const result = base(payload, ctx);
        handoff = void 0;
        const entry = open.length > depth ? open.pop() : void 0;
        if (result instanceof Promise) {
          return result.then((r) => {
            if (entry)
              entry.issues = r.issues.length ? cloneIssues(r.issues) : NO_ISSUES;
            return r;
          });
        }
        if (entry)
          entry.issues = result.issues.length ? cloneIssues(result.issues) : NO_ISSUES;
        return result;
      };
      inst._zod.parse = wrapped;
      if (inst._zod.run === base)
        inst._zod.run = wrapped;
    });
  }
};
function memoizer() {
  return memo;
}
function isBackEdge(ctx, value) {
  const backEdges = ctx[STATE]?.backEdges;
  return backEdges !== void 0 && isRef(value) && backEdges.has(value);
}

// node_modules/.pnpm/zod@4.6.7/node_modules/zod/v4/locales/en.js
var error = () => {
  const Sizable = {
    string: { unit: "characters", verb: "to have" },
    file: { unit: "bytes", verb: "to have" },
    array: { unit: "items", verb: "to have" },
    set: { unit: "items", verb: "to have" },
    map: { unit: "entries", verb: "to have" }
  };
  function getSizing(origin) {
    return Sizable[origin] ?? null;
  }
  const FormatDictionary = {
    regex: "input",
    email: "email address",
    url: "URL",
    emoji: "emoji",
    uuid: "UUID",
    uuidv4: "UUIDv4",
    uuidv6: "UUIDv6",
    nanoid: "nanoid",
    guid: "GUID",
    cuid: "cuid",
    cuid2: "cuid2",
    ulid: "ULID",
    xid: "XID",
    ksuid: "KSUID",
    datetime: "ISO datetime",
    date: "ISO date",
    time: "ISO time",
    duration: "ISO duration",
    ipv4: "IPv4 address",
    ipv6: "IPv6 address",
    mac: "MAC address",
    cidrv4: "IPv4 range",
    cidrv6: "IPv6 range",
    base64: "base64-encoded string",
    base64url: "base64url-encoded string",
    json_string: "JSON string",
    e164: "E.164 number",
    currency_code: "currency code",
    credit_card: "credit card number",
    iban: "IBAN",
    jwt: "JWT",
    template_literal: "input"
  };
  const TypeDictionary = {
    // Compatibility: "nan" -> "NaN" for display
    nan: "NaN"
    // All other type names omitted - they fall back to raw values via ?? operator
  };
  function getTypeName(type, input) {
    if (type === "number" && typeof input === "number" && !Number.isFinite(input)) {
      return String(input);
    }
    return TypeDictionary[type] ?? type;
  }
  return (issue2) => {
    switch (issue2.code) {
      case "invalid_type": {
        const expected = getTypeName(issue2.expected);
        const receivedType = parsedType(issue2.input);
        const received = getTypeName(receivedType, issue2.input);
        return `Invalid input: expected ${expected}, received ${received}`;
      }
      case "invalid_value":
        if (issue2.values.length === 1)
          return `Invalid input: expected ${stringifyPrimitive(issue2.values[0])}`;
        return `Invalid option: expected one of ${joinValues(issue2.values, "|")}`;
      case "too_big": {
        const adj = issue2.exact ? "exactly " : issue2.inclusive ? "<=" : "<";
        const sizing = getSizing(issue2.origin);
        if (sizing)
          return `Too big: expected ${issue2.origin ?? "value"} to have ${adj}${issue2.maximum.toString()} ${sizing.unit ?? "elements"}`;
        return `Too big: expected ${issue2.origin ?? "value"} to be ${adj}${issue2.maximum.toString()}`;
      }
      case "too_small": {
        const adj = issue2.exact ? "exactly " : issue2.inclusive ? ">=" : ">";
        const sizing = getSizing(issue2.origin);
        if (sizing) {
          return `Too small: expected ${issue2.origin} to have ${adj}${issue2.minimum.toString()} ${sizing.unit}`;
        }
        return `Too small: expected ${issue2.origin} to be ${adj}${issue2.minimum.toString()}`;
      }
      case "invalid_format": {
        const _issue = issue2;
        if (_issue.format === "starts_with") {
          return `Invalid string: must start with "${_issue.prefix}"`;
        }
        if (_issue.format === "ends_with")
          return `Invalid string: must end with "${_issue.suffix}"`;
        if (_issue.format === "includes")
          return `Invalid string: must include "${_issue.includes}"`;
        if (_issue.format === "regex")
          return `Invalid string: must match pattern ${_issue.pattern}`;
        return `Invalid ${FormatDictionary[_issue.format] ?? issue2.format}`;
      }
      case "not_multiple_of":
        return `Invalid number: must be a multiple of ${issue2.divisor}`;
      case "unrecognized_keys":
        return `Unrecognized key${issue2.keys.length > 1 ? "s" : ""}: ${joinValues(issue2.keys, ", ")}`;
      case "invalid_key":
        return `Invalid key in ${issue2.origin}`;
      case "invalid_union":
        if (issue2.options && Array.isArray(issue2.options) && issue2.options.length > 0) {
          const opts = issue2.options.map((o) => `'${o}'`).join(" | ");
          return `Invalid discriminator value. Expected ${opts}`;
        }
        if (issue2.inclusive === false) {
          return "Invalid input: more than one option matched";
        }
        return "Invalid input";
      case "invalid_element":
        return `Invalid value in ${issue2.origin}`;
      default:
        return `Invalid input`;
    }
  };
};
function en_default() {
  return {
    localeError: error()
  };
}

// node_modules/.pnpm/zod@4.6.7/node_modules/zod/v4/core/registries.js
var _a2;
var $ZodRegistry = class {
  constructor() {
    this._map = /* @__PURE__ */ new WeakMap();
    this._idmap = /* @__PURE__ */ new Map();
  }
  add(schema, ..._meta) {
    const meta2 = _meta[0];
    this._map.set(schema, meta2);
    if (meta2 && typeof meta2 === "object" && "id" in meta2) {
      this._idmap.set(meta2.id, schema);
    }
    return this;
  }
  clear() {
    this._map = /* @__PURE__ */ new WeakMap();
    this._idmap = /* @__PURE__ */ new Map();
    return this;
  }
  remove(schema) {
    const meta2 = this._map.get(schema);
    if (meta2 && typeof meta2 === "object" && "id" in meta2) {
      this._idmap.delete(meta2.id);
    }
    this._map.delete(schema);
    return this;
  }
  get(schema) {
    const p = schema._zod.parent;
    if (p) {
      const pm = { ...this.get(p) ?? {} };
      delete pm.id;
      const f = { ...pm, ...this._map.get(schema) };
      return Object.keys(f).length ? f : void 0;
    }
    return this._map.get(schema);
  }
  has(schema) {
    return this._map.has(schema);
  }
};
function registry() {
  return new $ZodRegistry();
}
(_a2 = globalThis).__zod_globalRegistry ?? (_a2.__zod_globalRegistry = registry());
var globalRegistry = globalThis.__zod_globalRegistry;

// node_modules/.pnpm/zod@4.6.7/node_modules/zod/v4/core/api.js
function snapshotChecks(def) {
  if (def.checks)
    def.checks = [...def.checks];
  return def;
}
// @__NO_SIDE_EFFECTS__
function _string(Class2, params) {
  return new Class2(snapshotChecks({ type: "string", ...normalizeParams(params) }));
}
// @__NO_SIDE_EFFECTS__
function _email(Class2, params) {
  return new Class2({
    type: "string",
    format: "email",
    check: "string_format",
    abort: false,
    ...normalizeParams(params)
  });
}
// @__NO_SIDE_EFFECTS__
function _guid(Class2, params) {
  return new Class2({
    type: "string",
    format: "guid",
    check: "string_format",
    abort: false,
    ...normalizeParams(params)
  });
}
// @__NO_SIDE_EFFECTS__
function _uuid(Class2, params) {
  return new Class2({
    type: "string",
    format: "uuid",
    check: "string_format",
    abort: false,
    ...normalizeParams(params)
  });
}
// @__NO_SIDE_EFFECTS__
function _uuidv4(Class2, params) {
  return new Class2({
    type: "string",
    format: "uuid",
    check: "string_format",
    abort: false,
    version: "v4",
    ...normalizeParams(params)
  });
}
// @__NO_SIDE_EFFECTS__
function _uuidv6(Class2, params) {
  return new Class2({
    type: "string",
    format: "uuid",
    check: "string_format",
    abort: false,
    version: "v6",
    ...normalizeParams(params)
  });
}
// @__NO_SIDE_EFFECTS__
function _uuidv7(Class2, params) {
  return new Class2({
    type: "string",
    format: "uuid",
    check: "string_format",
    abort: false,
    version: "v7",
    ...normalizeParams(params)
  });
}
// @__NO_SIDE_EFFECTS__
function _url(Class2, params) {
  return new Class2({
    type: "string",
    format: "url",
    check: "string_format",
    abort: false,
    ...normalizeParams(params)
  });
}
// @__NO_SIDE_EFFECTS__
function _emoji2(Class2, params) {
  return new Class2({
    type: "string",
    format: "emoji",
    check: "string_format",
    abort: false,
    ...normalizeParams(params)
  });
}
// @__NO_SIDE_EFFECTS__
function _nanoid(Class2, params) {
  return new Class2({
    type: "string",
    format: "nanoid",
    check: "string_format",
    abort: false,
    ...normalizeParams(params)
  });
}
// @__NO_SIDE_EFFECTS__
function _cuid(Class2, params) {
  return new Class2({
    type: "string",
    format: "cuid",
    check: "string_format",
    abort: false,
    ...normalizeParams(params)
  });
}
// @__NO_SIDE_EFFECTS__
function _cuid2(Class2, params) {
  return new Class2({
    type: "string",
    format: "cuid2",
    check: "string_format",
    abort: false,
    ...normalizeParams(params)
  });
}
// @__NO_SIDE_EFFECTS__
function _ulid(Class2, params) {
  return new Class2({
    type: "string",
    format: "ulid",
    check: "string_format",
    abort: false,
    ...normalizeParams(params)
  });
}
// @__NO_SIDE_EFFECTS__
function _xid(Class2, params) {
  return new Class2({
    type: "string",
    format: "xid",
    check: "string_format",
    abort: false,
    ...normalizeParams(params)
  });
}
// @__NO_SIDE_EFFECTS__
function _ksuid(Class2, params) {
  return new Class2({
    type: "string",
    format: "ksuid",
    check: "string_format",
    abort: false,
    ...normalizeParams(params)
  });
}
// @__NO_SIDE_EFFECTS__
function _ipv4(Class2, params) {
  return new Class2({
    type: "string",
    format: "ipv4",
    check: "string_format",
    abort: false,
    ...normalizeParams(params)
  });
}
// @__NO_SIDE_EFFECTS__
function _ipv6(Class2, params) {
  return new Class2({
    type: "string",
    format: "ipv6",
    check: "string_format",
    abort: false,
    ...normalizeParams(params)
  });
}
// @__NO_SIDE_EFFECTS__
function _cidrv4(Class2, params) {
  return new Class2({
    type: "string",
    format: "cidrv4",
    check: "string_format",
    abort: false,
    ...normalizeParams(params)
  });
}
// @__NO_SIDE_EFFECTS__
function _cidrv6(Class2, params) {
  return new Class2({
    type: "string",
    format: "cidrv6",
    check: "string_format",
    abort: false,
    ...normalizeParams(params)
  });
}
// @__NO_SIDE_EFFECTS__
function _base64(Class2, params) {
  return new Class2({
    type: "string",
    format: "base64",
    check: "string_format",
    abort: false,
    ...normalizeParams(params)
  });
}
// @__NO_SIDE_EFFECTS__
function _base64url(Class2, params) {
  return new Class2({
    type: "string",
    format: "base64url",
    check: "string_format",
    abort: false,
    ...normalizeParams(params)
  });
}
// @__NO_SIDE_EFFECTS__
function _e164(Class2, params) {
  return new Class2({
    type: "string",
    format: "e164",
    check: "string_format",
    abort: false,
    ...normalizeParams(params)
  });
}
// @__NO_SIDE_EFFECTS__
function _jwt(Class2, params) {
  return new Class2({
    type: "string",
    format: "jwt",
    check: "string_format",
    abort: false,
    ...normalizeParams(params)
  });
}
// @__NO_SIDE_EFFECTS__
function _isoDateTime(Class2, params) {
  return new Class2({
    type: "string",
    format: "datetime",
    check: "string_format",
    offset: false,
    local: false,
    precision: null,
    ...normalizeParams(params)
  });
}
// @__NO_SIDE_EFFECTS__
function _isoDate(Class2, params) {
  return new Class2({
    type: "string",
    format: "date",
    check: "string_format",
    ...normalizeParams(params)
  });
}
// @__NO_SIDE_EFFECTS__
function _isoTime(Class2, params) {
  return new Class2({
    type: "string",
    format: "time",
    check: "string_format",
    precision: null,
    ...normalizeParams(params)
  });
}
// @__NO_SIDE_EFFECTS__
function _isoDuration(Class2, params) {
  return new Class2({
    type: "string",
    format: "duration",
    check: "string_format",
    ...normalizeParams(params)
  });
}
// @__NO_SIDE_EFFECTS__
function _number(Class2, params) {
  return new Class2(snapshotChecks({ type: "number", checks: [], ...normalizeParams(params) }));
}
// @__NO_SIDE_EFFECTS__
function _int(Class2, params) {
  return new Class2({
    type: "number",
    check: "number_format",
    abort: false,
    format: "safeint",
    ...normalizeParams(params)
  });
}
// @__NO_SIDE_EFFECTS__
function _boolean(Class2, params) {
  return new Class2({
    type: "boolean",
    ...normalizeParams(params)
  });
}
// @__NO_SIDE_EFFECTS__
function _null2(Class2, params) {
  return new Class2({
    type: "null",
    ...normalizeParams(params)
  });
}
// @__NO_SIDE_EFFECTS__
function _unknown(Class2) {
  return new Class2({
    type: "unknown"
  });
}
// @__NO_SIDE_EFFECTS__
function _never(Class2, params) {
  return new Class2({
    type: "never",
    ...normalizeParams(params)
  });
}
// @__NO_SIDE_EFFECTS__
function _lt(value, params) {
  return new $ZodCheckLessThan({
    check: "less_than",
    ...normalizeParams(params),
    value,
    inclusive: false
  });
}
// @__NO_SIDE_EFFECTS__
function _lte(value, params) {
  return new $ZodCheckLessThan({
    check: "less_than",
    ...normalizeParams(params),
    value,
    inclusive: true
  });
}
// @__NO_SIDE_EFFECTS__
function _gt(value, params) {
  return new $ZodCheckGreaterThan({
    check: "greater_than",
    ...normalizeParams(params),
    value,
    inclusive: false
  });
}
// @__NO_SIDE_EFFECTS__
function _gte(value, params) {
  return new $ZodCheckGreaterThan({
    check: "greater_than",
    ...normalizeParams(params),
    value,
    inclusive: true
  });
}
// @__NO_SIDE_EFFECTS__
function _multipleOf(value, params) {
  return new $ZodCheckMultipleOf({
    check: "multiple_of",
    ...normalizeParams(params),
    value
  });
}
// @__NO_SIDE_EFFECTS__
function _maxLength(maximum, params) {
  const ch = new $ZodCheckMaxLength({
    check: "max_length",
    ...normalizeParams(params),
    maximum
  });
  return ch;
}
// @__NO_SIDE_EFFECTS__
function _minLength(minimum, params) {
  return new $ZodCheckMinLength({
    check: "min_length",
    ...normalizeParams(params),
    minimum
  });
}
// @__NO_SIDE_EFFECTS__
function _length(length, params) {
  return new $ZodCheckLengthEquals({
    check: "length_equals",
    ...normalizeParams(params),
    length
  });
}
// @__NO_SIDE_EFFECTS__
function _regex(pattern, params) {
  return new $ZodCheckRegex({
    check: "string_format",
    format: "regex",
    ...normalizeParams(params),
    pattern
  });
}
// @__NO_SIDE_EFFECTS__
function _lowercase(params) {
  return new $ZodCheckLowerCase({
    check: "string_format",
    format: "lowercase",
    ...normalizeParams(params)
  });
}
// @__NO_SIDE_EFFECTS__
function _uppercase(params) {
  return new $ZodCheckUpperCase({
    check: "string_format",
    format: "uppercase",
    ...normalizeParams(params)
  });
}
// @__NO_SIDE_EFFECTS__
function _includes(includes, params) {
  return new $ZodCheckIncludes({
    check: "string_format",
    format: "includes",
    ...normalizeParams(params),
    includes
  });
}
// @__NO_SIDE_EFFECTS__
function _startsWith(prefix, params) {
  return new $ZodCheckStartsWith({
    check: "string_format",
    format: "starts_with",
    ...normalizeParams(params),
    prefix
  });
}
// @__NO_SIDE_EFFECTS__
function _endsWith(suffix, params) {
  return new $ZodCheckEndsWith({
    check: "string_format",
    format: "ends_with",
    ...normalizeParams(params),
    suffix
  });
}
// @__NO_SIDE_EFFECTS__
function _overwrite(tx) {
  return new $ZodCheckOverwrite({
    check: "overwrite",
    tx
  });
}
// @__NO_SIDE_EFFECTS__
function _normalize(form) {
  return /* @__PURE__ */ _overwrite((input) => input.normalize(form));
}
// @__NO_SIDE_EFFECTS__
function _trim() {
  return /* @__PURE__ */ _overwrite((input) => input.trim());
}
// @__NO_SIDE_EFFECTS__
function _toLowerCase() {
  return /* @__PURE__ */ _overwrite((input) => input.toLowerCase());
}
// @__NO_SIDE_EFFECTS__
function _toUpperCase() {
  return /* @__PURE__ */ _overwrite((input) => input.toUpperCase());
}
// @__NO_SIDE_EFFECTS__
function _slugify() {
  return /* @__PURE__ */ _overwrite((input) => slugify(input));
}
// @__NO_SIDE_EFFECTS__
function _array(Class2, element, params) {
  return new Class2({
    type: "array",
    element,
    // get element() {
    //   return element;
    // },
    ...normalizeParams(params)
  });
}
// @__NO_SIDE_EFFECTS__
function _refine(Class2, fn, _params) {
  const schema = new Class2({
    type: "custom",
    check: "custom",
    fn,
    ...normalizeParams(_params)
  });
  return schema;
}
// @__NO_SIDE_EFFECTS__
function _superRefine(fn, params) {
  const ch = /* @__PURE__ */ _check((payload) => {
    payload.addIssue = (issue2) => {
      if (typeof issue2 === "string") {
        payload.issues.push(issue(issue2, payload.value, ch._zod.def));
      } else {
        const _issue = issue2;
        if (_issue.fatal)
          _issue.continue = false;
        _issue.code ?? (_issue.code = "custom");
        if (!("input" in _issue))
          _issue.input = payload.value;
        _issue.inst ?? (_issue.inst = ch);
        _issue.continue ?? (_issue.continue = !ch._zod.def.abort);
        payload.issues.push(issue(_issue));
      }
    };
    return fn(payload.value, payload);
  }, params);
  return ch;
}
// @__NO_SIDE_EFFECTS__
function _check(fn, params) {
  const ch = new $ZodCheck({
    check: "custom",
    ...normalizeParams(params)
  });
  ch._zod.check = fn;
  return ch;
}

// node_modules/.pnpm/zod@4.6.7/node_modules/zod/v4/core/to-json-schema.js
function assignProps(target, ...sources2) {
  for (const source of sources2) {
    for (const key of Reflect.ownKeys(source)) {
      if (Object.prototype.propertyIsEnumerable.call(source, key)) {
        assignProp(target, key, source[key]);
      }
    }
  }
  return target;
}
function initializeContext(params) {
  let target = params?.target ?? "draft-2020-12";
  if (target === "draft-4")
    target = "draft-04";
  if (target === "draft-7")
    target = "draft-07";
  return {
    processors: params.processors ?? {},
    metadataRegistry: params?.metadata ?? globalRegistry,
    target,
    unrepresentable: params?.unrepresentable ?? "throw",
    override: params?.override ?? (() => {
    }),
    io: params?.io ?? "output",
    counter: 0,
    seen: /* @__PURE__ */ new Map(),
    sharedDefsExtractedFor: void 0,
    sharedEmitDoneFor: void 0,
    cycles: params?.cycles ?? "ref",
    reused: params?.reused ?? "inline",
    intersections: [],
    deferred: [],
    external: params?.external ?? void 0
  };
}
function handleUnrepresentable(schema, ctx, json, params, message) {
  const result = typeof ctx.unrepresentable === "function" ? ctx.unrepresentable({ zodSchema: schema, path: params.path, message }) : ctx.unrepresentable;
  if (result === "any")
    return false;
  if (result === void 0 || result === "throw")
    throw new Error(message);
  Object.assign(json, result);
  return true;
}
function processSchema(schema, ctx, _params = { path: [], schemaPath: [] }) {
  var _a3;
  const def = schema._zod.def;
  const seen = ctx.seen.get(schema);
  if (seen) {
    seen.count++;
    const isCycle = _params.schemaPath.includes(schema);
    if (isCycle) {
      seen.cycle = _params.path;
    }
    return seen.schema;
  }
  const result = { schema: {}, count: 1, cycle: void 0, path: _params.path };
  ctx.seen.set(schema, result);
  ctx.sharedDefsExtractedFor = void 0;
  ctx.sharedEmitDoneFor = void 0;
  const overrideSchema = schema._zod.toJSONSchema?.();
  if (overrideSchema) {
    result.schema = overrideSchema;
  } else {
    const params = {
      ..._params,
      schemaPath: [..._params.schemaPath, schema],
      path: _params.path
    };
    if (schema._zod.processJSONSchema) {
      schema._zod.processJSONSchema(ctx, result.schema, params);
    } else {
      const _json = result.schema;
      const processor = ctx.processors[def.type];
      if (!processor) {
        throw new Error(`[toJSONSchema]: Non-representable type encountered: ${def.type}`);
      }
      processor(schema, ctx, _json, params);
    }
    const parent = schema._zod.parent;
    if (parent) {
      if (!result.ref)
        result.ref = parent;
      processSchema(parent, ctx, params);
      ctx.seen.get(parent).isParent = true;
    }
  }
  const meta2 = ctx.metadataRegistry.get(schema);
  if (meta2)
    assignProps(result.schema, meta2);
  if (ctx.io === "input" && isTransforming(schema)) {
    delete result.schema.examples;
    delete result.schema.default;
  }
  if (ctx.io === "input" && "_prefault" in result.schema)
    (_a3 = result.schema).default ?? (_a3.default = result.schema._prefault);
  delete result.schema._prefault;
  const _result = ctx.seen.get(schema);
  return _result.schema;
}
function encodeJSONPointerSegment(segment) {
  return segment.replace(/~/g, "~0").replace(/\//g, "~1");
}
function extractDefs(ctx, schema) {
  const root = ctx.seen.get(schema);
  if (!root)
    throw new Error("Unprocessed schema. This is a bug in Zod.");
  if (ctx.external && ctx.sharedDefsExtractedFor === ctx.external)
    return;
  const idToSchema = /* @__PURE__ */ new Map();
  for (const entry of ctx.seen.entries()) {
    const id = ctx.metadataRegistry.get(entry[0])?.id;
    if (id) {
      const existing = idToSchema.get(id);
      if (existing && existing !== entry[0]) {
        throw new Error(`Duplicate schema id "${id}" detected during JSON Schema conversion. Two different schemas cannot share the same id when converted together.`);
      }
      idToSchema.set(id, entry[0]);
    }
  }
  const makeURI = (entry) => {
    const defsSegment = ctx.target === "draft-2020-12" ? "$defs" : "definitions";
    if (ctx.external) {
      const externalId = ctx.external.registry.get(entry[0])?.id;
      const uriGenerator = ctx.external.uri ?? ((id2) => id2);
      if (externalId) {
        return { ref: uriGenerator(externalId) };
      }
      const id = entry[1].defId ?? entry[1].schema.id ?? `schema${ctx.counter++}`;
      entry[1].defId = id;
      return { defId: id, ref: `${uriGenerator("__shared")}#/${defsSegment}/${encodeJSONPointerSegment(id)}` };
    }
    const uriPrefix = `#`;
    const defUriPrefix = `${uriPrefix}/${defsSegment}/`;
    if (entry[1] === root && !entry[1].schema.id) {
      return { ref: uriPrefix };
    }
    const defId = entry[1].schema.id ?? `__schema${ctx.counter++}`;
    return { defId, ref: defUriPrefix + encodeJSONPointerSegment(defId) };
  };
  const extractToDef = (entry) => {
    if (entry[1].schema.$ref) {
      return;
    }
    const seen = entry[1];
    const { ref, defId } = makeURI(entry);
    seen.def = { ...seen.schema };
    if (defId)
      seen.defId = defId;
    const schema2 = seen.schema;
    for (const key in schema2) {
      delete schema2[key];
    }
    schema2.$ref = ref;
  };
  if (ctx.cycles === "throw") {
    for (const entry of ctx.seen.entries()) {
      const seen = entry[1];
      if (seen.cycle) {
        throw new Error(`Cycle detected: #/${seen.cycle?.join("/")}/<root>

Set the \`cycles\` parameter to \`"ref"\` to resolve cyclical schemas with defs.`);
      }
    }
  }
  for (const entry of ctx.seen.entries()) {
    const seen = entry[1];
    if (schema === entry[0]) {
      extractToDef(entry);
      continue;
    }
    if (ctx.external) {
      const ext = ctx.external.registry.get(entry[0])?.id;
      if (schema !== entry[0] && ext) {
        extractToDef(entry);
        continue;
      }
    }
    const id = ctx.metadataRegistry.get(entry[0])?.id;
    if (id) {
      extractToDef(entry);
      continue;
    }
    if (seen.cycle) {
      extractToDef(entry);
      continue;
    }
    if (seen.count > 1) {
      if (ctx.reused === "ref") {
        extractToDef(entry);
      }
    }
  }
  if (ctx.external)
    ctx.sharedDefsExtractedFor = ctx.external;
}
function compactTypeUnion(schema) {
  const options = schema.anyOf;
  if (!Array.isArray(options) || options.length === 0 || schema.type !== void 0)
    return;
  const types = [];
  for (const option of options) {
    if (!option || typeof option !== "object")
      return;
    compactTypeUnion(option);
    const keys = Object.keys(option);
    if (keys.length !== 1 || keys[0] !== "type")
      return;
    const type = option.type;
    for (const member of Array.isArray(type) ? type : [type]) {
      if (typeof member !== "string")
        return;
      if (!types.includes(member))
        types.push(member);
    }
  }
  delete schema.anyOf;
  schema.type = types.length === 1 ? types[0] : types;
}
var FOLDABLE_KEYS = /* @__PURE__ */ new Set(["type", "properties", "required", "additionalProperties"]);
var UNION_KEYS = ["oneOf", "anyOf"];
function undeclaredConstraint(member) {
  const extra = member.additionalProperties;
  if (extra === void 0 || extra === false || typeof extra !== "object" || extra === null)
    return null;
  return Object.keys(extra).length ? extra : null;
}
function foldObjects(members2) {
  const objects = [];
  for (const member of members2) {
    if (typeof member !== "object" || member.type !== "object")
      return null;
    for (const key in member) {
      if (!FOLDABLE_KEYS.has(key))
        return null;
    }
    objects.push(member);
  }
  const properties = {};
  const required2 = /* @__PURE__ */ new Set();
  for (const object2 of objects) {
    for (const key in object2.properties) {
      if (Object.prototype.hasOwnProperty.call(properties, key))
        continue;
      const parts = [];
      for (const other of objects) {
        const part = other.properties?.[key] ?? undeclaredConstraint(other);
        if (part === null || part === void 0)
          continue;
        if (!parts.some((seen) => JSON.stringify(seen) === JSON.stringify(part)))
          parts.push(part);
      }
      const merged = parts.length === 1 ? parts[0] : foldObjects(parts) ?? { allOf: parts };
      assignProp(properties, key, merged);
    }
    for (const key of object2.required ?? [])
      required2.add(key);
  }
  const folded = { type: "object", properties };
  if (required2.size)
    folded.required = [...required2];
  if (objects.every((object2) => object2.additionalProperties === false)) {
    folded.additionalProperties = false;
  } else {
    const constraints = [];
    for (const object2 of objects) {
      const constraint = undeclaredConstraint(object2);
      if (constraint && !constraints.some((seen) => JSON.stringify(seen) === JSON.stringify(constraint)))
        constraints.push(constraint);
    }
    if (constraints.length === 1)
      folded.additionalProperties = constraints[0];
    else if (constraints.length > 1)
      folded.additionalProperties = { allOf: constraints };
  }
  return folded;
}
function foldIntersection(json) {
  const allOf = json.allOf;
  if (!Array.isArray(allOf) || allOf.length < 2)
    return;
  for (const key of FOLDABLE_KEYS)
    if (key in json)
      return;
  const unions = allOf.filter((m) => UNION_KEYS.some((k) => Array.isArray(m[k])));
  let folded = null;
  if (!unions.length) {
    folded = foldObjects(allOf);
  } else {
    const union2 = unions[0];
    const keyword = UNION_KEYS.find((k) => Array.isArray(union2[k]));
    if (Object.keys(union2).length !== 1)
      return;
    const rest = allOf.filter((m) => m !== union2);
    const branches = union2[keyword].map((branch) => foldObjects([...rest, branch]));
    if (branches.some((b) => !b))
      return;
    folded = { [keyword]: branches };
  }
  if (!folded)
    return;
  delete json.allOf;
  assignProps(json, folded);
}
function finalize(ctx, schema) {
  const root = ctx.seen.get(schema);
  if (!root)
    throw new Error("Unprocessed schema. This is a bug in Zod.");
  const flattenRef = (zodSchema) => {
    const seen = ctx.seen.get(zodSchema);
    if (seen.ref === null)
      return;
    const schema2 = seen.def ?? seen.schema;
    const _cached = { ...schema2 };
    const ref = seen.ref;
    seen.ref = null;
    if (ref) {
      flattenRef(ref);
      const refSeen = ctx.seen.get(ref);
      const refSchema = refSeen.schema;
      if (refSchema.$ref && (ctx.target === "draft-07" || ctx.target === "draft-04" || ctx.target === "openapi-3.0")) {
        schema2.allOf = schema2.allOf ?? [];
        schema2.allOf.push(refSchema);
      } else {
        assignProps(schema2, refSchema);
      }
      assignProps(schema2, _cached);
      const isParentRef = zodSchema._zod.parent === ref;
      if (isParentRef) {
        for (const key in schema2) {
          if (key === "$ref" || key === "allOf")
            continue;
          if (!(key in _cached)) {
            delete schema2[key];
          }
        }
      }
      if (refSchema.$ref && refSeen.def) {
        for (const key in schema2) {
          if (key === "$ref" || key === "allOf")
            continue;
          if (key in refSeen.def && JSON.stringify(schema2[key]) === JSON.stringify(refSeen.def[key])) {
            delete schema2[key];
          }
        }
      }
    }
    const parent = zodSchema._zod.parent;
    if (parent && parent !== ref) {
      flattenRef(parent);
      const parentSeen = ctx.seen.get(parent);
      if (parentSeen?.schema.$ref) {
        schema2.$ref = parentSeen.schema.$ref;
        if (parentSeen.def) {
          for (const key in schema2) {
            if (key === "$ref" || key === "allOf")
              continue;
            if (key in parentSeen.def && JSON.stringify(schema2[key]) === JSON.stringify(parentSeen.def[key])) {
              delete schema2[key];
            }
          }
        }
      }
    }
    ctx.override({
      zodSchema,
      jsonSchema: schema2,
      path: seen.path ?? []
    });
  };
  if (!ctx.external || ctx.sharedEmitDoneFor !== ctx.external) {
    for (const entry of [...ctx.seen.entries()].reverse()) {
      flattenRef(entry[0]);
    }
    if (ctx.target !== "openapi-3.0") {
      for (const entry of ctx.seen.entries()) {
        compactTypeUnion(entry[1].def ?? entry[1].schema);
      }
    }
    for (const rewrite of ctx.deferred)
      rewrite();
    if (ctx.intersections.length) {
      const carriers = /* @__PURE__ */ new Map();
      for (const seen of ctx.seen.values()) {
        for (const json of [seen.schema, seen.def]) {
          const allOf = json?.allOf;
          if (!Array.isArray(allOf))
            continue;
          const existing = carriers.get(allOf);
          if (existing)
            existing.push(json);
          else
            carriers.set(allOf, [json]);
        }
      }
      for (const allOf of ctx.intersections) {
        for (const json of carriers.get(allOf) ?? [])
          foldIntersection(json);
      }
    }
  }
  const result = {};
  if (ctx.target === "draft-2020-12") {
    result.$schema = "https://json-schema.org/draft/2020-12/schema";
  } else if (ctx.target === "draft-07") {
    result.$schema = "http://json-schema.org/draft-07/schema#";
  } else if (ctx.target === "draft-04") {
    result.$schema = "http://json-schema.org/draft-04/schema#";
  } else if (ctx.target === "openapi-3.0") {
  } else {
  }
  if (ctx.external?.uri) {
    const id = ctx.external.registry.get(schema)?.id;
    if (!id)
      throw new Error("Schema is missing an `id` property");
    result.$id = ctx.external.uri(id);
  }
  assignProps(result, root.defId ? root.schema : root.def ?? root.schema);
  const rootMetaId = ctx.metadataRegistry.get(schema)?.id;
  if (rootMetaId !== void 0 && result.id === rootMetaId)
    delete result.id;
  const defs = ctx.external?.defs ?? {};
  if (!ctx.external || ctx.sharedEmitDoneFor !== ctx.external) {
    for (const entry of ctx.seen.entries()) {
      const seen = entry[1];
      if (seen.def && seen.defId) {
        if (seen.def.id === seen.defId)
          delete seen.def.id;
        assignProp(defs, seen.defId, seen.def);
      }
    }
  }
  if (ctx.external)
    ctx.sharedEmitDoneFor = ctx.external;
  if (ctx.external) {
  } else {
    if (Object.keys(defs).length > 0) {
      if (ctx.target === "draft-2020-12") {
        result.$defs = defs;
      } else {
        result.definitions = defs;
      }
    }
  }
  try {
    const finalized = JSON.parse(JSON.stringify(result));
    Object.defineProperty(finalized, "~standard", {
      value: {
        ...schema["~standard"],
        jsonSchema: {
          input: createStandardJSONSchemaMethod(schema, "input", ctx.processors),
          output: createStandardJSONSchemaMethod(schema, "output", ctx.processors)
        }
      },
      enumerable: false,
      writable: false
    });
    return finalized;
  } catch (_err) {
    throw new Error("Error converting schema to JSON.");
  }
}
function isTransforming(_schema, _ctx) {
  const ctx = _ctx ?? { seen: /* @__PURE__ */ new Set() };
  if (ctx.seen.has(_schema))
    return false;
  ctx.seen.add(_schema);
  const def = _schema._zod.def;
  if (def.type === "transform")
    return true;
  if (def.type === "array")
    return isTransforming(def.element, ctx);
  if (def.type === "set")
    return isTransforming(def.valueType, ctx);
  if (def.type === "lazy")
    return isTransforming(def.getter(), ctx);
  if (def.type === "promise" || def.type === "optional" || def.type === "nonoptional" || def.type === "nullable" || def.type === "readonly" || def.type === "default" || def.type === "prefault" || def.type === "catch") {
    return isTransforming(def.innerType, ctx);
  }
  if (def.type === "intersection") {
    return isTransforming(def.left, ctx) || isTransforming(def.right, ctx);
  }
  if (def.type === "record" || def.type === "map") {
    return isTransforming(def.keyType, ctx) || isTransforming(def.valueType, ctx);
  }
  if (def.type === "pipe") {
    if (_schema._zod.traits.has("$ZodCodec"))
      return true;
    return isTransforming(def.in, ctx) || isTransforming(def.out, ctx);
  }
  if (def.type === "object") {
    for (const key in def.shape) {
      if (isTransforming(def.shape[key], ctx))
        return true;
    }
    return false;
  }
  if (def.type === "union") {
    for (const option of def.options) {
      if (isTransforming(option, ctx))
        return true;
    }
    return false;
  }
  if (def.type === "tuple") {
    for (const item of def.items) {
      if (isTransforming(item, ctx))
        return true;
    }
    if (def.rest && isTransforming(def.rest, ctx))
      return true;
    return false;
  }
  return false;
}
var createToJSONSchemaMethod = (schema, processors = {}) => (params) => {
  const ctx = initializeContext({ ...params, processors });
  processSchema(schema, ctx);
  extractDefs(ctx, schema);
  return finalize(ctx, schema);
};
var createStandardJSONSchemaMethod = (schema, io, processors = {}) => (params) => {
  const { libraryOptions, target } = params ?? {};
  const ctx = initializeContext({ ...libraryOptions ?? {}, target, io, processors });
  processSchema(schema, ctx);
  extractDefs(ctx, schema);
  return finalize(ctx, schema);
};

// node_modules/.pnpm/zod@4.6.7/node_modules/zod/v4/core/json-schema-processors.js
var narrowMin = (agg, key, value) => {
  if (agg[key] === void 0 || value > agg[key])
    agg[key] = value;
};
var narrowMax = (agg, key, value) => {
  if (agg[key] === void 0 || value < agg[key])
    agg[key] = value;
};
var narrowBoth = (agg, value) => {
  narrowMin(agg, "minimum", value);
  narrowMax(agg, "maximum", value);
};
var addDivisor = (agg, value) => {
  agg.multipleOf ?? (agg.multipleOf = []);
  if (!agg.multipleOf.includes(value))
    agg.multipleOf.push(value);
};
var addPattern = (agg, pattern) => {
  agg.patterns ?? (agg.patterns = /* @__PURE__ */ new Set());
  agg.patterns.add(pattern);
};
var intersectMime = (agg, mime) => {
  agg.mime = agg.mime ? agg.mime.filter((m) => mime.includes(m)) : [...mime];
};
var setFormat = (agg, format) => {
  agg.format = format;
  if (format.includes("int"))
    agg.isInt = true;
};
var minContributor = (agg, def) => narrowMin(agg, "minimum", def.minimum);
var maxContributor = (agg, def) => narrowMax(agg, "maximum", def.maximum);
var formatContributor = (ranges) => (agg, def) => {
  setFormat(agg, def.format);
  const [minimum, maximum] = ranges[def.format];
  narrowMin(agg, "minimum", minimum);
  narrowMax(agg, "maximum", maximum);
};
var contributors = {
  greater_than: (agg, def) => narrowMin(agg, def.inclusive ? "minimum" : "exclusiveMinimum", def.value),
  less_than: (agg, def) => narrowMax(agg, def.inclusive ? "maximum" : "exclusiveMaximum", def.value),
  multiple_of: (agg, def) => addDivisor(agg, def.value),
  number_format: formatContributor(NUMBER_FORMAT_RANGES),
  bigint_format: formatContributor(BIGINT_FORMAT_RANGES),
  min_length: minContributor,
  max_length: maxContributor,
  length_equals: (agg, def) => narrowBoth(agg, def.length),
  min_size: minContributor,
  max_size: maxContributor,
  size_equals: (agg, def) => narrowBoth(agg, def.size),
  string_format: (agg, def) => {
    setFormat(agg, def.format);
    if (def.pattern)
      addPattern(agg, def.pattern);
    if (def.format === "base64" || def.format === "base64url")
      agg.contentEncoding = def.format;
    if (def.local || def.precision === -1)
      agg.laxFormat = true;
  },
  mime_type: (agg, def) => intersectMime(agg, def.mime)
};
function aggregateChecks(schema) {
  const agg = {};
  const def = schema._zod.def;
  const list = schema._zod.traits.has("$ZodCheck") ? [schema, ...def.checks ?? []] : def.checks ?? [];
  for (const ch of list)
    contributors[ch._zod.def.check]?.(agg, ch._zod.def);
  const bag = schema._zod.bag;
  if (bag.minimum !== void 0)
    narrowMin(agg, "minimum", bag.minimum);
  if (bag.exclusiveMinimum !== void 0)
    narrowMin(agg, "exclusiveMinimum", bag.exclusiveMinimum);
  if (bag.maximum !== void 0)
    narrowMax(agg, "maximum", bag.maximum);
  if (bag.exclusiveMaximum !== void 0)
    narrowMax(agg, "exclusiveMaximum", bag.exclusiveMaximum);
  if (bag.multipleOf !== void 0)
    addDivisor(agg, bag.multipleOf);
  if (bag.format !== void 0) {
    agg.format ?? (agg.format = bag.format);
    if (bag.format.includes("int"))
      agg.isInt = true;
  }
  if (bag.mime)
    intersectMime(agg, bag.mime);
  for (const pattern of bag.patterns ?? [])
    addPattern(agg, pattern);
  return agg;
}
var formatMap = {
  guid: "uuid",
  url: "uri",
  datetime: "date-time",
  json_string: "json-string",
  regex: ""
  // do not set
};
var exactPatterns = /* @__PURE__ */ new Map([
  [base64Charset, base64],
  [base64urlCharset, base64url]
]);
var exactPattern = (p) => exactPatterns.get(p) ?? p;
var stringProcessor = (schema, ctx, _json, _params) => {
  const json = _json;
  json.type = "string";
  const { minimum, maximum, format, patterns, contentEncoding, laxFormat } = aggregateChecks(schema);
  if (typeof minimum === "number")
    json.minLength = minimum;
  if (typeof maximum === "number")
    json.maxLength = maximum;
  if (format) {
    json.format = formatMap[format] ?? format;
    if (json.format === "")
      delete json.format;
    if (format === "time" || laxFormat) {
      delete json.format;
    }
  }
  if (contentEncoding)
    json.contentEncoding = contentEncoding;
  if (patterns && patterns.size > 0) {
    const patternList = [...patterns].map(exactPattern);
    if (patternList.length === 1)
      json.pattern = patternList[0].source;
    else if (patternList.length > 1) {
      json.allOf = [
        ...patternList.map((regex) => ({
          ...ctx.target === "draft-07" || ctx.target === "draft-04" || ctx.target === "openapi-3.0" ? { type: "string" } : {},
          pattern: regex.source
        }))
      ];
    }
  }
};
var numberProcessor = (schema, ctx, _json, params) => {
  const json = _json;
  const { minimum, maximum, multipleOf, exclusiveMaximum, exclusiveMinimum, isInt } = aggregateChecks(schema);
  json.type = isInt ? "integer" : "number";
  const exMin = typeof exclusiveMinimum === "number" && exclusiveMinimum >= (minimum ?? Number.NEGATIVE_INFINITY);
  const exMax = typeof exclusiveMaximum === "number" && exclusiveMaximum <= (maximum ?? Number.POSITIVE_INFINITY);
  const legacy = ctx.target === "draft-04" || ctx.target === "openapi-3.0";
  if (exMin) {
    if (legacy) {
      json.minimum = exclusiveMinimum;
      json.exclusiveMinimum = true;
    } else {
      json.exclusiveMinimum = exclusiveMinimum;
    }
  } else if (typeof minimum === "number") {
    json.minimum = minimum;
  }
  if (exMax) {
    if (legacy) {
      json.maximum = exclusiveMaximum;
      json.exclusiveMaximum = true;
    } else {
      json.exclusiveMaximum = exclusiveMaximum;
    }
  } else if (typeof maximum === "number") {
    json.maximum = maximum;
  }
  if (multipleOf) {
    const divisors = /* @__PURE__ */ new Set();
    for (const divisor of multipleOf) {
      if (Number.isFinite(divisor) && divisor !== 0)
        divisors.add(Math.abs(divisor));
      else
        handleUnrepresentable(schema, ctx, json, params, `A multipleOf divisor of ${divisor} cannot be represented in JSON Schema`);
    }
    const [first, ...rest] = divisors;
    if (first !== void 0)
      json.multipleOf = first;
    if (rest.length)
      json.allOf = [...json.allOf ?? [], ...rest.map((m) => ({ multipleOf: m }))];
  }
};
var booleanProcessor = (_schema, _ctx, json, _params) => {
  json.type = "boolean";
};
var nullProcessor = (_schema, ctx, json, _params) => {
  if (ctx.target === "openapi-3.0") {
    json.type = "string";
    json.nullable = true;
    json.enum = [null];
  } else {
    json.type = "null";
  }
};
var neverProcessor = (_schema, _ctx, json, _params) => {
  json.not = {};
};
var unknownProcessor = (_schema, _ctx, _json, _params) => {
};
var enumProcessor = (schema, _ctx, json, _params) => {
  const def = schema._zod.def;
  const values = getEnumValues(def.entries);
  if (values.length === 0) {
    json.not = {};
    return;
  }
  if (values.every((v) => typeof v === "number"))
    json.type = "number";
  if (values.every((v) => typeof v === "string"))
    json.type = "string";
  json.enum = values;
};
var literalProcessor = (schema, ctx, json, params) => {
  const def = schema._zod.def;
  if (def.values.length === 0) {
    json.not = {};
    return;
  }
  const vals = [];
  for (const val of def.values) {
    if (val === void 0) {
      if (handleUnrepresentable(schema, ctx, json, params, "Literal `undefined` cannot be represented in JSON Schema"))
        return;
    } else if (typeof val === "bigint") {
      if (handleUnrepresentable(schema, ctx, json, params, "BigInt literals cannot be represented in JSON Schema"))
        return;
      vals.push(Number(val));
    } else {
      vals.push(val);
    }
  }
  if (vals.length === 0) {
  } else if (vals.length === 1) {
    const val = vals[0];
    json.type = val === null ? "null" : typeof val;
    if (ctx.target === "draft-04" || ctx.target === "openapi-3.0") {
      json.enum = [val];
    } else {
      json.const = val;
    }
  } else {
    if (vals.every((v) => typeof v === "number"))
      json.type = "number";
    if (vals.every((v) => typeof v === "string"))
      json.type = "string";
    if (vals.every((v) => typeof v === "boolean"))
      json.type = "boolean";
    if (vals.every((v) => v === null))
      json.type = "null";
    json.enum = vals;
  }
};
var customProcessor = (schema, ctx, json, params) => {
  handleUnrepresentable(schema, ctx, json, params, "Custom types cannot be represented in JSON Schema");
};
var transformProcessor = (schema, ctx, json, params) => {
  handleUnrepresentable(schema, ctx, json, params, "Transforms cannot be represented in JSON Schema");
};
var arrayProcessor = (schema, ctx, _json, params) => {
  const json = _json;
  const def = schema._zod.def;
  const { minimum, maximum } = aggregateChecks(schema);
  if (typeof minimum === "number")
    json.minItems = minimum;
  if (typeof maximum === "number")
    json.maxItems = maximum;
  json.type = "array";
  json.items = processSchema(def.element, ctx, {
    ...params,
    path: [...params.path, "items"]
  });
};
function inputOptin(schema) {
  const def = schema._zod.def;
  if (def.type === "pipe" && def.in._zod.traits.has("$ZodTransform")) {
    return inputOptin(def.out);
  }
  if (def.type === "catch") {
    return inputOptin(def.innerType);
  }
  return schema._zod.optin;
}
var objectProcessor = (schema, ctx, _json, params) => {
  const json = _json;
  const def = schema._zod.def;
  const shape = def.shape;
  const symbolKeys = Object.getOwnPropertySymbols(shape);
  if (symbolKeys.length && handleUnrepresentable(schema, ctx, json, params, "Symbol keys cannot be represented in JSON Schema")) {
    return;
  }
  json.type = "object";
  json.properties = {};
  for (const key in shape) {
    assignProp(json.properties, key, processSchema(shape[key], ctx, {
      ...params,
      path: [...params.path, "properties", key]
    }));
  }
  const requiredKeys = [];
  for (const key of Object.keys(shape)) {
    const field = def.shape[key];
    if (ctx.io === "input" ? inputOptin(field) === void 0 : field._zod.optout === void 0) {
      requiredKeys.push(key);
    }
  }
  if (requiredKeys.length > 0) {
    json.required = requiredKeys;
  }
  if (def.catchall?._zod.def.type === "never") {
    json.additionalProperties = false;
  } else if (!def.catchall) {
    if (ctx.io === "output")
      json.additionalProperties = false;
  } else if (def.catchall) {
    json.additionalProperties = processSchema(def.catchall, ctx, {
      ...params,
      path: [...params.path, "additionalProperties"]
    });
  }
};
var unionProcessor = (schema, ctx, json, params) => {
  const def = schema._zod.def;
  const isExclusive = def.inclusive === false;
  const options = def.options.map((x, i) => processSchema(x, ctx, {
    ...params,
    path: [...params.path, isExclusive ? "oneOf" : "anyOf", i]
  }));
  if (isExclusive) {
    json.oneOf = options;
  } else {
    json.anyOf = options;
  }
};
var intersectionProcessor = (schema, ctx, json, params) => {
  const def = schema._zod.def;
  const a = processSchema(def.left, ctx, {
    ...params,
    path: [...params.path, "allOf", 0]
  });
  const b = processSchema(def.right, ctx, {
    ...params,
    path: [...params.path, "allOf", 1]
  });
  const isSimpleIntersection = (val) => "allOf" in val && Object.keys(val).length === 1;
  const allOf = [
    ...isSimpleIntersection(a) ? a.allOf : [a],
    ...isSimpleIntersection(b) ? b.allOf : [b]
  ];
  json.allOf = allOf;
  ctx.intersections.push(allOf);
};
function stringifyKeyNames(bySchema, json, visited) {
  if (json.$ref) {
    if (visited.has(json))
      return json;
    visited.add(json);
    const def = bySchema.get(json)?.def;
    if (!def)
      return json;
    const inlined = stringifyKeyNames(bySchema, def, visited);
    return inlined === def ? json : inlined;
  }
  for (const keyword of ["anyOf", "oneOf"]) {
    const branches = json[keyword];
    if (!Array.isArray(branches))
      continue;
    const mapped = branches.map((branch) => stringifyKeyNames(bySchema, branch, visited));
    if (mapped.some((branch, i) => branch !== branches[i]))
      json = { ...json, [keyword]: mapped };
  }
  const types = Array.isArray(json.type) ? json.type : [json.type];
  const numericType = !types.includes("string") && types.some((t) => t === "number" || t === "integer");
  const values = json.enum ?? (json.const !== void 0 ? [json.const] : void 0);
  if (!numericType && !values?.some((v) => typeof v === "number"))
    return json;
  const { minimum, maximum, exclusiveMinimum, exclusiveMaximum, multipleOf, format, id, ...rest } = json;
  if (rest.enum)
    rest.enum = rest.enum.map((v) => typeof v === "number" ? String(v) : v);
  else if (typeof rest.const === "number")
    rest.const = String(rest.const);
  if (!numericType)
    return rest;
  rest.type = "string";
  if (!values)
    rest.pattern = (types.includes("number") ? number : integer).source;
  return rest;
}
var pendingRecords = /* @__PURE__ */ new WeakMap();
function rewriteKeyNames(ctx) {
  const bySchema = /* @__PURE__ */ new Map();
  for (const entry of ctx.seen.values()) {
    if (entry.def && !bySchema.has(entry.schema))
      bySchema.set(entry.schema, entry);
  }
  const rewrites = /* @__PURE__ */ new Map();
  for (const record2 of pendingRecords.get(ctx) ?? []) {
    const seen = ctx.seen.get(record2);
    const names = (seen?.def ?? seen?.schema)?.propertyNames;
    if (!names || names === true || rewrites.has(names))
      continue;
    const rewritten = stringifyKeyNames(bySchema, names, /* @__PURE__ */ new Set());
    if (rewritten !== names)
      rewrites.set(names, rewritten);
  }
  if (!rewrites.size)
    return;
  for (const entry of ctx.seen.values()) {
    for (const carrier of [entry.schema, entry.def]) {
      const rewritten = carrier && rewrites.get(carrier.propertyNames);
      if (rewritten)
        carrier.propertyNames = rewritten;
    }
  }
}
var recordProcessor = (schema, ctx, _json, params) => {
  const json = _json;
  const def = schema._zod.def;
  json.type = "object";
  const keyType = def.keyType;
  const patterns = aggregateChecks(keyType).patterns;
  if (def.mode === "loose" && patterns && patterns.size > 0) {
    const valueSchema = processSchema(def.valueType, ctx, {
      ...params,
      path: [...params.path, "patternProperties", "*"]
    });
    json.patternProperties = {};
    for (const pattern of patterns) {
      assignProp(json.patternProperties, exactPattern(pattern).source, valueSchema);
    }
  } else {
    if (ctx.target === "draft-07" || ctx.target === "draft-2020-12") {
      json.propertyNames = processSchema(def.keyType, ctx, {
        ...params,
        path: [...params.path, "propertyNames"]
      });
      let pending = pendingRecords.get(ctx);
      if (!pending) {
        pending = [];
        pendingRecords.set(ctx, pending);
        ctx.deferred.push(() => rewriteKeyNames(ctx));
      }
      pending.push(schema);
    }
    json.additionalProperties = processSchema(def.valueType, ctx, {
      ...params,
      path: [...params.path, "additionalProperties"]
    });
  }
  const keyValues = keyType._zod.values;
  const omittableOnInput = ctx.io === "input" && inputOptin(def.valueType) !== void 0;
  if (keyValues && !def.partial && !omittableOnInput) {
    const validKeyValues = [...keyValues].filter((v) => typeof v === "string" || typeof v === "number");
    if (validKeyValues.length > 0) {
      json.required = validKeyValues.map(String);
    }
  }
};
var nullableProcessor = (schema, ctx, json, params) => {
  const def = schema._zod.def;
  const inner = processSchema(def.innerType, ctx, params);
  const seen = ctx.seen.get(schema);
  if (ctx.target === "openapi-3.0") {
    seen.ref = def.innerType;
    json.nullable = true;
  } else {
    json.anyOf = [inner, { type: "null" }];
  }
};
var nonoptionalProcessor = (schema, ctx, _json, params) => {
  const def = schema._zod.def;
  processSchema(def.innerType, ctx, params);
  const seen = ctx.seen.get(schema);
  seen.ref = def.innerType;
};
var UNREPRESENTABLE_DEFAULT = /* @__PURE__ */ Symbol();
function serializeDefaultValue(value, schema, ctx, json, params) {
  let unrepresentable = false;
  const serialized = JSON.stringify(value, (_, val) => {
    if (typeof val !== "bigint")
      return val;
    unrepresentable = true;
    return null;
  });
  if (!unrepresentable)
    return JSON.parse(serialized);
  handleUnrepresentable(schema, ctx, json, params, "BigInt defaults cannot be represented in JSON Schema");
  return UNREPRESENTABLE_DEFAULT;
}
var defaultProcessor = (schema, ctx, json, params) => {
  const def = schema._zod.def;
  processSchema(def.innerType, ctx, params);
  const seen = ctx.seen.get(schema);
  seen.ref = def.innerType;
  const value = serializeDefaultValue(def.defaultValue, schema, ctx, json, params);
  if (value !== UNREPRESENTABLE_DEFAULT)
    json.default = value;
};
var prefaultProcessor = (schema, ctx, json, params) => {
  const def = schema._zod.def;
  processSchema(def.innerType, ctx, params);
  const seen = ctx.seen.get(schema);
  seen.ref = def.innerType;
  if (ctx.io !== "input")
    return;
  const value = serializeDefaultValue(def.defaultValue, schema, ctx, json, params);
  if (value !== UNREPRESENTABLE_DEFAULT)
    json._prefault = value;
};
var catchProcessor = (schema, ctx, json, params) => {
  const def = schema._zod.def;
  processSchema(def.innerType, ctx, params);
  const seen = ctx.seen.get(schema);
  seen.ref = def.innerType;
  let catchValue;
  try {
    catchValue = def.catchValue(void 0);
  } catch {
    handleUnrepresentable(schema, ctx, json, params, "Dynamic catch values are not supported in JSON Schema");
    return;
  }
  json.default = catchValue;
};
var pipeProcessor = (schema, ctx, _json, params) => {
  const def = schema._zod.def;
  const inIsTransform = def.in._zod.traits.has("$ZodTransform");
  const innerType = ctx.io === "input" ? inIsTransform ? def.out : def.in : def.out;
  processSchema(innerType, ctx, params);
  const seen = ctx.seen.get(schema);
  seen.ref = innerType;
};
var readonlyProcessor = (schema, ctx, json, params) => {
  const def = schema._zod.def;
  processSchema(def.innerType, ctx, params);
  const seen = ctx.seen.get(schema);
  seen.ref = def.innerType;
  json.readOnly = true;
};
var optionalProcessor = (schema, ctx, _json, params) => {
  const def = schema._zod.def;
  processSchema(def.innerType, ctx, params);
  const seen = ctx.seen.get(schema);
  seen.ref = def.innerType;
};

// node_modules/.pnpm/zod@4.6.7/node_modules/zod/v4/classic/errors.js
var _installedErrorProtos = /* @__PURE__ */ new WeakSet([Object.prototype, Error.prototype]);
function _lazyMethod(proto, key, make) {
  Object.defineProperty(proto, key, {
    configurable: true,
    enumerable: false,
    get() {
      const value = make(this);
      Object.defineProperty(this, key, { value, configurable: true, writable: true });
      return value;
    },
    set(value) {
      Object.defineProperty(this, key, { value, configurable: true, writable: true });
    }
  });
}
var initializer2 = (inst, issues) => {
  $ZodError.init(inst, issues);
  inst.name = "ZodError";
  const proto = Object.getPrototypeOf(inst);
  if (_installedErrorProtos.has(proto))
    return;
  _installedErrorProtos.add(proto);
  _lazyMethod(proto, "format", (self) => (mapper) => formatError(self, mapper));
  _lazyMethod(proto, "flatten", (self) => (mapper) => flattenError(self, mapper));
  _lazyMethod(proto, "addIssue", (self) => (issue2) => {
    self.issues.push(issue2);
    self.message = JSON.stringify(self.issues, jsonStringifyReplacer, 2);
  });
  _lazyMethod(proto, "addIssues", (self) => (issues2) => {
    self.issues.push(...issues2);
    self.message = JSON.stringify(self.issues, jsonStringifyReplacer, 2);
  });
  Object.defineProperty(proto, "isEmpty", {
    configurable: true,
    enumerable: false,
    get() {
      return this.issues.length === 0;
    }
  });
};
var ZodRealError = /* @__PURE__ */ $constructor("ZodError", initializer2, void 0, {
  Parent: Error
});

// node_modules/.pnpm/zod@4.6.7/node_modules/zod/v4/classic/parse.js
var parse = /* @__PURE__ */ _parse(ZodRealError);
var parseAsync = /* @__PURE__ */ _parseAsync(ZodRealError);
var safeParse = /* @__PURE__ */ _safeParse(ZodRealError);
var safeParseAsync = /* @__PURE__ */ _safeParseAsync(ZodRealError);
var encode = /* @__PURE__ */ _encode(ZodRealError);
var decode = /* @__PURE__ */ _decode(ZodRealError);
var encodeAsync = /* @__PURE__ */ _encodeAsync(ZodRealError);
var decodeAsync = /* @__PURE__ */ _decodeAsync(ZodRealError);
var safeEncode = /* @__PURE__ */ _safeEncode(ZodRealError);
var safeDecode = /* @__PURE__ */ _safeDecode(ZodRealError);
var safeEncodeAsync = /* @__PURE__ */ _safeEncodeAsync(ZodRealError);
var safeDecodeAsync = /* @__PURE__ */ _safeDecodeAsync(ZodRealError);

// node_modules/.pnpm/zod@4.6.7/node_modules/zod/v4/classic/schemas.js
function _ensureDefaultLocale() {
  if (!globalConfig.localeError)
    config(en_default());
}
function _ensureDefaultMemoizer() {
  if (!globalConfig.memoizer)
    config({ memoizer: memoizer() });
}
var ZodType = /* @__PURE__ */ $constructor("ZodType", (inst, def) => {
  _ensureDefaultLocale();
  $ZodType.init(inst, def);
  inst.def = def;
  inst.type = def.type;
  return inst;
}, {
  check(...chks) {
    const def = this.def;
    return this.clone(util_exports.mergeDefs(def, {
      checks: [
        ...def.checks ?? [],
        ...chks.map((ch) => typeof ch === "function" ? { _zod: { check: ch, def: { check: "custom" }, onattach: [] } } : ch)
      ]
    }), { parent: true });
  },
  with(...chks) {
    return this.check(...chks);
  },
  clone(def, params) {
    return clone(this, def, params);
  },
  brand() {
    return this;
  },
  register(reg, meta2) {
    reg.add(this, meta2);
    return this;
  },
  refine(check, params) {
    return this.check(refine(check, params));
  },
  superRefine(refinement, params) {
    return this.check(superRefine(refinement, params));
  },
  overwrite(fn) {
    return this.check(_overwrite(fn));
  },
  optional() {
    return optional(this);
  },
  exactOptional() {
    return exactOptional(this);
  },
  nullable() {
    return nullable(this);
  },
  nullish() {
    return optional(nullable(this));
  },
  nonoptional(params) {
    return nonoptional(this, params);
  },
  array() {
    return array(this);
  },
  or(arg) {
    return union([this, arg]);
  },
  and(arg) {
    return intersection(this, arg);
  },
  transform(tx) {
    return pipe(this, transform(tx));
  },
  default(d) {
    return _default(this, d);
  },
  prefault(d) {
    return prefault(this, d);
  },
  catch(params) {
    return _catch(this, params);
  },
  pipe(target) {
    return pipe(this, target);
  },
  readonly() {
    return readonly(this);
  },
  describe(description) {
    const cl = this.clone();
    globalRegistry.add(cl, { description });
    return cl;
  },
  meta(...args) {
    if (args.length === 0)
      return globalRegistry.get(this);
    const cl = this.clone();
    globalRegistry.add(cl, args[0]);
    return cl;
  },
  isOptional() {
    return this.safeParse(void 0).success;
  },
  isNullable() {
    return this.safeParse(null).success;
  },
  apply(fn, ...args) {
    return args.length === 0 ? fn(this) : fn(this, ...args);
  },
  // Overrides core's `~standard` to add `jsonSchema`. Must stay a prototype entry: redefining it per instance demotes instances to dictionary mode.
  get "~standard"() {
    return util_exports.hide(this, "~standard", {
      ...standardProps(this),
      jsonSchema: {
        input: createStandardJSONSchemaMethod(this, "input"),
        output: createStandardJSONSchemaMethod(this, "output")
      }
    });
  },
  set "~standard"(value) {
    util_exports.own(this, "~standard", value);
  },
  parse: function _parse2(data, params) {
    return parse(this, data, params, { callee: _parse2 });
  },
  parseAsync: async function _parseAsync2(data, params) {
    return await parseAsync(this, data, params, { callee: _parseAsync2 });
  },
  safeParse(data, params) {
    return safeParse(this, data, params);
  },
  async safeParseAsync(data, params) {
    return safeParseAsync(this, data, params);
  },
  // `spa` is an alias: same function object as `safeParseAsync`, as before.
  get spa() {
    return this?.safeParseAsync;
  },
  set spa(value) {
    util_exports.own(this, "spa", value);
  },
  validate(data, params) {
    return validate(this, data, params);
  },
  validateAsync(data, params) {
    return validateAsync(this, data, params);
  },
  encode: function _encode2(data, params) {
    return encode(this, data, params, { callee: _encode2 });
  },
  decode: function _decode2(data, params) {
    return decode(this, data, params, { callee: _decode2 });
  },
  encodeAsync: async function _encodeAsync2(data, params) {
    return await encodeAsync(this, data, params, { callee: _encodeAsync2 });
  },
  decodeAsync: async function _decodeAsync2(data, params) {
    return await decodeAsync(this, data, params, { callee: _decodeAsync2 });
  },
  safeEncode(data, params) {
    return safeEncode(this, data, params);
  },
  safeDecode(data, params) {
    return safeDecode(this, data, params);
  },
  async safeEncodeAsync(data, params) {
    return safeEncodeAsync(this, data, params);
  },
  async safeDecodeAsync(data, params) {
    return safeDecodeAsync(this, data, params);
  },
  toJSONSchema(params) {
    return createToJSONSchemaMethod(this, {})(params);
  },
  // Reads through to the registry on every access, so it must not cache.
  get description() {
    return globalRegistry.get(this)?.description;
  },
  // No setter: `schema._def = x` throws, as it did when `_def` was a non-writable own property.
  get _def() {
    return this._zod.def;
  }
});
var _ZodString = /* @__PURE__ */ $constructor(
  "_ZodString",
  (inst, def) => {
    $ZodString.init(inst, def);
    ZodType.init(inst, def);
    inst._zod.processJSONSchema = (ctx, json, params) => stringProcessor(inst, ctx, json, params);
  },
  /* @__PURE__ */ util_exports.derived({
    format: (inst) => aggregateChecks(inst).format ?? null,
    minLength: (inst) => aggregateChecks(inst).minimum ?? null,
    maxLength: (inst) => aggregateChecks(inst).maximum ?? null
  }, {
    regex(...args) {
      return this.check(_regex(...args));
    },
    includes(...args) {
      return this.check(_includes(...args));
    },
    startsWith(...args) {
      return this.check(_startsWith(...args));
    },
    endsWith(...args) {
      return this.check(_endsWith(...args));
    },
    min(...args) {
      return this.check(_minLength(...args));
    },
    max(...args) {
      return this.check(_maxLength(...args));
    },
    length(...args) {
      return this.check(_length(...args));
    },
    nonempty(...args) {
      return this.check(_minLength(1, ...args));
    },
    lowercase(params) {
      return this.check(_lowercase(params));
    },
    uppercase(params) {
      return this.check(_uppercase(params));
    },
    trim() {
      return this.check(_trim());
    },
    normalize(...args) {
      return this.check(_normalize(...args));
    },
    toLowerCase() {
      return this.check(_toLowerCase());
    },
    toUpperCase() {
      return this.check(_toUpperCase());
    },
    slugify() {
      return this.check(_slugify());
    }
  })
);
var ZodString = /* @__PURE__ */ $constructor("ZodString", (inst, def) => {
  $ZodString.init(inst, def);
  _ZodString.init(inst, def);
}, {
  email(params) {
    return this.check(_email(ZodEmail, params));
  },
  url(params) {
    return this.check(_url(ZodURL, params));
  },
  jwt(params) {
    return this.check(_jwt(ZodJWT, params));
  },
  emoji(params) {
    return this.check(_emoji2(ZodEmoji, params));
  },
  guid(params) {
    return this.check(_guid(ZodGUID, params));
  },
  uuid(params) {
    return this.check(_uuid(ZodUUID, params));
  },
  uuidv4(params) {
    return this.check(_uuidv4(ZodUUID, params));
  },
  uuidv6(params) {
    return this.check(_uuidv6(ZodUUID, params));
  },
  uuidv7(params) {
    return this.check(_uuidv7(ZodUUID, params));
  },
  nanoid(params) {
    return this.check(_nanoid(ZodNanoID, params));
  },
  cuid(params) {
    return this.check(_cuid(ZodCUID, params));
  },
  cuid2(params) {
    return this.check(_cuid2(ZodCUID2, params));
  },
  ulid(params) {
    return this.check(_ulid(ZodULID, params));
  },
  base64(params) {
    return this.check(_base64(ZodBase64, params));
  },
  base64url(params) {
    return this.check(_base64url(ZodBase64URL, params));
  },
  xid(params) {
    return this.check(_xid(ZodXID, params));
  },
  ksuid(params) {
    return this.check(_ksuid(ZodKSUID, params));
  },
  ipv4(params) {
    return this.check(_ipv4(ZodIPv4, params));
  },
  ipv6(params) {
    return this.check(_ipv6(ZodIPv6, params));
  },
  cidrv4(params) {
    return this.check(_cidrv4(ZodCIDRv4, params));
  },
  cidrv6(params) {
    return this.check(_cidrv6(ZodCIDRv6, params));
  },
  e164(params) {
    return this.check(_e164(ZodE164, params));
  },
  datetime(params) {
    return this.check(_isoDateTime(ZodISODateTime, params));
  },
  date(params) {
    return this.check(_isoDate(ZodISODate, params));
  },
  time(params) {
    return this.check(_isoTime(ZodISOTime, params));
  },
  duration(params) {
    return this.check(_isoDuration(ZodISODuration, params));
  }
});
function string2(params) {
  return _string(ZodString, params);
}
var ZodStringFormat = /* @__PURE__ */ $constructor("ZodStringFormat", (inst, def) => {
  $ZodStringFormat.init(inst, def);
  _ZodString.init(inst, def);
});
var ZodISODateTime = /* @__PURE__ */ $constructor("ZodISODateTime", (inst, def) => {
  $ZodISODateTime.init(inst, def);
  ZodStringFormat.init(inst, def);
});
var ZodISODate = /* @__PURE__ */ $constructor("ZodISODate", (inst, def) => {
  $ZodISODate.init(inst, def);
  ZodStringFormat.init(inst, def);
});
var ZodISOTime = /* @__PURE__ */ $constructor("ZodISOTime", (inst, def) => {
  $ZodISOTime.init(inst, def);
  ZodStringFormat.init(inst, def);
});
var ZodISODuration = /* @__PURE__ */ $constructor("ZodISODuration", (inst, def) => {
  $ZodISODuration.init(inst, def);
  ZodStringFormat.init(inst, def);
});
var ZodEmail = /* @__PURE__ */ $constructor("ZodEmail", (inst, def) => {
  $ZodEmail.init(inst, def);
  ZodStringFormat.init(inst, def);
});
var ZodGUID = /* @__PURE__ */ $constructor("ZodGUID", (inst, def) => {
  $ZodGUID.init(inst, def);
  ZodStringFormat.init(inst, def);
});
var ZodUUID = /* @__PURE__ */ $constructor("ZodUUID", (inst, def) => {
  $ZodUUID.init(inst, def);
  ZodStringFormat.init(inst, def);
});
var ZodURL = /* @__PURE__ */ $constructor("ZodURL", (inst, def) => {
  $ZodURL.init(inst, def);
  ZodStringFormat.init(inst, def);
});
function url(params) {
  return _url(ZodURL, params);
}
var ZodEmoji = /* @__PURE__ */ $constructor("ZodEmoji", (inst, def) => {
  $ZodEmoji.init(inst, def);
  ZodStringFormat.init(inst, def);
});
var ZodNanoID = /* @__PURE__ */ $constructor("ZodNanoID", (inst, def) => {
  $ZodNanoID.init(inst, def);
  ZodStringFormat.init(inst, def);
});
var ZodCUID = /* @__PURE__ */ $constructor("ZodCUID", (inst, def) => {
  $ZodCUID.init(inst, def);
  ZodStringFormat.init(inst, def);
});
var ZodCUID2 = /* @__PURE__ */ $constructor("ZodCUID2", (inst, def) => {
  $ZodCUID2.init(inst, def);
  ZodStringFormat.init(inst, def);
});
var ZodULID = /* @__PURE__ */ $constructor("ZodULID", (inst, def) => {
  $ZodULID.init(inst, def);
  ZodStringFormat.init(inst, def);
});
var ZodXID = /* @__PURE__ */ $constructor("ZodXID", (inst, def) => {
  $ZodXID.init(inst, def);
  ZodStringFormat.init(inst, def);
});
var ZodKSUID = /* @__PURE__ */ $constructor("ZodKSUID", (inst, def) => {
  $ZodKSUID.init(inst, def);
  ZodStringFormat.init(inst, def);
});
var ZodIPv4 = /* @__PURE__ */ $constructor("ZodIPv4", (inst, def) => {
  $ZodIPv4.init(inst, def);
  ZodStringFormat.init(inst, def);
});
var ZodIPv6 = /* @__PURE__ */ $constructor("ZodIPv6", (inst, def) => {
  $ZodIPv6.init(inst, def);
  ZodStringFormat.init(inst, def);
});
var ZodCIDRv4 = /* @__PURE__ */ $constructor("ZodCIDRv4", (inst, def) => {
  $ZodCIDRv4.init(inst, def);
  ZodStringFormat.init(inst, def);
});
var ZodCIDRv6 = /* @__PURE__ */ $constructor("ZodCIDRv6", (inst, def) => {
  $ZodCIDRv6.init(inst, def);
  ZodStringFormat.init(inst, def);
});
var ZodBase64 = /* @__PURE__ */ $constructor("ZodBase64", (inst, def) => {
  $ZodBase64.init(inst, def);
  ZodStringFormat.init(inst, def);
});
var ZodBase64URL = /* @__PURE__ */ $constructor("ZodBase64URL", (inst, def) => {
  $ZodBase64URL.init(inst, def);
  ZodStringFormat.init(inst, def);
});
var ZodE164 = /* @__PURE__ */ $constructor("ZodE164", (inst, def) => {
  $ZodE164.init(inst, def);
  ZodStringFormat.init(inst, def);
});
var ZodJWT = /* @__PURE__ */ $constructor("ZodJWT", (inst, def) => {
  $ZodJWT.init(inst, def);
  ZodStringFormat.init(inst, def);
});
var ZodNumber = /* @__PURE__ */ $constructor(
  "ZodNumber",
  (inst, def) => {
    $ZodNumber.init(inst, def);
    ZodType.init(inst, def);
    inst._zod.processJSONSchema = (ctx, json, params) => numberProcessor(inst, ctx, json, params);
    inst.isFinite = true;
  },
  /* @__PURE__ */ util_exports.derived({
    minValue: (inst) => {
      const { minimum, exclusiveMinimum } = aggregateChecks(inst);
      return Math.max(minimum ?? Number.NEGATIVE_INFINITY, exclusiveMinimum ?? Number.NEGATIVE_INFINITY);
    },
    maxValue: (inst) => {
      const { maximum, exclusiveMaximum } = aggregateChecks(inst);
      return Math.min(maximum ?? Number.POSITIVE_INFINITY, exclusiveMaximum ?? Number.POSITIVE_INFINITY);
    },
    isInt: (inst) => {
      const { isInt, multipleOf } = aggregateChecks(inst);
      return !!isInt || !!multipleOf?.some(Number.isSafeInteger);
    },
    format: (inst) => aggregateChecks(inst).format ?? null
  }, {
    gt(value, params) {
      return this.check(_gt(value, params));
    },
    gte(value, params) {
      return this.check(_gte(value, params));
    },
    min(value, params) {
      return this.check(_gte(value, params));
    },
    lt(value, params) {
      return this.check(_lt(value, params));
    },
    lte(value, params) {
      return this.check(_lte(value, params));
    },
    max(value, params) {
      return this.check(_lte(value, params));
    },
    int(params) {
      return this.check(int(params));
    },
    safe(params) {
      return this.check(int(params));
    },
    positive(params) {
      return this.check(_gt(0, params));
    },
    nonnegative(params) {
      return this.check(_gte(0, params));
    },
    negative(params) {
      return this.check(_lt(0, params));
    },
    nonpositive(params) {
      return this.check(_lte(0, params));
    },
    multipleOf(value, params) {
      return this.check(_multipleOf(value, params));
    },
    step(value, params) {
      return this.check(_multipleOf(value, params));
    },
    finite() {
      return this;
    }
  })
);
function number2(params) {
  return _number(ZodNumber, params);
}
var ZodNumberFormat = /* @__PURE__ */ $constructor("ZodNumberFormat", (inst, def) => {
  $ZodNumberFormat.init(inst, def);
  ZodNumber.init(inst, def);
});
function int(params) {
  return _int(ZodNumberFormat, params);
}
var ZodBoolean = /* @__PURE__ */ $constructor("ZodBoolean", (inst, def) => {
  $ZodBoolean.init(inst, def);
  ZodType.init(inst, def);
  inst._zod.processJSONSchema = (ctx, json, params) => booleanProcessor(inst, ctx, json, params);
});
function boolean2(params) {
  return _boolean(ZodBoolean, params);
}
var ZodNull = /* @__PURE__ */ $constructor("ZodNull", (inst, def) => {
  $ZodNull.init(inst, def);
  ZodType.init(inst, def);
  inst._zod.processJSONSchema = (ctx, json, params) => nullProcessor(inst, ctx, json, params);
});
function _null3(params) {
  return _null2(ZodNull, params);
}
var ZodUnknown = /* @__PURE__ */ $constructor("ZodUnknown", (inst, def) => {
  $ZodUnknown.init(inst, def);
  ZodType.init(inst, def);
  inst._zod.processJSONSchema = (ctx, json, params) => unknownProcessor(inst, ctx, json, params);
});
function unknown() {
  return _unknown(ZodUnknown);
}
var ZodNever = /* @__PURE__ */ $constructor("ZodNever", (inst, def) => {
  $ZodNever.init(inst, def);
  ZodType.init(inst, def);
  inst._zod.processJSONSchema = (ctx, json, params) => neverProcessor(inst, ctx, json, params);
});
function never(params) {
  return _never(ZodNever, params);
}
var ZodArray = /* @__PURE__ */ $constructor("ZodArray", (inst, def) => {
  _ensureDefaultMemoizer();
  $ZodArray.init(inst, def);
  ZodType.init(inst, def);
  inst._zod.processJSONSchema = (ctx, json, params) => arrayProcessor(inst, ctx, json, params);
  inst.element = def.element;
}, {
  min(n, params) {
    return this.check(_minLength(n, params));
  },
  nonempty(params) {
    return this.check(_minLength(1, params));
  },
  max(n, params) {
    return this.check(_maxLength(n, params));
  },
  length(n, params) {
    return this.check(_length(n, params));
  },
  unwrap() {
    return this.element;
  }
});
function array(element, params) {
  return _array(ZodArray, element, params);
}
var ZodObject = /* @__PURE__ */ $constructor("ZodObject", (inst, def) => {
  _ensureDefaultMemoizer();
  $ZodObjectJIT.init(inst, def);
  ZodType.init(inst, def);
  inst._zod.processJSONSchema = (ctx, json, params) => objectProcessor(inst, ctx, json, params);
  util_exports.installLazyProp(inst, "shape", (self) => self._zod.def.shape, false);
}, {
  keyof() {
    return _enum(Object.keys(this._zod.def.shape));
  },
  catchall(catchall) {
    return this.clone(util_exports.mergeDefs(this._zod.def, { catchall }));
  },
  passthrough() {
    return this.clone(util_exports.mergeDefs(this._zod.def, { catchall: unknown() }));
  },
  loose() {
    return this.clone(util_exports.mergeDefs(this._zod.def, { catchall: unknown() }));
  },
  strict() {
    return this.clone(util_exports.mergeDefs(this._zod.def, { catchall: never() }));
  },
  strip() {
    return this.clone(util_exports.mergeDefs(this._zod.def, { catchall: void 0 }));
  },
  extend(incoming) {
    return util_exports.extend(this, incoming);
  },
  safeExtend(incoming) {
    return util_exports.safeExtend(this, incoming);
  },
  merge(other) {
    return util_exports.merge(this, other);
  },
  pick(mask) {
    return util_exports.pick(this, mask);
  },
  omit(mask) {
    return util_exports.omit(this, mask);
  },
  partial(...args) {
    return util_exports.partial(ZodOptional, this, args[0]);
  },
  exactPartial(...args) {
    return util_exports.partial(ZodExactOptional, this, args[0], "exactPartial");
  },
  required(...args) {
    return util_exports.required(ZodNonOptional, this, args[0]);
  }
});
function object(shape, params) {
  const def = {
    type: "object",
    shape: shape ?? {},
    ...util_exports.normalizeParams(params)
  };
  return new ZodObject(def);
}
var ZodUnion = /* @__PURE__ */ $constructor("ZodUnion", (inst, def) => {
  $ZodUnion.init(inst, def);
  ZodType.init(inst, def);
  inst._zod.processJSONSchema = (ctx, json, params) => unionProcessor(inst, ctx, json, params);
  inst.options = def.options;
});
function union(options, params) {
  return new ZodUnion({
    type: "union",
    options,
    ...util_exports.normalizeParams(params)
  });
}
var ZodIntersection = /* @__PURE__ */ $constructor("ZodIntersection", (inst, def) => {
  $ZodIntersection.init(inst, def);
  ZodType.init(inst, def);
  inst._zod.processJSONSchema = (ctx, json, params) => intersectionProcessor(inst, ctx, json, params);
});
function intersection(left, right) {
  return new ZodIntersection({
    type: "intersection",
    left,
    right
  });
}
var ZodRecord = /* @__PURE__ */ $constructor("ZodRecord", (inst, def) => {
  _ensureDefaultMemoizer();
  $ZodRecord.init(inst, def);
  ZodType.init(inst, def);
  inst._zod.processJSONSchema = (ctx, json, params) => recordProcessor(inst, ctx, json, params);
  inst.keyType = def.keyType;
  inst.valueType = def.valueType;
});
function record(keyType, valueType, params) {
  if (!valueType || !valueType._zod) {
    return new ZodRecord({
      type: "record",
      keyType: string2(),
      valueType: keyType,
      ...util_exports.normalizeParams(valueType)
    });
  }
  return new ZodRecord({
    type: "record",
    keyType,
    valueType,
    ...util_exports.normalizeParams(params)
  });
}
var ZodEnum = /* @__PURE__ */ $constructor("ZodEnum", (inst, def) => {
  $ZodEnum.init(inst, def);
  ZodType.init(inst, def);
  inst._zod.processJSONSchema = (ctx, json, params) => enumProcessor(inst, ctx, json, params);
  inst.enum = def.entries;
  inst.options = [...inst._zod.values];
  const keys = new Set(Object.keys(def.entries));
  inst.extract = (values, params) => {
    const newEntries = {};
    for (const value of values) {
      if (keys.has(value)) {
        newEntries[value] = def.entries[value];
      } else
        throw new Error(`Key ${value} not found in enum`);
    }
    return new ZodEnum({
      ...def,
      checks: [],
      ...util_exports.normalizeParams(params),
      entries: newEntries
    });
  };
  inst.exclude = (values, params) => {
    const newEntries = { ...def.entries };
    for (const value of values) {
      if (keys.has(value)) {
        delete newEntries[value];
      } else
        throw new Error(`Key ${value} not found in enum`);
    }
    return new ZodEnum({
      ...def,
      checks: [],
      ...util_exports.normalizeParams(params),
      entries: newEntries
    });
  };
});
function _enum(values, params) {
  const entries = Array.isArray(values) ? Object.fromEntries(values.map((v) => [v, v])) : values;
  return new ZodEnum({
    type: "enum",
    entries,
    ...util_exports.normalizeParams(params)
  });
}
var ZodLiteral = /* @__PURE__ */ $constructor("ZodLiteral", (inst, def) => {
  $ZodLiteral.init(inst, def);
  ZodType.init(inst, def);
  inst._zod.processJSONSchema = (ctx, json, params) => literalProcessor(inst, ctx, json, params);
  inst.values = new Set(def.values);
  Object.defineProperty(inst, "value", {
    get() {
      if (def.values.length > 1) {
        throw new Error("This schema contains multiple valid literal values. Use `.values` instead.");
      }
      return def.values[0];
    }
  });
});
function literal(value, params) {
  return new ZodLiteral({
    type: "literal",
    values: Array.isArray(value) ? value : [value],
    ...util_exports.normalizeParams(params)
  });
}
var ZodTransform = /* @__PURE__ */ $constructor("ZodTransform", (inst, def) => {
  _ensureDefaultMemoizer();
  $ZodTransform.init(inst, def);
  ZodType.init(inst, def);
  inst._zod.processJSONSchema = (ctx, json, params) => transformProcessor(inst, ctx, json, params);
  inst._zod.parse = (payload, _ctx) => {
    if (_ctx.direction === "backward") {
      throw new $ZodEncodeError(inst.constructor.name);
    }
    payload.addIssue = (issue2) => {
      if (typeof issue2 === "string") {
        payload.issues.push(util_exports.issue(issue2, payload.value, def));
      } else {
        const _issue = issue2;
        if (_issue.fatal)
          _issue.continue = false;
        _issue.code ?? (_issue.code = "custom");
        if (!("input" in _issue))
          _issue.input = payload.value;
        _issue.inst ?? (_issue.inst = inst);
        payload.issues.push(util_exports.issue(_issue));
      }
    };
    const output = def.transform(payload.value, payload);
    if (output instanceof Promise) {
      return output.then((output2) => {
        payload.value = output2;
        return payload;
      });
    }
    payload.value = output;
    return payload;
  };
});
function transform(fn) {
  return new ZodTransform({
    type: "transform",
    transform: fn
  });
}
var ZodOptional = /* @__PURE__ */ $constructor("ZodOptional", (inst, def) => {
  $ZodOptional.init(inst, def);
  ZodType.init(inst, def);
  inst._zod.processJSONSchema = (ctx, json, params) => optionalProcessor(inst, ctx, json, params);
  inst.unwrap = () => inst._zod.def.innerType;
});
function optional(innerType) {
  return new ZodOptional({
    type: "optional",
    innerType
  });
}
var ZodExactOptional = /* @__PURE__ */ $constructor("ZodExactOptional", (inst, def) => {
  $ZodExactOptional.init(inst, def);
  ZodType.init(inst, def);
  inst._zod.processJSONSchema = (ctx, json, params) => optionalProcessor(inst, ctx, json, params);
  inst.unwrap = () => inst._zod.def.innerType;
});
function exactOptional(innerType) {
  return new ZodExactOptional({
    type: "optional",
    innerType
  });
}
var ZodNullable = /* @__PURE__ */ $constructor("ZodNullable", (inst, def) => {
  $ZodNullable.init(inst, def);
  ZodType.init(inst, def);
  inst._zod.processJSONSchema = (ctx, json, params) => nullableProcessor(inst, ctx, json, params);
  inst.unwrap = () => inst._zod.def.innerType;
});
function nullable(innerType) {
  return new ZodNullable({
    type: "nullable",
    innerType
  });
}
var ZodDefault = /* @__PURE__ */ $constructor("ZodDefault", (inst, def) => {
  $ZodDefault.init(inst, def);
  ZodType.init(inst, def);
  inst._zod.processJSONSchema = (ctx, json, params) => defaultProcessor(inst, ctx, json, params);
  inst.unwrap = () => inst._zod.def.innerType;
  inst.removeDefault = inst.unwrap;
});
function _default(innerType, defaultValue) {
  return new ZodDefault({
    type: "default",
    innerType,
    get defaultValue() {
      return typeof defaultValue === "function" ? defaultValue() : util_exports.shallowClone(defaultValue);
    }
  });
}
var ZodPrefault = /* @__PURE__ */ $constructor("ZodPrefault", (inst, def) => {
  $ZodPrefault.init(inst, def);
  ZodType.init(inst, def);
  inst._zod.processJSONSchema = (ctx, json, params) => prefaultProcessor(inst, ctx, json, params);
  inst.unwrap = () => inst._zod.def.innerType;
});
function prefault(innerType, defaultValue) {
  return new ZodPrefault({
    type: "prefault",
    innerType,
    get defaultValue() {
      return typeof defaultValue === "function" ? defaultValue() : util_exports.shallowClone(defaultValue);
    }
  });
}
var ZodNonOptional = /* @__PURE__ */ $constructor("ZodNonOptional", (inst, def) => {
  $ZodNonOptional.init(inst, def);
  ZodType.init(inst, def);
  inst._zod.processJSONSchema = (ctx, json, params) => nonoptionalProcessor(inst, ctx, json, params);
  inst.unwrap = () => inst._zod.def.innerType;
});
function nonoptional(innerType, params) {
  return new ZodNonOptional({
    type: "nonoptional",
    innerType,
    ...util_exports.normalizeParams(params)
  });
}
var ZodCatch = /* @__PURE__ */ $constructor("ZodCatch", (inst, def) => {
  $ZodCatch.init(inst, def);
  ZodType.init(inst, def);
  inst._zod.processJSONSchema = (ctx, json, params) => catchProcessor(inst, ctx, json, params);
  inst.unwrap = () => inst._zod.def.innerType;
  inst.removeCatch = inst.unwrap;
});
function _catch(innerType, catchValue) {
  return new ZodCatch({
    type: "catch",
    innerType,
    catchValue: typeof catchValue === "function" ? catchValue : util_exports.constantCatch(catchValue)
  });
}
var ZodPipe = /* @__PURE__ */ $constructor("ZodPipe", (inst, def) => {
  $ZodPipe.init(inst, def);
  ZodType.init(inst, def);
  inst._zod.processJSONSchema = (ctx, json, params) => pipeProcessor(inst, ctx, json, params);
  inst.in = def.in;
  inst.out = def.out;
});
function pipe(in_, out) {
  return new ZodPipe({
    type: "pipe",
    in: in_,
    out
    // ...util.normalizeParams(params),
  });
}
var ZodPreprocess = /* @__PURE__ */ $constructor("ZodPreprocess", (inst, def) => {
  ZodPipe.init(inst, def);
  $ZodPreprocess.init(inst, def);
});
var ZodReadonly = /* @__PURE__ */ $constructor("ZodReadonly", (inst, def) => {
  $ZodReadonly.init(inst, def);
  ZodType.init(inst, def);
  inst._zod.processJSONSchema = (ctx, json, params) => readonlyProcessor(inst, ctx, json, params);
  inst.unwrap = () => inst._zod.def.innerType;
});
function readonly(innerType) {
  return new ZodReadonly({
    type: "readonly",
    innerType
  });
}
var ZodCustom = /* @__PURE__ */ $constructor("ZodCustom", (inst, def) => {
  $ZodCustom.init(inst, def);
  ZodType.init(inst, def);
  inst._zod.processJSONSchema = (ctx, json, params) => customProcessor(inst, ctx, json, params);
});
function refine(fn, _params = {}) {
  return _refine(ZodCustom, fn, _params);
}
function superRefine(fn, params) {
  return _superRefine(fn, params);
}
function preprocess(fn, schema) {
  return new ZodPreprocess({
    type: "pipe",
    in: transform(fn),
    out: schema
  });
}

// node_modules/.pnpm/@agentclientprotocol+sdk@2.12.1_zod@4.6.7/node_modules/@agentclientprotocol/sdk/dist/core/schema-deserialize.js
var skippedItem = /* @__PURE__ */ Symbol("skippedItem");
function defaultOnError(schema, fallback) {
  return schema.catch(fallback);
}
function requiredDefaultOnError(schema, fallback) {
  const schemaWithCatch = schema.catch(fallback);
  return unknown().transform((value, context) => {
    if (value !== void 0)
      return schemaWithCatch.parse(value);
    context.addIssue({
      code: "custom",
      message: "Required value is missing"
    });
    return NEVER;
  });
}
function stringTag(value, key) {
  if (value === null || typeof value !== "object" || Array.isArray(value)) {
    return void 0;
  }
  const tag = value[key];
  return typeof tag === "string" ? tag : void 0;
}
function excludeKnownTags(schema, key, knownTags) {
  return schema.superRefine((value, context) => {
    const tag = stringTag(value, key);
    if (tag !== void 0 && knownTags.includes(tag)) {
      context.addIssue({
        code: "custom",
        path: [key],
        message: `${key} ${JSON.stringify(tag)} is reserved by a known variant, but the value does not match that variant's schema`
      });
    }
  });
}
function preserveCustomPayload(schema, key, knownTags) {
  return unknown().transform((value, context) => {
    const result = schema.safeParse(value);
    if (!result.success) {
      for (const issue2 of result.error.issues) {
        context.addIssue({ ...issue2, input: value });
      }
      return NEVER;
    }
    const output = result.data;
    const tag = stringTag(value, key);
    if (tag !== void 0 && !knownTags.includes(tag)) {
      const raw = value;
      for (const [property, rawValue] of Object.entries(raw)) {
        if (property === "__proto__")
          continue;
        if (!Object.hasOwn(output, property))
          output[property] = rawValue;
      }
    }
    return output;
  });
}
function defaultOnErrorOptionalStringTag(schema, key) {
  return preprocess((value) => {
    if (value === null || typeof value !== "object" || Array.isArray(value)) {
      return value;
    }
    const record2 = value;
    const tag = record2[key];
    if (tag === void 0 || tag === null || typeof tag === "string") {
      return value;
    }
    const normalized = { ...record2 };
    delete normalized[key];
    return normalized;
  }, schema);
}
function vecSkipError(itemSchema) {
  return array(itemSchema.catch(skippedItem)).transform((items) => items.filter((item) => item !== skippedItem));
}
function defaultOnNull(schema, empty) {
  return preprocess((value) => value === null ? empty() : value, schema);
}
function wideInt() {
  return number2().refine(Number.isInteger, {
    error: "Invalid input: expected int, received number"
  });
}
function untaggedFallback(schema, key, rule) {
  return unknown().transform((value, context) => {
    if (value !== null && typeof value === "object" && !Array.isArray(value)) {
      const tag = value[key];
      const rejected = "reserved" in rule ? typeof tag === "string" && rule.reserved.includes(tag) : tag !== void 0 && !(typeof tag === "string" && rule.allowed.includes(tag));
      if (rejected) {
        context.addIssue({
          code: "custom",
          path: [key],
          message: "reserved" in rule ? `${key} ${JSON.stringify(tag)} is reserved by another variant, but the value does not match that variant's schema` : `${key} ${JSON.stringify(tag)} does not select this variant: omit it or use one of ${JSON.stringify(rule.allowed)}`
        });
        return NEVER;
      }
    }
    const result = schema.safeParse(value);
    if (!result.success) {
      for (const issue2 of result.error.issues) {
        context.addIssue({ ...issue2, input: value });
      }
      return NEVER;
    }
    return result.data;
  });
}

// node_modules/.pnpm/@agentclientprotocol+sdk@2.12.1_zod@4.6.7/node_modules/@agentclientprotocol/sdk/dist/v1/schema/zod.gen.js
var zRequestId = union([wideInt(), string2()]).nullable();
var zSessionId = string2();
var zWriteTextFileRequest = object({
  sessionId: zSessionId,
  path: string2(),
  content: string2(),
  _meta: defaultOnError(record(string2(), unknown()).nullish(), () => void 0)
});
var zReadTextFileRequest = object({
  sessionId: zSessionId,
  path: string2(),
  line: int().gte(0).max(4294967295, {
    error: "Invalid value: Expected uint32 to be <= 4294967295"
  }).nullish(),
  limit: int().gte(0).max(4294967295, {
    error: "Invalid value: Expected uint32 to be <= 4294967295"
  }).nullish(),
  _meta: defaultOnError(record(string2(), unknown()).nullish(), () => void 0)
});
var zToolCallId = string2();
var zToolKind = union([
  literal("read"),
  literal("edit"),
  literal("delete"),
  literal("move"),
  literal("search"),
  literal("execute"),
  literal("think"),
  literal("fetch"),
  literal("switch_mode"),
  literal("other")
]);
var zToolCallStatus = union([
  literal("pending"),
  literal("in_progress"),
  literal("completed"),
  literal("failed")
]);
var zRole = union([literal("assistant"), literal("user")]);
var zAnnotations = object({
  audience: defaultOnError(vecSkipError(zRole).nullish(), () => void 0),
  lastModified: defaultOnError(string2().nullish(), () => void 0),
  priority: defaultOnError(number2().nullish(), () => void 0),
  _meta: defaultOnError(record(string2(), unknown()).nullish(), () => void 0)
});
var zTextContent = object({
  annotations: defaultOnError(zAnnotations.nullish(), () => void 0),
  text: string2(),
  _meta: defaultOnError(record(string2(), unknown()).nullish(), () => void 0)
});
var zImageContent = object({
  annotations: defaultOnError(zAnnotations.nullish(), () => void 0),
  data: string2(),
  mimeType: string2(),
  uri: defaultOnError(string2().nullish(), () => void 0),
  _meta: defaultOnError(record(string2(), unknown()).nullish(), () => void 0)
});
var zAudioContent = object({
  annotations: defaultOnError(zAnnotations.nullish(), () => void 0),
  data: string2(),
  mimeType: string2(),
  _meta: defaultOnError(record(string2(), unknown()).nullish(), () => void 0)
});
var zResourceLink = object({
  annotations: defaultOnError(zAnnotations.nullish(), () => void 0),
  description: defaultOnError(string2().nullish(), () => void 0),
  mimeType: defaultOnError(string2().nullish(), () => void 0),
  name: string2(),
  size: defaultOnError(wideInt().nullish(), () => void 0),
  title: defaultOnError(string2().nullish(), () => void 0),
  uri: string2(),
  _meta: defaultOnError(record(string2(), unknown()).nullish(), () => void 0)
});
var zTextResourceContents = object({
  mimeType: defaultOnError(string2().nullish(), () => void 0),
  text: string2(),
  uri: string2(),
  _meta: defaultOnError(record(string2(), unknown()).nullish(), () => void 0)
});
var zBlobResourceContents = object({
  blob: string2(),
  mimeType: defaultOnError(string2().nullish(), () => void 0),
  uri: string2(),
  _meta: defaultOnError(record(string2(), unknown()).nullish(), () => void 0)
});
var zEmbeddedResourceResource = union([
  zTextResourceContents,
  zBlobResourceContents
]);
var zEmbeddedResource = object({
  annotations: defaultOnError(zAnnotations.nullish(), () => void 0),
  resource: zEmbeddedResourceResource,
  _meta: defaultOnError(record(string2(), unknown()).nullish(), () => void 0)
});
var zContentBlock = union([
  zTextContent.and(object({
    type: literal("text")
  })),
  zImageContent.and(object({
    type: literal("image")
  })),
  zAudioContent.and(object({
    type: literal("audio")
  })),
  zResourceLink.and(object({
    type: literal("resource_link")
  })),
  zEmbeddedResource.and(object({
    type: literal("resource")
  }))
]);
var zContent = object({
  content: zContentBlock,
  _meta: defaultOnError(record(string2(), unknown()).nullish(), () => void 0)
});
var zDiff = object({
  path: string2(),
  oldText: defaultOnError(string2().nullish(), () => void 0),
  newText: string2(),
  _meta: defaultOnError(record(string2(), unknown()).nullish(), () => void 0)
});
var zTerminalId = string2();
var zTerminal = object({
  terminalId: zTerminalId,
  _meta: defaultOnError(record(string2(), unknown()).nullish(), () => void 0)
});
var zSessionReference = object({
  sessionId: zSessionId,
  _meta: defaultOnError(record(string2(), unknown()).nullish(), () => void 0)
});
var zToolCallContent = union([
  zContent.and(object({
    type: literal("content")
  })),
  zDiff.and(object({
    type: literal("diff")
  })),
  zTerminal.and(object({
    type: literal("terminal")
  })),
  zSessionReference.and(object({
    type: literal("session")
  }))
]);
var zToolCallLocation = object({
  path: string2(),
  line: defaultOnError(int().gte(0).max(4294967295, {
    error: "Invalid value: Expected uint32 to be <= 4294967295"
  }).nullish(), () => void 0),
  _meta: defaultOnError(record(string2(), unknown()).nullish(), () => void 0)
});
var zToolCallUpdate = object({
  toolCallId: zToolCallId,
  kind: defaultOnError(zToolKind.nullish(), () => void 0),
  status: defaultOnError(zToolCallStatus.nullish(), () => void 0),
  title: defaultOnError(string2().nullish(), () => void 0),
  name: defaultOnError(string2().nullish(), () => void 0),
  content: defaultOnError(vecSkipError(zToolCallContent).nullish(), () => void 0),
  locations: defaultOnError(vecSkipError(zToolCallLocation).nullish(), () => void 0),
  rawInput: defaultOnError(unknown().optional(), () => void 0),
  rawOutput: defaultOnError(unknown().optional(), () => void 0),
  _meta: defaultOnError(record(string2(), unknown()).nullish(), () => void 0)
});
var zPermissionOptionId = string2();
var zPermissionOptionKind = union([
  literal("allow_once"),
  literal("allow_always"),
  literal("reject_once"),
  literal("reject_always")
]);
var zPermissionOption = object({
  optionId: zPermissionOptionId,
  name: string2(),
  kind: zPermissionOptionKind,
  _meta: defaultOnError(record(string2(), unknown()).nullish(), () => void 0)
});
var zRequestPermissionRequest = object({
  sessionId: zSessionId,
  toolCall: zToolCallUpdate,
  options: array(zPermissionOption),
  _meta: defaultOnError(record(string2(), unknown()).nullish(), () => void 0)
});
var zEnvVariable = object({
  name: string2(),
  value: string2(),
  _meta: defaultOnError(record(string2(), unknown()).nullish(), () => void 0)
});
var zCreateTerminalRequest = object({
  sessionId: zSessionId,
  command: string2(),
  args: defaultOnNull(array(string2()), () => []).optional(),
  env: defaultOnNull(array(zEnvVariable), () => []).optional(),
  cwd: string2().nullish(),
  outputByteLimit: wideInt().gte(0).nullish(),
  _meta: defaultOnError(record(string2(), unknown()).nullish(), () => void 0)
});
var zTerminalOutputRequest = object({
  sessionId: zSessionId,
  terminalId: zTerminalId,
  _meta: defaultOnError(record(string2(), unknown()).nullish(), () => void 0)
});
var zReleaseTerminalRequest = object({
  sessionId: zSessionId,
  terminalId: zTerminalId,
  _meta: defaultOnError(record(string2(), unknown()).nullish(), () => void 0)
});
var zWaitForTerminalExitRequest = object({
  sessionId: zSessionId,
  terminalId: zTerminalId,
  _meta: defaultOnError(record(string2(), unknown()).nullish(), () => void 0)
});
var zKillTerminalRequest = object({
  sessionId: zSessionId,
  terminalId: zTerminalId,
  _meta: defaultOnError(record(string2(), unknown()).nullish(), () => void 0)
});
var zElicitationSessionScope = object({
  sessionId: zSessionId,
  toolCallId: defaultOnError(zToolCallId.nullish(), () => void 0)
});
var zElicitationRequestScope = object({
  requestId: zRequestId
});
var zElicitationSchemaType = literal("object");
var zStringFormat = union([
  literal("email"),
  literal("uri"),
  literal("date"),
  literal("date-time")
]);
var zEnumOption = object({
  const: string2(),
  title: string2(),
  description: defaultOnError(string2().nullish(), () => void 0),
  _meta: defaultOnError(record(string2(), unknown()).nullish(), () => void 0)
});
var zStringPropertySchema = object({
  title: defaultOnError(string2().nullish(), () => void 0),
  description: defaultOnError(string2().nullish(), () => void 0),
  minLength: int().gte(0).max(4294967295, {
    error: "Invalid value: Expected uint32 to be <= 4294967295"
  }).nullish(),
  maxLength: int().gte(0).max(4294967295, {
    error: "Invalid value: Expected uint32 to be <= 4294967295"
  }).nullish(),
  pattern: string2().nullish(),
  format: zStringFormat.nullish(),
  default: defaultOnError(string2().nullish(), () => void 0),
  enum: array(string2()).nullish(),
  oneOf: array(zEnumOption).nullish(),
  _meta: defaultOnError(record(string2(), unknown()).nullish(), () => void 0)
});
var zNumberPropertySchema = object({
  title: defaultOnError(string2().nullish(), () => void 0),
  description: defaultOnError(string2().nullish(), () => void 0),
  minimum: number2().nullish(),
  maximum: number2().nullish(),
  default: defaultOnError(number2().nullish(), () => void 0),
  _meta: defaultOnError(record(string2(), unknown()).nullish(), () => void 0)
});
var zIntegerPropertySchema = object({
  title: defaultOnError(string2().nullish(), () => void 0),
  description: defaultOnError(string2().nullish(), () => void 0),
  minimum: wideInt().nullish(),
  maximum: wideInt().nullish(),
  default: defaultOnError(wideInt().nullish(), () => void 0),
  _meta: defaultOnError(record(string2(), unknown()).nullish(), () => void 0)
});
var zBooleanPropertySchema = object({
  title: defaultOnError(string2().nullish(), () => void 0),
  description: defaultOnError(string2().nullish(), () => void 0),
  default: defaultOnError(boolean2().nullish(), () => void 0),
  _meta: defaultOnError(record(string2(), unknown()).nullish(), () => void 0)
});
var zStringMultiSelectItems = object({
  enum: array(string2()),
  _meta: defaultOnError(record(string2(), unknown()).nullish(), () => void 0)
});
var zTitledMultiSelectItems = object({
  anyOf: array(zEnumOption),
  _meta: defaultOnError(record(string2(), unknown()).nullish(), () => void 0)
});
var zMultiSelectItems = preserveCustomPayload(union([
  zStringMultiSelectItems.and(object({
    type: literal("string")
  })),
  excludeKnownTags(object({
    type: string2()
  }), "type", ["string"]),
  zTitledMultiSelectItems
]), "type", ["string"]);
var zMultiSelectPropertySchema = object({
  title: defaultOnError(string2().nullish(), () => void 0),
  description: defaultOnError(string2().nullish(), () => void 0),
  minItems: wideInt().gte(0).nullish(),
  maxItems: wideInt().gte(0).nullish(),
  items: zMultiSelectItems,
  default: defaultOnError(vecSkipError(string2()).nullish(), () => void 0),
  _meta: defaultOnError(record(string2(), unknown()).nullish(), () => void 0)
});
var zElicitationPropertySchema = preserveCustomPayload(union([
  zStringPropertySchema.and(object({
    type: literal("string")
  })),
  zNumberPropertySchema.and(object({
    type: literal("number")
  })),
  zIntegerPropertySchema.and(object({
    type: literal("integer")
  })),
  zBooleanPropertySchema.and(object({
    type: literal("boolean")
  })),
  zMultiSelectPropertySchema.and(object({
    type: literal("array")
  })),
  excludeKnownTags(object({
    type: string2()
  }), "type", ["array", "boolean", "integer", "number", "string"])
]), "type", ["array", "boolean", "integer", "number", "string"]);
var zElicitationSchema = object({
  type: defaultOnError(zElicitationSchemaType.optional().default("object"), () => "object"),
  title: defaultOnError(string2().nullish(), () => void 0),
  properties: record(string2(), zElicitationPropertySchema).optional().default({}),
  required: array(string2()).nullish(),
  description: defaultOnError(string2().nullish(), () => void 0),
  _meta: defaultOnError(record(string2(), unknown()).nullish(), () => void 0)
});
var zElicitationFormMode = intersection(union([zElicitationSessionScope, zElicitationRequestScope]), object({
  requestedSchema: zElicitationSchema
}));
var zElicitationId = string2();
var zElicitationUrlMode = intersection(union([zElicitationSessionScope, zElicitationRequestScope]), object({
  elicitationId: zElicitationId,
  url: url()
}));
var zCreateElicitationRequest = preserveCustomPayload(intersection(union([
  zElicitationFormMode.and(object({
    mode: literal("form")
  })),
  zElicitationUrlMode.and(object({
    mode: literal("url")
  })),
  excludeKnownTags(intersection(union([zElicitationSessionScope, zElicitationRequestScope]), object({
    mode: string2()
  })), "mode", ["form", "url"])
]), object({
  message: string2(),
  _meta: defaultOnError(record(string2(), unknown()).nullish(), () => void 0)
})), "mode", ["form", "url"]);
var zExtRequest = unknown();
var zAgentRequest = object({
  id: zRequestId,
  method: string2(),
  params: union([
    zWriteTextFileRequest,
    zReadTextFileRequest,
    zRequestPermissionRequest,
    zCreateTerminalRequest,
    zTerminalOutputRequest,
    zReleaseTerminalRequest,
    zWaitForTerminalExitRequest,
    zKillTerminalRequest,
    zCreateElicitationRequest,
    zExtRequest
  ]).nullish()
});
var zProtocolVersion = int().gte(0).lte(65535);
var zPromptCapabilities = object({
  image: defaultOnError(boolean2().optional().default(false), () => false),
  audio: defaultOnError(boolean2().optional().default(false), () => false),
  embeddedContext: defaultOnError(boolean2().optional().default(false), () => false),
  _meta: defaultOnError(record(string2(), unknown()).nullish(), () => void 0)
});
var zMcpCapabilities = object({
  http: defaultOnError(boolean2().optional().default(false), () => false),
  sse: defaultOnError(boolean2().optional().default(false), () => false),
  _meta: defaultOnError(record(string2(), unknown()).nullish(), () => void 0)
});
var zSessionListCapabilities = object({
  _meta: defaultOnError(record(string2(), unknown()).nullish(), () => void 0)
});
var zSessionDeleteCapabilities = object({
  _meta: defaultOnError(record(string2(), unknown()).nullish(), () => void 0)
});
var zSessionAdditionalDirectoriesCapabilities = object({
  _meta: defaultOnError(record(string2(), unknown()).nullish(), () => void 0)
});
var zSessionSystemPromptOverrideCapabilities = object({
  _meta: defaultOnError(record(string2(), unknown()).nullish(), () => void 0)
});
var zSessionSystemPromptModeCapabilities = object({
  override: defaultOnError(zSessionSystemPromptOverrideCapabilities.nullish(), () => void 0),
  _meta: defaultOnError(record(string2(), unknown()).nullish(), () => void 0)
});
var zSessionSystemPromptCapabilities = object({
  mode: defaultOnError(zSessionSystemPromptModeCapabilities.nullish(), () => void 0),
  _meta: defaultOnError(record(string2(), unknown()).nullish(), () => void 0)
});
var zSessionResumeCapabilities = object({
  _meta: defaultOnError(record(string2(), unknown()).nullish(), () => void 0)
});
var zSessionCloseCapabilities = object({
  _meta: defaultOnError(record(string2(), unknown()).nullish(), () => void 0)
});
var zSessionCapabilities = object({
  list: defaultOnError(zSessionListCapabilities.nullish(), () => void 0),
  delete: defaultOnError(zSessionDeleteCapabilities.nullish(), () => void 0),
  additionalDirectories: defaultOnError(zSessionAdditionalDirectoriesCapabilities.nullish(), () => void 0),
  systemPrompt: defaultOnError(zSessionSystemPromptCapabilities.nullish(), () => void 0),
  resume: defaultOnError(zSessionResumeCapabilities.nullish(), () => void 0),
  close: defaultOnError(zSessionCloseCapabilities.nullish(), () => void 0),
  _meta: defaultOnError(record(string2(), unknown()).nullish(), () => void 0)
});
var zLogoutCapabilities = object({
  _meta: defaultOnError(record(string2(), unknown()).nullish(), () => void 0)
});
var zAgentAuthCapabilities = object({
  logout: defaultOnError(zLogoutCapabilities.nullish(), () => void 0),
  _meta: defaultOnError(record(string2(), unknown()).nullish(), () => void 0)
});
var zAgentCapabilities = object({
  loadSession: defaultOnError(boolean2().optional().default(false), () => false),
  promptCapabilities: defaultOnError(zPromptCapabilities.optional().default({
    image: false,
    audio: false,
    embeddedContext: false
  }), () => ({
    image: false,
    audio: false,
    embeddedContext: false
  })),
  mcpCapabilities: defaultOnError(zMcpCapabilities.optional().default({ http: false, sse: false }), () => ({ http: false, sse: false })),
  sessionCapabilities: defaultOnError(zSessionCapabilities.optional().default({}), () => ({})),
  auth: defaultOnError(zAgentAuthCapabilities.optional().default({}), () => ({})),
  _meta: defaultOnError(record(string2(), unknown()).nullish(), () => void 0)
});
var zAuthMethodId = string2();
var zAuthMethodTerminal = object({
  id: zAuthMethodId,
  name: string2(),
  description: defaultOnError(string2().nullish(), () => void 0),
  args: defaultOnNull(array(string2()), () => []).optional(),
  env: defaultOnNull(record(string2(), string2()), () => ({})).optional(),
  _meta: defaultOnError(record(string2(), unknown()).nullish(), () => void 0)
});
var zAuthMethodAgent = object({
  id: zAuthMethodId,
  name: string2(),
  description: defaultOnError(string2().nullish(), () => void 0),
  _meta: defaultOnError(record(string2(), unknown()).nullish(), () => void 0)
});
var zAuthMethod = union([
  zAuthMethodTerminal.and(object({
    type: literal("terminal")
  })),
  zAuthMethodAgent
]);
var zImplementation = object({
  name: string2(),
  title: defaultOnError(string2().nullish(), () => void 0),
  version: string2(),
  _meta: defaultOnError(record(string2(), unknown()).nullish(), () => void 0)
});
var zInitializeResponse = object({
  protocolVersion: zProtocolVersion,
  agentCapabilities: defaultOnError(zAgentCapabilities.optional().default({
    loadSession: false,
    promptCapabilities: {
      image: false,
      audio: false,
      embeddedContext: false
    },
    mcpCapabilities: { http: false, sse: false },
    sessionCapabilities: {},
    auth: {}
  }), () => ({
    loadSession: false,
    promptCapabilities: {
      image: false,
      audio: false,
      embeddedContext: false
    },
    mcpCapabilities: { http: false, sse: false },
    sessionCapabilities: {},
    auth: {}
  })),
  authMethods: defaultOnError(vecSkipError(zAuthMethod).optional().default([]), () => []),
  agentInfo: defaultOnError(zImplementation.nullish(), () => void 0),
  _meta: defaultOnError(record(string2(), unknown()).nullish(), () => void 0)
});
var zAuthenticateResponse = object({
  _meta: defaultOnError(record(string2(), unknown()).nullish(), () => void 0)
});
var zLogoutResponse = object({
  _meta: defaultOnError(record(string2(), unknown()).nullish(), () => void 0)
});
var zSessionModeId = string2();
var zSessionMode = object({
  id: zSessionModeId,
  name: string2(),
  description: defaultOnError(string2().nullish(), () => void 0),
  _meta: defaultOnError(record(string2(), unknown()).nullish(), () => void 0)
});
var zSessionModeState = object({
  currentModeId: zSessionModeId,
  availableModes: requiredDefaultOnError(vecSkipError(zSessionMode), () => []),
  _meta: defaultOnError(record(string2(), unknown()).nullish(), () => void 0)
});
var zSessionConfigId = string2();
var zSessionConfigOptionCategory = union([
  literal("mode"),
  literal("model"),
  literal("model_config"),
  literal("thought_level"),
  string2()
]);
var zSessionConfigValueId = string2();
var zSessionConfigSelectOption = object({
  value: zSessionConfigValueId,
  name: string2(),
  description: defaultOnError(string2().nullish(), () => void 0),
  _meta: defaultOnError(record(string2(), unknown()).nullish(), () => void 0)
});
var zSessionConfigGroupId = string2();
var zSessionConfigSelectGroup = object({
  group: zSessionConfigGroupId,
  name: string2(),
  options: requiredDefaultOnError(vecSkipError(zSessionConfigSelectOption), () => []),
  _meta: defaultOnError(record(string2(), unknown()).nullish(), () => void 0)
});
var zSessionConfigSelectOptions = union([
  array(zSessionConfigSelectOption),
  array(zSessionConfigSelectGroup)
]);
var zSessionConfigSelect = object({
  currentValue: zSessionConfigValueId,
  options: zSessionConfigSelectOptions
});
var zSessionConfigBoolean = object({
  currentValue: boolean2()
});
var zSessionConfigOption = intersection(union([
  zSessionConfigSelect.and(object({
    type: literal("select")
  })),
  zSessionConfigBoolean.and(object({
    type: literal("boolean")
  }))
]), object({
  id: zSessionConfigId,
  name: string2(),
  description: defaultOnError(string2().nullish(), () => void 0),
  category: defaultOnError(zSessionConfigOptionCategory.nullish(), () => void 0),
  _meta: defaultOnError(record(string2(), unknown()).nullish(), () => void 0)
}));
var zNewSessionResponse = object({
  sessionId: zSessionId,
  modes: defaultOnError(zSessionModeState.nullish(), () => void 0),
  configOptions: defaultOnError(vecSkipError(zSessionConfigOption).nullish(), () => void 0),
  _meta: defaultOnError(record(string2(), unknown()).nullish(), () => void 0)
});
var zLoadSessionResponse = object({
  modes: defaultOnError(zSessionModeState.nullish(), () => void 0),
  configOptions: defaultOnError(vecSkipError(zSessionConfigOption).nullish(), () => void 0),
  _meta: defaultOnError(record(string2(), unknown()).nullish(), () => void 0)
});
var zSessionInfo = object({
  sessionId: zSessionId,
  cwd: string2(),
  additionalDirectories: defaultOnError(vecSkipError(string2()).optional(), () => []),
  title: defaultOnError(string2().nullish(), () => void 0),
  updatedAt: defaultOnError(string2().nullish(), () => void 0),
  _meta: defaultOnError(record(string2(), unknown()).nullish(), () => void 0)
});
var zListSessionsResponse = object({
  sessions: requiredDefaultOnError(vecSkipError(zSessionInfo), () => []),
  nextCursor: defaultOnError(string2().nullish(), () => void 0),
  _meta: defaultOnError(record(string2(), unknown()).nullish(), () => void 0)
});
var zDeleteSessionResponse = object({
  _meta: defaultOnError(record(string2(), unknown()).nullish(), () => void 0)
});
var zResumeSessionResponse = object({
  modes: defaultOnError(zSessionModeState.nullish(), () => void 0),
  configOptions: defaultOnError(vecSkipError(zSessionConfigOption).nullish(), () => void 0),
  _meta: defaultOnError(record(string2(), unknown()).nullish(), () => void 0)
});
var zCloseSessionResponse = object({
  _meta: defaultOnError(record(string2(), unknown()).nullish(), () => void 0)
});
var zSetSessionModeResponse = object({
  _meta: defaultOnError(record(string2(), unknown()).nullish(), () => void 0)
});
var zSetSessionConfigOptionResponse = object({
  configOptions: requiredDefaultOnError(vecSkipError(zSessionConfigOption), () => []),
  _meta: defaultOnError(record(string2(), unknown()).nullish(), () => void 0)
});
var zStopReason = union([
  literal("end_turn"),
  literal("max_tokens"),
  literal("max_turn_requests"),
  literal("refusal"),
  literal("cancelled")
]);
var zPromptResponse = object({
  stopReason: zStopReason,
  _meta: defaultOnError(record(string2(), unknown()).nullish(), () => void 0)
});
var zExtResponse = unknown();
var zErrorCode = union([
  literal(-32700),
  literal(-32600),
  literal(-32601),
  literal(-32602),
  literal(-32603),
  literal(-32800),
  literal(-32e3),
  literal(-32002),
  int().min(-2147483648, {
    error: "Invalid value: Expected int32 to be >= -2147483648"
  }).max(2147483647, {
    error: "Invalid value: Expected int32 to be <= 2147483647"
  })
]);
var zError = object({
  code: zErrorCode,
  message: string2(),
  data: defaultOnError(unknown().optional(), () => void 0)
});
var zAgentResponse = union([
  object({
    id: zRequestId,
    result: union([
      zInitializeResponse,
      zAuthenticateResponse,
      zLogoutResponse,
      zNewSessionResponse,
      zLoadSessionResponse,
      zListSessionsResponse,
      zDeleteSessionResponse,
      zResumeSessionResponse,
      zCloseSessionResponse,
      zSetSessionModeResponse,
      zSetSessionConfigOptionResponse,
      zPromptResponse,
      zExtResponse
    ])
  }),
  object({
    id: zRequestId,
    error: zError
  })
]);
var zMessageId = string2();
var zContentChunk = object({
  content: zContentBlock,
  messageId: defaultOnError(zMessageId.nullish(), () => void 0),
  _meta: defaultOnError(record(string2(), unknown()).nullish(), () => void 0)
});
var zToolCall = object({
  toolCallId: zToolCallId,
  title: string2(),
  name: defaultOnError(string2().nullish(), () => void 0),
  kind: defaultOnError(zToolKind.optional(), () => void 0),
  status: defaultOnError(zToolCallStatus.optional(), () => void 0),
  content: defaultOnError(vecSkipError(zToolCallContent).optional(), () => []),
  locations: defaultOnError(vecSkipError(zToolCallLocation).optional(), () => []),
  rawInput: defaultOnError(unknown().optional(), () => void 0),
  rawOutput: defaultOnError(unknown().optional(), () => void 0),
  _meta: defaultOnError(record(string2(), unknown()).nullish(), () => void 0)
});
var zPlanEntryPriority = union([
  literal("high"),
  literal("medium"),
  literal("low")
]);
var zPlanEntryStatus = union([
  literal("pending"),
  literal("in_progress"),
  literal("completed")
]);
var zPlanEntry = object({
  content: string2(),
  priority: zPlanEntryPriority,
  status: zPlanEntryStatus,
  _meta: defaultOnError(record(string2(), unknown()).nullish(), () => void 0)
});
var zPlan = object({
  entries: requiredDefaultOnError(vecSkipError(zPlanEntry), () => []),
  _meta: defaultOnError(record(string2(), unknown()).nullish(), () => void 0)
});
var zPlanId = string2();
var zPlanItems = object({
  planId: zPlanId,
  entries: requiredDefaultOnError(vecSkipError(zPlanEntry), () => []),
  _meta: defaultOnError(record(string2(), unknown()).nullish(), () => void 0)
});
var zPlanMarkdown = object({
  planId: zPlanId,
  content: string2(),
  path: defaultOnError(string2().nullish(), () => void 0),
  _meta: defaultOnError(record(string2(), unknown()).nullish(), () => void 0)
});
var zPlanUpdateContent = union([
  zPlanItems.and(object({
    type: literal("items")
  })),
  zPlanMarkdown.and(object({
    type: literal("markdown")
  }))
]);
var zPlanUpdate = object({
  plan: zPlanUpdateContent,
  _meta: defaultOnError(record(string2(), unknown()).nullish(), () => void 0)
});
var zPlanRemoved = object({
  planId: zPlanId,
  _meta: defaultOnError(record(string2(), unknown()).nullish(), () => void 0)
});
var zUnstructuredCommandInput = object({
  hint: string2(),
  _meta: defaultOnError(record(string2(), unknown()).nullish(), () => void 0)
});
var zAvailableCommandInput = zUnstructuredCommandInput;
var zAvailableCommand = object({
  name: string2(),
  description: string2(),
  input: defaultOnError(zAvailableCommandInput.nullish(), () => void 0),
  _meta: defaultOnError(record(string2(), unknown()).nullish(), () => void 0)
});
var zAvailableCommandsUpdate = object({
  availableCommands: requiredDefaultOnError(vecSkipError(zAvailableCommand), () => []),
  _meta: defaultOnError(record(string2(), unknown()).nullish(), () => void 0)
});
var zCurrentModeUpdate = object({
  currentModeId: zSessionModeId,
  _meta: defaultOnError(record(string2(), unknown()).nullish(), () => void 0)
});
var zConfigOptionUpdate = object({
  configOptions: requiredDefaultOnError(vecSkipError(zSessionConfigOption), () => []),
  _meta: defaultOnError(record(string2(), unknown()).nullish(), () => void 0)
});
var zSessionInfoUpdate = object({
  title: defaultOnError(string2().nullish(), () => void 0),
  updatedAt: defaultOnError(string2().nullish(), () => void 0),
  _meta: defaultOnError(record(string2(), unknown()).nullish(), () => void 0)
});
var zCost = object({
  amount: number2(),
  currency: string2(),
  _meta: defaultOnError(record(string2(), unknown()).nullish(), () => void 0)
});
var zUsageUpdate = object({
  used: wideInt().gte(0),
  size: wideInt().gte(0),
  cost: defaultOnError(zCost.nullish(), () => void 0),
  _meta: defaultOnError(record(string2(), unknown()).nullish(), () => void 0)
});
var zNoticeSeverity = union([
  literal("info"),
  literal("warning"),
  literal("error"),
  string2()
]);
var zNotice = object({
  severity: zNoticeSeverity,
  title: string2().min(1),
  description: defaultOnError(string2().nullish(), () => void 0),
  _meta: defaultOnError(record(string2(), unknown()).nullish(), () => void 0)
});
var zCompactionId = string2();
var zCompactionStatus = union([
  literal("in_progress"),
  literal("completed"),
  literal("failed"),
  literal("cancelled"),
  string2()
]);
var zCompactionUpdate = object({
  compactionId: zCompactionId,
  status: zCompactionStatus,
  summary: defaultOnError(vecSkipError(zContentBlock).nullish(), () => void 0),
  error: defaultOnError(string2().nullish(), () => void 0),
  _meta: defaultOnError(record(string2(), unknown()).nullish(), () => void 0)
});
var zCompactionSummaryChunk = object({
  compactionId: zCompactionId,
  content: zContentBlock,
  _meta: defaultOnError(record(string2(), unknown()).nullish(), () => void 0)
});
var zSessionCancelCapabilities = object({
  _meta: defaultOnError(record(string2(), unknown()).nullish(), () => void 0)
});
var zSubagentSessionCapabilities = object({
  cancel: defaultOnError(zSessionCancelCapabilities.nullish(), () => void 0),
  _meta: defaultOnError(record(string2(), unknown()).nullish(), () => void 0)
});
var zRunningStateUpdate = object({
  _meta: defaultOnError(record(string2(), unknown()).nullish(), () => void 0)
});
var zErrorStopReason = object({
  error: defaultOnError(zError.nullish(), () => void 0)
});
var zIdleStateUpdate = defaultOnErrorOptionalStringTag(preserveCustomPayload(intersection(union([
  object({
    stopReason: literal("end_turn")
  }),
  object({
    stopReason: literal("max_tokens")
  }),
  object({
    stopReason: literal("max_turn_requests")
  }),
  object({
    stopReason: literal("refusal")
  }),
  object({
    stopReason: literal("cancelled")
  }),
  zErrorStopReason.and(object({
    stopReason: literal("error")
  })),
  excludeKnownTags(object({
    stopReason: string2()
  }), "stopReason", [
    "cancelled",
    "end_turn",
    "error",
    "max_tokens",
    "max_turn_requests",
    "refusal"
  ]),
  object({
    stopReason: _null3().optional()
  })
]), object({
  _meta: defaultOnError(record(string2(), unknown()).nullish(), () => void 0),
  stopReason: defaultOnError(string2().nullish(), () => void 0)
})), "stopReason", [
  "cancelled",
  "end_turn",
  "error",
  "max_tokens",
  "max_turn_requests",
  "refusal"
]), "stopReason");
var zRequiresActionStateUpdate = object({
  _meta: defaultOnError(record(string2(), unknown()).nullish(), () => void 0)
});
var zUnknownStateUpdate = object({
  _meta: defaultOnError(record(string2(), unknown()).nullish(), () => void 0)
});
var zStateUpdate = preserveCustomPayload(union([
  zRunningStateUpdate.and(object({
    state: literal("running")
  })),
  zIdleStateUpdate.and(object({
    state: literal("idle")
  })),
  zRequiresActionStateUpdate.and(object({
    state: literal("requires_action")
  })),
  zUnknownStateUpdate.and(object({
    state: literal("unknown")
  })),
  excludeKnownTags(object({
    state: string2()
  }), "state", ["idle", "requires_action", "running", "unknown"])
]), "state", ["idle", "requires_action", "running", "unknown"]);
var zSubagentUpdate = object({
  sessionId: zSessionId,
  title: defaultOnError(string2().nullish(), () => void 0),
  description: defaultOnError(string2().nullish(), () => void 0),
  capabilities: defaultOnError(zSubagentSessionCapabilities.nullish(), () => void 0),
  state: defaultOnError(zStateUpdate.nullish(), () => void 0),
  cwd: string2().nullish(),
  additionalDirectories: array(string2()).nullish(),
  _meta: defaultOnError(record(string2(), unknown()).nullish(), () => void 0)
});
var zSessionMessage = object({
  messageId: zMessageId,
  senderSessionId: defaultOnError(zSessionId.nullish(), () => void 0),
  recipientSessionId: defaultOnError(zSessionId.nullish(), () => void 0),
  senderMessageId: defaultOnError(zMessageId.nullish(), () => void 0),
  recipientMessageId: defaultOnError(zMessageId.nullish(), () => void 0),
  content: defaultOnError(vecSkipError(zContentBlock).nullish(), () => void 0),
  _meta: defaultOnError(record(string2(), unknown()).nullish(), () => void 0)
});
var zSessionMessageChunk = object({
  messageId: zMessageId,
  content: zContentBlock,
  _meta: defaultOnError(record(string2(), unknown()).nullish(), () => void 0)
});
var zSessionUpdate = union([
  zContentChunk.and(object({
    sessionUpdate: literal("user_message_chunk")
  })),
  zContentChunk.and(object({
    sessionUpdate: literal("agent_message_chunk")
  })),
  zContentChunk.and(object({
    sessionUpdate: literal("agent_thought_chunk")
  })),
  zToolCall.and(object({
    sessionUpdate: literal("tool_call")
  })),
  zToolCallUpdate.and(object({
    sessionUpdate: literal("tool_call_update")
  })),
  zPlan.and(object({
    sessionUpdate: literal("plan")
  })),
  zPlanUpdate.and(object({
    sessionUpdate: literal("plan_update")
  })),
  zPlanRemoved.and(object({
    sessionUpdate: literal("plan_removed")
  })),
  zAvailableCommandsUpdate.and(object({
    sessionUpdate: literal("available_commands_update")
  })),
  zCurrentModeUpdate.and(object({
    sessionUpdate: literal("current_mode_update")
  })),
  zConfigOptionUpdate.and(object({
    sessionUpdate: literal("config_option_update")
  })),
  zSessionInfoUpdate.and(object({
    sessionUpdate: literal("session_info_update")
  })),
  zUsageUpdate.and(object({
    sessionUpdate: literal("usage_update")
  })),
  zNotice.and(object({
    sessionUpdate: literal("notice")
  })),
  zCompactionUpdate.and(object({
    sessionUpdate: literal("compaction_update")
  })),
  zCompactionSummaryChunk.and(object({
    sessionUpdate: literal("compaction_summary_chunk")
  })),
  zSubagentUpdate.and(object({
    sessionUpdate: literal("subagent_update")
  })),
  zSessionMessage.and(object({
    sessionUpdate: literal("session_message")
  })),
  zSessionMessageChunk.and(object({
    sessionUpdate: literal("session_message_chunk")
  }))
]);
var zSessionNotification = object({
  sessionId: zSessionId,
  update: zSessionUpdate,
  _meta: defaultOnError(record(string2(), unknown()).nullish(), () => void 0)
});
var zCompleteElicitationNotification = object({
  elicitationId: zElicitationId,
  _meta: defaultOnError(record(string2(), unknown()).nullish(), () => void 0)
});
var zExtNotification = unknown();
var zAgentNotification = object({
  method: string2(),
  params: union([
    zSessionNotification,
    zCompleteElicitationNotification,
    zExtNotification
  ]).nullish()
});
var zFileSystemCapabilities = object({
  readTextFile: defaultOnError(boolean2().optional().default(false), () => false),
  writeTextFile: defaultOnError(boolean2().optional().default(false), () => false),
  _meta: defaultOnError(record(string2(), unknown()).nullish(), () => void 0)
});
var zCompactionCapabilities = record(string2(), unknown());
var zBooleanConfigOptionCapabilities = object({
  _meta: defaultOnError(record(string2(), unknown()).nullish(), () => void 0)
});
var zSessionConfigOptionsCapabilities = object({
  boolean: defaultOnError(zBooleanConfigOptionCapabilities.nullish(), () => void 0),
  _meta: defaultOnError(record(string2(), unknown()).nullish(), () => void 0)
});
var zNoticeCapabilities = record(string2(), unknown());
var zClientSessionCapabilities = object({
  compaction: defaultOnError(zCompactionCapabilities.nullish(), () => void 0),
  configOptions: defaultOnError(zSessionConfigOptionsCapabilities.nullish(), () => void 0),
  notices: defaultOnError(zNoticeCapabilities.nullish(), () => void 0),
  _meta: defaultOnError(record(string2(), unknown()).nullish(), () => void 0)
});
var zSubagentCapabilities = object({
  _meta: defaultOnError(record(string2(), unknown()).nullish(), () => void 0)
});
var zPlanCapabilities = object({
  _meta: defaultOnError(record(string2(), unknown()).nullish(), () => void 0)
});
var zAuthCapabilities = object({
  terminal: defaultOnError(boolean2().optional().default(false), () => false),
  _meta: defaultOnError(record(string2(), unknown()).nullish(), () => void 0)
});
var zElicitationFormCapabilities = object({
  _meta: defaultOnError(record(string2(), unknown()).nullish(), () => void 0)
});
var zElicitationUrlCapabilities = object({
  _meta: defaultOnError(record(string2(), unknown()).nullish(), () => void 0)
});
var zElicitationCapabilities = object({
  form: defaultOnError(zElicitationFormCapabilities.nullish(), () => void 0),
  url: defaultOnError(zElicitationUrlCapabilities.nullish(), () => void 0),
  _meta: defaultOnError(record(string2(), unknown()).nullish(), () => void 0)
});
var zClientCapabilities = object({
  fs: defaultOnError(zFileSystemCapabilities.optional().default({ readTextFile: false, writeTextFile: false }), () => ({ readTextFile: false, writeTextFile: false })),
  terminal: defaultOnError(boolean2().optional().default(false), () => false),
  session: defaultOnError(zClientSessionCapabilities.nullish(), () => void 0),
  subagents: defaultOnError(zSubagentCapabilities.nullish(), () => void 0),
  plan: defaultOnError(zPlanCapabilities.nullish(), () => void 0),
  auth: defaultOnError(zAuthCapabilities.optional().default({ terminal: false }), () => ({ terminal: false })),
  elicitation: defaultOnError(zElicitationCapabilities.nullish(), () => void 0),
  _meta: defaultOnError(record(string2(), unknown()).nullish(), () => void 0)
});
var zInitializeRequest = object({
  protocolVersion: zProtocolVersion,
  clientCapabilities: defaultOnError(zClientCapabilities.optional().default({
    fs: { readTextFile: false, writeTextFile: false },
    terminal: false,
    auth: { terminal: false }
  }), () => ({
    fs: { readTextFile: false, writeTextFile: false },
    terminal: false,
    auth: { terminal: false }
  })),
  clientInfo: defaultOnError(zImplementation.nullish(), () => void 0),
  _meta: defaultOnError(record(string2(), unknown()).nullish(), () => void 0)
});
var zAuthenticateRequest = object({
  methodId: zAuthMethodId,
  _meta: defaultOnError(record(string2(), unknown()).nullish(), () => void 0)
});
var zLogoutRequest = object({
  _meta: defaultOnError(record(string2(), unknown()).nullish(), () => void 0)
});
var zHttpHeader = object({
  name: string2(),
  value: string2(),
  _meta: defaultOnError(record(string2(), unknown()).nullish(), () => void 0)
});
var zMcpServerHttp = object({
  name: string2(),
  url: string2(),
  headers: defaultOnNull(array(zHttpHeader), () => []),
  _meta: defaultOnError(record(string2(), unknown()).nullish(), () => void 0)
});
var zMcpServerSse = object({
  name: string2(),
  url: string2(),
  headers: defaultOnNull(array(zHttpHeader), () => []),
  _meta: defaultOnError(record(string2(), unknown()).nullish(), () => void 0)
});
var zMcpServerStdio = object({
  name: string2(),
  command: string2(),
  args: defaultOnNull(array(string2()), () => []),
  env: defaultOnNull(array(zEnvVariable), () => []),
  _meta: defaultOnError(record(string2(), unknown()).nullish(), () => void 0)
});
var zMcpServer = union([
  zMcpServerHttp.and(object({
    type: literal("http")
  })),
  zMcpServerSse.and(object({
    type: literal("sse")
  })),
  untaggedFallback(zMcpServerStdio, "type", { allowed: ["stdio"] })
]);
var zSystemPromptMode = union([
  literal("append"),
  literal("override"),
  string2()
]);
var zSystemPrompt = object({
  mode: zSystemPromptMode,
  content: array(zContentBlock),
  _meta: defaultOnError(record(string2(), unknown()).nullish(), () => void 0)
});
var zNewSessionRequest = object({
  cwd: string2(),
  additionalDirectories: defaultOnNull(array(string2()), () => []).optional(),
  mcpServers: defaultOnNull(array(zMcpServer), () => []),
  systemPrompt: zSystemPrompt.nullish(),
  _meta: defaultOnError(record(string2(), unknown()).nullish(), () => void 0)
});
var zLoadSessionRequest = object({
  mcpServers: defaultOnNull(array(zMcpServer), () => []),
  cwd: string2(),
  additionalDirectories: defaultOnNull(array(string2()), () => []).optional(),
  sessionId: zSessionId,
  systemPrompt: zSystemPrompt.nullish(),
  _meta: defaultOnError(record(string2(), unknown()).nullish(), () => void 0)
});
var zListSessionsRequest = object({
  cwd: string2().nullish(),
  cursor: string2().nullish(),
  _meta: defaultOnError(record(string2(), unknown()).nullish(), () => void 0)
});
var zDeleteSessionRequest = object({
  sessionId: zSessionId,
  _meta: defaultOnError(record(string2(), unknown()).nullish(), () => void 0)
});
var zResumeSessionRequest = object({
  sessionId: zSessionId,
  cwd: string2(),
  additionalDirectories: defaultOnNull(array(string2()), () => []).optional(),
  mcpServers: defaultOnNull(array(zMcpServer), () => []).optional(),
  systemPrompt: zSystemPrompt.nullish(),
  _meta: defaultOnError(record(string2(), unknown()).nullish(), () => void 0)
});
var zCloseSessionRequest = object({
  sessionId: zSessionId,
  _meta: defaultOnError(record(string2(), unknown()).nullish(), () => void 0)
});
var zSetSessionModeRequest = object({
  sessionId: zSessionId,
  modeId: zSessionModeId,
  _meta: defaultOnError(record(string2(), unknown()).nullish(), () => void 0)
});
var zSetSessionConfigOptionRequest = intersection(union([
  object({
    type: literal("boolean"),
    value: boolean2()
  }),
  untaggedFallback(object({
    value: zSessionConfigValueId
  }), "type", { reserved: ["boolean"] })
]), object({
  sessionId: zSessionId,
  configId: zSessionConfigId,
  _meta: defaultOnError(record(string2(), unknown()).nullish(), () => void 0)
}));
var zPromptRequest = object({
  sessionId: zSessionId,
  prompt: array(zContentBlock),
  _meta: defaultOnError(record(string2(), unknown()).nullish(), () => void 0)
});
var zClientRequest = object({
  id: zRequestId,
  method: string2(),
  params: union([
    zInitializeRequest,
    zAuthenticateRequest,
    zLogoutRequest,
    zNewSessionRequest,
    zLoadSessionRequest,
    zListSessionsRequest,
    zDeleteSessionRequest,
    zResumeSessionRequest,
    zCloseSessionRequest,
    zSetSessionModeRequest,
    zSetSessionConfigOptionRequest,
    zPromptRequest,
    zExtRequest
  ]).nullish()
});
var zWriteTextFileResponse = object({
  _meta: defaultOnError(record(string2(), unknown()).nullish(), () => void 0)
});
var zReadTextFileResponse = object({
  content: string2(),
  _meta: defaultOnError(record(string2(), unknown()).nullish(), () => void 0)
});
var zSelectedPermissionOutcome = object({
  optionId: zPermissionOptionId,
  _meta: defaultOnError(record(string2(), unknown()).nullish(), () => void 0)
});
var zRequestPermissionOutcome = union([
  object({
    outcome: literal("cancelled")
  }),
  zSelectedPermissionOutcome.and(object({
    outcome: literal("selected")
  }))
]);
var zRequestPermissionResponse = object({
  outcome: zRequestPermissionOutcome,
  _meta: defaultOnError(record(string2(), unknown()).nullish(), () => void 0)
});
var zCreateTerminalResponse = object({
  terminalId: zTerminalId,
  _meta: defaultOnError(record(string2(), unknown()).nullish(), () => void 0)
});
var zTerminalExitStatus = object({
  exitCode: defaultOnError(int().gte(0).max(4294967295, {
    error: "Invalid value: Expected uint32 to be <= 4294967295"
  }).nullish(), () => void 0),
  signal: defaultOnError(string2().nullish(), () => void 0),
  _meta: defaultOnError(record(string2(), unknown()).nullish(), () => void 0)
});
var zTerminalOutputResponse = object({
  output: string2(),
  truncated: boolean2(),
  exitStatus: defaultOnError(zTerminalExitStatus.nullish(), () => void 0),
  _meta: defaultOnError(record(string2(), unknown()).nullish(), () => void 0)
});
var zReleaseTerminalResponse = object({
  _meta: defaultOnError(record(string2(), unknown()).nullish(), () => void 0)
});
var zWaitForTerminalExitResponse = object({
  exitCode: defaultOnError(int().gte(0).max(4294967295, {
    error: "Invalid value: Expected uint32 to be <= 4294967295"
  }).nullish(), () => void 0),
  signal: defaultOnError(string2().nullish(), () => void 0),
  _meta: defaultOnError(record(string2(), unknown()).nullish(), () => void 0)
});
var zKillTerminalResponse = object({
  _meta: defaultOnError(record(string2(), unknown()).nullish(), () => void 0)
});
var zElicitationContentValue = union([
  string2(),
  wideInt(),
  number2(),
  boolean2(),
  array(string2())
]);
var zElicitationAcceptAction = object({
  content: record(string2(), zElicitationContentValue).nullish()
});
var zCreateElicitationResponse = preserveCustomPayload(intersection(union([
  zElicitationAcceptAction.and(object({
    action: literal("accept")
  })),
  object({
    action: literal("decline")
  }),
  object({
    action: literal("cancel")
  }),
  excludeKnownTags(object({
    action: string2()
  }), "action", ["accept", "cancel", "decline"])
]), object({
  _meta: defaultOnError(record(string2(), unknown()).nullish(), () => void 0)
})), "action", ["accept", "cancel", "decline"]);
var zClientResponse = union([
  object({
    id: zRequestId,
    result: union([
      zWriteTextFileResponse,
      zReadTextFileResponse,
      zRequestPermissionResponse,
      zCreateTerminalResponse,
      zTerminalOutputResponse,
      zReleaseTerminalResponse,
      zWaitForTerminalExitResponse,
      zKillTerminalResponse,
      zCreateElicitationResponse,
      zExtResponse
    ])
  }),
  object({
    id: zRequestId,
    error: zError
  })
]);
var zCancelNotification = object({
  sessionId: zSessionId,
  _meta: defaultOnError(record(string2(), unknown()).nullish(), () => void 0)
});
var zClientNotification = object({
  method: string2(),
  params: union([zCancelNotification, zExtNotification]).nullish()
});
var zCancelRequestNotification = object({
  requestId: zRequestId,
  _meta: defaultOnError(record(string2(), unknown()).nullish(), () => void 0)
});

// node_modules/.pnpm/@agentclientprotocol+sdk@2.12.1_zod@4.6.7/node_modules/@agentclientprotocol/sdk/dist/core/app-handlers.js
function parseParams(parser, params) {
  if (!parser) {
    return params;
  }
  if (typeof parser === "function") {
    return parser(params);
  }
  return parser.parse(params);
}
function registerAppRequest(builder, spec, context, handler, serializeResponse, lifecycle) {
  const handle = async (params, responder, cx, method) => {
    try {
      const response = await handler(context(params, cx, responder.signal, responder.id, method));
      const sentResponse = serializeResponse ? serializeResponse(response) : response;
      lifecycle?.beforeResponse(params, sentResponse, cx);
      await responder.respond(sentResponse);
    } catch (error2) {
      lifecycle?.onError(cx, error2);
      throw error2;
    }
  };
  if (spec.method === "*") {
    builder.withFallbackHandler({
      handleMessage: async (message, cx) => {
        if (message.kind !== "request")
          return Handled.no(message);
        await handle(message.params, message.responder, cx, message.method);
        return Handled.yes();
      }
    });
  } else {
    builder.onReceiveRequest(spec.method, (params) => parseParams(spec.params, params), (params, responder, cx) => handle(params, responder, cx, spec.method));
  }
}
function registerAppNotification(builder, spec, context, handler) {
  if (spec.method === "*") {
    builder.withFallbackHandler({
      handleMessage: async (message, cx) => {
        if (message.kind !== "notification")
          return Handled.no(message);
        await handler(context(message.params, cx, cx.signal, message.method));
        return Handled.yes();
      }
    });
  } else {
    builder.onReceiveNotification(spec.method, (params) => parseParams(spec.params, params), (params, cx) => handler(context(params, cx, cx.signal, spec.method)));
  }
}

// node_modules/.pnpm/@agentclientprotocol+sdk@2.12.1_zod@4.6.7/node_modules/@agentclientprotocol/sdk/dist/core/connection-access.js
var connectionContextOf = /* @__PURE__ */ Symbol("connectionContextOf");

// node_modules/.pnpm/@agentclientprotocol+sdk@2.12.1_zod@4.6.7/node_modules/@agentclientprotocol/sdk/dist/v1/stable/bindings.js
var initializedConnections = /* @__PURE__ */ new WeakSet();
function agentInitializationGate(enabled) {
  return {
    handleMessage(message, cx) {
      if (message.kind !== "request" || !enabled() || initializedConnections.has(cx)) {
        return Handled.no(message);
      }
      if (message.method !== AGENT_METHODS.initialize) {
        return message.responder.respondWithError(RequestError.invalidRequest(void 0, `ACP connection must be initialized before '${message.method}'`)).then(() => Handled.yes());
      }
      const { responder } = message;
      return Handled.no({
        ...message,
        responder: new RequestResponder(responder.id, (result) => {
          if ("result" in result) {
            initializedConnections.add(cx);
          }
          return responder.respondWithResult(result);
        }, responder.signal)
      });
    },
    describe: () => "agent-initialization"
  };
}
function emptyObjectResponse(response) {
  return response ?? {};
}
function isStream(value) {
  return typeof value === "object" && value !== null && "readable" in value && "writable" in value;
}
function memoryStreamPair() {
  const leftToRight = new TransformStream();
  const rightToLeft = new TransformStream();
  return [
    {
      readable: rightToLeft.readable,
      writable: leftToRight.writable
    },
    {
      readable: leftToRight.readable,
      writable: rightToLeft.writable
    }
  ];
}
var startActiveSession = /* @__PURE__ */ Symbol("startActiveSession");
var AcpContext = class {
  cx;
  currentRequestId;
  /** @internal */
  constructor(cx, currentRequestId) {
    this.cx = cx;
    this.currentRequestId = currentRequestId;
  }
  /**
   * JSON-RPC id of the request currently being handled.
   *
   * This is `undefined` for notification handlers and for contexts created
   * outside an inbound request, such as `connect(...)` and `connectWith(...)`.
   */
  get requestId() {
    return this.currentRequestId;
  }
  /** @internal */
  get connectionContext() {
    return this.cx;
  }
  /** @hidden SDK helpers use this to identify the connection. */
  [connectionContextOf]() {
    return this.cx;
  }
  /** @internal */
  sendRequest(method, params, mapResponse, options) {
    return this.cx.sendRequest(method, params, mapResponse, options);
  }
  /** @internal */
  sendNotification(method, params) {
    return this.cx.sendNotification(method, params);
  }
  /** @internal */
  addDynamicHandler(handler) {
    return this.cx.addDynamicHandler(handler);
  }
};
var AgentContext = class _AgentContext extends AcpContext {
  constructor(cx, requestId) {
    super(cx, requestId);
  }
  /** @internal */
  static create(cx, requestId) {
    return new _AgentContext(cx, requestId);
  }
  /**
   * Executes a command in a new client terminal.
   *
   * Returns a handle for reading output, waiting for exit, killing the command,
   * and releasing the terminal. Check the client's terminal capability first.
   * Use `await using` or call `release()` when finished.
   */
  async createTerminal(params, options) {
    const response = await this.request(CLIENT_METHODS.terminal_create, params, options);
    return TerminalHandle.create(response.terminalId, params.sessionId, this.connectionContext);
  }
  request(method, params, options) {
    const spec = clientRequestSpecsByMethod[method];
    return this.sendRequest(method, params, spec?.mapResponse, options);
  }
  notify(method, params) {
    return this.sendNotification(method, params);
  }
};
var ClientContext = class _ClientContext extends AcpContext {
  constructor(cx, requestId) {
    super(cx, requestId);
  }
  /** @internal */
  static create(cx, requestId) {
    return new _ClientContext(cx, requestId);
  }
  /** @internal */
  [startActiveSession](params, options) {
    return this.sendRequest(AGENT_METHODS.session_new, params, (response) => this.attachSession(response), options);
  }
  buildSession(cwdOrRequest) {
    if (typeof cwdOrRequest === "string") {
      return SessionBuilder.create(this, {
        cwd: cwdOrRequest,
        mcpServers: []
      });
    }
    return SessionBuilder.create(this, cwdOrRequest);
  }
  /**
   * Builds active-session helpers around a `session/new` response.
   */
  attachSession(response) {
    const updates = new AsyncQueue();
    const closeSignal = this.connectionContext.signal;
    const failUpdatesOnClose = () => {
      updates.fail(closeSignal.reason ?? new Error("ACP connection closed"));
    };
    if (closeSignal.aborted) {
      failUpdatesOnClose();
    } else {
      closeSignal.addEventListener("abort", failUpdatesOnClose);
    }
    const sessionRegistration = sessionUpdateRouter(this.connectionContext).attach(response, updates);
    const closeRegistration = new HandlerRegistration(() => {
      closeSignal.removeEventListener("abort", failUpdatesOnClose);
    });
    return ActiveSession.create(this, response, updates, [
      sessionRegistration,
      closeRegistration
    ]);
  }
  request(method, params, options) {
    const spec = agentRequestSpecsByMethod[method];
    return treatSessionNotFoundAsSuccess(method, this.sendRequest(method, params, spec?.mapResponse, options), () => spec?.mapResponse ? spec.mapResponse({}) : {});
  }
  notify(method, params) {
    return this.sendNotification(method, params);
  }
};
var AcpConnectionHandle = class {
  connection;
  constructor(connection) {
    this.connection = connection;
  }
  get signal() {
    return this.connection.signal;
  }
  get closed() {
    return this.connection.closed;
  }
  close(error2) {
    this.connection.close(error2);
  }
};
var AgentConnectionHandle = class extends AcpConnectionHandle {
  connectHandlers;
  client;
  didStartConnectHandlers = false;
  constructor(connection, connectHandlers = []) {
    super(connection);
    this.connectHandlers = connectHandlers;
    this.client = AgentContext.create(connection.getContext());
  }
  /** @internal */
  startConnectHandlers() {
    if (this.didStartConnectHandlers) {
      return;
    }
    this.didStartConnectHandlers = true;
    runConnectHandlers(this, this.connectHandlers);
  }
};
var ClientConnectionHandle = class extends AcpConnectionHandle {
  connectHandlers;
  agent;
  didStartConnectHandlers = false;
  constructor(connection, connectHandlers = []) {
    super(connection);
    this.connectHandlers = connectHandlers;
    this.agent = ClientContext.create(connection.getContext());
  }
  /** @internal */
  startConnectHandlers() {
    if (this.didStartConnectHandlers) {
      return;
    }
    this.didStartConnectHandlers = true;
    runConnectHandlers(this, this.connectHandlers);
  }
};
function agentConnection(connection, connectHandlers = []) {
  return new AgentConnectionHandle(connection, connectHandlers);
}
function clientConnection(connection, connectHandlers = []) {
  return new ClientConnectionHandle(connection, connectHandlers);
}
var AsyncQueue = class {
  values = [];
  waiters = [];
  failed = false;
  failure;
  enqueue(value) {
    if (this.failed) {
      return;
    }
    const waiter = this.waiters.shift();
    if (waiter) {
      waiter.resolve(value);
    } else {
      this.values.push({ kind: "value", value });
    }
  }
  reject(error2) {
    if (this.failed) {
      return;
    }
    if (this.waiters.length > 0) {
      for (const waiter of this.waiters.splice(0)) {
        waiter.reject(error2);
      }
      return;
    }
    this.values.push({ kind: "error", error: error2 });
  }
  clearErrors() {
    this.values = this.values.filter((entry) => entry.kind === "value");
  }
  fail(error2) {
    if (this.failed) {
      return;
    }
    this.failed = true;
    this.failure = error2;
    for (const waiter of this.waiters.splice(0)) {
      waiter.reject(error2);
    }
  }
  next() {
    if (this.values.length > 0) {
      const entry = this.values.shift();
      if (entry.kind === "error") {
        return Promise.reject(entry.error);
      }
      return Promise.resolve(entry.value);
    }
    if (this.failed) {
      return Promise.reject(this.failure);
    }
    return new Promise((resolve, reject) => {
      this.waiters.push({ resolve, reject });
    });
  }
};
function cloneNewSessionRequest(request) {
  return {
    ...request,
    additionalDirectories: request.additionalDirectories ? [...request.additionalDirectories] : void 0,
    mcpServers: [...request.mcpServers]
  };
}
var SessionBuilder = class _SessionBuilder {
  cx;
  request;
  constructor(cx, request) {
    this.cx = cx;
    this.request = cloneNewSessionRequest(request);
  }
  /** @internal */
  static create(cx, request) {
    return new _SessionBuilder(cx, request);
  }
  /**
   * Returns the `session/new` request that will be sent.
   *
   * The returned object is a defensive copy, so mutating it does not change the
   * builder.
   */
  toRequest() {
    return cloneNewSessionRequest(this.request);
  }
  /**
   * Replaces the additional workspace roots for this session.
   *
   * `additionalDirectories` expand the session's file-system scope without
   * changing `cwd`. Each path should be absolute.
   */
  withAdditionalDirectories(additionalDirectories) {
    this.request = {
      ...this.request,
      additionalDirectories: [...additionalDirectories]
    };
    return this;
  }
  /**
   * Adds one MCP server to the `session/new` request.
   */
  withMcpServer(mcpServer) {
    this.request = {
      ...this.request,
      mcpServers: [...this.request.mcpServers, mcpServer]
    };
    return this;
  }
  /**
   * Starts the session and returns an `ActiveSession` for prompting and reading
   * updates.
   *
   * Call `dispose()` on the returned session when you no longer need update
   * routing, or use `withSession(...)` to scope disposal automatically.
   */
  async start(options) {
    return this.cx[startActiveSession](this.toRequest(), options);
  }
  /**
   * Starts the session, runs `op`, and disposes the active-session update
   * routing when `op` finishes or throws.
   */
  async withSession(op) {
    const session = await this.start();
    try {
      return await op(session);
    } finally {
      session.dispose();
    }
  }
};
var ActiveSession = class _ActiveSession {
  cx;
  sessionResponse;
  updates;
  registrations;
  constructor(cx, sessionResponse, updates, registrations) {
    this.cx = cx;
    this.sessionResponse = sessionResponse;
    this.updates = updates;
    this.registrations = registrations;
  }
  /** @internal */
  static create(cx, sessionResponse, updates, registrations) {
    return new _ActiveSession(cx, sessionResponse, updates, registrations);
  }
  /**
   * Session ID returned by `session/new`.
   */
  get sessionId() {
    return this.sessionResponse.sessionId;
  }
  /**
   * Mode state returned when the session was created, if the agent provided it.
   */
  get modes() {
    return this.sessionResponse.modes;
  }
  /**
   * Metadata returned when the session was created.
   */
  get meta() {
    return this.sessionResponse._meta;
  }
  /**
   * Full response returned by `session/new`.
   */
  get newSessionResponse() {
    return this.sessionResponse;
  }
  /**
   * Sends a prompt to this session.
   *
   * Strings are converted to one text content block. A single content block is
   * wrapped in an array. The returned promise resolves with the final
   * `PromptResponse`, and the same completion is also queued as a `stop`
   * message for `nextUpdate()`.
   */
  prompt(prompt, options) {
    this.updates.clearErrors();
    const response = this.cx.request(AGENT_METHODS.session_prompt, {
      sessionId: this.sessionId,
      prompt: this.promptBlocks(prompt)
    }, options);
    void response.then((value) => {
      this.updates.enqueue({
        kind: "stop",
        response: value,
        stopReason: value.stopReason
      });
    }, (error2) => {
      this.updates.reject(error2);
    });
    return response;
  }
  /**
   * Reads the next update or stop message for this session.
   */
  nextUpdate() {
    return this.updates.next();
  }
  /**
   * Reads text chunks until the current prompt turn stops.
   *
   * Only `agent_message_chunk` updates with text content are appended. Other
   * update types are ignored by this helper; use `nextUpdate()` when you need
   * tool calls, plans, or the final `PromptResponse`.
   */
  async readText() {
    let output = "";
    for (; ; ) {
      const message = await this.nextUpdate();
      if (message.kind === "stop") {
        return output;
      }
      const { update } = message;
      if (update.sessionUpdate === "agent_message_chunk" && update.content.type === "text") {
        output += update.content.text;
      }
    }
  }
  /**
   * Stops routing updates to this active-session helper.
   *
   * This does not close the ACP session on the agent. Use `ClientContext`
   * session lifecycle methods when the protocol session itself should be closed
   * or deleted.
   */
  dispose() {
    for (const registration of this.registrations.splice(0)) {
      registration.dispose();
    }
    this.updates.fail(new Error("Active session disposed"));
  }
  /**
   * Supports explicit resource management with `using`.
   */
  [Symbol.dispose]() {
    this.dispose();
  }
  promptBlocks(prompt) {
    if (typeof prompt === "string") {
      return [{ type: "text", text: prompt }];
    }
    if (Array.isArray(prompt)) {
      return prompt;
    }
    return [prompt];
  }
};
function requestSpec(method, params, mapResponse) {
  return {
    method,
    // Match Rust's empty-payload handling without bypassing required fields.
    params: (value) => parseParams(params, value ?? {}),
    mapResponse
  };
}
function notificationSpec(method, params) {
  return { method, params };
}
function specsByMethod(specs) {
  const byMethod = {};
  for (const spec of Object.values(specs)) {
    byMethod[spec.method] = spec;
  }
  return byMethod;
}
var agentRequestSpecs = {
  initialize: requestSpec(AGENT_METHODS.initialize, zInitializeRequest),
  newSession: requestSpec(AGENT_METHODS.session_new, zNewSessionRequest),
  loadSession: requestSpec(AGENT_METHODS.session_load, zLoadSessionRequest, emptyObjectResponse),
  listSessions: requestSpec(AGENT_METHODS.session_list, zListSessionsRequest),
  deleteSession: requestSpec(AGENT_METHODS.session_delete, zDeleteSessionRequest, emptyObjectResponse),
  resumeSession: requestSpec(AGENT_METHODS.session_resume, zResumeSessionRequest),
  closeSession: requestSpec(AGENT_METHODS.session_close, zCloseSessionRequest, emptyObjectResponse),
  setSessionMode: requestSpec(AGENT_METHODS.session_set_mode, zSetSessionModeRequest, emptyObjectResponse),
  setSessionConfigOption: requestSpec(AGENT_METHODS.session_set_config_option, zSetSessionConfigOptionRequest),
  authenticate: requestSpec(AGENT_METHODS.authenticate, zAuthenticateRequest, emptyObjectResponse),
  logout: requestSpec(AGENT_METHODS.logout, zLogoutRequest, emptyObjectResponse),
  prompt: requestSpec(AGENT_METHODS.session_prompt, zPromptRequest)
};
var agentNotificationSpecs = {
  cancel: notificationSpec(AGENT_METHODS.session_cancel, zCancelNotification)
};
var clientRequestSpecs = {
  requestPermission: requestSpec(CLIENT_METHODS.session_request_permission, zRequestPermissionRequest),
  writeTextFile: requestSpec(CLIENT_METHODS.fs_write_text_file, zWriteTextFileRequest, emptyObjectResponse),
  readTextFile: requestSpec(CLIENT_METHODS.fs_read_text_file, zReadTextFileRequest),
  createTerminal: requestSpec(CLIENT_METHODS.terminal_create, zCreateTerminalRequest),
  terminalOutput: requestSpec(CLIENT_METHODS.terminal_output, zTerminalOutputRequest),
  releaseTerminal: requestSpec(CLIENT_METHODS.terminal_release, zReleaseTerminalRequest, emptyObjectResponse),
  waitForTerminalExit: requestSpec(CLIENT_METHODS.terminal_wait_for_exit, zWaitForTerminalExitRequest),
  killTerminal: requestSpec(CLIENT_METHODS.terminal_kill, zKillTerminalRequest, emptyObjectResponse),
  createElicitation: requestSpec(CLIENT_METHODS.elicitation_create, zCreateElicitationRequest)
};
var clientNotificationSpecs = {
  sessionUpdate: notificationSpec(CLIENT_METHODS.session_update, zSessionNotification),
  completeElicitation: notificationSpec(CLIENT_METHODS.elicitation_complete, zCompleteElicitationNotification)
};
var agentRequestSpecsByMethod = specsByMethod(agentRequestSpecs);
var agentNotificationSpecsByMethod = specsByMethod(agentNotificationSpecs);
var clientRequestSpecsByMethod = specsByMethod(clientRequestSpecs);
var clientNotificationSpecsByMethod = specsByMethod(clientNotificationSpecs);
function agentRequestContext(params, client2, signal, requestId, method) {
  return {
    method,
    params,
    requestId,
    signal,
    client: client2
  };
}
function agentNotificationContext(params, client2, signal, method) {
  return {
    method,
    params,
    signal,
    client: client2
  };
}
function clientRequestContext(params, agent, signal, requestId, method) {
  return {
    method,
    params,
    requestId,
    signal,
    agent
  };
}
function clientNotificationContext(params, agent, signal, method) {
  return {
    method,
    params,
    signal,
    agent
  };
}
var SessionUpdateRouter = class {
  activeSessions = /* @__PURE__ */ new Map();
  handleMessage(message) {
    if (message.kind !== "notification" || message.method !== CLIENT_METHODS.session_update) {
      return Handled.no(message);
    }
    const notification = zSessionNotification.parse(message.params);
    const update = {
      kind: "session_update",
      notification,
      update: notification.update
    };
    const activeSessions = this.activeSessions.get(notification.sessionId);
    if (activeSessions && activeSessions.size > 0) {
      for (const session of activeSessions) {
        session.enqueue(update);
      }
    }
    return Handled.no(message);
  }
  attach(response, updates) {
    const sessions = this.activeSessions.get(response.sessionId) ?? /* @__PURE__ */ new Set();
    sessions.add(updates);
    this.activeSessions.set(response.sessionId, sessions);
    return new HandlerRegistration(() => {
      sessions.delete(updates);
      if (sessions.size === 0) {
        this.activeSessions.delete(response.sessionId);
      }
    });
  }
};
var sessionUpdateRouters = /* @__PURE__ */ new WeakMap();
function sessionUpdateRouter(cx) {
  let router = sessionUpdateRouters.get(cx);
  if (!router) {
    router = new SessionUpdateRouter();
    sessionUpdateRouters.set(cx, router);
  }
  return router;
}
function runConnectHandlers(connection, handlers) {
  for (const handler of handlers) {
    let result;
    try {
      result = handler(connection);
    } catch (error2) {
      connection.close(error2);
      throw error2;
    }
    void Promise.resolve(result).catch((error2) => {
      connection.close(error2);
    });
  }
}
var appBuilder = /* @__PURE__ */ Symbol("appBuilder");
var runAgentConnectHandlers = /* @__PURE__ */ Symbol("runAgentConnectHandlers");
var runClientConnectHandlers = /* @__PURE__ */ Symbol("runClientConnectHandlers");
var AgentApp = class {
  builder = Connection.builder();
  connectHandlers = [];
  fallbackKinds = /* @__PURE__ */ new Set();
  hasInitializeHandler = false;
  constructor(options = {}) {
    this.builder.withHandler(agentInitializationGate(() => this.hasInitializeHandler));
    if (options.name) {
      this.builder.name(options.name);
    }
  }
  /** @internal */
  [appBuilder]() {
    return this.builder;
  }
  /** @internal */
  [runAgentConnectHandlers](connection) {
    runConnectHandlers(connection, this.connectHandlers);
  }
  connect(target, options = {}) {
    return this.connectConnection(target, options).connection;
  }
  /**
   * Connects this agent app to a stream or client app for the lifetime of `op`.
   *
   * The callback receives an `AgentContext` for calling client-side methods.
   * When `op` resolves or rejects, the connection is closed.
   */
  connectWith(target, op) {
    const { rawConnection, connection } = this.connectConnection(target);
    return rawConnection.runUntil(() => op(connection.client));
  }
  /**
   * Registers a handler that runs when this agent app opens a connection.
   *
   * Use this for connection-scoped work that needs to call client-side ACP
   * methods outside an inbound request handler, or to set up per-connection
   * state that the request handlers use.
   *
   * Handlers are called synchronously in registration order and are not
   * awaited. A handler that throws or rejects closes the connection. When they
   * are called depends on who opens the connection:
   *
   * - `connect(...)` and `connectWith(...)` call them before the connection
   *   handles its first inbound message, and so does the experimental
   *   `AgentProtocolRouter`'s `connect(...)` when it routes to this app. Only
   *   the work a handler does before its first `await` is guaranteed to come
   *   first.
   * - The experimental `AcpServer` calls them after the client has completed
   *   `initialize`, so messages they send cannot replace the initialize
   *   response. Request handlers, including `initialize`, can run before them.
   */
  onConnect(handler) {
    this.connectHandlers.push(handler);
    return this;
  }
  onRequest(method, handlerOrParams, handler) {
    if (method === "*") {
      if (handler)
        throw new Error("Wildcard handlers receive raw params; omit the parser.");
      if (this.fallbackKinds.has("request"))
        throw new Error("A request fallback is already registered.");
      this.fallbackKinds.add("request");
      return this.request({ method }, handlerOrParams);
    }
    if (handler) {
      return this.request({ method, params: handlerOrParams }, handler);
    }
    const spec = agentRequestSpecsByMethod[method];
    if (!spec) {
      throw new Error(`Unknown ACP request method '${method}'. Pass a params parser for custom methods.`);
    }
    if (method === AGENT_METHODS.initialize) {
      this.hasInitializeHandler = true;
    }
    return this.request(spec, handlerOrParams);
  }
  onNotification(method, handlerOrParams, handler) {
    if (method === "*") {
      if (handler)
        throw new Error("Wildcard handlers receive raw params; omit the parser.");
      if (this.fallbackKinds.has("notification"))
        throw new Error("A notification fallback is already registered.");
      this.fallbackKinds.add("notification");
      return this.notification({ method }, handlerOrParams);
    }
    if (handler) {
      return this.notification({ method, params: handlerOrParams }, handler);
    }
    const spec = agentNotificationSpecsByMethod[method];
    if (!spec) {
      throw new Error(`Unknown ACP notification method '${method}'. Pass a params parser for custom methods.`);
    }
    return this.notification(spec, handlerOrParams);
  }
  request(spec, handler) {
    registerAppRequest(this.builder, spec, (params, cx, signal, requestId, method) => agentRequestContext(params, AgentContext.create(cx, requestId), signal, requestId, method), handler, spec.mapResponse);
    return this;
  }
  notification(spec, handler) {
    registerAppNotification(this.builder, spec, (params, cx, signal, method) => agentNotificationContext(params, AgentContext.create(cx), signal, method), handler);
    return this;
  }
  connectConnection(target, options = {}) {
    if (isStream(target)) {
      const state2 = this.openStreamConnection(target);
      if (!options.deferConnectHandlers) {
        this[runAgentConnectHandlers](state2.connection);
      }
      return state2;
    }
    const [thisStream, peerStream] = memoryStreamPair();
    const peerRawConnection = target[appBuilder]().connect(peerStream);
    const peerConnection = clientConnection(peerRawConnection);
    const state = this.openStreamConnection(thisStream);
    void state.rawConnection.closed.then(() => peerRawConnection.closeFromPeer());
    void peerRawConnection.closed.then(() => state.rawConnection.closeFromPeer());
    try {
      target[runClientConnectHandlers](peerConnection);
      this[runAgentConnectHandlers](state.connection);
    } catch (error2) {
      peerConnection.close(error2);
      state.connection.close(error2);
      throw error2;
    }
    return state;
  }
  openStreamConnection(stream) {
    const rawConnection = this.builder.connect(stream);
    return {
      rawConnection,
      connection: agentConnection(rawConnection, this.connectHandlers)
    };
  }
};
function client(options) {
  return new ClientApp(options);
}
var ClientApp = class {
  builder = Connection.builder();
  connectHandlers = [];
  fallbackKinds = /* @__PURE__ */ new Set();
  constructor(options = {}) {
    if (options.name) {
      this.builder.name(options.name);
    }
    this.builder.withHandler({
      handleMessage: (message, cx) => sessionUpdateRouter(cx).handleMessage(message),
      describe: () => "client-session-update-router"
    });
  }
  /** @internal */
  [appBuilder]() {
    return this.builder;
  }
  /** @internal */
  [runClientConnectHandlers](connection) {
    runConnectHandlers(connection, this.connectHandlers);
  }
  connect(target) {
    return this.connectConnection(target).connection;
  }
  /**
   * Connects this client app to a stream or agent app for the lifetime of `op`.
   *
   * The callback receives a `ClientContext` for calling agent-side methods.
   * When `op` resolves or rejects, the connection is closed.
   */
  connectWith(target, op) {
    const { rawConnection, connection } = this.connectConnection(target);
    return rawConnection.runUntil(() => op(connection.agent));
  }
  /**
   * Registers a handler that runs when this client app opens a connection.
   *
   * Use this for connection-scoped work that needs to call agent-side ACP
   * methods outside an inbound request handler.
   */
  onConnect(handler) {
    this.connectHandlers.push(handler);
    return this;
  }
  onRequest(method, handlerOrParams, handler) {
    if (method === "*") {
      if (handler)
        throw new Error("Wildcard handlers receive raw params; omit the parser.");
      if (this.fallbackKinds.has("request"))
        throw new Error("A request fallback is already registered.");
      this.fallbackKinds.add("request");
      return this.request({ method }, handlerOrParams);
    }
    if (handler) {
      return this.request({ method, params: handlerOrParams }, handler);
    }
    const spec = clientRequestSpecsByMethod[method];
    if (!spec) {
      throw new Error(`Unknown ACP request method '${method}'. Pass a params parser for custom methods.`);
    }
    return this.request(spec, handlerOrParams);
  }
  onNotification(method, handlerOrParams, handler) {
    if (method === "*") {
      if (handler)
        throw new Error("Wildcard handlers receive raw params; omit the parser.");
      if (this.fallbackKinds.has("notification"))
        throw new Error("A notification fallback is already registered.");
      this.fallbackKinds.add("notification");
      return this.notification({ method }, handlerOrParams);
    }
    if (handler) {
      return this.notification({ method, params: handlerOrParams }, handler);
    }
    const spec = clientNotificationSpecsByMethod[method];
    if (!spec) {
      throw new Error(`Unknown ACP notification method '${method}'. Pass a params parser for custom methods.`);
    }
    return this.notification(spec, handlerOrParams);
  }
  request(spec, handler) {
    registerAppRequest(this.builder, spec, (params, cx, signal, requestId, method) => clientRequestContext(params, ClientContext.create(cx, requestId), signal, requestId, method), handler, spec.mapResponse);
    return this;
  }
  notification(spec, handler) {
    registerAppNotification(this.builder, spec, (params, cx, signal, method) => clientNotificationContext(params, ClientContext.create(cx), signal, method), handler);
    return this;
  }
  connectConnection(target) {
    if (isStream(target)) {
      const state2 = this.openStreamConnection(target);
      this[runClientConnectHandlers](state2.connection);
      return state2;
    }
    const [thisStream, peerStream] = memoryStreamPair();
    const peerRawConnection = target[appBuilder]().connect(peerStream);
    const peerConnection = agentConnection(peerRawConnection);
    const state = this.openStreamConnection(thisStream);
    void state.rawConnection.closed.then(() => peerRawConnection.closeFromPeer());
    void peerRawConnection.closed.then(() => state.rawConnection.closeFromPeer());
    try {
      target[runAgentConnectHandlers](peerConnection);
      this[runClientConnectHandlers](state.connection);
    } catch (error2) {
      peerConnection.close(error2);
      state.connection.close(error2);
      throw error2;
    }
    return state;
  }
  openStreamConnection(stream) {
    const rawConnection = this.builder.connect(stream);
    return {
      rawConnection,
      connection: clientConnection(rawConnection, this.connectHandlers)
    };
  }
};
var TerminalHandle = class _TerminalHandle {
  /**
   * Terminal identifier returned by `terminal/create`.
   */
  id;
  sessionId;
  connection;
  constructor(id, sessionId, conn) {
    this.id = id;
    this.sessionId = sessionId;
    this.connection = conn;
  }
  /** @internal */
  static create(id, sessionId, conn) {
    return new _TerminalHandle(id, sessionId, conn);
  }
  /**
   * Gets the current terminal output without waiting for the command to exit.
   */
  currentOutput() {
    return this.connection.sendRequest(CLIENT_METHODS.terminal_output, {
      sessionId: this.sessionId,
      terminalId: this.id
    });
  }
  /**
   * Waits for the terminal command to complete and returns its exit status.
   */
  waitForExit() {
    return this.connection.sendRequest(CLIENT_METHODS.terminal_wait_for_exit, {
      sessionId: this.sessionId,
      terminalId: this.id
    });
  }
  /**
   * Kills the terminal command without releasing the terminal.
   *
   * The terminal remains valid after killing, allowing you to:
   * - Get the final output with `currentOutput()`
   * - Check the exit status
   * - Release the terminal when done
   *
   * Useful for implementing timeouts or cancellation.
   */
  kill() {
    return this.connection.sendRequest(CLIENT_METHODS.terminal_kill, {
      sessionId: this.sessionId,
      terminalId: this.id
    }, emptyObjectResponse);
  }
  /**
   * Releases the terminal and frees all associated resources.
   *
   * If the command is still running, it will be killed.
   * After release, the terminal ID becomes invalid and cannot be used
   * with other terminal methods.
   *
   * Tool calls that already reference this terminal will continue to
   * display its output.
   *
   * **Important:** Always call this method when done with the terminal.
   */
  release() {
    return this.connection.sendRequest(CLIENT_METHODS.terminal_release, {
      sessionId: this.sessionId,
      terminalId: this.id
    }, emptyObjectResponse);
  }
  /**
   * Releases the terminal when used with `await using`.
   */
  async [Symbol.asyncDispose]() {
    await this.release();
  }
};

// node_modules/.pnpm/@agentclientprotocol+sdk@2.12.1_zod@4.6.7/node_modules/@agentclientprotocol/sdk/dist/v1/stable/acp.js
function ndJsonStream2(output, input, options) {
  return ndJsonStream(output, input, options);
}

// packages/gateway/src/auth-utils.ts
var import_node_crypto = __toESM(require("node:crypto"), 1);
var DEFAULT_TICKET_TTL_MS = 10 * 60 * 1e3;
var MAX_TICKETS = 512;
function timingSafeTokenEqual(provided, expected) {
  if (!provided || !expected) return false;
  const a = Buffer.from(provided, "utf8");
  const b = Buffer.from(expected, "utf8");
  if (a.length !== b.length) return false;
  return import_node_crypto.default.timingSafeEqual(a, b);
}
function extractBearerToken(header) {
  if (header === void 0) return null;
  const raw = (Array.isArray(header) ? header[0] : header)?.trim();
  if (!raw) return null;
  const match = /^Bearer\s+(.+)$/i.exec(raw);
  if (!match) return null;
  const token = match[1].trim();
  return token.length > 0 ? token : null;
}
function isAllowedGatewayOrigin(origin) {
  if (!origin || !origin.trim()) return true;
  const trimmed = origin.trim();
  if (trimmed === "null") return false;
  if (/^chrome-extension:\/\/[a-zA-Z0-9_-]+$/.test(trimmed)) {
    return true;
  }
  let parsed;
  try {
    parsed = new URL(trimmed);
  } catch {
    return false;
  }
  if (parsed.protocol !== "http:" && parsed.protocol !== "https:") {
    return false;
  }
  const host = parsed.hostname.toLowerCase();
  return host === "127.0.0.1" || host === "localhost" || host === "[::1]" || host === "::1";
}
var WorkspaceTicketStore = class {
  entries = /* @__PURE__ */ new Map();
  issue(params) {
    const now = Date.now();
    this.pruneExpired(now);
    while (this.entries.size >= MAX_TICKETS) {
      const oldestKey = this.entries.keys().next().value;
      if (oldestKey === void 0) break;
      this.entries.delete(oldestKey);
    }
    const ttlMs = typeof params.ttlMs === "number" && params.ttlMs > 0 ? params.ttlMs : DEFAULT_TICKET_TTL_MS;
    const ticket = import_node_crypto.default.randomBytes(24).toString("base64url");
    const expiresAt = now + ttlMs;
    this.entries.set(ticket, {
      ticket,
      scope: params.scope,
      root: params.root,
      path: params.path,
      expiresAt
    });
    return { ticket, expiresAt };
  }
  verify(ticket, expected) {
    const now = Date.now();
    this.pruneExpired(now);
    if (!ticket) return false;
    const entry = this.entries.get(ticket);
    if (!entry) return false;
    if (!timingSafeTokenEqual(ticket, entry.ticket)) return false;
    if (entry.expiresAt <= now) {
      this.entries.delete(ticket);
      return false;
    }
    if (entry.scope !== expected.scope) return false;
    if (entry.root !== void 0 && expected.root !== entry.root) return false;
    if (entry.path !== void 0 && expected.path !== entry.path) return false;
    return true;
  }
  clear() {
    this.entries.clear();
  }
  pruneExpired(now) {
    for (const [key, entry] of this.entries) {
      if (entry.expiresAt <= now) {
        this.entries.delete(key);
      }
    }
  }
};

// packages/gateway/src/agent-auth.ts
var import_node_crypto2 = __toESM(require("node:crypto"), 1);
var import_promises = __toESM(require("node:fs/promises"), 1);
var import_node_os = __toESM(require("node:os"), 1);
var import_node_path = __toESM(require("node:path"), 1);
function failureReason(message) {
  if (/not found in path|login method is unavailable/i.test(message)) return "unavailable";
  if (/rate.?limit|quota|insufficient (?:credits|balance)|\b429\b/i.test(message)) return "rate_limit";
  if (/invalid.{0,25}(?:key|credential)|incorrect.{0,25}key|unauthorized|forbidden|\b(?:401|403)\b/i.test(message)) {
    return "invalid_key";
  }
  if (/authentication required|auth_required|not (?:logged|signed) in|no (?:api key|credentials)|(?:api key|credentials).{0,20}(?:missing|required|not (?:found|set|configured))|please (?:log|sign) in/i.test(message)) {
    return "login_required";
  }
  if (/model.{0,40}(?:not found|not select|unavailable|unsupported|invalid|does not exist)|unknown model|did not select the requested model/i.test(message)) {
    return "model";
  }
  if (/timeout|timed out/i.test(message)) return "timeout";
  if (/connection refused|network|ECONN|ENOTFOUND|fetch failed/i.test(message)) return "network";
  return "not_verified";
}
function reasonForAbort(signal) {
  return signal.reason?.name === "TimeoutError" ? "timeout" : "cancelled";
}
async function runAgentAuth(adapter, request, signal, bridge) {
  let cwd;
  let session;
  let cleanupProbe;
  try {
    signal.throwIfAborted();
    cwd = await import_promises.default.mkdtemp(import_node_path.default.join(import_node_os.default.tmpdir(), "danmo-auth-"));
    const ctx = {
      sessionId: import_node_crypto2.default.randomUUID(),
      cwd,
      mcpUrl: "",
      token: "",
      bridge,
      probeSignal: signal,
      emit: () => {
      }
    };
    if (request.action === "methods") {
      const methods = await adapter.getAuthMethods?.(ctx) ?? [];
      return { status: "methods", methods };
    }
    if (request.action === "login") {
      if (!adapter.authenticate) return { status: "failed", reason: "unavailable" };
      await adapter.authenticate(ctx, request.methodId);
      return { status: "signed_in" };
    }
    if (adapter.id === "demo" || request.action !== "verify") {
      return { status: "failed", reason: "unavailable" };
    }
    const marker = "AUTH-" + import_node_crypto2.default.randomBytes(6).toString("hex").toUpperCase();
    let output = "";
    let finish = () => {
    };
    const completion = new Promise((resolve) => {
      finish = resolve;
    });
    const onAbort = () => finish({ status: "failed", reason: reasonForAbort(signal) });
    signal.addEventListener("abort", onAbort, { once: true });
    cleanupProbe = () => signal.removeEventListener("abort", onAbort);
    signal.throwIfAborted();
    session = await adapter.createSession({
      ...ctx,
      model: request.model,
      emit: (event) => {
        switch (event.type) {
          case "message.delta":
            output = (output + event.delta).slice(0, 1024);
            break;
          case "error":
            finish({ status: "failed", reason: failureReason(event.message) });
            break;
          case "tool.call":
            finish({ status: "failed", reason: "not_verified" });
            break;
          case "message.done":
            finish(event.finishReason === "stop" && output.trim() === marker ? { status: "verified" } : { status: "failed", reason: "not_verified" });
            break;
        }
      }
    });
    signal.throwIfAborted();
    const prompt = "Authorization connectivity check. Do not use tools or read files. Reply with exactly: " + marker;
    void session.sendPrompt(prompt).catch((error2) => {
      finish({ status: "failed", reason: failureReason(error2 instanceof Error ? error2.message : String(error2)) });
    });
    return await completion;
  } catch (error2) {
    return { status: "failed", reason: signal.aborted ? reasonForAbort(signal) : failureReason(error2 instanceof Error ? error2.message : String(error2)) };
  } finally {
    cleanupProbe?.();
    await session?.dispose().catch(() => {
    });
    if (cwd) await import_promises.default.rm(cwd, { recursive: true, force: true, maxRetries: 3 }).catch(() => {
    });
  }
}

// packages/gateway/src/adapters/registry.ts
var import_node_path13 = __toESM(require("node:path"), 1);

// packages/gateway/src/adapters/acp-adapter.ts
var import_node_child_process2 = require("node:child_process");
var import_node_crypto4 = __toESM(require("node:crypto"), 1);
var import_node_fs3 = __toESM(require("node:fs"), 1);
var import_node_os5 = __toESM(require("node:os"), 1);
var import_node_path6 = __toESM(require("node:path"), 1);
var import_node_stream = require("node:stream");
var import_node_util = require("node:util");

// packages/gateway/src/adapters/provider-usage.ts
var import_promises2 = require("node:fs/promises");
var import_node_os2 = __toESM(require("node:os"), 1);
var import_node_path2 = __toESM(require("node:path"), 1);
var endpoints = {
  deepseek: { key: "DEEPSEEK_API_KEY", url: "https://api.deepseek.com/user/balance" },
  openrouter: { key: "OPENROUTER_API_KEY", url: "https://openrouter.ai/api/v1/credits" },
  "moonshotai-cn": { key: "MOONSHOT_API_KEY", url: "https://api.moonshot.cn/v1/users/me/balance" },
  "moonshot-cn": { key: "MOONSHOT_API_KEY", url: "https://api.moonshot.cn/v1/users/me/balance" }
};
var usageProviders = Object.keys(endpoints);
function parseBalances(provider, body) {
  const balances = [];
  if (provider === "deepseek") {
    for (const item of body.balance_infos ?? []) {
      const unit = item?.currency;
      const amount = item?.total_balance;
      if ((unit === "CNY" || unit === "USD") && typeof amount === "string" && /^-?\d+(?:\.\d+)?$/.test(amount)) {
        balances.push({ unit, amount });
      }
    }
  } else if (provider === "openrouter") {
    const { total_credits, total_usage } = body.data ?? {};
    if (typeof total_credits === "number" && typeof total_usage === "number" && Number.isFinite(total_credits - total_usage)) {
      balances.push({ unit: "credits", amount: String(Number((total_credits - total_usage).toFixed(8))) });
    }
  } else if (Number.isFinite(body.data?.available_balance)) {
    balances.push({ unit: "CNY", amount: String(body.data?.available_balance) });
  }
  if (!balances.length) throw new Error("Provider did not return a balance.");
  return { balances, windows: [] };
}
async function readConfig(dir, file) {
  try {
    return JSON.parse(await (0, import_promises2.readFile)(import_node_path2.default.join(dir, file), "utf8"));
  } catch (error2) {
    if (error2.code === "ENOENT") return {};
    throw new Error("Cannot read Pi provider configuration.");
  }
}
async function readProviderUsage(name, env, signal, pi = false) {
  if (typeof name !== "string" || !Object.hasOwn(endpoints, name)) throw new Error("Unsupported provider.");
  const provider = name;
  const endpoint = endpoints[provider];
  const unsupported = { windows: [], issue: "unsupported_config" };
  let key = env[endpoint.key]?.trim();
  if (pi) {
    const dir = env.PI_CODING_AGENT_DIR || import_node_path2.default.join(import_node_os2.default.homedir(), ".pi", "agent");
    const override = (await readConfig(dir, "models.json"))?.providers?.[provider];
    if (override?.baseUrl && new URL(override.baseUrl).origin !== new URL(endpoint.url).origin) return unsupported;
    const auth = (await readConfig(dir, "auth.json"))?.[provider];
    if (auth) {
      if (auth.type !== "api_key" || typeof auth.key !== "string") return unsupported;
      const value = auth.key.trim();
      if (value.startsWith("!") || value !== endpoint.key && /^[A-Z_][A-Z0-9_]+$/.test(value)) return unsupported;
      if (value !== endpoint.key) key = value;
    } else if (override?.apiKey && override.apiKey !== endpoint.key) {
      return unsupported;
    }
  }
  if (!key) return { windows: [], issue: "missing_key" };
  const response = await fetch(endpoint.url, {
    headers: { Authorization: "Bearer " + key },
    redirect: "error",
    signal: signal ?? AbortSignal.timeout(12e3)
  });
  if (response.status === 401 || response.status === 403) return { windows: [], issue: "denied" };
  if (response.status === 429) return { windows: [], issue: "rate_limit" };
  if (!response.ok) throw new Error("Balance unavailable.");
  return parseBalances(provider, await response.json());
}

// packages/gateway/src/logger.ts
function log(level, scope, message, meta2) {
  const ts = (/* @__PURE__ */ new Date()).toISOString();
  const suffix = meta2 === void 0 ? "" : ` ${safeStringify(meta2)}`;
  process.stderr.write(`[${ts}] [${level.toUpperCase()}] [${scope}] ${message}${suffix}
`);
}
function safeStringify(value) {
  try {
    return JSON.stringify(value);
  } catch {
    return String(value);
  }
}

// packages/gateway/src/native-history.ts
var import_node_crypto3 = require("node:crypto");
var import_promises3 = require("node:fs/promises");
var import_node_os3 = __toESM(require("node:os"), 1);
var import_node_path3 = __toESM(require("node:path"), 1);
var UUID = "[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}";
var sessionFile = new RegExp("(?:^|[-_])(" + UUID + ")\\.jsonl$", "i");
var sampleSize = 64 * 1024;
var maxHead = 512 * 1024;
var maxText = 3e5;
var maxMessages = 500;
var Transcript = class {
  messages = [];
  truncated = false;
  size = 0;
  append(role, text, timestamp, chunk = false) {
    if (!text) return;
    const last = this.messages.at(-1);
    const message = chunk && last?.role === role ? last : { id: (0, import_node_crypto3.randomUUID)(), role, timestamp, content: "" };
    if (message !== last) this.messages.push(message);
    message.content += text;
    this.size += text.length;
    while (this.messages.length > maxMessages || this.size > maxText) {
      this.truncated = true;
      if (this.messages.length === 1) {
        message.content = message.content.slice(-maxText);
        this.size = maxText;
        break;
      }
      this.size -= this.messages.shift().content.length;
    }
  }
};
function plainText(value) {
  if (typeof value === "string") return value;
  if (!Array.isArray(value)) return "";
  return value.filter((block) => block?.type === "text" && typeof block.text === "string").map((block) => block.text).join("\n");
}
async function sources(env, home) {
  const pi = env.PI_CODING_AGENT_DIR || import_node_path3.default.join(home, ".pi", "agent");
  let piDir = env.PI_CODING_AGENT_SESSION_DIR;
  if (!piDir) {
    try {
      const config2 = JSON.parse(await (0, import_promises3.readFile)(import_node_path3.default.join(pi, "settings.json"), "utf8"));
      if (typeof config2.sessionDir === "string" && import_node_path3.default.isAbsolute(config2.sessionDir)) piDir = config2.sessionDir;
    } catch {
    }
  }
  return [
    { adapterId: "codex", root: import_node_path3.default.join(env.CODEX_HOME || import_node_path3.default.join(home, ".codex"), "sessions"), depth: 3 },
    { adapterId: "pi", root: piDir || import_node_path3.default.join(pi, "sessions"), depth: 1 },
    { adapterId: "claude-acp", root: import_node_path3.default.join(env.CLAUDE_CONFIG_DIR || import_node_path3.default.join(home, ".claude"), "projects"), depth: 1 },
    { adapterId: "cursor", root: import_node_path3.default.join(home, ".cursor", "projects"), depth: 3 }
  ];
}
async function* files(source, dir = source.root, depth = 0) {
  const children = await (0, import_promises3.readdir)(dir, { withFileTypes: true }).catch((err) => {
    if (err.code === "ENOENT") return [];
    throw err;
  });
  for (const child of children) {
    const file = import_node_path3.default.join(dir, child.name);
    if (child.isDirectory() && depth < source.depth) {
      if (source.adapterId === "codex" && !/^\d{2,4}$/.test(child.name)) continue;
      if (source.adapterId === "cursor" && depth === 1 && child.name !== "agent-transcripts") continue;
      yield* files(source, file, depth + 1);
    } else if (child.isFile() && sessionFile.test(child.name) && (source.adapterId !== "cursor" || depth >= 2)) yield file;
  }
}
function parseLine(line, entry, transcript) {
  let row;
  try {
    row = JSON.parse(line);
  } catch {
    return;
  }
  if (!row || typeof row !== "object") return;
  const { type, payload, message } = row;
  const time2 = Date.parse(row.timestamp);
  let role, content, cwd, model;
  if (entry.adapterId === "codex") {
    if (type === "session_meta" || type === "turn_context") {
      cwd = payload?.cwd;
      model = payload?.model;
    } else if (type === "event_msg") {
      if (payload?.type === "user_message") role = "user";
      if (payload?.type === "agent_message") role = "assistant";
      content = payload?.message;
    }
  } else if (entry.adapterId === "pi") {
    if (type === "session") cwd = row.cwd;
    if (type === "message") {
      role = message?.role;
      content = message?.content;
    }
    const modelId = row.modelId ?? message?.model;
    const provider = row.provider ?? message?.provider;
    if (typeof modelId === "string") model = provider ? provider + "/" + modelId : modelId;
    if (type === "session_info" && typeof row.name === "string") entry.title = row.name.slice(0, 100);
  } else {
    if (row.isSidechain || row.isMeta) return;
    cwd = row.cwd;
    role = message?.role ?? row.role;
    model = message?.model;
    content = message?.content ?? row.content;
    if (type === "custom-title" && typeof row.customTitle === "string") entry.title = row.customTitle.slice(0, 100);
  }
  if (typeof cwd === "string" && import_node_path3.default.isAbsolute(cwd) && cwd.length < 4096) entry.cwd = cwd;
  if (typeof model === "string" && model.length < 200) entry.model = model;
  if (role !== "user" && role !== "assistant") return;
  const text = plainText(content).trim();
  if (!text) return;
  if (!entry.title && role === "user") entry.title = text.replace(/\s+/g, " ").slice(0, 100);
  if (Number.isFinite(time2)) entry.updatedAt = Math.max(entry.updatedAt, time2);
  transcript?.append(role, text, time2 || entry.updatedAt);
}
function summary({ file, size, mtime, root, ...session }) {
  return session;
}
var NativeHistory = class {
  constructor(env = process.env, home = import_node_os3.default.homedir()) {
    this.env = env;
    this.home = home;
  }
  env;
  home;
  entries = /* @__PURE__ */ new Map();
  scanning;
  listeners = /* @__PURE__ */ new Set();
  list(progress) {
    if (progress) this.listeners.add(progress);
    return this.scanning ??= this.scan().finally(() => {
      this.scanning = void 0;
      this.listeners.clear();
    });
  }
  async scan() {
    const next = /* @__PURE__ */ new Map();
    const failed = /* @__PURE__ */ new Set();
    const providers = await sources(this.env, this.home);
    let completed = 0;
    for (const source of providers) {
      const work = [];
      try {
        for await (const file of files(source)) {
          const nativeId = sessionFile.exec(import_node_path3.default.basename(file))[1];
          const key = source.adapterId + ":" + nativeId;
          work.push(this.inspect(source, file, nativeId, this.entries.get(key)).then((entry) => {
            if (entry && entry.mtime > (next.get(key)?.mtime ?? -1)) next.set(key, entry);
          }).catch(() => {
            failed.add(source.adapterId);
          }));
          if (work.length >= 8) {
            await Promise.all(work);
            work.length = 0;
          }
        }
      } catch {
        failed.add(source.adapterId);
      }
      await Promise.all(work);
      completed++;
      for (const progress of this.listeners) progress(completed, providers.length);
    }
    for (const [key, entry] of this.entries) {
      if (failed.has(entry.adapterId) && !next.has(key)) next.set(key, entry);
    }
    this.entries = next;
    const sessions = Array.from(next.values(), summary).sort((a, b) => b.updatedAt - a.updatedAt);
    return { sessions, error: failed.size ? "Incomplete scan: " + [...failed].join(", ") : void 0 };
  }
  async inspect(source, file, nativeId, cached2) {
    const stat = await (0, import_promises3.lstat)(file);
    if (!stat.isFile() || !stat.size) return;
    if (cached2?.file === file && cached2.size === stat.size && cached2.mtime === stat.mtimeMs) return cached2;
    const entry = {
      file,
      root: source.root,
      size: stat.size,
      mtime: stat.mtimeMs,
      adapterId: source.adapterId,
      nativeId,
      title: "",
      cwd: null,
      updatedAt: 0,
      source: "file",
      resumable: false
    };
    const handle = await (0, import_promises3.open)(file, "r");
    try {
      const buffer = Buffer.alloc(Math.min(stat.size, sampleSize));
      let offset = 0;
      let pending = Buffer.alloc(0);
      do {
        const { bytesRead } = await handle.read(buffer, 0, buffer.length, offset);
        if (!bytesRead) break;
        offset += bytesRead;
        const bytes = Buffer.concat([pending, buffer.subarray(0, bytesRead)]);
        const end = offset >= stat.size ? bytes.length : bytes.lastIndexOf(10) + 1;
        for (const line of bytes.toString("utf8", 0, end).split("\n")) parseLine(line, entry);
        pending = bytes.subarray(end);
      } while (offset < Math.min(stat.size, maxHead) && !entry.title);
      if (stat.size > offset) {
        const { bytesRead } = await handle.read(buffer, 0, buffer.length, stat.size - buffer.length);
        const tail = buffer.toString("utf8", 0, bytesRead).split("\n");
        for (const line of tail.slice(1)) parseLine(line, entry);
      }
    } finally {
      await handle.close();
    }
    entry.updatedAt ||= stat.mtimeMs;
    entry.title ||= entry.adapterId + " \xB7 " + nativeId.slice(0, 8);
    entry.resumable = !!entry.cwd && ["codex", "pi"].includes(entry.adapterId);
    return entry;
  }
  async read(session) {
    const entry = this.entries.get(session.adapterId + ":" + session.nativeId);
    if (!entry) throw new Error("Session unavailable. Refresh the list.");
    const relative = import_node_path3.default.relative(await (0, import_promises3.realpath)(entry.root), await (0, import_promises3.realpath)(entry.file));
    if (import_node_path3.default.isAbsolute(relative) || relative.startsWith(".." + import_node_path3.default.sep) || !(await (0, import_promises3.lstat)(entry.file)).isFile()) {
      throw new Error("Session unavailable. Refresh the list.");
    }
    const transcript = new Transcript();
    const handle = await (0, import_promises3.open)(entry.file, "r");
    try {
      const start = Math.max(0, (await handle.stat()).size - 16 * 1024 * 1024);
      transcript.truncated = start > 0;
      const stream = handle.createReadStream({ start, encoding: "utf8", autoClose: false });
      let pending = "";
      for await (const chunk of stream) {
        const lines = (pending + chunk).split("\n");
        pending = lines.pop();
        for (const line of lines) parseLine(line, entry, transcript);
      }
      if (pending) parseLine(pending, entry, transcript);
    } finally {
      await handle.close();
    }
    entry.resumable = !!entry.cwd && ["codex", "pi"].includes(entry.adapterId);
    return { messages: transcript.messages, truncated: transcript.truncated, sessions: [summary(entry)] };
  }
};

// packages/gateway/src/adapters/acp-mcp.ts
var import_node_fs = __toESM(require("node:fs"), 1);
var import_node_path4 = __toESM(require("node:path"), 1);
var import_node_url = require("node:url");
var import_meta = {};
var DANMO_BROWSER_MCP_NAME = "danmo-browser";
var currentDir = (() => {
  try {
    if (typeof __dirname === "string" && __dirname) {
      return __dirname;
    }
  } catch {
  }
  try {
    if (typeof import_meta?.url === "string" && import_meta.url) {
      return import_node_path4.default.dirname((0, import_node_url.fileURLToPath)(import_meta.url));
    }
  } catch {
  }
  return process.argv[1] ? import_node_path4.default.dirname(import_node_path4.default.resolve(process.argv[1])) : process.cwd();
})();
function resolveMcpStdioRelayScript() {
  const candidates = [
    import_node_path4.default.resolve(currentDir, "../../scripts/mcp-stdio-relay.mjs"),
    import_node_path4.default.resolve(currentDir, "../../../scripts/mcp-stdio-relay.mjs"),
    import_node_path4.default.resolve(currentDir, "mcp-stdio-relay.mjs")
  ];
  for (const candidate of candidates) {
    if (import_node_fs.default.existsSync(candidate)) {
      return candidate;
    }
  }
  return null;
}
function buildAcpBrowserMcpServers(opts) {
  if (opts.sessionMcpSupported === false) {
    return [];
  }
  if (opts.agentSupportsHttpMcp) {
    return [
      {
        type: "http",
        name: DANMO_BROWSER_MCP_NAME,
        url: opts.mcpUrl,
        headers: [
          {
            name: "Authorization",
            value: `Bearer ${opts.token}`
          }
        ]
      }
    ];
  }
  const relayScript = resolveMcpStdioRelayScript();
  const relayArgs = relayScript ? [relayScript] : [import_node_path4.default.resolve(process.argv[1] ?? ""), "--mcp-stdio-relay"];
  return [
    {
      name: DANMO_BROWSER_MCP_NAME,
      command: process.execPath,
      args: relayArgs,
      env: [
        { name: "DANMO_MCP_URL", value: opts.mcpUrl },
        { name: "DANMO_MCP_TOKEN", value: opts.token }
      ]
    }
  ];
}

// packages/gateway/src/adapters/install-recipes.ts
function npmRecipe(packageName, opts) {
  return {
    id: opts?.id ?? "npm",
    label: opts?.label ?? "npm",
    kind: "npm",
    packageName,
    command: `npm install -g ${packageName}`,
    requires: "npm",
    autoInstallable: true,
    noteZh: opts?.noteZh ?? "\u901A\u8FC7 npm \u4E0B\u8F7D\u5E76\u5B89\u88C5\uFF08\u82E5\u65E0\u5168\u5C40\u5199\u6743\u9650\u5C06\u81EA\u52A8\u5B89\u88C5\u81F3\u7528\u6237\u76EE\u5F55\uFF09",
    noteEn: opts?.noteEn ?? "Downloads and installs via npm (auto-falls back to user prefix if non-root)."
  };
}
function uvRecipe(packageName, extraArgs = "", opts) {
  const argsStr = extraArgs ? `${extraArgs} ${packageName}` : packageName;
  return {
    id: opts?.id ?? "uv",
    label: opts?.label ?? "uv tool",
    kind: "uv",
    packageName,
    command: `uv tool install --upgrade ${argsStr}`,
    requires: "uv",
    autoInstallable: true,
    noteZh: opts?.noteZh ?? "\u901A\u8FC7 uv \u9694\u79BB\u5B89\u88C5 Python CLI \u5DE5\u5177",
    noteEn: opts?.noteEn ?? "Installs Python CLI tool in an isolated uv environment."
  };
}
function pipRecipe(packageName) {
  return {
    id: "pip",
    label: "pip",
    kind: "pip",
    packageName,
    command: `pip install --user --upgrade ${packageName}`,
    requires: "pip",
    autoInstallable: true,
    noteZh: "\u901A\u8FC7 pip \u5B89\u88C5\u5230\u5F53\u524D\u7528\u6237\u76EE\u5F55",
    noteEn: "Installs into the user site-packages via pip."
  };
}
function posixScriptRecipe(scriptUrl, opts) {
  return {
    id: opts?.id ?? "script-posix",
    label: opts?.label ?? "Official Script",
    kind: "script",
    scriptUrl,
    command: opts?.command ?? `curl -fsSL ${scriptUrl} | bash`,
    requires: "bash",
    autoInstallable: true,
    platforms: ["linux", "darwin"],
    noteZh: opts?.noteZh ?? "\u4E0B\u8F7D\u5B98\u65B9\u5B89\u88C5\u811A\u672C\u5E76\u5728\u5F53\u524D\u4E3B\u673A\u6267\u884C",
    noteEn: opts?.noteEn ?? "Downloads and runs the official install script on the target host."
  };
}
function winScriptRecipe(scriptUrl, opts) {
  return {
    id: opts?.id ?? "script-win",
    label: opts?.label ?? "PowerShell",
    kind: "script",
    scriptUrl,
    command: opts?.command ?? `irm '${scriptUrl}' | iex`,
    requires: "powershell",
    autoInstallable: true,
    platforms: ["win32"],
    noteZh: opts?.noteZh ?? "\u901A\u8FC7 PowerShell \u4E0B\u8F7D\u5E76\u6267\u884C\u5B98\u65B9\u5B89\u88C5\u811A\u672C",
    noteEn: opts?.noteEn ?? "Downloads and runs the official PowerShell install script."
  };
}
function manualRecipe(noteZh, noteEn) {
  return {
    id: "manual",
    label: "Manual / Docs",
    kind: "manual",
    autoInstallable: false,
    noteZh,
    noteEn
  };
}
var RECIPE_MAP = {
  pi: [npmRecipe("@earendil-works/pi-coding-agent")],
  codex: [npmRecipe("@openai/codex")],
  cursor: [
    posixScriptRecipe("https://cursor.com/install", {
      command: "curl https://cursor.com/install -fsS | bash"
    }),
    winScriptRecipe("https://cursor.com/install?win32=true")
  ],
  hermes: [
    posixScriptRecipe(
      "https://raw.githubusercontent.com/NousResearch/hermes-agent/main/scripts/install.sh"
    )
  ],
  "hermes-acp": [
    posixScriptRecipe(
      "https://raw.githubusercontent.com/NousResearch/hermes-agent/main/scripts/install.sh"
    )
  ],
  opencode: [
    npmRecipe("opencode-ai"),
    posixScriptRecipe("https://opencode.ai/install", {
      id: "script-opencode",
      label: "Official Script"
    })
  ],
  gemini: [npmRecipe("@google/gemini-cli")],
  qwen: [npmRecipe("@qwen-code/qwen-code")],
  kimi: [
    uvRecipe("kimi-cli", "--python 3.13"),
    pipRecipe("kimi-cli")
  ],
  "deepseek-harness": [npmRecipe("@deepseek-ai/dsh")],
  cline: [npmRecipe("cline")],
  goose: [
    posixScriptRecipe(
      "https://github.com/block/goose/releases/download/stable/download_cli.sh",
      {
        command: "curl -fsSL https://github.com/block/goose/releases/download/stable/download_cli.sh | CONFIGURE=false bash"
      }
    )
  ],
  kilo: [npmRecipe("@kilocode/cli")],
  minimax: [npmRecipe("@minimax-ai/code")],
  "mistral-vibe": [
    uvRecipe("mistral-vibe"),
    pipRecipe("mistral-vibe")
  ],
  openclaw: [npmRecipe("openclaw")],
  "codex-acp": [npmRecipe("@agentclientprotocol/codex-acp")],
  "claude-acp": [npmRecipe("@agentclientprotocol/claude-agent-acp")],
  "pi-acp": [npmRecipe("pi-acp")],
  copilot: [npmRecipe("@github/copilot")],
  "grok-build": [
    manualRecipe(
      "\u8BF7\u53C2\u8003\u5B98\u65B9\u6587\u6863\u5B89\u88C5 Grok Build CLI\uFF0C\u6216\u5728\u4E0B\u65B9\u8F93\u5165\u81EA\u5B9A\u4E49\u5B89\u88C5\u547D\u4EE4 / \u53EF\u6267\u884C\u6587\u4EF6\u8DEF\u5F84\u3002",
      "Refer to official docs to install Grok Build CLI, or enter a custom install command / binary path below."
    )
  ],
  antigravity: [
    posixScriptRecipe("https://antigravity.google/cli/install.sh"),
    winScriptRecipe("https://antigravity.google/cli/install.ps1")
  ],
  kiro: [
    posixScriptRecipe("https://cli.kiro.dev/install")
  ],
  junie: [
    npmRecipe("@jetbrains/junie-cli", {
      noteZh: "\u5C1D\u8BD5\u901A\u8FC7 npm \u5B89\u88C5 JetBrains Junie CLI\uFF08\u82E5\u4F7F\u7528\u5B98\u65B9\u5B89\u88C5\u5305\u53EF\u5207\u6362\u81EA\u5B9A\u4E49\u6216\u76F4\u63A5\u6D4B\u8BD5\u8DEF\u5F84\uFF09",
      noteEn: "Installs JetBrains Junie CLI via npm (or specify a custom path/command below)."
    })
  ],
  codebuddy: [npmRecipe("@tencent-ai/codebuddy-code")],
  qoder: [npmRecipe("@qoder-ai/qodercli")],
  trae: [
    manualRecipe(
      "\u8BF7\u53C2\u8003 TRAE CLI \u5B98\u65B9\u6587\u6863\u5B8C\u6210\u5B89\u88C5\uFF0C\u6216\u5728\u4E0B\u65B9\u8F93\u5165\u81EA\u5B9A\u4E49\u547D\u4EE4 / \u6307\u5B9A `traecli` \u8DEF\u5F84\u540E\u70B9\u51FB\u6D4B\u8BD5\u3002",
      "Refer to TRAE CLI docs to install, or enter a custom command / specify `traecli` path below to test."
    )
  ]
};
function getInstallRecipesForAdapter(adapterId, installHint, platform = process.platform) {
  const configured = RECIPE_MAP[adapterId];
  if (configured && configured.length > 0) {
    const matching = configured.filter(
      (r) => !r.platforms || r.platforms.includes(platform)
    );
    if (matching.length > 0) return matching;
    return [
      manualRecipe(
        `\u5F53\u524D\u7CFB\u7EDF (${platform}) \u6682\u65E0\u5185\u7F6E\u4E00\u952E\u811A\u672C\uFF0C\u8BF7\u53C2\u8003\u5B98\u65B9\u6587\u6863\u6216\u8F93\u5165\u81EA\u5B9A\u4E49\u5B89\u88C5\u547D\u4EE4\u3002`,
        `No built-in one-click script for ${platform}; refer to docs or enter a custom install command.`
      )
    ];
  }
  if (installHint) {
    const npmMatch = /^\s*npm\s+(?:i|install)\s+-g\s+(\S+)/i.exec(installHint);
    if (npmMatch?.[1]) {
      return [npmRecipe(npmMatch[1])];
    }
    const uvMatch = /^\s*uv\s+tool\s+install\s+(.+)$/i.exec(installHint);
    if (uvMatch?.[1]) {
      return [uvRecipe(uvMatch[1].trim())];
    }
  }
  return [
    manualRecipe(
      "\u53EF\u5728\u4E0B\u65B9\u8F93\u5165\u81EA\u5B9A\u4E49\u5B89\u88C5\u547D\u4EE4\uFF0C\u6216\u6307\u5B9A\u5DF2\u5B89\u88C5\u7684 CLI \u8DEF\u5F84\u5E76\u76F4\u63A5\u8FD0\u884C\u6D4B\u8BD5\u3002",
      "Enter a custom install command below, or point to an existing CLI executable to test."
    )
  ];
}

// packages/gateway/src/adapters/process-utils.ts
var import_node_child_process = require("node:child_process");
var import_node_fs2 = __toESM(require("node:fs"), 1);
var import_node_os4 = __toESM(require("node:os"), 1);
var import_node_path5 = __toESM(require("node:path"), 1);
var WIN_EXT_PRIORITY = [".exe", ".cmd", ".bat", ".com", ".ps1"];
function getManagedToolsPrefix() {
  return import_node_path5.default.join(import_node_os4.default.homedir(), ".danmo", "tools");
}
function getLegacyManagedToolsBinDir() {
  const prefix = import_node_path5.default.join(import_node_os4.default.homedir(), ".ex-agent-cli", "tools");
  return process.platform === "win32" ? prefix : import_node_path5.default.join(prefix, "bin");
}
function getManagedToolsBinDir() {
  const prefix = getManagedToolsPrefix();
  return process.platform === "win32" ? prefix : import_node_path5.default.join(prefix, "bin");
}
function getExtraBinDirs(env = process.env) {
  const home = import_node_os4.default.homedir();
  const dirs = [getManagedToolsBinDir(), getLegacyManagedToolsBinDir()];
  if (process.platform === "win32") {
    const appData = env.APPDATA || process.env.APPDATA;
    const localAppData = env.LOCALAPPDATA || process.env.LOCALAPPDATA;
    if (appData) dirs.push(import_node_path5.default.join(appData, "npm"));
    if (localAppData) {
      dirs.push(import_node_path5.default.join(localAppData, "pnpm"));
      dirs.push(import_node_path5.default.join(localAppData, "agy", "bin"));
      dirs.push(import_node_path5.default.join(localAppData, "Programs", "cursor", "resources", "app", "bin"));
    }
    dirs.push(
      import_node_path5.default.join(home, ".local", "bin"),
      import_node_path5.default.join(home, ".cargo", "bin"),
      import_node_path5.default.join(home, ".bun", "bin"),
      import_node_path5.default.join(home, ".opencode", "bin")
    );
  } else {
    dirs.push(
      import_node_path5.default.join(home, ".local", "bin"),
      import_node_path5.default.join(home, ".npm-global", "bin"),
      import_node_path5.default.join(home, ".pnpm-global", "bin"),
      import_node_path5.default.join(home, ".cargo", "bin"),
      import_node_path5.default.join(home, ".bun", "bin"),
      import_node_path5.default.join(home, ".opencode", "bin"),
      import_node_path5.default.join(home, ".hermes", "bin"),
      import_node_path5.default.join(home, "bin"),
      "/opt/homebrew/bin",
      "/usr/local/bin"
    );
  }
  return dirs;
}
function withAugmentedPath(env = process.env, extraDirs = []) {
  const pathKey = process.platform === "win32" ? Object.keys(env).find((k) => k.toLowerCase() === "path") ?? "PATH" : "PATH";
  const currentRaw = env[pathKey] ?? process.env.PATH ?? process.env.Path ?? "";
  const currentEntries = currentRaw.split(import_node_path5.default.delimiter).map((entry) => entry.trim()).filter(Boolean);
  const seen = new Set(
    currentEntries.map((entry) => process.platform === "win32" ? entry.toLowerCase() : entry)
  );
  const prepended = [];
  for (const dir of [...extraDirs, ...getExtraBinDirs(env)]) {
    if (!dir) continue;
    const key = process.platform === "win32" ? dir.toLowerCase() : dir;
    if (!seen.has(key)) {
      seen.add(key);
      prepended.push(dir);
    }
  }
  if (prepended.length === 0) return env;
  return {
    ...env,
    [pathKey]: [...prepended, ...currentEntries].join(import_node_path5.default.delimiter)
  };
}
function isExistingFile(filePath) {
  try {
    return import_node_fs2.default.statSync(filePath, { throwIfNoEntry: false })?.isFile() ?? false;
  } catch {
    return false;
  }
}
function isExecutablePosix(filePath) {
  try {
    import_node_fs2.default.accessSync(filePath, import_node_fs2.default.constants.X_OK);
    return import_node_fs2.default.statSync(filePath).isFile();
  } catch {
    return false;
  }
}
function getWindowsExtensions(env) {
  const seen = /* @__PURE__ */ new Set();
  const ordered = [];
  const add = (ext) => {
    const normalized = ext.trim().toLowerCase();
    if (!normalized) return;
    const withDot = normalized.startsWith(".") ? normalized : `.${normalized}`;
    if (!seen.has(withDot)) {
      seen.add(withDot);
      ordered.push(withDot);
    }
  };
  for (const ext of WIN_EXT_PRIORITY) add(ext);
  const pathExt = env.PATHEXT || process.env.PATHEXT || "";
  for (const ext of pathExt.split(";")) add(ext);
  return ordered;
}
function resolveCandidateFile(basePath, env, index) {
  if (process.platform === "win32") {
    const dir = import_node_path5.default.dirname(basePath);
    if (index && !index.has(dir)) {
      try {
        index.set(dir, new Set(import_node_fs2.default.readdirSync(dir).map((name) => name.toLowerCase())));
      } catch (error2) {
        index.set(dir, error2.code === "ENOENT" ? /* @__PURE__ */ new Set() : null);
      }
    }
    const names = index?.get(dir);
    const exists = (file) => (!names || names.has(import_node_path5.default.basename(file).toLowerCase())) && isExistingFile(file);
    const parsedExt = import_node_path5.default.extname(basePath);
    if (parsedExt) {
      return exists(basePath) ? basePath : null;
    }
    for (const ext of getWindowsExtensions(env)) {
      const withExt = `${basePath}${ext}`;
      if (exists(withExt)) return withExt;
    }
    return exists(basePath) ? basePath : null;
  }
  return isExecutablePosix(basePath) ? basePath : null;
}
function resolveExecutable(command, env = process.env, index) {
  const trimmed = command.trim();
  if (!trimmed) return null;
  if (trimmed.includes("/") || trimmed.includes("\\") || import_node_path5.default.isAbsolute(trimmed)) {
    return resolveCandidateFile(trimmed, env);
  }
  const rawPath = env.PATH ?? env.Path ?? env.path ?? process.env.PATH ?? process.env.Path ?? "";
  const dirs = rawPath.split(import_node_path5.default.delimiter).map((entry) => entry.trim().replace(/^"(.*)"$/, "$1")).filter(Boolean);
  const seen = /* @__PURE__ */ new Set();
  const searchDirs = [];
  for (const dir of [...dirs, ...getExtraBinDirs(env)]) {
    const key = process.platform === "win32" ? dir.toLowerCase() : dir;
    if (!seen.has(key)) {
      seen.add(key);
      searchDirs.push(dir);
    }
  }
  for (const dir of searchDirs) {
    const found = resolveCandidateFile(import_node_path5.default.join(dir, trimmed), env, index);
    if (found) return found;
  }
  return null;
}
function quoteCmdToken(value) {
  if (value.length === 0) return '""';
  if (!/[\s"&|<>^()!%]/.test(value)) return value;
  return `"${value.replace(/"/g, '""')}"`;
}
function spawnResolved(resolvedExecutable, args, options) {
  const execDir = import_node_path5.default.isAbsolute(resolvedExecutable) ? [import_node_path5.default.dirname(resolvedExecutable)] : [];
  const env = withAugmentedPath(options.env, execDir);
  if (process.platform === "win32") {
    const ext = import_node_path5.default.extname(resolvedExecutable).toLowerCase();
    if (ext === ".ps1") {
      return (0, import_node_child_process.spawn)(
        "powershell.exe",
        ["-NoProfile", "-ExecutionPolicy", "Bypass", "-File", resolvedExecutable, ...args],
        {
          cwd: options.cwd,
          env,
          windowsHide: true,
          stdio: ["pipe", "pipe", "pipe"]
        }
      );
    }
    if (ext === ".cmd" || ext === ".bat") {
      const inner = [resolvedExecutable, ...args].map(quoteCmdToken).join(" ");
      return (0, import_node_child_process.spawn)("cmd.exe", ["/d", "/s", "/c", `"${inner}"`], {
        cwd: options.cwd,
        env,
        windowsHide: true,
        windowsVerbatimArguments: true,
        stdio: ["pipe", "pipe", "pipe"]
      });
    }
  }
  return (0, import_node_child_process.spawn)(resolvedExecutable, args, {
    cwd: options.cwd,
    env,
    windowsHide: true,
    stdio: ["pipe", "pipe", "pipe"]
  });
}
function killProcessTree(child) {
  if (!child || child.killed) return;
  const pid = child.pid;
  try {
    child.kill();
  } catch {
  }
  if (process.platform === "win32" && pid && child.exitCode === null) {
    try {
      const killer = (0, import_node_child_process.spawn)("taskkill", ["/pid", String(pid), "/t", "/f"], {
        stdio: "ignore",
        windowsHide: true
      });
      killer.unref();
    } catch {
    }
  }
}

// packages/gateway/src/adapters/acp-adapter.ts
var DEFAULT_ACP_THINKING_LEVELS = [
  { value: "default", labelZh: "\u9ED8\u8BA4", labelEn: "Default" },
  { value: "low", labelZh: "\u4F4E", labelEn: "Low" },
  { value: "medium", labelZh: "\u4E2D", labelEn: "Medium" },
  { value: "high", labelZh: "\u9AD8", labelEn: "High" }
];
var FALLBACK_ACP_MODELS = [
  { id: "default", label: "Agent Default", supportsThinking: true }
];
var READONLY_BROWSER_MCP_RE = /\bbrowser_(get_active_tab|get_dom|screenshot)\b/i;
var execFileAsync = (0, import_node_util.promisify)(import_node_child_process2.execFile);
async function readWindowsUserDeepSeekApiKey() {
  const reg = import_node_path6.default.join(process.env.SystemRoot || "C:\\Windows", "System32", "reg.exe");
  try {
    const { stdout } = await execFileAsync(
      reg,
      ["query", "HKCU\\Environment", "/v", "DEEPSEEK_API_KEY"],
      { windowsHide: true, timeout: 2e3 }
    );
    return stdout.match(/^[ \t]*DEEPSEEK_API_KEY[ \t]+REG_SZ[ \t]+([^\r\n]+)/im)?.[1]?.trim() || void 0;
  } catch {
    return void 0;
  }
}
function isConfigSelectGroup(item) {
  return "options" in item && Array.isArray(item.options);
}
function permissionMode(id, name, detail) {
  return {
    id,
    labelZh: name,
    labelEn: name,
    detailZh: detail,
    detailEn: detail,
    fullAccess: /full[-_ ]?access|bypass[-_ ]?permissions|(?:^|[-_ ])yolo(?:$|[-_ ])/i.test(id + " " + name)
  };
}
function flattenConfigOptions(option) {
  const out = [];
  for (const entry of option.options) {
    if (isConfigSelectGroup(entry)) {
      for (const child of entry.options) {
        out.push({ value: child.value, name: child.name, description: child.description, group: entry.name || entry.group });
      }
    } else {
      out.push({ value: entry.value, name: entry.name, description: entry.description });
    }
  }
  return out;
}
function modelOption(id, name, group) {
  const slash = id.indexOf("/");
  return {
    id,
    label: name || id,
    provider: group || (slash > 0 ? id.slice(0, slash) : void 0),
    modelId: slash > 0 ? id.slice(slash + 1) : id,
    supportsThinking: true
  };
}
function parseLegacyModels(value) {
  if (!value || typeof value !== "object" || !("availableModels" in value) || !Array.isArray(value.availableModels)) {
    return void 0;
  }
  const models = [];
  for (const model of value.availableModels) {
    if (model && typeof model.modelId === "string" && model.modelId) {
      models.push(modelOption(model.modelId, typeof model.name === "string" ? model.name : void 0));
    }
  }
  if (!models.length) return void 0;
  const currentModel = "currentModelId" in value && typeof value.currentModelId === "string" ? value.currentModelId : void 0;
  return { models, currentModel };
}
function parseSessionConfigOptions(configOptions) {
  const result = {
    models: [],
    thinkingLevels: []
  };
  if (!Array.isArray(configOptions)) return result;
  for (const opt of configOptions) {
    if (opt.type !== "select") continue;
    const category = opt.category ?? "";
    const idLower = opt.id.toLowerCase();
    if (category === "mode" || !result.modeConfigId && idLower === "mode") {
      result.modeConfigId = opt.id;
      result.currentMode = opt.currentValue;
      result.permissionModes = flattenConfigOptions(opt).map(
        (item) => permissionMode(item.value, item.name || item.value, item.description ?? void 0)
      );
    } else if (category === "model" || !result.modelConfigId && idLower === "model") {
      result.modelConfigId = opt.id;
      result.currentModel = opt.currentValue;
      result.models = flattenConfigOptions(opt).map((item) => modelOption(item.value, item.name, item.group));
    } else if (category === "thought_level" || !result.thinkingConfigId && (idLower === "thought_level" || idLower === "thinking" || idLower === "reasoning_effort" || idLower === "effort")) {
      result.thinkingConfigId = opt.id;
      result.currentThinkingLevel = opt.currentValue;
      const flat = flattenConfigOptions(opt);
      result.thinkingLevels = flat.map((item) => ({
        value: item.value,
        labelZh: item.name || item.value,
        labelEn: item.name || item.value
      }));
    }
  }
  return result;
}
function toArgsRecord(rawInput) {
  if (rawInput && typeof rawInput === "object" && !Array.isArray(rawInput)) {
    return rawInput;
  }
  if (rawInput === void 0 || rawInput === null) return {};
  return { input: rawInput };
}
function extractToolCallOutput(rawOutput, content) {
  if (rawOutput !== void 0 && rawOutput !== null) return rawOutput;
  if (!Array.isArray(content) || content.length === 0) return null;
  const textParts = [];
  for (const item of content) {
    if (item.type === "content" && item.content.type === "text") {
      textParts.push(item.content.text);
    } else if (item.type === "diff") {
      textParts.push(`Diff ${item.path}`);
    }
  }
  if (textParts.length > 0) return textParts.join("\n");
  return content;
}
function parseDataUrlImage(img) {
  if (!img?.dataUrl) return null;
  const match = /^data:([^;,]+);base64,(.+)$/s.exec(img.dataUrl);
  if (match) {
    return {
      mimeType: match[1] || img.mimeType || "image/png",
      data: match[2].replace(/\s+/g, "")
    };
  }
  if (img.mimeType) {
    return {
      mimeType: img.mimeType,
      data: img.dataUrl.replace(/\s+/g, "")
    };
  }
  return null;
}
function materializeTempImages(images) {
  if (images.length === 0) return { paths: [], cleanup: () => {
  } };
  const tempDir = import_node_path6.default.join(import_node_os5.default.tmpdir(), "danmo-acp-images");
  const created = [];
  try {
    import_node_fs3.default.mkdirSync(tempDir, { recursive: true });
    for (const img of images) {
      const parsed = parseDataUrlImage(img);
      if (!parsed) continue;
      const ext = parsed.mimeType.includes("jpeg") || parsed.mimeType.includes("jpg") ? ".jpg" : parsed.mimeType.includes("webp") ? ".webp" : parsed.mimeType.includes("gif") ? ".gif" : ".png";
      const filePath = import_node_path6.default.join(tempDir, `acp-img-${import_node_crypto4.default.randomUUID()}${ext}`);
      import_node_fs3.default.writeFileSync(filePath, Buffer.from(parsed.data, "base64"));
      created.push(filePath);
    }
  } catch (err) {
    log("warn", "acp", "Failed to materialize fallback temp images", {
      error: err instanceof Error ? err.message : String(err)
    });
  }
  return {
    paths: created,
    cleanup: () => {
      for (const filePath of created) {
        try {
          import_node_fs3.default.unlinkSync(filePath);
        } catch {
        }
      }
    }
  };
}
function composeTextPrompt(prompt, context, imagePaths, hasInlineImages = false) {
  const effectivePrompt = prompt.trim() || (hasInlineImages || imagePaths && imagePaths.length > 0 ? "Please inspect the attached image(s)." : "");
  const parts = [];
  if (context) {
    parts.push(
      `[Browser Context]
Title: ${context.title}
URL: ${context.url}
` + (context.selection ? `Selection: ${context.selection}
` : "") + (context.textExcerpt ? `Excerpt:
${context.textExcerpt.slice(0, 3e3)}
` : "")
    );
  }
  if (imagePaths && imagePaths.length > 0) {
    parts.push(`[Attached Images]
${imagePaths.map((p) => `- ${p}`).join("\n")}
`);
  }
  if (parts.length === 0) return effectivePrompt;
  return `${parts.join("\n")}
[User Request]
${effectivePrompt}`;
}
var AcpAgentAdapter = class {
  constructor(preset, getOverride) {
    this.preset = preset;
    this.getOverride = getOverride;
    this.id = preset.id;
    this.name = preset.name;
    this.description = preset.description;
    this.command = [preset.executable, ...preset.args].join(" ").trim();
  }
  preset;
  getOverride;
  id;
  name;
  description;
  command;
  resolveLaunchSpec() {
    const override = this.getOverride?.();
    const executable = override?.executable?.trim() || this.preset.executable;
    const args = override?.args !== void 0 ? override.args : this.preset.args;
    const env = {
      ...this.preset.env ?? {},
      ...override?.env ?? {}
    };
    return {
      executable,
      args,
      env,
      commandDisplay: [executable, ...args].join(" ").trim()
    };
  }
  async getInfo(index) {
    const spec = this.resolveLaunchSpec();
    const resolvedPath = resolveExecutable(spec.executable, {
      ...process.env,
      ...spec.env
    }, index);
    const available = Boolean(resolvedPath);
    const models = this.preset.defaultModels?.length ? this.preset.defaultModels : FALLBACK_ACP_MODELS;
    const defaultModel = models[0]?.id;
    const thinkingLevels = this.preset.thinkingLevels ?? DEFAULT_ACP_THINKING_LEVELS;
    const defaultThinkingLevel = this.preset.defaultThinkingLevel ?? thinkingLevels[0]?.value;
    const statusNote = available ? `ACP ready (${import_node_path6.default.basename(resolvedPath)})` : this.preset.installHint || `Install \`${spec.executable}\` CLI to activate`;
    return {
      id: this.id,
      name: this.name,
      description: this.description,
      command: spec.commandDisplay,
      available,
      statusNote,
      protocol: "acp",
      category: this.preset.category,
      executable: spec.executable,
      args: spec.args,
      resolvedPath: resolvedPath ?? void 0,
      docsUrl: this.preset.docsUrl,
      installHint: this.preset.installHint,
      installRecipes: getInstallRecipesForAdapter(this.id, this.preset.installHint),
      sessionMcpSupported: this.preset.sessionMcpSupported ?? true,
      isCustom: this.preset.isCustom,
      models,
      defaultModel,
      thinkingLevels,
      defaultThinkingLevel,
      allowCustomModel: true,
      usageProviders: this.id === "deepseek-harness" ? ["deepseek"] : void 0
    };
  }
  async readUsage(ctx, provider) {
    if (this.id !== "deepseek-harness" || provider !== "deepseek") throw new Error("Unsupported provider.");
    const env = { ...process.env, ...this.resolveLaunchSpec().env };
    if (process.platform === "win32" && !env.DEEPSEEK_API_KEY?.trim()) {
      env.DEEPSEEK_API_KEY = await readWindowsUserDeepSeekApiKey();
    }
    return readProviderUsage(provider, env, ctx.probeSignal);
  }
  newSession(ctx) {
    const spec = this.resolveLaunchSpec();
    const resolvedPath = resolveExecutable(spec.executable, {
      ...process.env,
      ...spec.env
    });
    if (!resolvedPath) {
      throw new Error(
        `ACP agent executable \`${spec.executable}\` was not found in PATH. ` + (this.preset.installHint ? `${this.preset.installHint}.` : "Install the CLI or configure its executable path in Settings.")
      );
    }
    return new AcpAgentSession({
      preset: this.preset,
      ctx,
      resolvedPath,
      args: spec.args,
      extraEnv: spec.env
    });
  }
  async getAuthMethods(ctx) {
    const session = this.newSession(ctx);
    try {
      const { authMethods } = await session.connect();
      return (authMethods ?? []).filter((method) => !("type" in method) || String(method.type) === "agent").map(({ id, name }) => ({ id, name }));
    } finally {
      await session.dispose();
    }
  }
  async authenticate(ctx, methodId) {
    const session = this.newSession(ctx);
    try {
      const { authMethods } = await session.connect();
      if (!authMethods?.some(
        (method) => method.id === methodId && (!("type" in method) || String(method.type) === "agent")
      )) {
        throw new Error("ACP login method is unavailable.");
      }
      await session.authenticate(methodId);
    } finally {
      await session.dispose();
    }
  }
  async history(ctx, query) {
    const session = this.newSession(ctx);
    try {
      return await session.history(query);
    } finally {
      await session.dispose();
    }
  }
  async createSession(ctx) {
    const session = this.newSession(ctx);
    try {
      await session.initialize();
      return session;
    } catch (err) {
      await session.dispose().catch(() => {
      });
      throw err;
    }
  }
  async readModelCatalog(ctx) {
    const session = this.newSession(ctx);
    try {
      const catalog = await session.initialize(true);
      return {
        models: catalog.models,
        defaultModel: catalog.currentModel,
        thinkingLevels: catalog.thinkingLevels,
        defaultThinkingLevel: catalog.currentThinkingLevel
      };
    } finally {
      await session.dispose();
    }
  }
};
var AcpAgentSession = class {
  sessionId;
  adapterId;
  preset;
  ctx;
  resolvedPath;
  args;
  extraEnv;
  child = null;
  connection = null;
  acpSessionId = null;
  replay;
  canLoad = false;
  get nativeId() {
    return this.canLoad ? this.acpSessionId ?? void 0 : void 0;
  }
  async history(query) {
    const { agentCapabilities: caps } = await this.connect();
    const agent = this.connection.agent;
    const options = this.requestOptions(15e3);
    if (query.action === "list") {
      if (!caps?.sessionCapabilities?.list) throw new Error("Agent does not support session/list.");
      const result2 = await agent.request("session/list", { cursor: query.cursor }, options);
      return {
        sessions: result2.sessions.map((row) => ({
          adapterId: this.adapterId,
          nativeId: row.sessionId,
          source: "acp",
          title: row.title?.trim().slice(0, 100) || row.sessionId,
          cwd: row.cwd,
          updatedAt: Date.parse(row.updatedAt ?? "") || 0,
          resumable: !!caps.loadSession,
          deletable: !!caps.sessionCapabilities?.delete
        })),
        nextCursor: result2.nextCursor ?? void 0
      };
    }
    const { nativeId: sessionId, cwd } = query.session;
    if (query.action === "delete") {
      if (!caps?.sessionCapabilities?.delete) throw new Error("Agent does not support session/delete.");
      await agent.request("session/delete", { sessionId }, options);
      return {};
    }
    if (!caps?.loadSession || !cwd) throw new Error("Agent does not support session/load.");
    this.replay = new Transcript();
    const result = await agent.request("session/load", { sessionId, cwd, mcpServers: [] }, options);
    const model = parseSessionConfigOptions(result?.configOptions).currentModel;
    return {
      messages: this.replay.messages,
      truncated: this.replay.truncated,
      sessions: [{ ...query.session, model }]
    };
  }
  supportsImagePrompt = false;
  modelConfigId;
  legacyModels;
  thinkingConfigId;
  currentModel;
  currentThinkingLevel;
  legacyModes;
  modeConfigId;
  permissionModes = [];
  currentMode;
  activeTurnId = null;
  permissionCalls = /* @__PURE__ */ new Map();
  aborted = false;
  disposed = false;
  alive = false;
  stderrTail = [];
  trackedTools = /* @__PURE__ */ new Map();
  pendingPermissions = /* @__PURE__ */ new Map();
  constructor(opts) {
    this.preset = opts.preset;
    this.ctx = opts.ctx;
    this.resolvedPath = opts.resolvedPath;
    this.args = opts.args;
    this.extraEnv = opts.extraEnv;
    this.sessionId = opts.ctx.sessionId;
    this.adapterId = opts.preset.id;
  }
  async connect() {
    this.ctx.probeSignal?.throwIfAborted();
    const cwd = import_node_path6.default.resolve(this.ctx.cwd || import_node_os5.default.homedir());
    const env = {
      ...process.env,
      ...this.extraEnv,
      DANMO_MCP_URL: this.ctx.mcpUrl,
      DANMO_MCP_TOKEN: this.ctx.token
    };
    if (this.adapterId === "deepseek-harness" && process.platform === "win32" && !env.DEEPSEEK_API_KEY?.trim()) {
      const key = await readWindowsUserDeepSeekApiKey();
      if (key) env.DEEPSEEK_API_KEY = key;
    }
    log("info", `acp:${this.adapterId}`, "Spawning ACP agent", {
      sessionId: this.sessionId,
      executable: this.resolvedPath,
      args: this.args,
      cwd
    });
    this.ctx.probeSignal?.throwIfAborted();
    const child = spawnResolved(this.resolvedPath, this.args, { cwd, env });
    this.child = child;
    this.alive = true;
    child.stderr.on("data", (chunk) => {
      const text = chunk.toString("utf8").trim();
      if (!text) return;
      if (!this.ctx.probeSignal) log("warn", `acp:${this.adapterId}`, text);
      this.stderrTail.push(text);
      if (this.stderrTail.length > 15) {
        this.stderrTail.shift();
      }
    });
    child.on("error", (err) => {
      this.alive = false;
      log("error", `acp:${this.adapterId}`, "ACP process error", { error: err.message });
    });
    child.on("exit", (code, signal) => {
      this.alive = false;
      this.cancelAllPendingPermissions();
      log("info", `acp:${this.adapterId}`, "ACP process exited", {
        sessionId: this.sessionId,
        code,
        signal
      });
    });
    const output = import_node_stream.Writable.toWeb(child.stdin);
    const input = import_node_stream.Readable.toWeb(child.stdout);
    const stream = ndJsonStream2(output, input);
    const app = client({ name: `danmo-${this.adapterId}` }).onNotification("session/update", ({ params }) => {
      this.handleSessionUpdate(params);
    }).onRequest(
      "session/request_permission",
      ({ params, signal }) => this.handlePermissionRequest(params, signal)
    );
    const conn = app.connect(stream);
    this.connection = conn;
    return conn.agent.request(
      "initialize",
      {
        protocolVersion: PROTOCOL_VERSION,
        clientInfo: {
          name: "danmo",
          version: DANMO_VERSION
        },
        clientCapabilities: {
          fs: { readTextFile: false, writeTextFile: false },
          terminal: false
        }
      },
      this.requestOptions(15e3)
    );
  }
  async authenticate(methodId) {
    if (!this.connection || !this.ctx.probeSignal) throw new Error("ACP login is unavailable.");
    await this.connection.agent.request("authenticate", { methodId }, {
      cancellationSignal: this.ctx.probeSignal,
      stopWaitingOnCancel: true
    });
  }
  requestOptions(timeoutMs) {
    const timeout = AbortSignal.timeout(timeoutMs);
    return {
      cancellationSignal: this.ctx.probeSignal ? AbortSignal.any([this.ctx.probeSignal, timeout]) : timeout,
      stopWaitingOnCancel: true
    };
  }
  async initialize(catalogOnly = false) {
    const initRes = await this.connect();
    const conn = this.connection;
    const cwd = import_node_path6.default.resolve(this.ctx.cwd || import_node_os5.default.homedir());
    const agentSupportsHttpMcp = initRes.agentCapabilities?.mcpCapabilities?.http === true;
    this.supportsImagePrompt = initRes.agentCapabilities?.promptCapabilities?.image === true;
    const mcpServers = catalogOnly || this.ctx.probeSignal ? [] : buildAcpBrowserMcpServers({
      mcpUrl: this.ctx.mcpUrl,
      token: this.ctx.token,
      agentSupportsHttpMcp,
      sessionMcpSupported: this.preset.sessionMcpSupported
    });
    log("info", `acp:${this.adapterId}`, "ACP initialized; creating session", {
      agentName: initRes.agentInfo?.name,
      agentVersion: initRes.agentInfo?.version,
      httpMcp: agentSupportsHttpMcp,
      mcpCount: mcpServers.length,
      imagePrompt: this.supportsImagePrompt
    });
    this.canLoad = !!initRes.agentCapabilities?.loadSession;
    const sessionId = this.ctx.nativeId;
    if (sessionId && !initRes.agentCapabilities?.loadSession) {
      throw new Error("Agent does not support session/load.");
    }
    const sessionRes = sessionId ? { ...await conn.agent.request("session/load", { cwd, sessionId, mcpServers }, this.requestOptions(15e3)), sessionId } : await conn.agent.request(
      "session/new",
      { cwd, mcpServers },
      this.requestOptions(15e3)
    );
    this.acpSessionId = sessionRes.sessionId;
    this.legacyModes = sessionRes.modes ?? void 0;
    this.legacyModels = parseLegacyModels("models" in sessionRes ? sessionRes.models : void 0);
    const catalog = this.applyConfigCatalog(sessionRes.configOptions, !catalogOnly);
    if (catalogOnly) return catalog;
    await this.applyInitialSelections();
    if (this.ctx.probeSignal && this.ctx.model && this.ctx.model !== "default" && this.ctx.model !== this.currentModel) {
      throw new Error("The ACP agent did not select the requested model.");
    }
    if (this.ctx.permissionMode !== void 0) await this.setPermissionMode(this.ctx.permissionMode);
    return catalog;
  }
  applyConfigCatalog(configOptions, publish = true) {
    const parsed = parseSessionConfigOptions(configOptions);
    if (!parsed.modelConfigId && !this.modelConfigId && this.legacyModels) {
      parsed.models = this.legacyModels.models;
      parsed.currentModel = this.legacyModels.currentModel;
    }
    if (!publish) return parsed;
    if (Array.isArray(configOptions) || !this.modeConfigId) {
      this.modeConfigId = parsed.modeConfigId;
      this.permissionModes = parsed.permissionModes ?? this.legacyModes?.availableModes.map(
        (mode) => permissionMode(mode.id, mode.name, mode.description ?? void 0)
      ) ?? [];
      this.currentMode = parsed.currentMode ?? this.legacyModes?.currentModeId;
      this.emitPermissionModes();
    }
    if (parsed.modelConfigId) {
      this.modelConfigId = parsed.modelConfigId;
    }
    if (parsed.thinkingConfigId) {
      this.thinkingConfigId = parsed.thinkingConfigId;
    }
    if (parsed.currentModel) {
      this.currentModel = parsed.currentModel;
    }
    if (parsed.currentThinkingLevel) {
      this.currentThinkingLevel = parsed.currentThinkingLevel;
    }
    if (parsed.models.length > 0 || parsed.thinkingLevels.length > 0) {
      this.ctx.emit({
        type: "session.models",
        sessionId: this.sessionId,
        adapterId: this.adapterId,
        models: parsed.models,
        currentModel: parsed.currentModel,
        thinkingLevels: parsed.thinkingLevels.length > 0 ? parsed.thinkingLevels : void 0,
        currentThinkingLevel: parsed.currentThinkingLevel,
        timestamp: Date.now()
      });
    }
    return parsed;
  }
  async selectModel(model) {
    const agent = this.connection?.agent;
    if (!agent || !this.acpSessionId) return;
    const options = this.ctx.probeSignal ? this.requestOptions(1e4) : void 0;
    if (this.modelConfigId) {
      const result = await agent.request("session/set_config_option", {
        sessionId: this.acpSessionId,
        configId: this.modelConfigId,
        value: model
      }, options);
      this.applyConfigCatalog(result.configOptions);
    } else if (this.legacyModels) {
      await agent.request("session/set_model", { sessionId: this.acpSessionId, modelId: model }, options);
      this.legacyModels.currentModel = model;
      this.applyConfigCatalog(void 0);
    }
  }
  async applyInitialSelections() {
    if (!this.connection || !this.acpSessionId) return;
    if (this.ctx.model && this.ctx.model !== "default" && this.ctx.model !== this.currentModel) {
      try {
        await this.selectModel(this.ctx.model);
      } catch (err) {
        if (this.ctx.probeSignal) throw err;
        log("warn", `acp:${this.adapterId}`, "Failed to apply initial model via ACP config", {
          model: this.ctx.model,
          error: err instanceof Error ? err.message : String(err)
        });
      }
    }
    if (this.ctx.thinkingLevel && this.ctx.thinkingLevel !== "default" && this.thinkingConfigId && this.ctx.thinkingLevel !== this.currentThinkingLevel) {
      try {
        const res = await this.connection.agent.request("session/set_config_option", {
          sessionId: this.acpSessionId,
          configId: this.thinkingConfigId,
          value: this.ctx.thinkingLevel
        });
        this.applyConfigCatalog(res.configOptions);
      } catch (err) {
        log("warn", `acp:${this.adapterId}`, "Failed to apply initial thinking level via ACP", {
          thinkingLevel: this.ctx.thinkingLevel,
          error: err instanceof Error ? err.message : String(err)
        });
      }
    }
  }
  isAlive() {
    return this.alive && !this.disposed && this.child !== null && !this.child.killed && this.child.exitCode === null && this.connection !== null && !this.connection.signal.aborted;
  }
  emitPermissionModes() {
    this.ctx.emit({
      type: "session.permissions",
      sessionId: this.sessionId,
      modes: this.permissionModes,
      currentMode: this.currentMode,
      timestamp: Date.now()
    });
  }
  async setPermissionMode(mode) {
    if (!this.isAlive() || !this.connection || !this.acpSessionId) {
      throw new Error("The ACP session is disconnected.");
    }
    if (!this.permissionModes.some((option) => option.id === mode)) {
      throw new Error("The ACP agent did not offer this permission mode.");
    }
    if (mode === this.currentMode) return;
    if (this.activeTurnId) throw new Error("Wait for the current turn to finish before changing permissions.");
    const options = { cancellationSignal: AbortSignal.timeout(1e4), stopWaitingOnCancel: true };
    if (this.modeConfigId) {
      const result = await this.connection.agent.request("session/set_config_option", {
        sessionId: this.acpSessionId,
        configId: this.modeConfigId,
        value: mode
      }, options);
      this.applyConfigCatalog(result.configOptions);
      if (this.currentMode !== mode) throw new Error("The ACP agent did not apply the requested permission mode.");
    } else {
      await this.connection.agent.request("session/set_mode", { sessionId: this.acpSessionId, modeId: mode }, options);
      if (this.legacyModes) this.legacyModes.currentModeId = mode;
      this.currentMode = mode;
      this.emitPermissionModes();
    }
  }
  async configure(opts) {
    if (!this.isAlive() || !this.connection || !this.acpSessionId) return;
    if (opts.model && opts.model !== "default") {
      await this.selectModel(opts.model);
    }
    if (opts.thinkingLevel && opts.thinkingLevel !== "default" && this.thinkingConfigId) {
      const res = await this.connection.agent.request("session/set_config_option", {
        sessionId: this.acpSessionId,
        configId: this.thinkingConfigId,
        value: opts.thinkingLevel
      });
      this.applyConfigCatalog(res.configOptions);
    }
  }
  resolvePermission(permissionRequestId, decision) {
    const pending = this.pendingPermissions.get(permissionRequestId);
    if (!pending) return false;
    if (!decision.cancelled && (!decision.optionId || !pending.optionIds.has(decision.optionId))) return false;
    this.pendingPermissions.delete(permissionRequestId);
    pending.resolve(decision);
    return true;
  }
  async sendPrompt(prompt, context, images) {
    if (!this.isAlive() || !this.connection || !this.acpSessionId) {
      throw new Error(`ACP session for ${this.adapterId} is no longer active.`);
    }
    if (this.activeTurnId) {
      await this.abort();
    }
    const turnId = import_node_crypto4.default.randomUUID();
    this.activeTurnId = turnId;
    this.aborted = false;
    this.trackedTools.clear();
    this.permissionCalls.clear();
    this.ctx.emit({
      type: "turn.started",
      sessionId: this.sessionId,
      turnId,
      timestamp: Date.now()
    });
    const imageList = images ?? [];
    const inlineImageBlocks = [];
    let tempImages = { paths: [], cleanup: () => {
    } };
    if (imageList.length > 0) {
      if (this.supportsImagePrompt) {
        for (const img of imageList) {
          const parsed = parseDataUrlImage(img);
          if (parsed) {
            inlineImageBlocks.push({
              type: "image",
              mimeType: parsed.mimeType,
              data: parsed.data
            });
          }
        }
      } else {
        tempImages = materializeTempImages(imageList);
      }
    }
    const textBody = composeTextPrompt(
      prompt,
      context,
      tempImages.paths,
      inlineImageBlocks.length > 0
    );
    const contentBlocks = [];
    if (textBody) {
      contentBlocks.push({ type: "text", text: textBody });
    }
    contentBlocks.push(...inlineImageBlocks);
    if (contentBlocks.length === 0) {
      contentBlocks.push({ type: "text", text: "" });
    }
    try {
      const response = await this.connection.agent.request("session/prompt", {
        sessionId: this.acpSessionId,
        prompt: contentBlocks
      }, this.ctx.probeSignal ? { cancellationSignal: this.ctx.probeSignal, stopWaitingOnCancel: true } : void 0);
      const finishReason = this.aborted || response.stopReason === "cancelled" ? "aborted" : "stop";
      this.ctx.emit({
        type: "message.done",
        sessionId: this.sessionId,
        turnId,
        finishReason,
        timestamp: Date.now()
      });
    } catch (err) {
      if (this.aborted || this.disposed) {
        this.ctx.emit({
          type: "message.done",
          sessionId: this.sessionId,
          turnId,
          finishReason: "aborted",
          timestamp: Date.now()
        });
      } else {
        const stderrHint = this.stderrTail.slice(-4).join("\n").trim();
        const rawMessage = err instanceof Error ? err.message : String(err);
        const message = stderrHint ? `${rawMessage}
${stderrHint}` : rawMessage;
        const missingDeepSeekKey = this.adapterId === "deepseek-harness" && isDeepSeekOfficialMissingApiKey(rawMessage);
        if (missingDeepSeekKey) this.alive = false;
        this.ctx.emit({
          type: "error",
          sessionId: this.sessionId,
          turnId,
          code: missingDeepSeekKey ? "DEEPSEEK_API_KEY_MISSING" : "ACP_PROMPT_ERROR",
          message,
          timestamp: Date.now()
        });
        this.ctx.emit({
          type: "message.done",
          sessionId: this.sessionId,
          turnId,
          finishReason: "error",
          timestamp: Date.now()
        });
      }
    } finally {
      tempImages.cleanup();
      if (this.activeTurnId === turnId) {
        this.activeTurnId = null;
        this.permissionCalls.clear();
      }
    }
  }
  async abort() {
    this.aborted = true;
    this.cancelAllPendingPermissions();
    if (this.connection && this.acpSessionId && !this.connection.signal.aborted) {
      try {
        await this.connection.agent.notify("session/cancel", {
          sessionId: this.acpSessionId
        });
      } catch {
      }
    }
  }
  async dispose() {
    if (this.disposed) return;
    this.disposed = true;
    this.alive = false;
    this.cancelAllPendingPermissions();
    if (this.connection && this.acpSessionId && !this.connection.signal.aborted) {
      try {
        await this.connection.agent.request(
          "session/close",
          { sessionId: this.acpSessionId },
          { cancellationSignal: AbortSignal.timeout(1500), stopWaitingOnCancel: true }
        );
      } catch {
      }
    }
    try {
      this.connection?.close();
    } catch {
    }
    this.connection = null;
    killProcessTree(this.child);
    this.child = null;
  }
  cancelAllPendingPermissions() {
    for (const [permissionRequestId, pending] of this.pendingPermissions.entries()) {
      this.pendingPermissions.delete(permissionRequestId);
      pending.resolve({ cancelled: true });
    }
  }
  handleSessionUpdate(notification) {
    const update = notification.update;
    if (this.replay) {
      if ((update.sessionUpdate === "user_message_chunk" || update.sessionUpdate === "agent_message_chunk") && update.content.type === "text") {
        this.replay.append(
          update.sessionUpdate === "user_message_chunk" ? "user" : "assistant",
          update.content.text,
          Date.now(),
          true
        );
      }
      return;
    }
    if (update.sessionUpdate === "config_option_update") {
      this.applyConfigCatalog(update.configOptions);
      return;
    }
    if (update.sessionUpdate === "current_mode_update" && this.legacyModes) {
      this.legacyModes.currentModeId = update.currentModeId;
      if (!this.modeConfigId) {
        this.currentMode = update.currentModeId;
        this.emitPermissionModes();
      }
      return;
    }
    const turnId = this.activeTurnId;
    if (!turnId) return;
    switch (update.sessionUpdate) {
      case "agent_message_chunk": {
        if (update.content.type === "text" && update.content.text) {
          this.ctx.emit({
            type: "message.delta",
            sessionId: this.sessionId,
            turnId,
            delta: update.content.text,
            timestamp: Date.now()
          });
        }
        return;
      }
      case "agent_thought_chunk": {
        if (update.content.type === "text" && update.content.text) {
          this.ctx.emit({
            type: "thinking.delta",
            sessionId: this.sessionId,
            turnId,
            delta: update.content.text,
            timestamp: Date.now()
          });
        }
        return;
      }
      case "tool_call": {
        const toolName = update.name || update.title || "tool";
        const args = toArgsRecord(update.rawInput);
        const tracked = {
          toolName,
          args,
          startedEmitted: true,
          completedEmitted: false
        };
        this.trackedTools.set(update.toolCallId, tracked);
        this.ctx.emit({
          type: "tool.call",
          sessionId: this.sessionId,
          turnId,
          toolCallId: update.toolCallId,
          toolName,
          args,
          timestamp: Date.now()
        });
        if (update.status === "completed" || update.status === "failed") {
          tracked.completedEmitted = true;
          this.ctx.emit({
            type: "tool.result",
            sessionId: this.sessionId,
            turnId,
            toolCallId: update.toolCallId,
            toolName,
            ok: update.status === "completed",
            result: extractToolCallOutput(update.rawOutput, update.content),
            timestamp: Date.now()
          });
        }
        return;
      }
      case "tool_call_update": {
        let tracked = this.trackedTools.get(update.toolCallId);
        const nextName = update.name || update.title || tracked?.toolName || "tool";
        const nextArgs = update.rawInput !== void 0 ? toArgsRecord(update.rawInput) : tracked?.args ?? {};
        if (!tracked) {
          tracked = {
            toolName: nextName,
            args: nextArgs,
            startedEmitted: true,
            completedEmitted: false
          };
          this.trackedTools.set(update.toolCallId, tracked);
          this.ctx.emit({
            type: "tool.call",
            sessionId: this.sessionId,
            turnId,
            toolCallId: update.toolCallId,
            toolName: nextName,
            args: nextArgs,
            timestamp: Date.now()
          });
        } else {
          tracked.toolName = nextName;
          tracked.args = nextArgs;
        }
        if (!tracked.completedEmitted && (update.status === "completed" || update.status === "failed")) {
          tracked.completedEmitted = true;
          this.ctx.emit({
            type: "tool.result",
            sessionId: this.sessionId,
            turnId,
            toolCallId: update.toolCallId,
            toolName: tracked.toolName,
            ok: update.status === "completed",
            result: extractToolCallOutput(update.rawOutput, update.content),
            timestamp: Date.now()
          });
        }
        return;
      }
      default:
        return;
    }
  }
  async handlePermissionRequest(params, signal) {
    if (this.ctx.probeSignal || signal.aborted) return { outcome: { outcome: "cancelled" } };
    const call = params.toolCall;
    if (!this.activeTurnId || !call.toolCallId || this.trackedTools.get(call.toolCallId)?.completedEmitted) {
      return this.askPermission(params, signal);
    }
    const key = JSON.stringify([this.activeTurnId, params.sessionId, call, params.options]);
    const existing = this.permissionCalls.get(key);
    if (existing) {
      const result = await existing;
      return signal.aborted ? { outcome: { outcome: "cancelled" } } : result;
    }
    const pending = this.askPermission(params, signal);
    this.permissionCalls.set(key, pending);
    try {
      const result = await pending;
      if (result.outcome.outcome === "cancelled") this.permissionCalls.delete(key);
      return result;
    } catch (error2) {
      this.permissionCalls.delete(key);
      throw error2;
    }
  }
  async askPermission(params, signal) {
    const toolName = params.toolCall.name || void 0;
    const title = params.toolCall.title || toolName || "Tool permission request";
    const kind = params.toolCall.kind || void 0;
    const labelToCheck = toolName || title;
    if (READONLY_BROWSER_MCP_RE.test(labelToCheck)) {
      const allowOpt = params.options.find((opt) => opt.kind === "allow_once");
      if (allowOpt) {
        const autoId = import_node_crypto4.default.randomUUID();
        this.ctx.emit({
          type: "permission.resolved",
          sessionId: this.sessionId,
          permissionRequestId: autoId,
          optionId: allowOpt.optionId,
          autoApproved: true,
          timestamp: Date.now()
        });
        return {
          outcome: {
            outcome: "selected",
            optionId: allowOpt.optionId
          }
        };
      }
    }
    const permissionRequestId = import_node_crypto4.default.randomUUID();
    const decision = await new Promise((resolve) => {
      if (signal.aborted || this.disposed) {
        resolve({ cancelled: true });
        return;
      }
      const onAbort = () => {
        if (this.pendingPermissions.delete(permissionRequestId)) {
          resolve({ cancelled: true });
        }
      };
      signal.addEventListener("abort", onAbort, { once: true });
      this.pendingPermissions.set(permissionRequestId, {
        optionIds: new Set(params.options.map((option) => option.optionId)),
        resolve: (result) => {
          signal.removeEventListener("abort", onAbort);
          resolve(result);
        }
      });
      this.ctx.emit({
        type: "permission.request",
        sessionId: this.sessionId,
        turnId: this.activeTurnId ?? void 0,
        permissionRequestId,
        title,
        toolName,
        kind,
        rawInput: params.toolCall.rawInput,
        options: params.options.map((opt) => ({
          optionId: opt.optionId,
          name: opt.name,
          kind: opt.kind
        })),
        timestamp: Date.now()
      });
    });
    this.ctx.emit({
      type: "permission.resolved",
      sessionId: this.sessionId,
      permissionRequestId,
      optionId: decision.optionId,
      cancelled: decision.cancelled || !decision.optionId,
      timestamp: Date.now()
    });
    if (decision.cancelled || !decision.optionId) {
      return { outcome: { outcome: "cancelled" } };
    }
    return {
      outcome: {
        outcome: "selected",
        optionId: decision.optionId
      }
    };
  }
};

// packages/gateway/src/adapters/acp-presets.ts
var BUILTIN_ACP_PRESETS = [
  // --- Open-source / native ACP coding agents ---
  {
    id: "opencode",
    name: "OpenCode",
    description: "Open-source coding agent with native ACP support and dynamic browser MCP.",
    category: "open-source",
    executable: "opencode",
    args: ["acp"],
    docsUrl: "https://opencode.ai/docs/acp/",
    installHint: "Install OpenCode CLI (opencode.ai/docs)"
  },
  {
    id: "gemini",
    name: "Gemini CLI",
    description: "Google official open-source Gemini CLI via native ACP (`gemini --acp`).",
    category: "open-source",
    executable: "gemini",
    args: ["--acp"],
    docsUrl: "https://github.com/google-gemini/gemini-cli",
    installHint: "npm i -g @google/gemini-cli"
  },
  {
    id: "qwen",
    name: "Qwen Code",
    description: "Alibaba Qwen Code CLI via native ACP (`qwen --acp`).",
    category: "open-source",
    executable: "qwen",
    args: ["--acp"],
    docsUrl: "https://qwenlm.github.io/qwen-code-docs/",
    installHint: "npm i -g @qwen-code/qwen-code"
  },
  {
    id: "kimi",
    name: "Kimi CLI",
    description: "Moonshot Kimi Code CLI via native ACP (`kimi acp`).",
    category: "open-source",
    executable: "kimi",
    args: ["acp"],
    docsUrl: "https://moonshotai.github.io/kimi-code/",
    installHint: "Install Kimi CLI (moonshotai.github.io/kimi-code)"
  },
  {
    id: "deepseek-harness",
    name: "DeepSeek Harness",
    description: "DeepSeek open-source agent harness via ACP (`dsh --profile acp`).",
    category: "open-source",
    executable: "dsh",
    args: ["--profile", "acp"],
    docsUrl: "https://github.com/deepseek-ai/deepseek-harness",
    installHint: "npm i -g @deepseek-ai/dsh"
  },
  {
    id: "hermes-acp",
    name: "Hermes ACP",
    description: "Nous Research Hermes Agent over structured ACP (`hermes acp`).",
    category: "open-source",
    executable: "hermes",
    args: ["acp"],
    docsUrl: "https://hermes-agent.nousresearch.com/docs/user-guide/features/acp/",
    installHint: "Install Hermes Agent (hermes-agent.nousresearch.com)"
  },
  {
    id: "cline",
    name: "Cline CLI",
    description: "Cline autonomous coding CLI via native ACP (`cline --acp`).",
    category: "open-source",
    executable: "cline",
    args: ["--acp"],
    docsUrl: "https://cline.bot/cli",
    installHint: "Install Cline CLI (cline.bot/cli)"
  },
  {
    id: "goose",
    name: "Goose",
    description: "Block open-source developer agent via native ACP (`goose acp`).",
    category: "open-source",
    executable: "goose",
    args: ["acp"],
    docsUrl: "https://block.github.io/goose/",
    installHint: "Install Goose CLI (block.github.io/goose)"
  },
  {
    id: "kilo",
    name: "Kilo",
    description: "Kilo coding agent CLI via native ACP (`kilo acp`).",
    category: "open-source",
    executable: "kilo",
    args: ["acp"],
    docsUrl: "https://kilo.ai/",
    installHint: "Install Kilo CLI (kilo.ai)"
  },
  {
    id: "minimax",
    name: "MiniMax Code",
    description: "MiniMax Code CLI via native ACP (`mcode acp`).",
    category: "open-source",
    executable: "mcode",
    args: ["acp"],
    docsUrl: "https://github.com/MiniMax-AI/minimax-code",
    installHint: "npm i -g @minimax-ai/code"
  },
  {
    id: "mistral-vibe",
    name: "Mistral Vibe",
    description: "Mistral Vibe coding agent via `vibe-acp`.",
    category: "open-source",
    executable: "vibe-acp",
    args: [],
    docsUrl: "https://mistral.ai/products/vibe",
    installHint: "uv tool install mistral-vibe"
  },
  {
    id: "openclaw",
    name: "OpenClaw",
    description: "Connects to a running OpenClaw Gateway via `openclaw acp` (static Gateway MCP only).",
    category: "open-source",
    executable: "openclaw",
    args: ["acp"],
    sessionMcpSupported: false,
    docsUrl: "https://docs.openclaw.ai/cli/acp",
    installHint: "npm i -g openclaw"
  },
  // --- Official ACP bridges for Codex, Claude Code, and Pi ---
  {
    id: "codex-acp",
    name: "Codex ACP",
    description: "Official ACP adapter for OpenAI Codex (`codex-acp`).",
    category: "bridge",
    executable: "codex-acp",
    args: [],
    docsUrl: "https://github.com/agentclientprotocol/codex-acp",
    installHint: "npm i -g @agentclientprotocol/codex-acp"
  },
  {
    id: "claude-acp",
    name: "Claude Agent ACP",
    description: "Official ACP adapter for Claude Code (`claude-agent-acp`).",
    category: "bridge",
    executable: "claude-agent-acp",
    args: [],
    docsUrl: "https://github.com/agentclientprotocol/claude-agent-acp",
    installHint: "npm i -g @agentclientprotocol/claude-agent-acp"
  },
  {
    id: "pi-acp",
    name: "Pi ACP",
    description: "Community ACP bridge for Pi Coding Agent (`pi-acp`).",
    category: "bridge",
    executable: "pi-acp",
    args: [],
    docsUrl: "https://github.com/svkozak/pi-acp",
    installHint: "npm i -g pi-acp"
  },
  // --- Commercial / vendor official ACP CLIs ---
  {
    id: "copilot",
    name: "GitHub Copilot",
    description: "GitHub Copilot CLI via official ACP server (`copilot --acp`).",
    category: "commercial",
    executable: "copilot",
    args: ["--acp"],
    docsUrl: "https://docs.github.com/en/copilot/reference/copilot-cli-reference/acp-server",
    installHint: "Install GitHub Copilot CLI"
  },
  {
    id: "grok-build",
    name: "Grok Build",
    description: "xAI Grok Build CLI over ACP stdio (`grok agent stdio`).",
    category: "commercial",
    executable: "grok",
    args: ["agent", "stdio"],
    docsUrl: "https://docs.grok.com/build/overview",
    installHint: "Install Grok Build CLI"
  },
  {
    id: "antigravity",
    name: "Google Antigravity",
    description: "Google Antigravity CLI via native ACP (`agy acp`).",
    category: "commercial",
    executable: "agy",
    args: ["acp"],
    docsUrl: "https://antigravity.google/docs/cli/acp/",
    installHint: "Install Antigravity CLI (`agy`)"
  },
  {
    id: "kiro",
    name: "AWS Kiro",
    description: "AWS Kiro CLI via native ACP (`kiro-cli acp`).",
    category: "commercial",
    executable: "kiro-cli",
    args: ["acp"],
    docsUrl: "https://kiro.dev/docs/cli/acp/",
    installHint: "Install Kiro CLI (kiro.dev/docs/cli)"
  },
  {
    id: "junie",
    name: "JetBrains Junie",
    description: "JetBrains Junie CLI via native ACP (`junie --acp=true`).",
    category: "commercial",
    executable: "junie",
    args: ["--acp=true"],
    docsUrl: "https://junie.jetbrains.com",
    installHint: "Install JetBrains Junie CLI"
  },
  {
    id: "codebuddy",
    name: "CodeBuddy",
    description: "Tencent CodeBuddy CLI via native ACP (`codebuddy --acp`).",
    category: "commercial",
    executable: "codebuddy",
    args: ["--acp"],
    docsUrl: "https://www.codebuddy.cn/cli/",
    installHint: "npm i -g @tencent-ai/codebuddy-code"
  },
  {
    id: "qoder",
    name: "Qoder CLI",
    description: "Qoder CLI via native ACP (`qodercli --acp`).",
    category: "commercial",
    executable: "qodercli",
    args: ["--acp"],
    docsUrl: "https://docs.qoder.com/cli/acp",
    installHint: "npm i -g @qoder-ai/qodercli"
  },
  {
    id: "trae",
    name: "TRAE CLI",
    description: "TRAE CLI via native ACP (`traecli acp serve`).",
    category: "commercial",
    executable: "traecli",
    args: ["acp", "serve"],
    docsUrl: "https://docs.trae.cn/cli_agent-client-protocol",
    installHint: "Install TRAE CLI (docs.trae.cn)"
  }
];

// packages/gateway/src/adapters/agent-store.ts
var import_node_fs4 = __toESM(require("node:fs"), 1);
var import_node_os6 = __toESM(require("node:os"), 1);
var import_node_path7 = __toESM(require("node:path"), 1);
var VALID_ID_RE = /^[a-z0-9][a-z0-9._-]{0,63}$/;
var RESERVED_IDS = /* @__PURE__ */ new Set(["demo", "gemini-api", "pi", "codex", "cursor", "hermes"]);
function resolveStorePath() {
  const envPath = process.env.DANMO_CONFIG_PATH?.trim() || process.env.EX_AGENT_CONFIG_PATH?.trim();
  if (envPath) {
    return import_node_path7.default.resolve(envPath);
  }
  return import_node_path7.default.join(import_node_os6.default.homedir(), ".danmo", "agents.json");
}
function getLegacyStorePath() {
  return import_node_path7.default.join(import_node_os6.default.homedir(), ".ex-agent-cli", "agents.json");
}
function sanitizeEnv(env) {
  if (!env || typeof env !== "object") return void 0;
  const cleaned = {};
  for (const [k, v] of Object.entries(env)) {
    if (/^[A-Za-z_][A-Za-z0-9_]*$/.test(k) && typeof v === "string") {
      cleaned[k] = v;
    }
  }
  return Object.keys(cleaned).length > 0 ? cleaned : void 0;
}
function sanitizeCustomAgent(raw) {
  const id = String(raw.id ?? "").trim().toLowerCase();
  if (!VALID_ID_RE.test(id)) {
    throw new Error(
      'Custom agent ID must start with a letter/digit and contain only lowercase letters, digits, ".", "_" or "-".'
    );
  }
  if (RESERVED_IDS.has(id)) {
    throw new Error(`Adapter ID "${id}" is reserved.`);
  }
  const executable = String(raw.executable ?? "").trim();
  if (!executable) {
    throw new Error("Custom agent executable path or command is required.");
  }
  const name = String(raw.name ?? "").trim() || id;
  const args = Array.isArray(raw.args) ? raw.args.map((a) => String(a)) : [];
  return {
    id,
    name,
    description: raw.description?.trim() || `Custom ACP agent (${executable})`,
    executable,
    args,
    env: sanitizeEnv(raw.env),
    sessionMcpSupported: raw.sessionMcpSupported !== false,
    docsUrl: raw.docsUrl?.trim() || void 0
  };
}
function sanitizeOverride(raw) {
  const out = {};
  if (typeof raw.executable === "string" && raw.executable.trim()) {
    out.executable = raw.executable.trim();
  }
  if (Array.isArray(raw.args)) {
    out.args = raw.args.map((a) => String(a));
  }
  const env = sanitizeEnv(raw.env);
  if (env) out.env = env;
  return out;
}
var AgentConfigStore = class {
  filePath;
  data = {
    version: 1,
    customAgents: [],
    overrides: {}
  };
  constructor(customPath) {
    this.filePath = customPath ?? resolveStorePath();
    this.load();
  }
  load() {
    try {
      const readPath = import_node_fs4.default.existsSync(this.filePath) ? this.filePath : !process.env.DANMO_CONFIG_PATH?.trim() && !process.env.EX_AGENT_CONFIG_PATH?.trim() && import_node_fs4.default.existsSync(getLegacyStorePath()) ? getLegacyStorePath() : null;
      if (!readPath) return;
      const raw = JSON.parse(import_node_fs4.default.readFileSync(readPath, "utf8"));
      const customAgents = [];
      if (Array.isArray(raw.customAgents)) {
        for (const item of raw.customAgents) {
          try {
            customAgents.push(sanitizeCustomAgent(item));
          } catch {
          }
        }
      }
      const overrides = {};
      if (raw.overrides && typeof raw.overrides === "object") {
        for (const [id, ov] of Object.entries(raw.overrides)) {
          if (ov && typeof ov === "object") {
            overrides[id] = sanitizeOverride(ov);
          }
        }
      }
      this.data = { version: 1, customAgents, overrides };
    } catch (err) {
      log("warn", "agent-store", "Failed to load persisted agent config", {
        path: this.filePath,
        error: err instanceof Error ? err.message : String(err)
      });
    }
  }
  persist() {
    const dir = import_node_path7.default.dirname(this.filePath);
    import_node_fs4.default.mkdirSync(dir, { recursive: true });
    const tmpPath = `${this.filePath}.${process.pid}.tmp`;
    import_node_fs4.default.writeFileSync(tmpPath, JSON.stringify(this.data, null, 2), "utf8");
    import_node_fs4.default.renameSync(tmpPath, this.filePath);
  }
  getCustomAgents() {
    return [...this.data.customAgents];
  }
  getOverride(adapterId) {
    return this.data.overrides[adapterId];
  }
  saveCustomAgent(agent) {
    const clean = sanitizeCustomAgent(agent);
    const idx = this.data.customAgents.findIndex((a) => a.id === clean.id);
    if (idx >= 0) {
      this.data.customAgents[idx] = clean;
    } else {
      this.data.customAgents.push(clean);
    }
    this.persist();
    return clean;
  }
  removeCustomAgent(adapterId) {
    const before = this.data.customAgents.length;
    this.data.customAgents = this.data.customAgents.filter((a) => a.id !== adapterId);
    delete this.data.overrides[adapterId];
    if (this.data.customAgents.length !== before) {
      this.persist();
      return true;
    }
    return false;
  }
  setOverride(adapterId, override) {
    if (!override) {
      delete this.data.overrides[adapterId];
    } else {
      const clean = sanitizeOverride(override);
      const existingEnv = this.data.overrides[adapterId]?.env;
      if (adapterId === "gemini-api" && clean.env && existingEnv) {
        const mergedEnv = { ...existingEnv, ...clean.env };
        if (clean.env.GEMINI_BASE_URL === "") delete mergedEnv.GEMINI_BASE_URL;
        if (clean.env.GEMINI_IMAGE_MODEL === "") delete mergedEnv.GEMINI_IMAGE_MODEL;
        if (clean.env.GEMINI_CUSTOM_HEADERS === "") delete mergedEnv.GEMINI_CUSTOM_HEADERS;
        clean.env = Object.keys(mergedEnv).length > 0 ? mergedEnv : void 0;
      }
      if (!clean.executable && clean.args === void 0 && !clean.env) {
        delete this.data.overrides[adapterId];
      } else {
        this.data.overrides[adapterId] = clean;
      }
    }
    this.persist();
  }
};

// packages/gateway/src/adapters/cli-updates.ts
var import_node_os7 = __toESM(require("node:os"), 1);
var import_node_util2 = require("node:util");
var INTERVAL = 6 * 60 * 6e4;
var RETRY = 30 * 6e4;
var stable = /^\d+\.\d+\.\d+$/;
function isNewer(current, latest) {
  if (!stable.test(current) || !stable.test(latest)) return false;
  const before = current.split(".").map(Number);
  for (const [i, n] of latest.split(".").map(Number).entries()) {
    if (n !== before[i]) return n > before[i];
  }
  return false;
}
function parseVersion(output) {
  const text = (0, import_node_util2.stripVTControlCharacters)(output);
  return (text.match(/^codex(?:-cli)?\s+v?(\d+\.\d+\.\d+)(?=\s|$)/im) ?? text.match(/(?:^|\s)v?(\d+\.\d+\.\d+)(?=\s|$)/i))?.[1];
}
function installedVersion(executable) {
  return new Promise((resolve) => {
    const child = spawnResolved(executable, ["--version"], { cwd: import_node_os7.default.homedir(), env: process.env });
    let output = "";
    const collect = (chunk) => {
      if (output.length < 4096) output += chunk.toString().slice(0, 4096);
    };
    child.stdout.on("data", collect);
    child.stderr.on("data", collect);
    child.stdin.end();
    const timer = setTimeout(() => {
      killProcessTree(child);
      resolve(void 0);
    }, 8e3);
    child.once("error", () => {
      clearTimeout(timer);
      resolve(void 0);
    });
    child.once("close", (code) => {
      clearTimeout(timer);
      resolve(code === 0 ? parseVersion(output) : void 0);
    });
  });
}
async function latestVersion(pkg, npm) {
  const url2 = npm ? "https://registry.npmjs.org/" + pkg.replace("/", "%2F") + "/latest" : "https://pypi.org/pypi/" + encodeURIComponent(pkg) + "/json";
  const response = await fetch(url2, { signal: AbortSignal.timeout(8e3) });
  if (!response.ok) throw new Error("Registry unavailable");
  const data = await response.json();
  return (npm ? data.version : data.info?.version) ?? "";
}
var CliUpdates = class {
  constructor(probe = installedVersion, latest = latestVersion) {
    this.probe = probe;
    this.latest = latest;
  }
  probe;
  latest;
  cache = /* @__PURE__ */ new Map();
  next = 0;
  running = false;
  due() {
    return !this.running && Date.now() >= this.next;
  }
  invalidate(id) {
    this.cache.delete(id);
    this.next = 0;
  }
  decorate(info) {
    const entry = this.cache.get(info.id);
    return info.available && entry?.update && entry.path === info.resolvedPath ? { ...info, cliUpdate: entry.update } : info;
  }
  async check(infos) {
    if (!this.due()) return false;
    this.running = true;
    this.next = Date.now() + INTERVAL;
    let changed = false;
    const queue = infos.values();
    const worker = async () => {
      for (const info of queue) {
        const path18 = info.resolvedPath;
        if (!info.available || !path18 || info.isCustom) continue;
        const recipe = info.installRecipes?.find((r) => r.packageName && ["npm", "uv", "pip"].includes(r.kind));
        if (!recipe?.packageName) continue;
        const old = this.cache.get(info.id);
        if (old?.path === path18 && old.expires > Date.now()) {
          this.next = Math.min(this.next, old.expires);
          continue;
        }
        const entry = { path: path18, expires: Date.now() + INTERVAL, update: old?.path === path18 ? old.update : void 0 };
        this.cache.set(info.id, entry);
        try {
          const current = await this.probe(path18);
          if (!current) continue;
          const latest = await this.latest(recipe.packageName, recipe.kind === "npm");
          if (this.cache.get(info.id) !== entry || !stable.test(latest)) continue;
          const update = isNewer(current, latest) ? { current, latest } : void 0;
          if (update?.current !== entry.update?.current || update?.latest !== entry.update?.latest) changed = true;
          entry.update = update;
        } catch {
          entry.expires = Date.now() + RETRY;
          this.next = Math.min(this.next, entry.expires);
        }
      }
    };
    try {
      await Promise.all([worker(), worker(), worker()]);
      return changed;
    } finally {
      this.running = false;
    }
  }
};

// packages/gateway/src/adapters/cli-stubs.ts
var import_node_crypto5 = __toESM(require("node:crypto"), 1);
var import_node_fs5 = __toESM(require("node:fs"), 1);
var import_node_os9 = __toESM(require("node:os"), 1);
var import_node_path8 = __toESM(require("node:path"), 1);
var import_node_readline2 = __toESM(require("node:readline"), 1);

// packages/gateway/src/adapters/cli-models.ts
var import_node_readline = require("node:readline");
var import_node_util3 = require("node:util");
var import_node_os8 = __toESM(require("node:os"), 1);
var CLI_DEFAULT = { id: "default", label: "CLI default" };
var CODEX_THINKING_LEVELS = [
  { value: "minimal", labelZh: "\u6781\u7B80", labelEn: "Minimal" },
  { value: "low", labelZh: "\u4F4E", labelEn: "Low" },
  { value: "medium", labelZh: "\u4E2D", labelEn: "Medium" },
  { value: "high", labelZh: "\u9AD8", labelEn: "High" },
  { value: "xhigh", labelZh: "\u8D85\u9AD8", labelEn: "Extra high" }
];
function codexLevels(efforts) {
  if (!Array.isArray(efforts)) return void 0;
  const levels = /* @__PURE__ */ new Map();
  for (const entry of efforts) {
    const value = typeof entry === "string" ? entry : entry?.reasoningEffort;
    if (typeof value !== "string" || !/^[a-z_-]{1,32}$/.test(value)) continue;
    levels.set(value, CODEX_THINKING_LEVELS.find((level) => level.value === value) ?? { value, labelZh: value === "none" ? "\u5173\u95ED" : value, labelEn: value === "none" ? "Off" : value });
  }
  return [...levels.values()];
}
function parseCodexUsage(result) {
  const limits = result.rateLimitsByLimitId?.codex ?? result.rateLimits;
  const credits = limits?.credits ?? result.rateLimits?.credits;
  const usage = { windows: [] };
  if (credits?.unlimited === true) usage.unlimited = true;
  else if (typeof credits?.balance === "string" || typeof credits?.balance === "number") {
    const balance = String(credits.balance).trim();
    if (balance && Number.isFinite(Number(balance))) usage.balance = balance;
  }
  for (const window of [limits?.primary, limits?.secondary]) {
    if (!window || typeof window.usedPercent !== "number" || !Number.isFinite(window.usedPercent)) continue;
    const { usedPercent, windowDurationMins, resetsAt } = window;
    usage.windows.push({
      remainingPercent: Math.max(0, Math.min(100, 100 - usedPercent)),
      minutes: windowDurationMins && Number.isSafeInteger(windowDurationMins) && windowDurationMins > 0 ? windowDurationMins : void 0,
      resetsAt: resetsAt && Number.isSafeInteger(resetsAt) && resetsAt > 0 ? resetsAt : void 0
    });
  }
  return usage;
}
function parseModelTable(agent, lines) {
  const models = /* @__PURE__ */ new Map();
  let defaultModel;
  let thinking = 4;
  for (const raw of lines) {
    const line = (0, import_node_util3.stripVTControlCharacters)(raw).trim();
    if (!line) continue;
    if (agent === "pi") {
      const cols = line.split(/\s+/);
      const [provider, modelId] = cols;
      if (/^provider$/i.test(provider)) {
        thinking = cols.findIndex((col) => /^thinking$/i.test(col));
        continue;
      }
      if (!modelId || cols.length < 4 || !/^\d/.test(cols[2])) continue;
      const id = provider + "/" + modelId;
      models.set(id, { id, label: modelId, provider, modelId, supportsThinking: /^yes$/i.test(cols[thinking]) });
    } else {
      const match = /^(?:[*>•-]\s+)?([\w][\w./:+-]*)(?:\s+(?:[-–—]\s+|\().*)?$/.exec(line);
      if (!match || /^(?:available|models|default|error|warning|loading|usage):?$/i.test(match[1])) continue;
      const id = match[1];
      if (/\((?:current|default)\)/i.test(line) || line.startsWith("*")) defaultModel = id;
      models.set(id, { id, label: id });
    }
  }
  return { models: [...models.values()], defaultModel };
}
function readCliModels(agent, executable, env, ctx) {
  return runCliProbe(agent, executable, env, ctx);
}
function readCodexUsage(executable, env, ctx) {
  return runCliProbe("codex-usage", executable, env, ctx);
}
function runCliProbe(agent, executable, env, ctx) {
  return new Promise((resolve, reject) => {
    const codex = agent === "codex" || agent === "codex-usage";
    const signal = ctx.probeSignal ?? AbortSignal.timeout(3e4);
    signal.throwIfAborted();
    const child = spawnResolved(executable, codex ? ["app-server"] : ["--list-models"], {
      env,
      cwd: ctx.cwd || import_node_os8.default.homedir()
    });
    const reader = (0, import_node_readline.createInterface)({ input: child.stdout });
    const lines = [];
    const models = /* @__PURE__ */ new Map();
    const cursors = /* @__PURE__ */ new Set();
    let defaultModel;
    let requestId = 1;
    let bytes = 0;
    let done = false;
    function finish(result) {
      if (done) return;
      done = true;
      signal.removeEventListener("abort", abort);
      reader.close();
      child.stdin.end();
      if (child.exitCode === null) killProcessTree(child);
      if (result) resolve(result);
      else reject(new Error(agent === "codex-usage" ? "Could not read Codex usage." : "Could not read the CLI model catalog."));
    }
    const abort = () => finish();
    signal.addEventListener("abort", abort, { once: true });
    child.on("error", abort);
    child.stdin.on("error", abort);
    child.stderr.resume();
    child.stdout.on("data", (chunk) => {
      bytes += Buffer.byteLength(chunk);
      if (bytes > 8 * 1024 * 1024) finish();
    });
    child.on("close", (code) => {
      if (!done) finish(code === 0 && !codex ? parseModelTable(agent, lines) : void 0);
    });
    const send = (message) => child.stdin.write(JSON.stringify(message) + "\n");
    reader.on("line", (line) => {
      if (done) return;
      if (!codex) {
        lines.push(line);
        return;
      }
      let reply;
      try {
        reply = JSON.parse(line);
      } catch {
        return;
      }
      if (reply?.id !== requestId || reply.method) return;
      if (reply.error || !reply.result) return finish();
      if (requestId === 1) {
        send({ method: "initialized" });
        if (agent === "codex-usage") {
          send({ method: "account/rateLimits/read", id: ++requestId });
          return;
        }
      } else if (agent === "codex-usage") {
        return finish(parseCodexUsage(reply.result));
      } else {
        const { data, nextCursor } = reply.result;
        if (!Array.isArray(data)) return finish();
        for (const row of data) {
          const id = row?.model || row?.id;
          if (row?.hidden || typeof id !== "string" || !id) continue;
          if (row.isDefault) defaultModel = id;
          const thinkingLevels = codexLevels(row.supportedReasoningEfforts);
          models.set(id, {
            id,
            label: id,
            provider: "openai",
            thinkingLevels,
            supportsThinking: thinkingLevels && thinkingLevels.length > 0,
            defaultThinkingLevel: thinkingLevels?.find((level) => level.value === row.defaultReasoningEffort)?.value
          });
        }
        if (!nextCursor) return finish({ models: [...models.values()], defaultModel });
        if (typeof nextCursor !== "string" || cursors.has(nextCursor)) return finish();
        cursors.add(nextCursor);
      }
      send({ method: "model/list", id: ++requestId, params: { includeHidden: false, cursor: reply.result.nextCursor } });
    });
    if (codex) {
      send({ method: "initialize", id: requestId, params: { clientInfo: { name: "danmo", version: DANMO_VERSION } } });
    } else child.stdin.end();
  });
}

// packages/gateway/src/adapters/cli-stubs.ts
var CODEX_PERMISSION_MODES = [
  {
    id: "default",
    labelZh: "\u6309 CLI \u914D\u7F6E",
    labelEn: "CLI default",
    detailZh: "\u6CBF\u7528 Codex CLI \u914D\u7F6E\u3002",
    detailEn: "Use your Codex CLI configuration."
  },
  {
    id: "read-only",
    labelZh: "\u53EA\u8BFB",
    labelEn: "Read only",
    detailZh: "CLI \u6C99\u7BB1\u5141\u8BB8\u8BFB\u53D6\uFF0C\u963B\u6B62\u5199\u5165\u3002",
    detailEn: "The CLI sandbox allows reads and blocks writes."
  },
  {
    id: "workspace-write",
    labelZh: "\u5DE5\u4F5C\u533A\u53EF\u5199",
    labelEn: "Workspace write",
    detailZh: "\u5141\u8BB8\u5728\u5DE5\u4F5C\u533A\u5185\u5199\u5165\uFF0C\u8D85\u51FA\u6C99\u7BB1\u7684\u64CD\u4F5C\u4F1A\u88AB\u62D2\u7EDD\u3002",
    detailEn: "Allow edits in the workspace. Operations beyond the sandbox are blocked."
  },
  {
    id: "auto-review",
    labelZh: "\u81EA\u52A8\u5BA1\u67E5",
    labelEn: "Auto review",
    detailZh: "\u5141\u8BB8\u5DE5\u4F5C\u533A\u5199\u5165\uFF0C\u7531\u652F\u6301\u6B64\u6A21\u5F0F\u7684 Codex CLI \u5BA1\u67E5\u9700\u8981\u5BA1\u6279\u7684\u64CD\u4F5C\u3002",
    detailEn: "Allow workspace edits and let a compatible Codex CLI review actions that require approval."
  },
  {
    id: "danger-full-access",
    labelZh: "\u5B8C\u5168\u8BBF\u95EE",
    labelEn: "Full access",
    fullAccess: true,
    detailZh: "\u547D\u4EE4\u53EF\u5728\u6C99\u7BB1\u4E4B\u5916\u8FD0\u884C\uFF0C\u65E0\u9700\u9010\u6B21\u5BA1\u6279\u3002",
    detailEn: "Commands can run outside the sandbox without approval prompts."
  }
];
function codexExecPermissionArgs(mode) {
  if (!mode || mode === "default") return ["exec"];
  if (mode === "auto-review") return ["exec", "--approve-for-me"];
  return ["--ask-for-approval", "never", "exec", "--sandbox", mode];
}
var CURSOR_THINKING_LEVELS = [
  { value: "off", labelZh: "\u9ED8\u8BA4", labelEn: "Default" },
  { value: "low", labelZh: "\u4F4E", labelEn: "Low" },
  { value: "medium", labelZh: "\u4E2D", labelEn: "Medium" },
  { value: "high", labelZh: "\u9AD8", labelEn: "High" }
];
var HERMES_THINKING_LEVELS = [
  { value: "none", labelZh: "\u5173\u95ED", labelEn: "None" },
  { value: "minimal", labelZh: "\u6781\u7B80", labelEn: "Minimal" },
  { value: "low", labelZh: "\u4F4E", labelEn: "Low" },
  { value: "medium", labelZh: "\u4E2D", labelEn: "Medium" },
  { value: "high", labelZh: "\u9AD8", labelEn: "High" },
  { value: "xhigh", labelZh: "\u8D85\u9AD8", labelEn: "XHigh" },
  { value: "max", labelZh: "\u6700\u5927", labelEn: "Max" },
  { value: "ultra", labelZh: "\u6781\u81F4", labelEn: "Ultra" }
];
function readCodexDefaultModel(env) {
  try {
    const configPath = import_node_path8.default.join(env.CODEX_HOME || import_node_path8.default.join(import_node_os9.default.homedir(), ".codex"), "config.toml");
    if (!import_node_fs5.default.existsSync(configPath)) return {};
    const content = import_node_fs5.default.readFileSync(configPath, "utf8").split(/^\s*\[/m, 1)[0];
    const modelMatch = /^\s*model\s*=\s*"([^"]+)"/m.exec(content);
    const effortMatch = /^\s*model_reasoning_effort\s*=\s*"([^"]+)"/m.exec(content);
    return {
      model: modelMatch?.[1],
      effort: effortMatch?.[1]
    };
  } catch {
    return {};
  }
}
function extForMimeType(mimeType) {
  switch (mimeType.toLowerCase()) {
    case "image/jpeg":
    case "image/jpg":
      return ".jpg";
    case "image/webp":
      return ".webp";
    case "image/gif":
      return ".gif";
    case "image/png":
    default:
      return ".png";
  }
}
function materializeTempImages2(images) {
  if (!images || images.length === 0) {
    return { paths: [], cleanup: () => {
    } };
  }
  const tempDir = import_node_path8.default.join(import_node_os9.default.tmpdir(), "danmo-images");
  const createdPaths = [];
  try {
    import_node_fs5.default.mkdirSync(tempDir, { recursive: true });
    for (const img of images) {
      if (!img?.dataUrl) continue;
      const match = /^data:([^;,]+);base64,(.+)$/s.exec(img.dataUrl);
      const mimeType = match?.[1] || img.mimeType || "image/png";
      const base642 = (match?.[2] || img.dataUrl).replace(/\s+/g, "");
      const buf = Buffer.from(base642, "base64");
      if (buf.length === 0) continue;
      const filePath = import_node_path8.default.join(tempDir, `img-${import_node_crypto5.default.randomUUID()}${extForMimeType(mimeType)}`);
      import_node_fs5.default.writeFileSync(filePath, buf);
      createdPaths.push(filePath);
    }
  } catch (err) {
    log("warn", "cli-images", "Failed to materialize temporary image attachments", {
      error: err instanceof Error ? err.message : String(err)
    });
  }
  return {
    paths: createdPaths,
    cleanup: () => {
      for (const filePath of createdPaths) {
        try {
          import_node_fs5.default.unlinkSync(filePath);
        } catch {
        }
      }
    }
  };
}
function composePromptWithContext(prompt, context, attachedImagePaths, hasAttachedImages = false) {
  const effectivePrompt = prompt.trim() || (hasAttachedImages || attachedImagePaths?.length ? "Please inspect the attached image(s)." : "");
  const parts = [];
  if (context) {
    parts.push(
      `[Browser Context]
Title: ${context.title}
URL: ${context.url}
` + (context.selection ? `Selection: ${context.selection}
` : "") + (context.textExcerpt ? `Excerpt:
${context.textExcerpt.slice(0, 3e3)}
` : "")
    );
  }
  if (attachedImagePaths && attachedImagePaths.length > 0) {
    parts.push(`[Attached Images]
${attachedImagePaths.map((p) => `- ${p}`).join("\n")}
`);
  }
  if (parts.length === 0) return effectivePrompt;
  return `${parts.join("\n")}
[User Request]
${effectivePrompt}`;
}
var TurnBasedCliAdapter = class {
  constructor(spec, getOverride) {
    this.spec = spec;
    this.getOverride = getOverride;
    this.id = spec.id;
    this.name = spec.name;
    this.description = spec.description;
    this.command = spec.command;
  }
  spec;
  getOverride;
  codexChoice;
  // Windows can put the desktop or VS Code binary ahead of the npm shim.
  // Only compare known installations, never replace an explicit user selection.
  async locate(executable, env, index) {
    const first = resolveExecutable(executable, env, index);
    if (!first || this.id !== "codex" || process.platform !== "win32" || this.getOverride?.()?.executable) return first;
    const dirs = [getManagedToolsBinDir()];
    if (env.APPDATA) dirs.push(import_node_path8.default.join(env.APPDATA, "npm"));
    if (env.npm_config_prefix && import_node_path8.default.isAbsolute(env.npm_config_prefix)) dirs.push(env.npm_config_prefix);
    const candidates = /* @__PURE__ */ new Set([first]);
    const stamps = [];
    for (const dir of dirs) {
      const manifest = import_node_path8.default.join(dir, "node_modules", "@openai", "codex", "package.json");
      const shim = import_node_path8.default.join(dir, "codex.cmd");
      if (!import_node_fs5.default.existsSync(manifest) || !import_node_fs5.default.existsSync(shim)) continue;
      candidates.add(shim);
      stamps.push(manifest);
    }
    if (candidates.size === 1) return first;
    const paths = [...candidates];
    const key = JSON.stringify([...paths, ...stamps].map((p) => {
      try {
        return [p, import_node_fs5.default.statSync(p).mtimeMs];
      } catch {
        return [p, null];
      }
    }));
    if (this.codexChoice?.key === key && this.codexChoice.expires > Date.now()) return this.codexChoice.result;
    const result = Promise.all(paths.map((p) => installedVersion(p).catch(() => void 0))).then((versions) => {
      let best = 0;
      for (let i = 1; i < versions.length; i++) {
        const version2 = versions[i];
        if (version2 && isNewer(versions[best] ?? "", version2)) best = i;
      }
      return paths[best];
    });
    this.codexChoice = { key, expires: Date.now() + 6e4, result };
    return result;
  }
  resetExecutableCache() {
    this.codexChoice = void 0;
  }
  id;
  name;
  description;
  command;
  resolveBinary() {
    const override = this.getOverride?.();
    return {
      executable: override?.executable?.trim() || this.spec.binary,
      env: override?.env ?? {}
    };
  }
  async readUsage(ctx) {
    if (this.id !== "codex") throw new Error("Usage unavailable.");
    const binary = this.resolveBinary();
    const env = { ...process.env, ...binary.env };
    const resolved = await this.locate(binary.executable, env);
    if (!resolved) throw new Error("CLI not found.");
    return readCodexUsage(resolved, env, ctx);
  }
  async readModelCatalog(ctx) {
    const binary = this.resolveBinary();
    const env = { ...process.env, ...binary.env };
    const resolved = await this.locate(binary.executable, env);
    if (!resolved) throw new Error("CLI not found.");
    const defaults = this.spec.getModelsAndDefaults(env);
    if (this.id === "hermes") {
      const preset = BUILTIN_ACP_PRESETS.find((item) => item.id === "hermes-acp");
      const agent = new AcpAgentAdapter({ ...preset, executable: resolved, env: binary.env });
      const { models: models2, defaultModel: defaultModel2 } = await agent.readModelCatalog(ctx);
      return { ...defaults, models: models2, defaultModel: defaultModel2 ?? models2[0]?.id };
    }
    if (this.id !== "codex" && this.id !== "cursor") throw new Error("Unsupported CLI.");
    const { models, defaultModel } = await readCliModels(this.id, resolved, env, ctx);
    const configured = this.id === "codex" ? readCodexDefaultModel(env).model : "auto";
    const selected = models.find((model) => model.id === configured)?.id;
    return { ...defaults, models, defaultModel: selected ?? defaultModel ?? models[0]?.id };
  }
  async getInfo(index) {
    const { executable, env } = this.resolveBinary();
    const resolvedPath = await this.locate(executable, { ...process.env, ...env }, index);
    const available = Boolean(resolvedPath);
    const { models, defaultModel, thinkingLevels, defaultThinkingLevel } = this.spec.getModelsAndDefaults({ ...process.env, ...env });
    return {
      id: this.id,
      name: this.name,
      description: this.description,
      command: this.command,
      available,
      statusNote: available ? `CLI detected (${executable})` : this.spec.installHint || `Install \`${executable}\` CLI to activate`,
      protocol: "cli",
      category: this.spec.category,
      executable,
      resolvedPath: resolvedPath ?? void 0,
      docsUrl: this.spec.docsUrl,
      installHint: this.spec.installHint,
      installRecipes: getInstallRecipesForAdapter(this.id, this.spec.installHint),
      sessionMcpSupported: this.spec.sessionMcpSupported ?? false,
      models,
      defaultModel,
      thinkingLevels,
      defaultThinkingLevel,
      permissionModes: this.spec.permissionModes,
      allowCustomModel: true,
      supportsUsage: this.id === "codex"
    };
  }
  async createSession(ctx) {
    const { executable, env } = this.resolveBinary();
    const resolvedPath = await this.locate(executable, { ...process.env, ...env });
    if (!resolvedPath) {
      throw new Error(`\`${executable}\` CLI was not found in PATH.`);
    }
    const defaults = this.spec.getModelsAndDefaults({ ...process.env, ...env });
    const session = new TurnBasedCliSession(
      this.spec,
      ctx,
      ctx.model || defaults.defaultModel,
      ctx.thinkingLevel ?? (this.id === "codex" && ctx.model ? "" : defaults.defaultThinkingLevel),
      resolvedPath,
      env
    );
    if (ctx.permissionMode !== void 0) await session.setPermissionMode(ctx.permissionMode);
    return session;
  }
};
var TurnBasedCliSession = class {
  constructor(spec, ctx, model, thinkingLevel, resolvedBinaryPath, extraEnv) {
    this.spec = spec;
    this.ctx = ctx;
    this.model = model;
    this.thinkingLevel = thinkingLevel;
    this.resolvedBinaryPath = resolvedBinaryPath;
    this.extraEnv = extraEnv;
    this.adapterId = spec.id;
    this.sessionId = ctx.sessionId;
    if (ctx.nativeId && (spec.id !== "codex" || !/^[\da-f]{8}-(?:[\da-f]{4}-){3}[\da-f]{12}$/i.test(ctx.nativeId))) {
      throw new Error("Invalid or unsupported CLI session.");
    }
    this.nativeId = ctx.nativeId;
  }
  spec;
  ctx;
  model;
  thinkingLevel;
  resolvedBinaryPath;
  extraEnv;
  adapterId;
  sessionId;
  activeRun = null;
  permissionMode;
  nativeId;
  isAlive() {
    return true;
  }
  async setPermissionMode(id) {
    if (!this.spec.permissionModes?.some((mode) => mode.id === id)) {
      throw new Error("This permission mode is unavailable for " + this.spec.name + ".");
    }
    this.permissionMode = id;
  }
  async configure(opts) {
    if (opts.model) this.model = opts.model;
    if (opts.thinkingLevel !== void 0) this.thinkingLevel = opts.thinkingLevel;
  }
  async sendPrompt(prompt, context, images) {
    await this.abort();
    const turnId = import_node_crypto5.default.randomUUID();
    this.ctx.emit({
      type: "turn.started",
      sessionId: this.sessionId,
      turnId,
      timestamp: Date.now()
    });
    const materialized = materializeTempImages2(images);
    const composed = composePromptWithContext(
      prompt,
      context,
      this.spec.usesNativeImageFlag ? void 0 : materialized.paths,
      materialized.paths.length > 0
    );
    const spawnPlan = this.spec.buildSpawn({
      model: this.model,
      thinkingLevel: this.thinkingLevel,
      permissionMode: this.ctx.probeSignal && this.adapterId === "codex" ? "read-only" : this.permissionMode,
      prompt: composed,
      imagePaths: materialized.paths,
      mcpUrl: this.ctx.mcpUrl,
      nativeId: this.nativeId,
      authCheck: Boolean(this.ctx.probeSignal)
    });
    const env = {
      ...process.env,
      ...this.extraEnv ?? {},
      DANMO_MCP_URL: this.ctx.mcpUrl,
      DANMO_MCP_TOKEN: this.ctx.token
    };
    const cwd = this.ctx.cwd || import_node_os9.default.homedir();
    let hasOutput = false;
    let errorEmitted = false;
    let lastTransientError;
    const stderrLines = [];
    const resolvedCmd = this.resolvedBinaryPath || resolveExecutable(spawnPlan.command, env) || spawnPlan.command;
    const child = spawnResolved(resolvedCmd, spawnPlan.args, { cwd, env });
    const run = { child, aborted: false };
    this.activeRun = run;
    child.stdin?.on("error", () => {
    });
    if (spawnPlan.stdinPayload !== void 0 && child.stdin) {
      child.stdin.write(spawnPlan.stdinPayload);
      child.stdin.end();
    }
    if (child.stdout) {
      const rl = import_node_readline2.default.createInterface({ input: child.stdout });
      rl.on("line", (line) => {
        this.spec.parseLine(line, {
          onNativeId: (id) => {
            if (this.nativeId === id || !/^[\da-f]{8}-(?:[\da-f]{4}-){3}[\da-f]{12}$/i.test(id)) return;
            this.nativeId = id;
            this.ctx.emit({ type: "session.native", sessionId: this.sessionId, nativeId: id, timestamp: Date.now() });
          },
          onText: (delta) => {
            if (!delta) return;
            lastTransientError = void 0;
            const text = this.spec.separateTextMessages && hasOutput && !delta.startsWith("\n") ? `

${delta}` : delta;
            hasOutput = true;
            this.ctx.emit({
              type: "message.delta",
              sessionId: this.sessionId,
              turnId,
              delta: text,
              timestamp: Date.now()
            });
          },
          onThinking: (delta) => {
            if (!delta) return;
            this.ctx.emit({
              type: "thinking.delta",
              sessionId: this.sessionId,
              turnId,
              delta,
              timestamp: Date.now()
            });
          },
          onTransientError: (message) => {
            if (!message) return;
            log("warn", this.spec.id, message);
            lastTransientError = message;
          },
          onError: (message) => {
            errorEmitted = true;
            this.ctx.emit({
              type: "error",
              sessionId: this.sessionId,
              turnId,
              code: `${this.spec.id.toUpperCase()}_CLI_ERROR`,
              message,
              timestamp: Date.now()
            });
          }
        });
      });
    }
    child.stderr?.on("data", (chunk) => {
      const text = chunk.toString("utf8").trim();
      if (!text) return;
      log("warn", this.spec.id, text);
      stderrLines.push(text);
      if (stderrLines.length > 12) stderrLines.shift();
    });
    try {
      await new Promise((resolve) => {
        child.once("error", (err) => {
          if (!errorEmitted) {
            errorEmitted = true;
            this.ctx.emit({
              type: "error",
              sessionId: this.sessionId,
              turnId,
              code: `${this.spec.id.toUpperCase()}_SPAWN_ERROR`,
              message: err.message,
              timestamp: Date.now()
            });
          }
        });
        child.once("close", (code) => {
          if (this.activeRun === run) {
            this.activeRun = null;
          }
          if (!run.aborted && code !== 0 && !errorEmitted) {
            const stderrMsg = stderrLines.join("\n").trim();
            this.ctx.emit({
              type: "error",
              sessionId: this.sessionId,
              turnId,
              code: `${this.spec.id.toUpperCase()}_EXIT_ERROR`,
              message: lastTransientError || stderrMsg || `${this.spec.name} exited with code ${String(code)}.`,
              timestamp: Date.now()
            });
            errorEmitted = true;
          } else if (!run.aborted && !hasOutput && !errorEmitted && (lastTransientError || stderrLines.length > 0)) {
            this.ctx.emit({
              type: "error",
              sessionId: this.sessionId,
              turnId,
              code: `${this.spec.id.toUpperCase()}_STDERR`,
              message: lastTransientError || stderrLines.join("\n"),
              timestamp: Date.now()
            });
            errorEmitted = true;
          }
          this.ctx.emit({
            type: "message.done",
            sessionId: this.sessionId,
            turnId,
            finishReason: run.aborted ? "aborted" : errorEmitted ? "error" : "stop",
            timestamp: Date.now()
          });
          resolve();
        });
      });
    } finally {
      materialized.cleanup();
    }
  }
  async abort() {
    const run = this.activeRun;
    if (!run) return;
    run.aborted = true;
    this.activeRun = null;
    killProcessTree(run.child);
  }
  async dispose() {
    await this.abort();
  }
};
function createExternalCliScaffolds(getOverride) {
  const codexAdapter = new TurnBasedCliAdapter({
    id: "codex",
    name: "Codex CLI",
    binary: "codex",
    command: "codex exec --json",
    description: "OpenAI Codex CLI JSONL adapter with per-model reasoning effort and session-scoped browser HTTP MCP injection.",
    category: "open-source",
    docsUrl: "https://github.com/openai/codex",
    installHint: "npm i -g @openai/codex",
    sessionMcpSupported: true,
    permissionModes: CODEX_PERMISSION_MODES,
    getModelsAndDefaults: (env) => {
      const cfg = readCodexDefaultModel(env);
      const defaultThinkingLevel = cfg.effort && CODEX_THINKING_LEVELS.some((l) => l.value === cfg.effort) ? cfg.effort : "medium";
      return {
        models: [CLI_DEFAULT],
        defaultModel: CLI_DEFAULT.id,
        thinkingLevels: CODEX_THINKING_LEVELS,
        defaultThinkingLevel
      };
    },
    usesNativeImageFlag: true,
    separateTextMessages: true,
    buildSpawn: ({ model, thinkingLevel, permissionMode: permissionMode2, prompt, imagePaths, mcpUrl, nativeId }) => ({
      command: "codex",
      args: [
        ...codexExecPermissionArgs(permissionMode2),
        "--json",
        "--skip-git-repo-check",
        ...model && model !== CLI_DEFAULT.id ? ["-m", model] : [],
        ...thinkingLevel ? ["-c", `model_reasoning_effort="${thinkingLevel}"`] : [],
        ...mcpUrl ? [
          "-c",
          `mcp_servers.danmo_browser.url=${JSON.stringify(mcpUrl)}`,
          "-c",
          'mcp_servers.danmo_browser.bearer_token_env_var="DANMO_MCP_TOKEN"'
        ] : [],
        ...nativeId ? ["resume", nativeId] : [],
        ...imagePaths.flatMap((imgPath) => ["-i", imgPath]),
        "-"
      ],
      stdinPayload: prompt
    }),
    parseLine: (line, { onText, onThinking, onError, onTransientError, onNativeId }) => {
      const trimmed = line.trim();
      if (!trimmed) return;
      try {
        const ev = JSON.parse(trimmed);
        if (ev.type === "thread.started" && typeof ev.thread_id === "string") onNativeId(ev.thread_id);
        const type = String(ev.type ?? "");
        if (type === "item.completed" && ev.item && typeof ev.item === "object") {
          const item = ev.item;
          if (item.type === "agent_message" && typeof item.text === "string") {
            onText(item.text);
          } else if (item.type === "reasoning" && typeof item.text === "string") {
            onThinking(item.text);
          }
        } else if (type === "error" || type === "turn.failed") {
          const errMsg = typeof ev.message === "string" ? ev.message : typeof ev.error?.message === "string" ? ev.error.message : trimmed;
          if (type === "error" && /^reconnecting\b/i.test(errMsg.trim())) {
            onTransientError(errMsg);
          } else {
            onError(errMsg);
          }
        }
      } catch {
      }
    }
  }, () => getOverride?.("codex"));
  const cursorAdapter = new TurnBasedCliAdapter({
    id: "cursor",
    name: "Cursor Agent",
    binary: "cursor-agent",
    command: "cursor-agent --print --output-format stream-json",
    description: "Cursor Agent CLI stream-json adapter (legacy CLI compatibility).",
    category: "commercial",
    docsUrl: "https://docs.grok.com/build/overview",
    installHint: "Install `cursor-agent` or switch to Grok Build (ACP)",
    getModelsAndDefaults: () => ({
      models: [CLI_DEFAULT],
      defaultModel: CLI_DEFAULT.id,
      thinkingLevels: CURSOR_THINKING_LEVELS,
      defaultThinkingLevel: "off"
    }),
    buildSpawn: ({ model, prompt, authCheck }) => ({
      command: "cursor-agent",
      args: ["--print", "--output-format", "stream-json", ...model && model !== CLI_DEFAULT.id ? ["--model", model] : [], ...authCheck ? ["--mode=ask"] : []],
      stdinPayload: prompt
    }),
    parseLine: (line, { onText, onThinking, onError }) => {
      const trimmed = line.trim();
      if (!trimmed) return;
      try {
        const ev = JSON.parse(trimmed);
        if (ev.type === "assistant" && ev.message && typeof ev.message === "object") {
          const content = ev.message.content;
          if (Array.isArray(content)) {
            for (const block of content) {
              if (block.type === "text" && block.text) onText(block.text);
              if (block.type === "thinking" && block.text) onThinking(block.text);
            }
          }
        } else if (ev.type === "result" && ev.is_error) {
          onError(String(ev.result ?? "Cursor Agent returned an error"));
        }
      } catch {
        if (/error|authentication required/i.test(trimmed)) {
          onError(trimmed);
        } else {
          onText(`${trimmed}
`);
        }
      }
    }
  }, () => getOverride?.("cursor"));
  const hermesAdapter = new TurnBasedCliAdapter({
    id: "hermes",
    name: "Hermes CLI",
    binary: "hermes",
    command: "hermes -z -m <model> --reasoning <level>",
    description: "Hermes CLI adapter with per-turn model and reasoning level override.",
    category: "open-source",
    docsUrl: "https://github.com/NousResearch/hermes-agent",
    installHint: "Install Hermes Agent (or use Hermes ACP for structured sessions)",
    getModelsAndDefaults: () => ({
      models: [CLI_DEFAULT],
      defaultModel: CLI_DEFAULT.id,
      thinkingLevels: HERMES_THINKING_LEVELS,
      defaultThinkingLevel: "medium"
    }),
    buildSpawn: ({ model, thinkingLevel, prompt }) => {
      let safePrompt = prompt;
      if (process.platform === "win32" && safePrompt.length > 6500) {
        const marker = "\n[Current User Request]\n";
        const markerIdx = safePrompt.lastIndexOf(marker);
        if (markerIdx !== -1) {
          const requestPart = safePrompt.slice(markerIdx);
          const budget = Math.max(400, 6500 - requestPart.length);
          const prefix = safePrompt.slice(0, markerIdx);
          safePrompt = `${prefix.slice(0, budget)}
...[context trimmed for Windows CLI limit]${requestPart}`;
        } else {
          safePrompt = safePrompt.slice(0, 6500);
        }
      }
      return {
        command: "hermes",
        args: ["-z", ...model && model !== CLI_DEFAULT.id ? ["-m", model] : [], "--reasoning", thinkingLevel, safePrompt]
      };
    },
    parseLine: (line, { onText }) => {
      if (line.length > 0) {
        onText(`${line}
`);
      }
    }
  }, () => getOverride?.("hermes"));
  return [codexAdapter, cursorAdapter, hermesAdapter];
}

// packages/gateway/src/adapters/demo-adapter.ts
var import_node_crypto6 = __toESM(require("node:crypto"), 1);
var DEMO_MODELS = [
  { id: "demo-fast", label: "Demo Fast", supportsThinking: true },
  { id: "demo-pro", label: "Demo Pro", supportsThinking: true }
];
var DEMO_THINKING_LEVELS = [
  { value: "off", labelZh: "\u5173\u95ED", labelEn: "Off" },
  { value: "low", labelZh: "\u4F4E", labelEn: "Low" },
  { value: "medium", labelZh: "\u4E2D", labelEn: "Medium" },
  { value: "high", labelZh: "\u9AD8", labelEn: "High" }
];
var DemoAgentAdapter = class {
  id = "demo";
  name = "Local Demo";
  description = "Built-in local adapter for testing streaming UI, page context, and live MCP browser tools.";
  command = "builtin://demo";
  async getInfo() {
    return {
      id: this.id,
      name: this.name,
      description: this.description,
      command: this.command,
      available: true,
      statusNote: "Ready (built-in)",
      protocol: "builtin",
      category: "builtin",
      sessionMcpSupported: true,
      models: DEMO_MODELS,
      defaultModel: "demo-fast",
      thinkingLevels: DEMO_THINKING_LEVELS,
      defaultThinkingLevel: "medium",
      allowCustomModel: false
    };
  }
  async createSession(ctx) {
    return new DemoAgentSession(ctx);
  }
};
var DemoAgentSession = class {
  constructor(ctx) {
    this.ctx = ctx;
    this.sessionId = ctx.sessionId;
    this.model = ctx.model || "demo-fast";
    this.thinkingLevel = ctx.thinkingLevel || "medium";
  }
  ctx;
  adapterId = "demo";
  sessionId;
  model;
  thinkingLevel;
  abortController = null;
  async configure(opts) {
    if (opts.model) this.model = opts.model;
    if (opts.thinkingLevel) this.thinkingLevel = opts.thinkingLevel;
  }
  async sendPrompt(prompt, context, images) {
    this.abortController?.abort();
    const controller = new AbortController();
    this.abortController = controller;
    const turnId = import_node_crypto6.default.randomUUID();
    this.ctx.emit({
      type: "turn.started",
      sessionId: this.sessionId,
      turnId,
      timestamp: Date.now()
    });
    try {
      const trimmed = prompt.trim();
      if (this.thinkingLevel !== "off") {
        const thinking = `[model=${this.model}, thinking=${this.thinkingLevel}] Routing request via Local Demo adapter (MCP endpoint: ${this.ctx.mcpUrl}). Checking whether live Chrome browser tools should be invoked...`;
        this.ctx.emit({
          type: "thinking.delta",
          sessionId: this.sessionId,
          turnId,
          delta: thinking,
          timestamp: Date.now()
        });
      }
      const toolPlan = pickDemoTool(trimmed);
      let toolOutput = null;
      if (toolPlan && this.ctx.bridge.isReady()) {
        const toolCallId = import_node_crypto6.default.randomUUID();
        this.ctx.emit({
          type: "tool.call",
          sessionId: this.sessionId,
          turnId,
          toolCallId,
          toolName: toolPlan.tool,
          args: toolPlan.args,
          timestamp: Date.now()
        });
        try {
          toolOutput = await this.ctx.bridge.invoke(toolPlan.tool, toolPlan.args);
          this.ctx.emit({
            type: "tool.result",
            sessionId: this.sessionId,
            turnId,
            toolCallId,
            toolName: toolPlan.tool,
            ok: true,
            result: toolOutput,
            timestamp: Date.now()
          });
        } catch (err) {
          const message = err instanceof Error ? err.message : String(err);
          this.ctx.emit({
            type: "tool.result",
            sessionId: this.sessionId,
            turnId,
            toolCallId,
            toolName: toolPlan.tool,
            ok: false,
            result: { error: message },
            timestamp: Date.now()
          });
        }
      }
      const reply = buildDemoMarkdownReply(
        trimmed,
        context,
        images,
        toolPlan?.tool,
        toolOutput,
        this.ctx.mcpUrl,
        this.model,
        this.thinkingLevel,
        this.ctx.cwd
      );
      await streamTextChunks(reply, controller.signal, (delta) => {
        this.ctx.emit({
          type: "message.delta",
          sessionId: this.sessionId,
          turnId,
          delta,
          timestamp: Date.now()
        });
      });
      this.ctx.emit({
        type: "message.done",
        sessionId: this.sessionId,
        turnId,
        finishReason: controller.signal.aborted ? "aborted" : "stop",
        timestamp: Date.now()
      });
    } catch (err) {
      if (controller.signal.aborted) {
        this.ctx.emit({
          type: "message.done",
          sessionId: this.sessionId,
          turnId,
          finishReason: "aborted",
          timestamp: Date.now()
        });
        return;
      }
      this.ctx.emit({
        type: "error",
        sessionId: this.sessionId,
        turnId,
        code: "DEMO_ADAPTER_ERROR",
        message: err instanceof Error ? err.message : String(err),
        timestamp: Date.now()
      });
      this.ctx.emit({
        type: "message.done",
        sessionId: this.sessionId,
        turnId,
        finishReason: "error",
        timestamp: Date.now()
      });
    }
  }
  async abort() {
    this.abortController?.abort();
  }
  async dispose() {
    this.abortController?.abort();
  }
};
function pickDemoTool(prompt) {
  if (prompt.startsWith("/shot") || /截图|screenshot/i.test(prompt)) {
    return { tool: "browser_screenshot", args: { format: "png" } };
  }
  if (prompt.startsWith("/dom") || /dom|正文|提取网页|读取页面|页面内容/i.test(prompt)) {
    return { tool: "browser_get_dom", args: { maxLength: 4e3 } };
  }
  if (prompt.startsWith("/tab") || /当前标签|active tab|哪个页面/i.test(prompt)) {
    return { tool: "browser_get_active_tab", args: {} };
  }
  if (prompt.startsWith("/eval ")) {
    return { tool: "browser_cdp_eval", args: { expression: prompt.slice(6).trim() } };
  }
  return null;
}
function buildDemoMarkdownReply(prompt, context, images, toolName, toolOutput, mcpUrl, model, thinkingLevel, cwd) {
  const lines = [];
  if (prompt === "/mcp") {
    lines.push("### Built-in Local MCP Server");
    lines.push("");
    lines.push(`- **Endpoint**: \`${mcpUrl}\``);
    lines.push("- **Protocol**: Streamable HTTP JSON-RPC 2.0 (`initialize`, `tools/list`, `tools/call`)");
    lines.push(
      "- **Exposed Browser Tools**: `browser_get_active_tab`, `browser_get_dom`, `browser_screenshot`, `browser_navigate`, `browser_cdp_eval`"
    );
    return lines.join("\n");
  }
  if (toolName && toolOutput) {
    lines.push(
      `Completed live browser tool call \`${toolName}\` (\`${model}\` \xB7 thinking \`${thinkingLevel}\`).`
    );
    lines.push("");
    if (toolName === "browser_screenshot") {
      lines.push("Captured the visible tab screenshot \u2014 expand the tool card above to inspect the image.");
    } else if (toolName === "browser_get_dom" && typeof toolOutput === "object" && toolOutput !== null) {
      const dom = toolOutput;
      lines.push(`**${dom.title ?? "Active Page"}**`);
      if (dom.url) lines.push(`URL: \`${dom.url}\``);
      if (dom.textExcerpt) {
        lines.push("");
        lines.push("> " + dom.textExcerpt.slice(0, 320).replace(/\s+/g, " "));
      }
    } else {
      lines.push("```json");
      lines.push(JSON.stringify(toolOutput, null, 2).slice(0, 1200));
      lines.push("```");
    }
    return lines.join("\n");
  }
  lines.push(`Received prompt in **Local Demo** (\`${model}\` \xB7 thinking \`${thinkingLevel}\`):`);
  if (cwd) {
    lines.push(`- **Workspace**: \`${cwd}\``);
  }
  lines.push("");
  if (prompt) {
    lines.push(`> ${prompt}`);
    lines.push("");
  }
  if (images && images.length > 0) {
    lines.push(`Attached **${images.length}** image${images.length > 1 ? "s" : ""}:`);
    for (const img of images) {
      const sizeKb = img.size ? ` (${Math.max(1, Math.round(img.size / 1024))} KB)` : "";
      lines.push(`- \`${img.name}\` \xB7 \`${img.mimeType}\`${sizeKb}`);
    }
    lines.push("");
  }
  if (context) {
    lines.push(`Attached tab context: **${context.title || "Untitled"}** (\`${context.url}\`).`);
    lines.push("");
  }
  lines.push("Try built-in live bridge commands:");
  lines.push("- `/tab` \u2014 inspect active tab metadata");
  lines.push("- `/dom` \u2014 extract readable DOM from current tab");
  lines.push("- `/shot` \u2014 capture a live tab screenshot via Chrome Extension");
  lines.push("- `/eval document.title` \u2014 evaluate via CDP (`chrome.debugger`)");
  lines.push("- `/mcp` \u2014 view local MCP server endpoint & exposed tools");
  return lines.join("\n");
}
async function streamTextChunks(text, signal, onDelta) {
  const chunkSize = 18;
  for (let i = 0; i < text.length; i += chunkSize) {
    if (signal.aborted) return;
    onDelta(text.slice(i, i + chunkSize));
    await new Promise((r) => setTimeout(r, 12));
  }
}

// packages/gateway/src/adapters/gemini-api-adapter.ts
var import_node_crypto7 = __toESM(require("node:crypto"), 1);
var import_node_fs8 = __toESM(require("node:fs"), 1);
var import_node_path11 = __toESM(require("node:path"), 1);

// packages/gateway/src/workspace-context.ts
var import_node_fs7 = __toESM(require("node:fs"), 1);
var import_node_path10 = __toESM(require("node:path"), 1);
var import_node_zlib = __toESM(require("node:zlib"), 1);

// packages/gateway/src/workspace-fs.ts
var import_node_fs6 = __toESM(require("node:fs"), 1);
var import_node_os10 = __toESM(require("node:os"), 1);
var import_node_path9 = __toESM(require("node:path"), 1);
var import_node_child_process3 = require("node:child_process");
var IGNORED_DIR_NAMES = /* @__PURE__ */ new Set([
  "node_modules",
  ".git",
  "$RECYCLE.BIN",
  "System Volume Information",
  "__pycache__"
]);
var MAX_LIST_ENTRIES = 200;
var MAX_PREVIEW_BYTES = 8 * 1024 * 1024;
var MAX_CHUNKED_FILE_BYTES = 512 * 1024 * 1024;
var FILE_NAME_ORDER = new Intl.Collator(void 0, { numeric: true, sensitivity: "base" });
var cachedDrives = null;
function listWindowsDrives() {
  if (process.platform !== "win32") return [];
  const now = Date.now();
  if (cachedDrives && now - cachedDrives.at < 3e4) {
    return cachedDrives.drives;
  }
  const drives = [];
  for (let code = 65; code <= 90; code += 1) {
    const drive = `${String.fromCharCode(code)}:\\`;
    try {
      if (import_node_fs6.default.existsSync(drive)) {
        drives.push(drive);
      }
    } catch {
    }
  }
  cachedDrives = { at: now, drives };
  return drives;
}
async function listUnixVolumes() {
  if (process.platform === "win32") return;
  const root = "/";
  try {
    if (process.platform === "darwin") {
      const entries = await import_node_fs6.default.promises.readdir("/Volumes", { withFileTypes: true });
      return [root, ...entries.filter((entry) => entry.isDirectory()).map((entry) => import_node_path9.default.join("/Volumes", entry.name))];
    }
    if (process.platform === "linux") {
      const mounts = await import_node_fs6.default.promises.readFile("/proc/self/mountinfo", "utf8");
      const volumes = /* @__PURE__ */ new Set([root]);
      for (const line of mounts.split("\n")) {
        const mount = line.split(" ")[4]?.replace(/\\([0-7]{3})/g, (_, octal) => String.fromCharCode(parseInt(octal, 8)));
        if (mount && /^\/(?:mnt|media|run\/media)(?:\/|$)/.test(mount)) volumes.add(mount);
      }
      return [...volumes];
    }
  } catch {
  }
  return [root];
}
function getHostInfo() {
  const isWin = process.platform === "win32";
  return {
    hostname: import_node_os10.default.hostname(),
    platform: process.platform,
    pathSep: isWin ? "\\" : "/",
    homeDir: import_node_os10.default.homedir(),
    defaultCwd: import_node_os10.default.homedir(),
    drives: isWin ? listWindowsDrives() : void 0
  };
}
function expandAndResolvePath(rawPath) {
  const trimmed = import_node_path9.default.isAbsolute(rawPath) ? rawPath : rawPath.trim();
  if (!trimmed) {
    return import_node_os10.default.homedir();
  }
  let expanded = trimmed;
  if (expanded === "~") {
    expanded = import_node_os10.default.homedir();
  } else if (expanded.startsWith("~/") || process.platform === "win32" && expanded.startsWith("~\\")) {
    expanded = import_node_path9.default.join(import_node_os10.default.homedir(), expanded.slice(2));
  }
  if (process.platform === "win32" && /^[a-zA-Z]:$/.test(expanded)) {
    expanded = `${expanded}\\`;
  }
  return import_node_path9.default.resolve(expanded);
}
function readGitBranchFast(dirPath) {
  try {
    const dotGit = import_node_path9.default.join(dirPath, ".git");
    const stat = import_node_fs6.default.statSync(dotGit);
    let headPath = null;
    if (stat.isDirectory()) {
      headPath = import_node_path9.default.join(dotGit, "HEAD");
    } else if (stat.isFile()) {
      const pointer = import_node_fs6.default.readFileSync(dotGit, "utf8").trim();
      const match = /^gitdir:\s*(.+)$/i.exec(pointer);
      if (match?.[1]) {
        headPath = import_node_path9.default.resolve(dirPath, match[1].trim(), "HEAD");
      }
    }
    if (!headPath || !import_node_fs6.default.existsSync(headPath)) return void 0;
    const head = import_node_fs6.default.readFileSync(headPath, "utf8").trim();
    const refMatch = /^ref:\s*refs\/heads\/(.+)$/.exec(head);
    if (refMatch?.[1]) return refMatch[1].trim();
    if (/^[0-9a-f]{7,40}$/i.test(head)) return head.slice(0, 7);
    return void 0;
  } catch {
    return void 0;
  }
}
function detectProjectMetadata(dirPath) {
  const tags = [];
  let gitBranch;
  try {
    if (import_node_fs6.default.existsSync(import_node_path9.default.join(dirPath, ".git"))) {
      tags.push("git");
      gitBranch = readGitBranchFast(dirPath);
    }
    if (import_node_fs6.default.existsSync(import_node_path9.default.join(dirPath, "pnpm-workspace.yaml")) || import_node_fs6.default.existsSync(import_node_path9.default.join(dirPath, "pnpm-lock.yaml"))) {
      tags.push("pnpm");
    } else if (import_node_fs6.default.existsSync(import_node_path9.default.join(dirPath, "package.json"))) {
      tags.push("node");
    } else if (import_node_fs6.default.existsSync(import_node_path9.default.join(dirPath, "pyproject.toml")) || import_node_fs6.default.existsSync(import_node_path9.default.join(dirPath, "requirements.txt"))) {
      tags.push("py");
    } else if (import_node_fs6.default.existsSync(import_node_path9.default.join(dirPath, "Cargo.toml"))) {
      tags.push("rust");
    } else if (import_node_fs6.default.existsSync(import_node_path9.default.join(dirPath, "go.mod"))) {
      tags.push("go");
    }
  } catch {
  }
  return {
    isProject: tags.length > 0,
    projectTag: tags.length > 0 ? tags.slice(0, 2).join(" \xB7 ") : void 0,
    gitBranch
  };
}
function validateWorkspacePath(rawPath) {
  const trimmed = typeof rawPath === "string" ? rawPath.trim() : "";
  const homePath = trimmed === "~" || trimmed.startsWith("~/") || process.platform === "win32" && trimmed.startsWith("~\\");
  const drive = process.platform === "win32" && /^[a-z]:$/i.test(trimmed);
  const invalidWindowsPath = process.platform === "win32" && /[<>:"|?*]/.test(trimmed.replace(/^[a-z]:/i, ""));
  if (!trimmed || trimmed.includes("\0") || invalidWindowsPath || !homePath && !drive && !import_node_path9.default.isAbsolute(trimmed)) {
    return {
      ok: false,
      code: "INVALID_CWD",
      error: "Enter an absolute directory path or a path starting with ~."
    };
  }
  let resolved;
  try {
    resolved = expandAndResolvePath(rawPath);
  } catch (err) {
    return {
      ok: false,
      code: "INVALID_CWD",
      error: err instanceof Error ? err.message : "Invalid workspace path."
    };
  }
  try {
    const stat = import_node_fs6.default.statSync(resolved);
    if (!stat.isDirectory()) {
      return {
        ok: false,
        code: "NOT_DIRECTORY",
        error: `Path is not a directory: ${resolved}`
      };
    }
    import_node_fs6.default.accessSync(resolved, import_node_fs6.default.constants.R_OK | import_node_fs6.default.constants.X_OK);
  } catch (err) {
    const code = err?.code;
    if (code === "ENOENT" || code === "ENOTDIR") {
      return {
        ok: false,
        code: "NOT_FOUND",
        error: `Directory does not exist: ${resolved}`
      };
    }
    if (code === "EACCES" || code === "EPERM") {
      return {
        ok: false,
        code: "PERMISSION_DENIED",
        error: `Permission denied for directory: ${resolved}`
      };
    }
    return {
      ok: false,
      code: "INVALID_CWD",
      error: err instanceof Error ? err.message : `Cannot access directory: ${resolved}`
    };
  }
  const meta2 = detectProjectMetadata(resolved);
  let writable = true;
  try {
    import_node_fs6.default.accessSync(resolved, import_node_fs6.default.constants.W_OK);
  } catch {
    writable = false;
  }
  const baseName = import_node_path9.default.basename(resolved) || resolved;
  return {
    ok: true,
    resolvedPath: resolved,
    writable,
    name: baseName,
    isProject: meta2.isProject,
    projectTag: meta2.projectTag,
    gitBranch: meta2.gitBranch
  };
}
function resolveValidatedSessionCwd(rawCwd) {
  if (!rawCwd || !rawCwd.trim()) {
    return void 0;
  }
  const check = validateWorkspacePath(rawCwd);
  if (!check.ok || !check.resolvedPath) {
    throw new Error(`INVALID_CWD: ${check.error ?? `Cannot access directory: ${rawCwd}`}`);
  }
  return check.resolvedPath;
}
function createWorkspaceDirectory(rawParent, rawName) {
  const name = (rawName ?? "").trim();
  if (!name || name === "." || name === ".." || /[\\\\/:*?"<>|\0]/.test(name) || /[. ]$/.test(name)) {
    return { ok: false, code: "INVALID_CWD", error: "Invalid folder name." };
  }
  const parent = validateWorkspacePath(rawParent);
  if (!parent.ok || !parent.resolvedPath) return parent;
  const target = import_node_path9.default.join(parent.resolvedPath, name);
  try {
    import_node_fs6.default.mkdirSync(target);
  } catch (err) {
    const code = err?.code;
    const error2 = code === "EEXIST" ? `Already exists: ${target}` : code === "EACCES" || code === "EPERM" ? `Permission denied: ${target}` : err instanceof Error ? err.message : `Cannot create folder: ${target}`;
    return { ok: false, code: code === "EACCES" || code === "EPERM" ? "PERMISSION_DENIED" : "INVALID_CWD", error: error2 };
  }
  return validateWorkspacePath(target);
}
function extensionOf(name) {
  const i = name.lastIndexOf(".");
  return i > 0 ? name.slice(i + 1).toLowerCase() : "";
}
function listWorkspaceDirectory(rawPath, includeFiles = false, offset = 0, sortKey = "name", sortDir = "asc", includeHidden = false) {
  const isWin = process.platform === "win32";
  const hostInfo = getHostInfo();
  const targetPath = expandAndResolvePath(rawPath || hostInfo.homeDir);
  const check = validateWorkspacePath(targetPath);
  if (!check.ok || !check.resolvedPath) {
    return {
      ok: false,
      path: targetPath,
      parentPath: null,
      drives: hostInfo.drives,
      homeDir: hostInfo.homeDir,
      pathSep: hostInfo.pathSep,
      entries: [],
      error: check.error ?? "Directory not accessible."
    };
  }
  const resolved = check.resolvedPath;
  const dirname = import_node_path9.default.dirname(resolved);
  const parentPath = dirname !== resolved ? dirname : null;
  let dirents;
  try {
    dirents = import_node_fs6.default.readdirSync(resolved, { withFileTypes: true });
  } catch (err) {
    return {
      ok: false,
      path: resolved,
      parentPath,
      drives: hostInfo.drives,
      homeDir: hostInfo.homeDir,
      pathSep: hostInfo.pathSep,
      entries: [],
      error: err instanceof Error ? err.message : `Failed to list directory: ${resolved}`
    };
  }
  const entries = [];
  for (const dirent of dirents) {
    if (!includeFiles && entries.length >= MAX_LIST_ENTRIES) break;
    const name = dirent.name;
    if (!name || !includeHidden && name.startsWith(".") || IGNORED_DIR_NAMES.has(name)) continue;
    const fullPath = import_node_path9.default.join(resolved, name);
    const symbolicLink = dirent.isSymbolicLink();
    let stats = dirent;
    if (symbolicLink) {
      try {
        stats = import_node_fs6.default.statSync(fullPath);
      } catch {
        continue;
      }
    }
    const isDir = stats.isDirectory();
    if (!isDir && (!includeFiles || !stats.isFile())) continue;
    if (includeFiles) {
      const isApplication = isDir && process.platform === "darwin" && /\.app$/i.test(name);
      const kind = isApplication ? "application" : isDir ? "directory" : "file";
      let size;
      let mtimeMs;
      try {
        const st = stats instanceof import_node_fs6.default.Stats ? stats : import_node_fs6.default.statSync(fullPath);
        mtimeMs = st.mtimeMs;
        if (!isDir) size = st.size;
      } catch {
      }
      entries.push({ name, path: fullPath, kind, symbolicLink: symbolicLink || void 0, size, mtimeMs });
    } else {
      entries.push({ name, path: fullPath, ...detectProjectMetadata(fullPath) });
    }
  }
  if (includeFiles) {
    const dir = sortDir === "desc" ? -1 : 1;
    const byName = (a, b) => FILE_NAME_ORDER.compare(a.name, b.name);
    entries.sort((a, b) => {
      const folders = Number(b.kind === "directory") - Number(a.kind === "directory");
      if (folders) return folders;
      const bothDirs = a.kind === "directory";
      let diff = 0;
      if (sortKey === "modified") diff = (a.mtimeMs ?? 0) - (b.mtimeMs ?? 0);
      else if (sortKey === "size" && !bothDirs) diff = (a.size ?? 0) - (b.size ?? 0);
      else if (sortKey === "type" && !bothDirs) diff = extensionOf(a.name).localeCompare(extensionOf(b.name));
      return diff ? diff * dir : byName(a, b) * (sortKey === "name" ? dir : 1);
    });
  } else {
    entries.sort(
      (a, b) => Number(Boolean(b.isProject)) - Number(Boolean(a.isProject)) || a.name.localeCompare(b.name, void 0, { sensitivity: "base" })
    );
  }
  const visibleEntries = entries.slice(offset, offset + MAX_LIST_ENTRIES);
  if (includeFiles) {
    for (const entry of visibleEntries) {
      if (entry.kind === "directory") Object.assign(entry, detectProjectMetadata(entry.path));
    }
  }
  return {
    ok: true,
    path: resolved,
    writable: check.writable,
    parentPath,
    drives: isWin ? hostInfo.drives : void 0,
    homeDir: hostInfo.homeDir,
    pathSep: hostInfo.pathSep,
    entries: visibleEntries,
    truncated: entries.length > offset + visibleEntries.length || void 0,
    nextOffset: entries.length > offset + visibleEntries.length ? offset + visibleEntries.length : void 0
  };
}
function isWithinWorkspace(root, candidate) {
  const relative = import_node_path9.default.relative(root, candidate);
  return relative !== ".." && !relative.startsWith(`..${import_node_path9.default.sep}`) && !import_node_path9.default.isAbsolute(relative);
}
var STREAM_MEDIA_MIME = {
  mp4: "video/mp4",
  m4v: "video/mp4",
  webm: "video/webm",
  mov: "video/quicktime",
  ogv: "video/ogg",
  mp3: "audio/mpeg",
  wav: "audio/wav",
  ogg: "audio/ogg",
  opus: "audio/ogg",
  m4a: "audio/mp4",
  aac: "audio/aac",
  flac: "audio/flac",
  png: "image/png",
  jpg: "image/jpeg",
  jpeg: "image/jpeg",
  gif: "image/gif",
  webp: "image/webp",
  avif: "image/avif",
  bmp: "image/bmp",
  ico: "image/x-icon"
};
function mediaMimeForPath(filePath) {
  return STREAM_MEDIA_MIME[extensionOf(filePath)];
}
async function resolveWorkspaceFile(rawPath, rawRoot) {
  if (!rawPath || typeof rawPath !== "string" || rawPath.includes("\0")) {
    throw new Error("Invalid workspace path.");
  }
  if (process.platform === "win32" && [rawPath, rawRoot].some(
    (value) => typeof value === "string" && (/^[\\/]{2}[?.][\\/]/.test(value) || /:/.test(value.replace(/^[a-z]:[\\/]/i, "")))
  )) {
    throw new Error("Invalid workspace path.");
  }
  const rootPath = rawRoot ? expandAndResolvePath(rawRoot) : import_node_path9.default.isAbsolute(rawPath) ? import_node_path9.default.dirname(rawPath) : import_node_os10.default.homedir();
  const root = await import_node_fs6.default.promises.realpath(rootPath);
  const requestedPath = import_node_path9.default.resolve(rootPath, rawPath);
  if (!isWithinWorkspace(rootPath, requestedPath) && !isWithinWorkspace(root, requestedPath)) {
    throw new Error("The path is outside this workspace.");
  }
  const resolved = await import_node_fs6.default.promises.realpath(requestedPath);
  if (!isWithinWorkspace(root, resolved)) throw new Error("The path is outside this workspace.");
  const stat = await import_node_fs6.default.promises.stat(resolved);
  if (!stat.isFile()) throw new Error("Choose a regular file to stream.");
  return { root, resolved, stat };
}
async function previewWorkspace(request) {
  try {
    if (!request) {
      throw new Error("Invalid workspace preview request.");
    }
    if (request.action === "context-summary") {
      return await buildWorkspaceContextSummary(request);
    }
    if (request.action === "archive-download") {
      return await archiveDownloadToWorkspace(request);
    }
    if (request.action !== "list" && request.action !== "read" && request.action !== "open-folder") {
      throw new Error("Invalid workspace preview request.");
    }
    const input = request.path;
    if (input !== void 0 && (typeof input !== "string" || !input || input.includes("\0"))) {
      throw new Error("Invalid workspace path.");
    }
    if (request.action !== "list" && !input) throw new Error("Choose a path.");
    if (process.platform === "win32" && [input, request.root].some(
      (value) => typeof value === "string" && (/^[\\/]{2}[?.][\\/]/.test(value) || /:/.test(value.replace(/^[a-z]:[\\/]/i, "")))
    )) {
      throw new Error("Invalid workspace path.");
    }
    const rootPath = request.root ? expandAndResolvePath(request.root) : input && import_node_path9.default.isAbsolute(input) ? request.action === "read" ? import_node_path9.default.dirname(input) : input : import_node_os10.default.homedir();
    const root = await import_node_fs6.default.promises.realpath(rootPath);
    const requestedPath = import_node_path9.default.resolve(rootPath, input ?? rootPath);
    if (!isWithinWorkspace(rootPath, requestedPath) && !isWithinWorkspace(root, requestedPath)) {
      throw new Error("The path is outside this workspace.");
    }
    const resolved = await import_node_fs6.default.promises.realpath(requestedPath);
    if (!isWithinWorkspace(root, resolved)) throw new Error("The path is outside this workspace.");
    if (request.action === "open-folder") {
      const stat = await import_node_fs6.default.promises.stat(resolved);
      if (!stat.isDirectory()) throw new Error("Choose a directory to open.");
      const command = process.platform === "win32" ? "explorer.exe" : process.platform === "darwin" ? "open" : "xdg-open";
      await new Promise((resolve, reject) => {
        const child = (0, import_node_child_process3.spawn)(command, [resolved], { detached: true, stdio: "ignore" });
        child.once("error", reject);
        child.once("spawn", () => {
          child.unref();
          resolve();
        });
      });
      return { ok: true, action: "open-folder", path: resolved };
    }
    if (request.action === "list") {
      const offset = typeof request.offset === "number" && Number.isSafeInteger(request.offset) && request.offset > 0 ? request.offset : 0;
      const listed = listWorkspaceDirectory(resolved, true, offset, "name", "asc", request.includeHidden === true);
      if (!listed.ok) return { ok: false, error: listed.error ?? "Directory not accessible." };
      return {
        ok: true,
        action: "list",
        root,
        path: resolved,
        writable: listed.writable,
        parentPath: resolved === root ? null : import_node_path9.default.dirname(resolved),
        entries: listed.entries,
        drives: listed.drives,
        volumes: !input && !request.root ? await listUnixVolumes() : void 0,
        nextOffset: listed.truncated ? offset + listed.entries.length : void 0
      };
    }
    const limit = typeof request.maxBytes === "number" && Number.isSafeInteger(request.maxBytes) && request.maxBytes > 0 ? Math.min(request.maxBytes, MAX_PREVIEW_BYTES) : MAX_PREVIEW_BYTES;
    if (request.convertToPdf) return { ok: false, error: "PDF conversion is no longer supported. Download the original file instead." };
    const chunkOffset = typeof request.offset === "number" && Number.isSafeInteger(request.offset) && request.offset >= 0 ? request.offset : void 0;
    const checkSize = (bytes) => {
      if (chunkOffset !== void 0) {
        if (bytes > MAX_CHUNKED_FILE_BYTES) throw new Error("File exceeds the " + MAX_CHUNKED_FILE_BYTES / 1024 / 1024 + " MB reader limit.");
        return;
      }
      if (bytes > limit) throw new Error("File exceeds the " + limit / 1024 / 1024 + " MB preview limit.");
    };
    const before = await import_node_fs6.default.promises.stat(resolved);
    if (!before.isFile()) throw new Error("Choose a regular file to preview.");
    checkSize(before.size);
    const file = await import_node_fs6.default.promises.open(resolved, import_node_fs6.default.constants.O_RDONLY | import_node_fs6.default.constants.O_NONBLOCK);
    try {
      const stats = await file.stat();
      if (!stats.isFile() || stats.dev !== before.dev || stats.ino !== before.ino) {
        throw new Error("The file changed while opening it. Try again.");
      }
      checkSize(stats.size);
      const start = Math.min(chunkOffset ?? 0, stats.size);
      const end = chunkOffset === void 0 ? stats.size : Math.min(stats.size, start + limit);
      const bytes = Buffer.alloc(end - start);
      let offset = 0;
      while (offset < bytes.length) {
        const { bytesRead } = await file.read(bytes, offset, bytes.length - offset, start + offset);
        if (!bytesRead) break;
        offset += bytesRead;
      }
      const content = bytes.subarray(0, offset);
      return {
        ok: true,
        action: "read",
        root,
        path: resolved,
        parentPath: import_node_path9.default.dirname(resolved),
        name: import_node_path9.default.basename(requestedPath),
        size: content.length,
        base64: content.toString("base64"),
        totalSize: chunkOffset === void 0 ? void 0 : stats.size
      };
    } finally {
      await file.close();
    }
  } catch (error2) {
    return { ok: false, error: error2 instanceof Error ? error2.message : String(error2) };
  }
}

// packages/gateway/src/workspace-context.ts
var CONTEXT_IGNORED_DIRS = /* @__PURE__ */ new Set([
  "node_modules",
  ".git",
  ".danmo",
  "dist",
  "build",
  "out",
  "coverage",
  ".next",
  ".pnpm-store",
  "extension_pack",
  "$RECYCLE.BIN",
  "System Volume Information",
  "__pycache__"
]);
var TEXT_EXTENSIONS = /* @__PURE__ */ new Set([
  "md",
  "markdown",
  "txt",
  "json",
  "jsonc",
  "yaml",
  "yml",
  "toml",
  "ini",
  "xml",
  "html",
  "htm",
  "css",
  "scss",
  "js",
  "mjs",
  "cjs",
  "jsx",
  "ts",
  "tsx",
  "py",
  "go",
  "rs",
  "java",
  "kt",
  "c",
  "h",
  "cpp",
  "hpp",
  "cs",
  "rb",
  "php",
  "swift",
  "sh",
  "ps1",
  "bat",
  "sql",
  "vue",
  "svelte",
  "csv",
  "tsv",
  "log",
  "tex",
  "mmd",
  "mermaid"
]);
var DOC_PRIORITY_EXTENSIONS = /* @__PURE__ */ new Set(["md", "markdown", "docx", "txt"]);
var IMAGE_EXTENSIONS = /* @__PURE__ */ new Set([
  "png",
  "jpg",
  "jpeg",
  "gif",
  "webp",
  "avif",
  "bmp",
  "svg",
  "ico",
  "tif",
  "tiff"
]);
var TEMP_DOWNLOAD_SUFFIX_RE = /\.(?:crdownload|tmp|part)$/i;
var MAX_TEXT_READ_BYTES = 2 * 1024 * 1024;
var MAX_DOCX_READ_BYTES = 8 * 1024 * 1024;
var NAME_COLLATOR = new Intl.Collator(void 0, { numeric: true, sensitivity: "base" });
function clampInt(value, fallback, min, max) {
  if (typeof value !== "number" || !Number.isFinite(value)) return fallback;
  return Math.max(min, Math.min(max, Math.floor(value)));
}
function extOf(name) {
  const dot = name.lastIndexOf(".");
  return dot > 0 ? name.slice(dot + 1).toLowerCase() : "";
}
function classifyFileKind(ext) {
  if (ext === "docx") return "docx";
  if (ext === "pdf") return "pdf";
  if (IMAGE_EXTENSIONS.has(ext)) return "image";
  if (TEXT_EXTENSIONS.has(ext)) return "text";
  return "binary";
}
function decodeXmlEntities(input) {
  return input.replace(/&#x([0-9a-fA-F]+);/g, (_, hex) => {
    const code = Number.parseInt(hex, 16);
    return Number.isFinite(code) && code > 0 && code <= 1114111 ? String.fromCodePoint(code) : "";
  }).replace(/&#(\d+);/g, (_, dec) => {
    const code = Number.parseInt(dec, 10);
    return Number.isFinite(code) && code > 0 && code <= 1114111 ? String.fromCodePoint(code) : "";
  }).replace(/&amp;/g, "&").replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&quot;/g, '"').replace(/&apos;/g, "'");
}
function extractDocxText(buffer) {
  try {
    if (buffer.length < 22) return null;
    const minOffset = Math.max(0, buffer.length - 65557);
    let eocdOffset = -1;
    for (let i = buffer.length - 22; i >= minOffset; i -= 1) {
      if (buffer.readUInt32LE(i) === 101010256) {
        eocdOffset = i;
        break;
      }
    }
    if (eocdOffset < 0) return null;
    const entryCount = buffer.readUInt16LE(eocdOffset + 10);
    const cdOffset = buffer.readUInt32LE(eocdOffset + 16);
    if (cdOffset >= buffer.length) return null;
    let cursor = cdOffset;
    for (let i = 0; i < entryCount && cursor + 46 <= buffer.length; i += 1) {
      if (buffer.readUInt32LE(cursor) !== 33639248) break;
      const compressionMethod = buffer.readUInt16LE(cursor + 10);
      const compressedSize = buffer.readUInt32LE(cursor + 20);
      const uncompressedSize = buffer.readUInt32LE(cursor + 24);
      const fileNameLen = buffer.readUInt16LE(cursor + 28);
      const extraLen = buffer.readUInt16LE(cursor + 30);
      const commentLen = buffer.readUInt16LE(cursor + 32);
      const localHeaderOffset = buffer.readUInt32LE(cursor + 42);
      const nameStart = cursor + 46;
      const nameEnd = nameStart + fileNameLen;
      if (nameEnd > buffer.length) break;
      const entryName = buffer.toString("utf8", nameStart, nameEnd);
      cursor = nameEnd + extraLen + commentLen;
      if (entryName !== "word/document.xml") continue;
      if (compressedSize === 4294967295 || uncompressedSize === 4294967295) return null;
      if (localHeaderOffset + 30 > buffer.length) return null;
      if (buffer.readUInt32LE(localHeaderOffset) !== 67324752) return null;
      const localNameLen = buffer.readUInt16LE(localHeaderOffset + 26);
      const localExtraLen = buffer.readUInt16LE(localHeaderOffset + 28);
      const dataStart = localHeaderOffset + 30 + localNameLen + localExtraLen;
      const dataEnd = dataStart + compressedSize;
      if (dataEnd > buffer.length) return null;
      const compressedSlice = buffer.subarray(dataStart, dataEnd);
      let xmlBuf;
      if (compressionMethod === 0) {
        xmlBuf = compressedSlice;
      } else if (compressionMethod === 8) {
        xmlBuf = import_node_zlib.default.inflateRawSync(compressedSlice);
      } else {
        return null;
      }
      const xml = xmlBuf.toString("utf8");
      const withBreaks = xml.replace(/<\/w:p>/g, "\n").replace(/<w:br[^>]*\/>/g, "\n").replace(/<w:cr[^>]*\/>/g, "\n").replace(/<w:tab[^>]*\/>/g, "	").replace(/<[^>]+>/g, "");
      const decoded = decodeXmlEntities(withBreaks).replace(/\r\n?/g, "\n").replace(/\n{3,}/g, "\n\n").trim();
      return decoded;
    }
    return null;
  } catch {
    return null;
  }
}
function isWithinDirectory(root, candidate) {
  const rel = import_node_path10.default.relative(root, candidate);
  return rel !== ".." && !rel.startsWith(`..${import_node_path10.default.sep}`) && !import_node_path10.default.isAbsolute(rel);
}
function samePath(a, b) {
  if (process.platform === "win32") {
    return import_node_path10.default.resolve(a).toLowerCase() === import_node_path10.default.resolve(b).toLowerCase();
  }
  return import_node_path10.default.resolve(a) === import_node_path10.default.resolve(b);
}
function priorityScore(file, recentCutoffMs) {
  const isRecent = file.mtimeMs >= recentCutoffMs;
  if (isRecent) return 0;
  if (DOC_PRIORITY_EXTENSIONS.has(file.ext)) return 1;
  if (file.kind === "text") return 2;
  if (file.kind === "pdf") return 3;
  if (file.kind === "image") return 4;
  return 5;
}
function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}
async function buildWorkspaceContextSummary(request) {
  const check = validateWorkspacePath(request.root);
  if (!check.ok || !check.resolvedPath) {
    return { ok: false, error: check.error ?? "Workspace directory is not accessible." };
  }
  let rootReal;
  try {
    rootReal = await import_node_fs7.default.promises.realpath(check.resolvedPath);
  } catch (err) {
    return { ok: false, error: err instanceof Error ? err.message : String(err) };
  }
  const maxDepth = clampInt(request.maxDepth, 4, 1, 8);
  const maxFiles = clampInt(request.maxFiles, 200, 10, 500);
  const charBudget = clampInt(request.maxChars, 24e3, 4e3, 12e4);
  const recentHours = clampInt(request.recentHours, 24, 1, 720);
  const includeHidden = request.includeHidden === true;
  const perFileCap = Math.min(6e3, Math.floor(charBudget * 0.35));
  const recentCutoffMs = Date.now() - recentHours * 3600 * 1e3;
  const treeLines = [`${import_node_path10.default.basename(rootReal) || rootReal}/`];
  const scannedFiles = [];
  let totalDirs = 0;
  let scanTruncated = false;
  async function walk(dirPath, depth) {
    if (depth > maxDepth || scannedFiles.length >= maxFiles) return;
    let dirents;
    try {
      dirents = await import_node_fs7.default.promises.readdir(dirPath, { withFileTypes: true });
    } catch {
      return;
    }
    const dirs = [];
    const files2 = [];
    for (const entry of dirents) {
      if (!includeHidden && entry.name.startsWith(".")) continue;
      if (entry.isDirectory()) {
        if (CONTEXT_IGNORED_DIRS.has(entry.name)) continue;
        dirs.push(entry);
      } else if (entry.isFile()) {
        files2.push(entry);
      }
    }
    dirs.sort((a, b) => NAME_COLLATOR.compare(a.name, b.name));
    files2.sort((a, b) => NAME_COLLATOR.compare(a.name, b.name));
    const indent = "  ".repeat(depth);
    for (const dir of dirs) {
      if (scannedFiles.length >= maxFiles) {
        scanTruncated = true;
        break;
      }
      totalDirs += 1;
      treeLines.push(`${indent}${dir.name}/`);
      if (depth < maxDepth) {
        await walk(import_node_path10.default.join(dirPath, dir.name), depth + 1);
      }
    }
    for (const file of files2) {
      if (scannedFiles.length >= maxFiles) {
        scanTruncated = true;
        break;
      }
      const fullPath = import_node_path10.default.join(dirPath, file.name);
      let stat;
      try {
        stat = await import_node_fs7.default.promises.stat(fullPath);
      } catch {
        continue;
      }
      if (!stat.isFile()) continue;
      const ext = extOf(file.name);
      const relativePath = import_node_path10.default.relative(rootReal, fullPath).replace(/\\/g, "/");
      treeLines.push(`${indent}${file.name}`);
      scannedFiles.push({
        relativePath,
        fullPath,
        name: file.name,
        ext,
        kind: classifyFileKind(ext),
        size: stat.size,
        mtimeMs: stat.mtimeMs
      });
    }
  }
  await walk(rootReal, 1);
  if (scanTruncated) {
    treeLines.push(`... (truncated at ${maxFiles} files)`);
  }
  const ordered = [...scannedFiles].sort((a, b) => {
    const scoreDiff = priorityScore(a, recentCutoffMs) - priorityScore(b, recentCutoffMs);
    if (scoreDiff !== 0) return scoreDiff;
    if (a.mtimeMs !== b.mtimeMs) return b.mtimeMs - a.mtimeMs;
    return NAME_COLLATOR.compare(a.relativePath, b.relativePath);
  });
  let remainingBudget = charBudget;
  let usedChars = 0;
  let truncatedFiles = 0;
  let omittedFiles = 0;
  const entries = [];
  for (const item of ordered) {
    const recent = item.mtimeMs >= recentCutoffMs;
    const base = {
      relativePath: item.relativePath,
      fullPath: item.fullPath,
      name: item.name,
      ext: item.ext,
      kind: item.kind,
      size: item.size,
      mtimeMs: item.mtimeMs,
      recent: recent || void 0
    };
    if (item.kind === "pdf") {
      omittedFiles += 1;
      entries.push({ ...base, omittedReason: "pdf_pending_client" });
      continue;
    }
    if (item.kind === "image" || item.kind === "binary") {
      omittedFiles += 1;
      entries.push({ ...base, omittedReason: item.kind });
      continue;
    }
    if (remainingBudget < 200) {
      omittedFiles += 1;
      entries.push({ ...base, omittedReason: "budget_exceeded" });
      continue;
    }
    if (item.kind === "text") {
      if (item.size > MAX_TEXT_READ_BYTES) {
        omittedFiles += 1;
        entries.push({ ...base, omittedReason: "file_too_large" });
        continue;
      }
      try {
        const buf = await import_node_fs7.default.promises.readFile(item.fullPath);
        if (buf.includes(0)) {
          omittedFiles += 1;
          entries.push({ ...base, kind: "binary", omittedReason: "binary" });
          continue;
        }
        const rawText = buf.toString("utf8").replace(/\r\n?/g, "\n").trim();
        const cap = Math.min(perFileCap, remainingBudget);
        const isTruncated = rawText.length > cap;
        const content = isTruncated ? `${rawText.slice(0, cap)}
... [truncated]` : rawText;
        const consumed = Math.min(rawText.length, cap);
        remainingBudget = Math.max(0, remainingBudget - consumed);
        usedChars += consumed;
        if (isTruncated) truncatedFiles += 1;
        entries.push({ ...base, content, truncated: isTruncated || void 0 });
      } catch {
        omittedFiles += 1;
        entries.push({ ...base, omittedReason: "read_failed" });
      }
      continue;
    }
    if (item.size > MAX_DOCX_READ_BYTES) {
      omittedFiles += 1;
      entries.push({ ...base, omittedReason: "file_too_large" });
      continue;
    }
    try {
      const buf = await import_node_fs7.default.promises.readFile(item.fullPath);
      const extracted = extractDocxText(buf);
      if (extracted === null) {
        omittedFiles += 1;
        entries.push({ ...base, omittedReason: "extract_failed" });
        continue;
      }
      const cap = Math.min(perFileCap, remainingBudget);
      const isTruncated = extracted.length > cap;
      const content = isTruncated ? `${extracted.slice(0, cap)}
... [truncated]` : extracted;
      const consumed = Math.min(extracted.length, cap);
      remainingBudget = Math.max(0, remainingBudget - consumed);
      usedChars += consumed;
      if (isTruncated) truncatedFiles += 1;
      entries.push({ ...base, content, truncated: isTruncated || void 0 });
    } catch {
      omittedFiles += 1;
      entries.push({ ...base, omittedReason: "read_failed" });
    }
  }
  return {
    ok: true,
    action: "context-summary",
    root: rootReal,
    name: import_node_path10.default.basename(rootReal) || rootReal,
    generatedAt: Date.now(),
    tree: treeLines.join("\n"),
    totalFiles: scannedFiles.length,
    totalDirs,
    charBudget,
    usedChars,
    truncatedFiles,
    omittedFiles,
    files: entries
  };
}
async function archiveDownloadToWorkspace(request) {
  const check = validateWorkspacePath(request.root);
  if (!check.ok || !check.resolvedPath) {
    return { ok: false, error: check.error ?? "Workspace directory is not accessible." };
  }
  if (!check.writable) {
    return { ok: false, error: `Workspace directory is read-only: ${check.resolvedPath}` };
  }
  const rawSource = typeof request.sourcePath === "string" ? request.sourcePath.trim() : "";
  if (!rawSource || rawSource.includes("\0") || !import_node_path10.default.isAbsolute(rawSource)) {
    return { ok: false, error: "Source file path must be an absolute path." };
  }
  if (TEMP_DOWNLOAD_SUFFIX_RE.test(rawSource)) {
    return { ok: false, error: "Temporary incomplete download files cannot be archived." };
  }
  const mode = request.mode === "copy" ? "copy" : "move";
  let rootReal;
  try {
    rootReal = await import_node_fs7.default.promises.realpath(check.resolvedPath);
  } catch (err) {
    return { ok: false, error: err instanceof Error ? err.message : String(err) };
  }
  const rawSubdir = typeof request.targetSubdir === "string" ? request.targetSubdir.trim() : "";
  let targetDir = rootReal;
  if (rawSubdir) {
    if (rawSubdir.includes("\0") || import_node_path10.default.isAbsolute(rawSubdir) || /^[a-zA-Z]:/.test(rawSubdir) || rawSubdir.startsWith("\\\\")) {
      return { ok: false, error: "Target subfolder must be a relative path inside the workspace." };
    }
    const normalizedSubdir = rawSubdir.replace(/\\/g, "/").replace(/^\/+|\/+$/g, "");
    const segments = normalizedSubdir.split("/").filter(Boolean);
    if (segments.some((seg) => seg === "." || seg === ".." || /[<>:"|?*]/.test(seg))) {
      return { ok: false, error: "Target subfolder contains invalid path segments." };
    }
    if (segments.length > 0) {
      targetDir = import_node_path10.default.resolve(rootReal, ...segments);
      if (!isWithinDirectory(rootReal, targetDir)) {
        return { ok: false, error: "Target subfolder escapes the workspace root." };
      }
      await import_node_fs7.default.promises.mkdir(targetDir, { recursive: true });
    }
  }
  let targetDirReal;
  try {
    targetDirReal = await import_node_fs7.default.promises.realpath(targetDir);
  } catch (err) {
    return { ok: false, error: err instanceof Error ? err.message : String(err) };
  }
  if (!samePath(targetDirReal, rootReal) && !isWithinDirectory(rootReal, targetDirReal)) {
    return { ok: false, error: "Target directory escapes the workspace root." };
  }
  let sourceReal = null;
  let lastError;
  for (let attempt = 0; attempt < 5; attempt += 1) {
    try {
      const resolved = await import_node_fs7.default.promises.realpath(rawSource);
      const stat1 = await import_node_fs7.default.promises.stat(resolved);
      if (!stat1.isFile()) {
        return { ok: false, error: "Source path is not a regular file." };
      }
      await sleep(150);
      const stat2 = await import_node_fs7.default.promises.stat(resolved);
      if (stat1.size !== stat2.size) {
        lastError = new Error("Source file is still changing.");
        await sleep(250);
        continue;
      }
      const handle = await import_node_fs7.default.promises.open(resolved, import_node_fs7.default.constants.O_RDONLY);
      await handle.close();
      sourceReal = resolved;
      break;
    } catch (err) {
      lastError = err;
      const code = err?.code;
      if (code === "EBUSY" || code === "EPERM" || code === "EACCES" || code === "ENOENT") {
        await sleep(250);
        continue;
      }
      return { ok: false, error: err instanceof Error ? err.message : String(err) };
    }
  }
  if (!sourceReal) {
    return {
      ok: false,
      error: lastError instanceof Error ? lastError.message : "Source file is locked or missing."
    };
  }
  const sourceParent = import_node_path10.default.dirname(sourceReal);
  const baseName = import_node_path10.default.basename(sourceReal);
  if (samePath(sourceParent, targetDirReal)) {
    return {
      ok: true,
      action: "archive-download",
      root: rootReal,
      sourcePath: sourceReal,
      targetPath: sourceReal,
      relativePath: import_node_path10.default.relative(rootReal, sourceReal).replace(/\\/g, "/"),
      fileName: baseName,
      mode,
      renamed: false
    };
  }
  const parsedName = import_node_path10.default.parse(baseName);
  let candidateName = baseName;
  let targetPath = import_node_path10.default.join(targetDirReal, candidateName);
  let renamed = false;
  for (let idx = 1; idx <= 999; idx += 1) {
    if (!import_node_fs7.default.existsSync(targetPath)) break;
    renamed = true;
    candidateName = `${parsedName.name} (${idx})${parsedName.ext}`;
    targetPath = import_node_path10.default.join(targetDirReal, candidateName);
  }
  if (import_node_fs7.default.existsSync(targetPath)) {
    return { ok: false, error: `Too many filename collisions for ${baseName}.` };
  }
  try {
    if (mode === "copy") {
      await import_node_fs7.default.promises.copyFile(sourceReal, targetPath);
    } else {
      try {
        await import_node_fs7.default.promises.rename(sourceReal, targetPath);
      } catch (err) {
        if (err?.code === "EXDEV") {
          await import_node_fs7.default.promises.copyFile(sourceReal, targetPath);
          await import_node_fs7.default.promises.unlink(sourceReal);
        } else {
          throw err;
        }
      }
    }
  } catch (err) {
    return { ok: false, error: err instanceof Error ? err.message : String(err) };
  }
  return {
    ok: true,
    action: "archive-download",
    root: rootReal,
    sourcePath: sourceReal,
    targetPath,
    relativePath: import_node_path10.default.relative(rootReal, targetPath).replace(/\\/g, "/"),
    fileName: candidateName,
    mode,
    renamed
  };
}

// packages/gateway/src/adapters/gemini-api-adapter.ts
var DEFAULT_BASE_URL = "https://generativelanguage.googleapis.com";
var DEFAULT_MODEL = "gemini-2.5-flash";
var DEFAULT_IMAGE_MODEL = "gemini-2.5-flash-image";
var MAX_TOOL_ROUNDS = 8;
var BUILTIN_GEMINI_MODELS = [
  { id: "gemini-2.5-flash", label: "Gemini 2.5 Flash", provider: "Google", supportsThinking: true },
  { id: "gemini-2.5-pro", label: "Gemini 2.5 Pro", provider: "Google", supportsThinking: true },
  { id: "gemini-2.5-flash-lite", label: "Gemini 2.5 Flash-Lite", provider: "Google", supportsThinking: true },
  { id: "gemini-2.5-flash-image", label: "Gemini 2.5 Flash Image", provider: "Google", supportsThinking: false },
  { id: "gemini-3.1-flash-image-preview", label: "Gemini 3.1 Flash Image", provider: "Google", supportsThinking: false }
];
var GEMINI_THINKING_LEVELS = [
  { value: "off", labelZh: "\u5173\u95ED", labelEn: "Off" },
  { value: "low", labelZh: "\u4F4E", labelEn: "Low" },
  { value: "medium", labelZh: "\u4E2D", labelEn: "Medium" },
  { value: "high", labelZh: "\u9AD8", labelEn: "High" }
];
var VALID_BROWSER_TOOLS = new Set(BROWSER_TOOL_DEFINITIONS.map((t) => t.name));
function parseCustomHeaders(raw) {
  const trimmed = (raw ?? "").trim();
  if (!trimmed) return {};
  const headers = {};
  if (trimmed.startsWith("{")) {
    try {
      const parsed = JSON.parse(trimmed);
      if (parsed && typeof parsed === "object" && !Array.isArray(parsed)) {
        for (const [k, v] of Object.entries(parsed)) {
          const key = k.trim();
          const val = typeof v === "string" ? v.trim() : v != null ? String(v).trim() : "";
          if (key && val) headers[key] = val;
        }
        return headers;
      }
    } catch {
    }
  }
  for (const line of trimmed.split(/\r?\n/)) {
    const idx = line.indexOf(":");
    if (idx <= 0) continue;
    const key = line.slice(0, idx).trim();
    const val = line.slice(idx + 1).trim();
    if (key && val) headers[key] = val;
  }
  return headers;
}
function normalizeBaseUrl(raw) {
  const trimmed = (raw ?? "").trim().replace(/\/+$/, "");
  if (!trimmed) return DEFAULT_BASE_URL;
  return trimmed.replace(/\/v1beta$/i, "");
}
function isImageGenerationModel(modelId) {
  return /image/i.test(modelId);
}
function supportsThinkingConfig(modelId) {
  if (isImageGenerationModel(modelId)) return false;
  return /gemini-(?:2\.5|3)/i.test(modelId);
}
function mapThinkingBudget(modelId, level) {
  if (!supportsThinkingConfig(modelId)) return void 0;
  const isPro = /\bpro\b/i.test(modelId);
  switch (level) {
    case "off":
      return isPro ? 128 : 0;
    case "low":
      return 1024;
    case "high":
      return 24576;
    case "medium":
    default:
      return 8192;
  }
}
function parseDataUrlImage2(dataUrl) {
  const match = /^data:(image\/[a-zA-Z0-9.+-]+);base64,(.+)$/i.exec(dataUrl.trim());
  if (!match) return null;
  return { mimeType: match[1].toLowerCase(), data: match[2] };
}
function formatHttpError(status, bodyText) {
  let detail = bodyText.trim();
  try {
    const parsed = JSON.parse(bodyText);
    if (parsed?.error?.message) {
      detail = parsed.error.message;
    }
  } catch {
  }
  if (status === 401 || status === 403) {
    return `Invalid API key or unauthorized (${status}): ${detail}`;
  }
  if (status === 429) {
    return `Rate limit or quota exceeded (429): ${detail}`;
  }
  if (status === 404) {
    return `Model not found (404): ${detail}`;
  }
  return `Gemini API HTTP ${status}: ${detail || "Request failed"}`;
}
function isWithinCwd(cwd, candidate) {
  const rel = import_node_path11.default.relative(cwd, candidate);
  return rel !== ".." && !rel.startsWith(`..${import_node_path11.default.sep}`) && !import_node_path11.default.isAbsolute(rel);
}
function resolveSafeCwdPath(cwd, relPath) {
  const clean = String(relPath ?? "").trim();
  if (!clean || clean.includes("\0")) {
    throw new Error("Invalid relative path.");
  }
  const resolvedCwd = import_node_path11.default.resolve(cwd);
  const target = import_node_path11.default.resolve(resolvedCwd, clean);
  if (target !== resolvedCwd && !isWithinCwd(resolvedCwd, target)) {
    throw new Error("Path escapes the active working directory.");
  }
  return target;
}
function extForMime(mimeType) {
  const lower = mimeType.toLowerCase();
  if (lower === "image/jpeg" || lower === "image/jpg") return "jpg";
  if (lower === "image/webp") return "webp";
  if (lower === "image/gif") return "gif";
  return "png";
}
function sanitizeJsonSchemaForGemini(schema) {
  if (!schema || typeof schema !== "object") {
    return { type: "object", properties: {} };
  }
  const out = {};
  for (const [k, v] of Object.entries(schema)) {
    if (k === "additionalProperties" || k === "$schema") continue;
    if (k === "properties" && v && typeof v === "object" && !Array.isArray(v)) {
      const cleanProps = {};
      for (const [pk, pv] of Object.entries(v)) {
        cleanProps[pk] = pv && typeof pv === "object" ? sanitizeJsonSchemaForGemini(pv) : pv;
      }
      out.properties = cleanProps;
    } else if (Array.isArray(v)) {
      out[k] = v.map(
        (item) => item && typeof item === "object" ? sanitizeJsonSchemaForGemini(item) : item
      );
    } else if (v && typeof v === "object") {
      out[k] = sanitizeJsonSchemaForGemini(v);
    } else {
      out[k] = v;
    }
  }
  return out;
}
function buildFunctionDeclarations(ctx) {
  const declarations = [];
  if (ctx.cwd) {
    declarations.push(
      {
        name: "workspace_list_files",
        description: "List files and subdirectories in the active local working directory.",
        parameters: {
          type: "object",
          properties: {
            subdir: { type: "string", description: "Optional relative subdirectory path." }
          }
        }
      },
      {
        name: "workspace_read_file",
        description: "Read a text, code, markdown, or .docx file inside the active working directory.",
        parameters: {
          type: "object",
          properties: {
            path: { type: "string", description: "Relative path inside the working directory." }
          },
          required: ["path"]
        }
      },
      {
        name: "workspace_write_file",
        description: "Write or overwrite a text, markdown, code, or HTML file inside the active working directory.",
        parameters: {
          type: "object",
          properties: {
            path: { type: "string", description: "Relative path inside the working directory." },
            content: { type: "string", description: "Full file contents to write." }
          },
          required: ["path", "content"]
        }
      }
    );
  }
  declarations.push({
    name: "gemini_generate_image",
    description: "Generate an image from a detailed visual prompt using Gemini image generation and save it to the workspace.",
    parameters: {
      type: "object",
      properties: {
        prompt: { type: "string", description: "Detailed visual description of the image to generate." },
        filename: { type: "string", description: "Optional relative output filename, e.g. cover.png." },
        aspectRatio: {
          type: "string",
          description: "Optional aspect ratio such as 1:1, 16:9, 9:16, 4:3, 3:4."
        }
      },
      required: ["prompt"]
    }
  });
  if (ctx.bridge.isReady()) {
    for (const def of BROWSER_TOOL_DEFINITIONS) {
      declarations.push({
        name: def.name,
        description: def.description,
        parameters: sanitizeJsonSchemaForGemini(def.inputSchema)
      });
    }
  }
  return declarations;
}
var GeminiApiAdapter = class {
  constructor(getOverride) {
    this.getOverride = getOverride;
  }
  getOverride;
  id = "gemini-api";
  name = "Gemini API";
  description = "Direct Google Gemini REST API adapter supporting reasoning, coding, workspace files, browser tools, and image generation.";
  command = "builtin://gemini-api";
  resolveConfig() {
    const ovEnv = this.getOverride?.()?.env ?? {};
    const ovKey = (ovEnv.GEMINI_API_KEY ?? ovEnv.GOOGLE_API_KEY ?? "").trim();
    const envKey = (process.env.GEMINI_API_KEY ?? process.env.GOOGLE_API_KEY ?? "").trim();
    const apiKey = ovKey || envKey;
    const keySource = ovKey ? "override" : envKey ? "env" : "none";
    const baseUrl = normalizeBaseUrl(ovEnv.GEMINI_BASE_URL || process.env.GEMINI_BASE_URL);
    const imageModel = (ovEnv.GEMINI_IMAGE_MODEL || process.env.GEMINI_IMAGE_MODEL || DEFAULT_IMAGE_MODEL).trim();
    const customHeaders = parseCustomHeaders(ovEnv.GEMINI_CUSTOM_HEADERS || process.env.GEMINI_CUSTOM_HEADERS);
    return { apiKey, keySource, baseUrl, imageModel, customHeaders };
  }
  async getInfo() {
    const cfg = this.resolveConfig();
    const statusNote = cfg.keySource === "override" ? `API Key saved \xB7 ${cfg.baseUrl}` : cfg.keySource === "env" ? `API Key (env) \xB7 ${cfg.baseUrl}` : "API Key required";
    return {
      id: this.id,
      name: this.name,
      description: this.description,
      command: this.command,
      available: true,
      statusNote,
      protocol: "builtin",
      category: "builtin",
      executable: cfg.baseUrl,
      docsUrl: "https://ai.google.dev/gemini-api/docs",
      sessionMcpSupported: true,
      models: BUILTIN_GEMINI_MODELS,
      defaultModel: DEFAULT_MODEL,
      thinkingLevels: GEMINI_THINKING_LEVELS,
      defaultThinkingLevel: "medium",
      allowCustomModel: true
    };
  }
  async readModelCatalog(ctx) {
    const cfg = this.resolveConfig();
    if (!cfg.apiKey) {
      throw new RequestError(-32e3, "Gemini API key is required.");
    }
    const res = await fetch(`${cfg.baseUrl}/v1beta/models?pageSize=100`, {
      headers: { ...cfg.customHeaders, "x-goog-api-key": cfg.apiKey },
      signal: ctx.probeSignal
    });
    if (res.status === 401 || res.status === 403) {
      throw new RequestError(-32e3, "Gemini API key rejected.");
    }
    if (!res.ok) {
      throw new Error(formatHttpError(res.status, await res.text()));
    }
    const payload = await res.json();
    const synced = [];
    const seen = /* @__PURE__ */ new Set();
    for (const item of payload.models ?? []) {
      const rawName = item.name?.trim() ?? "";
      const id = rawName.replace(/^models\//, "");
      if (!id || !/gemini/i.test(id)) continue;
      if (!item.supportedGenerationMethods?.includes("generateContent")) continue;
      if (seen.has(id)) continue;
      seen.add(id);
      synced.push({
        id,
        label: item.displayName?.trim() || id,
        provider: "Google",
        supportsThinking: supportsThinkingConfig(id)
      });
    }
    for (const builtin of BUILTIN_GEMINI_MODELS) {
      if (!seen.has(builtin.id)) {
        synced.push(builtin);
      }
    }
    return {
      models: synced,
      defaultModel: DEFAULT_MODEL,
      thinkingLevels: GEMINI_THINKING_LEVELS,
      defaultThinkingLevel: "medium"
    };
  }
  async createSession(ctx) {
    return new GeminiApiSession(ctx, () => this.resolveConfig());
  }
};
var GeminiApiSession = class {
  constructor(ctx, getConfig) {
    this.ctx = ctx;
    this.getConfig = getConfig;
    this.sessionId = ctx.sessionId;
    this.model = ctx.model || DEFAULT_MODEL;
    this.thinkingLevel = ctx.thinkingLevel || "medium";
  }
  ctx;
  getConfig;
  adapterId = "gemini-api";
  sessionId;
  model;
  thinkingLevel;
  history = [];
  abortController = null;
  async configure(opts) {
    if (opts.model) this.model = opts.model;
    if (opts.thinkingLevel) this.thinkingLevel = opts.thinkingLevel;
  }
  async saveGeneratedImage(mimeType, base64Data, requestedName) {
    if (!this.ctx.cwd) return void 0;
    const ext = extForMime(mimeType);
    const defaultName = `gemini-${Date.now()}-${import_node_crypto7.default.randomBytes(2).toString("hex")}.${ext}`;
    const candidateName = requestedName?.trim() || defaultName;
    const targetPath = resolveSafeCwdPath(this.ctx.cwd, candidateName);
    await import_node_fs8.default.promises.mkdir(import_node_path11.default.dirname(targetPath), { recursive: true });
    await import_node_fs8.default.promises.writeFile(targetPath, Buffer.from(base64Data, "base64"));
    return import_node_path11.default.relative(import_node_path11.default.resolve(this.ctx.cwd), targetPath).replace(/\\/g, "/");
  }
  async runImageGenerationTool(cfg, args, turnId, signal) {
    const prompt = String(args.prompt ?? "").trim();
    if (!prompt) {
      throw new Error("Image prompt is required.");
    }
    const requestedName = typeof args.filename === "string" ? args.filename : void 0;
    const aspectRatio = typeof args.aspectRatio === "string" ? args.aspectRatio.trim() : void 0;
    const generationConfig = {
      responseModalities: ["TEXT", "IMAGE"]
    };
    if (aspectRatio) {
      generationConfig.imageConfig = { aspectRatio };
    }
    const res = await fetch(
      `${cfg.baseUrl}/v1beta/models/${encodeURIComponent(cfg.imageModel)}:generateContent`,
      {
        method: "POST",
        headers: {
          ...cfg.customHeaders,
          "Content-Type": "application/json",
          "x-goog-api-key": cfg.apiKey
        },
        body: JSON.stringify({
          contents: [{ role: "user", parts: [{ text: prompt }] }],
          generationConfig
        }),
        signal
      }
    );
    if (!res.ok) {
      throw new Error(formatHttpError(res.status, await res.text()));
    }
    const data = await res.json();
    const parts = data.candidates?.[0]?.content?.parts ?? [];
    const savedPaths = [];
    const markdownSnippets = [];
    const texts = [];
    for (const part of parts) {
      if (part.text) texts.push(part.text);
      if (part.inlineData?.data && part.inlineData.mimeType) {
        const savedRel = await this.saveGeneratedImage(
          part.inlineData.mimeType,
          part.inlineData.data,
          savedPaths.length === 0 ? requestedName : void 0
        );
        if (savedRel) savedPaths.push(savedRel);
        const dataUrl = `data:${part.inlineData.mimeType};base64,${part.inlineData.data}`;
        markdownSnippets.push(
          `

![${prompt.slice(0, 60)}](${dataUrl})${savedRel ? `

\u5DF2\u4FDD\u5B58\u56FE\u7247\uFF1A\`${savedRel}\`` : ""}
`
        );
      }
    }
    if (savedPaths.length === 0 && markdownSnippets.length === 0) {
      throw new Error(texts.join("\n") || "Gemini image generation returned no image.");
    }
    for (const snippet of markdownSnippets) {
      this.ctx.emit({
        type: "message.delta",
        sessionId: this.sessionId,
        turnId,
        delta: snippet,
        timestamp: Date.now()
      });
    }
    return {
      result: {
        ok: true,
        model: cfg.imageModel,
        savedPaths,
        note: texts.join("\n") || void 0
      },
      markdownSnippets
    };
  }
  async executeToolCall(cfg, name, args, turnId, signal) {
    if (name === "workspace_list_files") {
      if (!this.ctx.cwd) throw new Error("No active working directory.");
      const subdir = typeof args.subdir === "string" ? args.subdir : ".";
      const target = resolveSafeCwdPath(this.ctx.cwd, subdir);
      const dirents = await import_node_fs8.default.promises.readdir(target, { withFileTypes: true });
      const entries = dirents.filter((d) => !["node_modules", ".git", "__pycache__"].includes(d.name)).slice(0, 200).map((d) => ({ name: d.name, type: d.isDirectory() ? "directory" : "file" }));
      return { ok: true, directory: subdir, entries };
    }
    if (name === "workspace_read_file") {
      if (!this.ctx.cwd) throw new Error("No active working directory.");
      const rel = String(args.path ?? "");
      const target = resolveSafeCwdPath(this.ctx.cwd, rel);
      const stat = await import_node_fs8.default.promises.stat(target);
      if (!stat.isFile()) throw new Error("Target is not a file.");
      if (stat.size > 8 * 1024 * 1024) throw new Error("File exceeds 8 MB read limit.");
      const buf = await import_node_fs8.default.promises.readFile(target);
      if (rel.toLowerCase().endsWith(".docx")) {
        const text2 = extractDocxText(buf);
        if (text2 === null) throw new Error("Failed to extract text from .docx file.");
        return { ok: true, path: rel, content: text2.slice(0, 32e3), truncated: text2.length > 32e3 };
      }
      if (buf.includes(0)) throw new Error("Binary file cannot be read as text.");
      const text = buf.toString("utf8");
      return { ok: true, path: rel, content: text.slice(0, 32e3), truncated: text.length > 32e3 };
    }
    if (name === "workspace_write_file") {
      if (!this.ctx.cwd) throw new Error("No active working directory.");
      const rel = String(args.path ?? "");
      const content = String(args.content ?? "");
      const target = resolveSafeCwdPath(this.ctx.cwd, rel);
      await import_node_fs8.default.promises.mkdir(import_node_path11.default.dirname(target), { recursive: true });
      await import_node_fs8.default.promises.writeFile(target, content, "utf8");
      return { ok: true, path: rel, bytes: Buffer.byteLength(content, "utf8") };
    }
    if (name === "gemini_generate_image") {
      const { result } = await this.runImageGenerationTool(cfg, args, turnId, signal);
      return result;
    }
    if (VALID_BROWSER_TOOLS.has(name)) {
      if (!this.ctx.bridge.isReady()) {
        throw new Error("Browser MCP bridge is not connected.");
      }
      const output = await this.ctx.bridge.invoke(name, args);
      return { ok: true, output };
    }
    throw new Error(`Unknown tool: ${name}`);
  }
  async streamTurnOnce(cfg, tools, systemInstruction, turnId, signal) {
    const generationConfig = {};
    if (isImageGenerationModel(this.model)) {
      generationConfig.responseModalities = ["TEXT", "IMAGE"];
    } else {
      const budget = mapThinkingBudget(this.model, this.thinkingLevel);
      if (budget !== void 0) {
        generationConfig.thinkingConfig = {
          thinkingBudget: budget,
          includeThoughts: budget > 0
        };
      }
    }
    const body = {
      contents: this.history,
      generationConfig
    };
    if (systemInstruction) {
      body.systemInstruction = { parts: [{ text: systemInstruction }] };
    }
    if (tools.length > 0 && !isImageGenerationModel(this.model)) {
      body.tools = [{ functionDeclarations: tools }];
    }
    const res = await fetch(
      `${cfg.baseUrl}/v1beta/models/${encodeURIComponent(this.model)}:streamGenerateContent?alt=sse`,
      {
        method: "POST",
        headers: {
          ...cfg.customHeaders,
          "Content-Type": "application/json",
          "x-goog-api-key": cfg.apiKey
        },
        body: JSON.stringify(body),
        signal
      }
    );
    if (!res.ok) {
      throw new Error(formatHttpError(res.status, await res.text()));
    }
    if (!res.body) {
      throw new Error("Gemini API returned an empty response stream.");
    }
    const modelParts = [];
    const functionCalls = [];
    const decoder = new TextDecoder();
    let buffer = "";
    const processLine = async (rawLine) => {
      const line = rawLine.trim();
      if (!line.startsWith("data:")) return;
      const jsonStr = line.slice(5).trim();
      if (!jsonStr || jsonStr === "[DONE]") return;
      let chunk;
      try {
        chunk = JSON.parse(jsonStr);
      } catch {
        return;
      }
      if (chunk.error?.message) {
        throw new Error(chunk.error.message);
      }
      const parts = chunk.candidates?.[0]?.content?.parts ?? [];
      for (const part of parts) {
        modelParts.push(part);
        if (part.thought && part.text) {
          this.ctx.emit({
            type: "thinking.delta",
            sessionId: this.sessionId,
            turnId,
            delta: part.text,
            timestamp: Date.now()
          });
          continue;
        }
        if (part.text) {
          this.ctx.emit({
            type: "message.delta",
            sessionId: this.sessionId,
            turnId,
            delta: part.text,
            timestamp: Date.now()
          });
        }
        if (part.inlineData?.data && part.inlineData.mimeType) {
          const savedRel = await this.saveGeneratedImage(part.inlineData.mimeType, part.inlineData.data);
          const dataUrl = `data:${part.inlineData.mimeType};base64,${part.inlineData.data}`;
          this.ctx.emit({
            type: "message.delta",
            sessionId: this.sessionId,
            turnId,
            delta: `

![generated](${dataUrl})${savedRel ? `

\u5DF2\u4FDD\u5B58\u56FE\u7247\uFF1A\`${savedRel}\`` : ""}
`,
            timestamp: Date.now()
          });
        }
        if (part.functionCall?.name) {
          functionCalls.push({
            name: part.functionCall.name,
            args: part.functionCall.args ?? {}
          });
        }
      }
    };
    for await (const rawChunk of res.body) {
      buffer += decoder.decode(rawChunk, { stream: true });
      const lines = buffer.split(/\r?\n/);
      buffer = lines.pop() ?? "";
      for (const line of lines) {
        await processLine(line);
      }
    }
    buffer += decoder.decode();
    if (buffer.trim()) {
      for (const line of buffer.split(/\r?\n/)) {
        await processLine(line);
      }
    }
    return { modelParts, functionCalls };
  }
  async sendPrompt(prompt, context, images) {
    this.abortController?.abort();
    const controller = new AbortController();
    this.abortController = controller;
    const signal = this.ctx.probeSignal ? AbortSignal.any([controller.signal, this.ctx.probeSignal]) : controller.signal;
    const turnId = import_node_crypto7.default.randomUUID();
    this.ctx.emit({
      type: "turn.started",
      sessionId: this.sessionId,
      turnId,
      timestamp: Date.now()
    });
    try {
      const cfg = this.getConfig();
      if (!cfg.apiKey) {
        throw new Error(
          "No API key configured for Gemini API. Open Authorization or Settings to enter your Gemini API Key."
        );
      }
      const isAuthProbe = Boolean(this.ctx.probeSignal) || /^Authorization connectivity check\./i.test(prompt.trim());
      const userParts = [];
      if (context) {
        const contextLines = [
          `[Active Browser Tab Context]`,
          `Title: ${context.title}`,
          `URL: ${context.url}`
        ];
        if (context.selection) contextLines.push(`Selection:
${context.selection}`);
        if (context.textExcerpt) contextLines.push(`Page Excerpt:
${context.textExcerpt}`);
        userParts.push({ text: contextLines.join("\n") });
      }
      for (const img of images ?? []) {
        const parsed = parseDataUrlImage2(img.dataUrl);
        if (parsed) {
          userParts.push({ inlineData: parsed });
        }
      }
      userParts.push({ text: prompt });
      this.history.push({ role: "user", parts: userParts });
      const tools = isAuthProbe ? [] : buildFunctionDeclarations(this.ctx);
      const systemInstruction = isAuthProbe ? void 0 : [
        "You are Gemini integrated directly into Danmo.",
        this.ctx.cwd ? `The active local working directory is "${this.ctx.cwd}". Use workspace_list_files / workspace_read_file / workspace_write_file to read or create project files, and cite file paths in backticks.` : "",
        "Use gemini_generate_image whenever the user asks to generate, draw, or illustrate an image."
      ].filter(Boolean).join(" ");
      for (let round = 0; round < MAX_TOOL_ROUNDS; round += 1) {
        const { modelParts, functionCalls } = await this.streamTurnOnce(
          cfg,
          tools,
          systemInstruction,
          turnId,
          signal
        );
        if (modelParts.length > 0) {
          this.history.push({ role: "model", parts: modelParts });
        }
        if (functionCalls.length === 0) break;
        const responseParts = [];
        for (const call of functionCalls) {
          const toolCallId = import_node_crypto7.default.randomUUID();
          this.ctx.emit({
            type: "tool.call",
            sessionId: this.sessionId,
            turnId,
            toolCallId,
            toolName: call.name,
            args: call.args,
            timestamp: Date.now()
          });
          try {
            const output = await this.executeToolCall(cfg, call.name, call.args, turnId, signal);
            this.ctx.emit({
              type: "tool.result",
              sessionId: this.sessionId,
              turnId,
              toolCallId,
              toolName: call.name,
              ok: true,
              result: output,
              timestamp: Date.now()
            });
            responseParts.push({
              functionResponse: {
                name: call.name,
                response: output
              }
            });
          } catch (err) {
            const message = err instanceof Error ? err.message : String(err);
            this.ctx.emit({
              type: "tool.result",
              sessionId: this.sessionId,
              turnId,
              toolCallId,
              toolName: call.name,
              ok: false,
              result: { error: message },
              timestamp: Date.now()
            });
            responseParts.push({
              functionResponse: {
                name: call.name,
                response: { error: message }
              }
            });
          }
        }
        this.history.push({ role: "user", parts: responseParts });
      }
      this.ctx.emit({
        type: "message.done",
        sessionId: this.sessionId,
        turnId,
        finishReason: signal.aborted ? "aborted" : "stop",
        timestamp: Date.now()
      });
    } catch (err) {
      if (signal.aborted) {
        this.ctx.emit({
          type: "message.done",
          sessionId: this.sessionId,
          turnId,
          finishReason: "aborted",
          timestamp: Date.now()
        });
        return;
      }
      this.ctx.emit({
        type: "error",
        sessionId: this.sessionId,
        turnId,
        code: "GEMINI_API_ERROR",
        message: err instanceof Error ? err.message : String(err),
        timestamp: Date.now()
      });
      this.ctx.emit({
        type: "message.done",
        sessionId: this.sessionId,
        turnId,
        finishReason: "error",
        timestamp: Date.now()
      });
    }
  }
  async abort() {
    this.abortController?.abort();
  }
  async dispose() {
    this.abortController?.abort();
  }
};

// packages/gateway/src/adapters/pi-adapter.ts
var import_node_crypto8 = __toESM(require("node:crypto"), 1);
var import_node_fs9 = __toESM(require("node:fs"), 1);
var import_node_os11 = __toESM(require("node:os"), 1);
var import_node_path12 = __toESM(require("node:path"), 1);
var import_node_readline3 = __toESM(require("node:readline"), 1);
var PI_THINKING_LEVELS = [
  { value: "off", labelZh: "\u5173\u95ED", labelEn: "Off" },
  { value: "minimal", labelZh: "\u6781\u7B80", labelEn: "Minimal" },
  { value: "low", labelZh: "\u4F4E", labelEn: "Low" },
  { value: "medium", labelZh: "\u4E2D", labelEn: "Medium" },
  { value: "high", labelZh: "\u9AD8", labelEn: "High" },
  { value: "xhigh", labelZh: "\u8D85\u9AD8", labelEn: "XHigh" },
  { value: "max", labelZh: "\u6700\u5927", labelEn: "Max" }
];
function readPiSettings(env) {
  try {
    const agentDir = env.PI_CODING_AGENT_DIR || import_node_path12.default.join(import_node_os11.default.homedir(), ".pi", "agent");
    const settingsPath = import_node_path12.default.join(agentDir, "settings.json");
    if (!import_node_fs9.default.existsSync(settingsPath)) return {};
    return JSON.parse(import_node_fs9.default.readFileSync(settingsPath, "utf8"));
  } catch {
    return {};
  }
}
function splitProviderAndModel(spec) {
  const trimmed = spec.trim();
  const slashIdx = trimmed.indexOf("/");
  if (slashIdx <= 0) {
    return { modelId: trimmed };
  }
  return {
    provider: trimmed.slice(0, slashIdx),
    modelId: trimmed.slice(slashIdx + 1)
  };
}
function toPiImages(images) {
  if (!images || images.length === 0) return [];
  const out = [];
  for (const img of images) {
    if (!img?.dataUrl) continue;
    const match = /^data:([^;,]+);base64,(.+)$/s.exec(img.dataUrl);
    if (match) {
      out.push({
        type: "image",
        mimeType: match[1] || img.mimeType || "image/png",
        data: match[2].replace(/\s+/g, "")
      });
    } else if (img.mimeType) {
      out.push({
        type: "image",
        mimeType: img.mimeType,
        data: img.dataUrl.replace(/\s+/g, "")
      });
    }
  }
  return out;
}
var PiRpcAdapter = class {
  constructor(getOverride) {
    this.getOverride = getOverride;
  }
  getOverride;
  id = "pi";
  name = "Pi RPC";
  description = "Spawns `pi --mode rpc` over stdin/stdout JSONL with local MCP env injection.";
  command = "pi --mode rpc";
  resolveBinary() {
    const override = this.getOverride?.();
    return {
      executable: override?.executable?.trim() || "pi",
      env: override?.env ?? {}
    };
  }
  readUsage(ctx, provider) {
    return readProviderUsage(provider, { ...process.env, ...this.resolveBinary().env }, ctx.probeSignal, true);
  }
  async readModelCatalog(ctx) {
    const binary = this.resolveBinary();
    const env = { ...process.env, ...binary.env };
    const resolved = resolveExecutable(binary.executable, env);
    if (!resolved) throw new Error("Pi not found.");
    const { models } = await readCliModels("pi", resolved, env, ctx);
    const settings = readPiSettings(env);
    const selected = settings.defaultProvider && settings.defaultModel ? settings.defaultProvider + "/" + settings.defaultModel : settings.defaultModel;
    const preferred = models.find((m) => m.id === selected) ?? models.find((m) => !settings.defaultProvider && m.modelId === selected);
    return {
      models,
      defaultModel: preferred?.id ?? models[0]?.id,
      thinkingLevels: PI_THINKING_LEVELS,
      defaultThinkingLevel: settings.defaultThinkingLevel
    };
  }
  async getInfo(index) {
    const { executable, env } = this.resolveBinary();
    const resolvedPath = resolveExecutable(executable, { ...process.env, ...env }, index);
    const available = Boolean(resolvedPath);
    const settings = readPiSettings({ ...process.env, ...env });
    const defaultThinkingLevel = settings.defaultThinkingLevel && PI_THINKING_LEVELS.some((l) => l.value === settings.defaultThinkingLevel) ? settings.defaultThinkingLevel : "medium";
    return {
      id: this.id,
      name: this.name,
      description: this.description,
      command: this.command,
      available,
      statusNote: available ? "CLI detected in PATH" : "Install `pi` CLI to activate",
      protocol: "rpc",
      category: "open-source",
      executable,
      args: ["--mode", "rpc"],
      resolvedPath: resolvedPath ?? void 0,
      docsUrl: "https://github.com/earendil-works/pi",
      installHint: "npm i -g @earendil-works/pi-coding-agent",
      installRecipes: getInstallRecipesForAdapter(this.id, "npm i -g @earendil-works/pi-coding-agent"),
      sessionMcpSupported: true,
      models: [CLI_DEFAULT],
      defaultModel: CLI_DEFAULT.id,
      thinkingLevels: PI_THINKING_LEVELS,
      defaultThinkingLevel,
      allowCustomModel: true,
      usageProviders
    };
  }
  async createSession(ctx) {
    const { executable, env } = this.resolveBinary();
    const resolvedPath = resolveExecutable(executable, { ...process.env, ...env });
    if (!resolvedPath) {
      throw new Error(
        `\`${executable}\` CLI was not found in PATH. Install Pi or switch to the Local Demo adapter.`
      );
    }
    return new PiRpcSession(ctx, resolvedPath, env);
  }
};
var PiRpcSession = class {
  constructor(ctx, resolvedBinaryPath, extraEnv = {}) {
    this.ctx = ctx;
    this.sessionId = ctx.sessionId;
    const env = {
      ...process.env,
      ...extraEnv,
      DANMO_MCP_URL: ctx.mcpUrl,
      DANMO_MCP_TOKEN: ctx.token
    };
    const cwd = ctx.cwd || import_node_os11.default.homedir();
    const piArgs = ["--mode", "rpc"];
    if (ctx.nativeId) {
      if (!/^[\da-f]{8}-(?:[\da-f]{4}-){3}[\da-f]{12}$/i.test(ctx.nativeId)) throw new Error("Invalid Pi session.");
      this.nativeId = ctx.nativeId;
      piArgs.push("--session", ctx.nativeId);
    }
    if (ctx.probeSignal) piArgs.push("--no-session", "--no-tools", "--no-extensions");
    if (ctx.model && ctx.model !== CLI_DEFAULT.id) {
      const { provider, modelId } = splitProviderAndModel(ctx.model);
      if (provider) {
        piArgs.push("--provider", provider);
      }
      if (modelId) {
        piArgs.push("--model", modelId);
      }
    }
    if (ctx.thinkingLevel) {
      piArgs.push("--thinking", ctx.thinkingLevel);
    }
    log("info", "pi-rpc", "Spawning pi process", { sessionId: this.sessionId, args: piArgs });
    this.child = spawnResolved(resolvedBinaryPath, piArgs, { cwd, env });
    const rl = import_node_readline3.default.createInterface({ input: this.child.stdout });
    rl.on("line", (line) => this.handleStdoutLine(line));
    this.child.stderr.on("data", (chunk) => {
      const text = chunk.toString("utf8").trim();
      if (!text) return;
      if (!this.ctx.probeSignal) log("warn", "pi-rpc", text);
      this.stderrTail.push(text);
      if (this.stderrTail.length > 10) {
        this.stderrTail.shift();
      }
    });
    this.child.on("error", (err) => {
      this.alive = false;
      log("error", "pi-rpc", "Failed to spawn pi process", { error: err.message });
      if (!this.disposed && this.activeTurnId && !this.turnDoneEmitted) {
        this.emitErrorOnce(this.activeTurnId, "PI_SPAWN_ERROR", err.message);
        this.finishTurn("error");
      }
    });
    this.child.on("exit", (code, signal) => {
      this.alive = false;
      log("info", "pi-rpc", "Process exited", { sessionId: this.sessionId, code, signal });
      if (!this.disposed && this.activeTurnId && !this.turnDoneEmitted) {
        const stderrHint = this.stderrTail.join("\n").trim();
        if (code !== 0) {
          this.emitErrorOnce(
            this.activeTurnId,
            "PI_PROCESS_EXITED",
            stderrHint ? `Pi CLI exited with code ${String(code)}: ${stderrHint}` : `Pi CLI process exited unexpectedly (code ${String(code)}, signal ${String(signal)}).`
          );
        }
        this.finishTurn(code === 0 && !this.turnErrorEmitted ? "stop" : "error");
      }
    });
  }
  ctx;
  nativeId;
  adapterId = "pi";
  sessionId;
  child;
  activeTurnId = null;
  pendingCommands = /* @__PURE__ */ new Map();
  turnHasDelta = false;
  turnErrorEmitted = false;
  turnDoneEmitted = false;
  alive = true;
  disposed = false;
  stderrTail = [];
  isAlive() {
    return this.alive && !this.disposed && !this.child.killed && this.child.exitCode === null;
  }
  async configure(opts) {
    if (!this.isAlive()) throw new Error("Pi session closed.");
    if (opts.model) {
      const { provider, modelId } = splitProviderAndModel(opts.model);
      if (!provider || !modelId) throw new Error("Pi requires provider/model.");
      await this.command({ type: "set_model", provider, modelId });
    }
    if (opts.thinkingLevel) await this.command({ type: "set_thinking_level", level: opts.thinkingLevel });
  }
  async sendPrompt(prompt, context, images) {
    if (!this.isAlive()) {
      throw new Error("Pi RPC process is no longer running.");
    }
    const turnId = import_node_crypto8.default.randomUUID();
    this.activeTurnId = turnId;
    this.turnHasDelta = false;
    this.turnErrorEmitted = false;
    this.turnDoneEmitted = false;
    this.ctx.emit({
      type: "turn.started",
      sessionId: this.sessionId,
      turnId,
      timestamp: Date.now()
    });
    const piImages = toPiImages(images);
    const effectivePrompt = prompt.trim() || (piImages.length > 0 ? "Please inspect the attached image(s)." : "");
    const composedPrompt = context ? `[Browser Context]
Title: ${context.title}
URL: ${context.url}
${context.selection ? `Selection: ${context.selection}
` : ""}${context.textExcerpt ? `Excerpt:
${context.textExcerpt.slice(0, 3e3)}
` : ""}
[User Request]
${effectivePrompt}` : effectivePrompt;
    const payload = {
      id: turnId,
      type: "prompt",
      message: composedPrompt
    };
    if (piImages.length > 0) {
      payload.images = piImages;
    }
    if (!this.nativeId && !this.ctx.probeSignal) {
      this.child.stdin.write(JSON.stringify({ type: "get_state", id: "danmo-history" }) + "\n");
    }
    const frame = JSON.stringify(payload);
    this.child.stdin.write(`${frame}
`, (err) => {
      if (err && this.activeTurnId === turnId) {
        this.alive = false;
        this.emitErrorOnce(turnId, "PI_STDIN_ERROR", err.message);
        this.finishTurn("error");
      }
    });
  }
  async steer(turnId, prompt) {
    if (!turnId || this.activeTurnId !== turnId || !this.isAlive()) throw new Error("Pi turn is no longer active.");
    await this.command({ type: "steer", message: prompt });
  }
  async command(payload) {
    const id = "command-" + import_node_crypto8.default.randomUUID();
    await new Promise((resolve, reject) => {
      const finish = (error2) => {
        if (!this.pendingCommands.delete(id)) return;
        clearTimeout(timer);
        if (error2) reject(new Error(error2));
        else resolve();
      };
      const timer = setTimeout(() => finish("Pi did not acknowledge " + payload.type), 5500);
      this.pendingCommands.set(id, finish);
      this.child.stdin.write(JSON.stringify({ id, ...payload }) + "\n", (err) => {
        if (err) finish(err.message);
      });
    });
  }
  async abort() {
    if (!this.isAlive()) return;
    try {
      this.child.stdin.write(`${JSON.stringify({ type: "abort" })}
`);
    } catch {
    }
    if (this.activeTurnId && !this.turnDoneEmitted) {
      this.finishTurn("aborted");
    }
  }
  async dispose() {
    for (const finish of this.pendingCommands.values()) finish("Pi session closed.");
    this.disposed = true;
    this.alive = false;
    try {
      this.child.kill();
    } catch {
    }
  }
  emitErrorOnce(turnId, code, message) {
    if (this.turnErrorEmitted) return;
    this.turnErrorEmitted = true;
    this.ctx.emit({
      type: "error",
      sessionId: this.sessionId,
      turnId,
      code,
      message,
      timestamp: Date.now()
    });
  }
  finishTurn(reason) {
    if (!this.activeTurnId || this.turnDoneEmitted) return;
    const turnId = this.activeTurnId;
    this.turnDoneEmitted = true;
    this.activeTurnId = null;
    this.ctx.emit({
      type: "message.done",
      sessionId: this.sessionId,
      turnId,
      finishReason: reason,
      timestamp: Date.now()
    });
  }
  handleAssistantMessageSnapshot(turnId, message) {
    if (!message || message.role !== "assistant") return;
    const stopReason = typeof message.stopReason === "string" ? message.stopReason : "";
    const errorMessage = typeof message.errorMessage === "string" && message.errorMessage.trim() ? message.errorMessage.trim() : "";
    if (stopReason === "error" || errorMessage) {
      const provider = typeof message.provider === "string" ? message.provider : "";
      const model = typeof message.model === "string" ? message.model : "";
      const prefix = provider || model ? `[${[provider, model].filter(Boolean).join("/")}] ` : "";
      this.emitErrorOnce(
        turnId,
        "PI_MODEL_ERROR",
        `${prefix}${errorMessage || "Pi model returned stopReason=error"}`
      );
      return;
    }
    if (!this.turnHasDelta && Array.isArray(message.content)) {
      for (const block of message.content) {
        if (!block || typeof block !== "object") continue;
        const entry = block;
        if (entry.type === "text" && typeof entry.text === "string" && entry.text) {
          this.turnHasDelta = true;
          this.ctx.emit({
            type: "message.delta",
            sessionId: this.sessionId,
            turnId,
            delta: entry.text,
            timestamp: Date.now()
          });
        } else if (entry.type === "thinking" && typeof entry.thinking === "string" && entry.thinking) {
          this.ctx.emit({
            type: "thinking.delta",
            sessionId: this.sessionId,
            turnId,
            delta: entry.thinking,
            timestamp: Date.now()
          });
        }
      }
    }
  }
  handleStdoutLine(line) {
    const trimmed = line.trim();
    if (!trimmed) return;
    const turnId = this.activeTurnId;
    let raw;
    try {
      raw = JSON.parse(trimmed);
    } catch {
      if (turnId) {
        this.turnHasDelta = true;
        this.ctx.emit({
          type: "message.delta",
          sessionId: this.sessionId,
          turnId,
          delta: `${trimmed}
`,
          timestamp: Date.now()
        });
      }
      return;
    }
    const eventType = String(raw.type ?? "");
    if (eventType === "response" && typeof raw.id === "string" && raw.id.startsWith("command-")) {
      this.pendingCommands.get(raw.id)?.(raw.success === true ? void 0 : String(raw.error || "Pi rejected command."));
      return;
    }
    if (raw.id === "danmo-history" && raw.command === "get_state") {
      const id = raw.data?.sessionId;
      if (id) {
        this.nativeId = id;
        this.ctx.emit({ type: "session.native", sessionId: this.sessionId, nativeId: id, timestamp: Date.now() });
      }
      return;
    }
    if (eventType === "extension_ui_request") {
      const method = String(raw.method ?? "");
      const reqId = raw.id;
      if (reqId && method !== "notify" && method !== "setStatus" && method !== "setWidget") {
        try {
          this.child.stdin.write(
            `${JSON.stringify({ type: "extension_ui_response", id: reqId, cancelled: true })}
`
          );
        } catch {
        }
      }
      return;
    }
    if (!turnId) return;
    if (eventType === "message_update") {
      const assistantEvent = raw.assistantMessageEvent;
      const subType = String(assistantEvent?.type ?? "");
      const delta = typeof assistantEvent?.delta === "string" ? assistantEvent.delta : "";
      if (subType === "text_delta" && delta) {
        this.turnHasDelta = true;
        this.ctx.emit({
          type: "message.delta",
          sessionId: this.sessionId,
          turnId,
          delta,
          timestamp: Date.now()
        });
      } else if (subType === "thinking_delta" && delta) {
        this.ctx.emit({
          type: "thinking.delta",
          sessionId: this.sessionId,
          turnId,
          delta,
          timestamp: Date.now()
        });
      } else if (subType === "error") {
        const errObj = assistantEvent?.error;
        const msg = typeof errObj?.errorMessage === "string" ? errObj.errorMessage : typeof assistantEvent?.errorMessage === "string" ? assistantEvent.errorMessage : "Pi stream error";
        this.emitErrorOnce(turnId, "PI_STREAM_ERROR", msg);
      }
      return;
    }
    if (eventType === "message_end" || eventType === "turn_end") {
      this.handleAssistantMessageSnapshot(
        turnId,
        raw.message
      );
      return;
    }
    if (eventType === "tool_execution_start") {
      this.ctx.emit({
        type: "tool.call",
        sessionId: this.sessionId,
        turnId,
        toolCallId: String(raw.toolCallId ?? import_node_crypto8.default.randomUUID()),
        toolName: String(raw.toolName ?? "unknown_tool"),
        args: raw.args ?? {},
        timestamp: Date.now()
      });
      return;
    }
    if (eventType === "tool_execution_end") {
      this.ctx.emit({
        type: "tool.result",
        sessionId: this.sessionId,
        turnId,
        toolCallId: String(raw.toolCallId ?? ""),
        toolName: String(raw.toolName ?? "unknown_tool"),
        ok: !raw.isError,
        result: raw.result ?? null,
        timestamp: Date.now()
      });
      return;
    }
    if (eventType === "agent_end" || eventType === "agent_settled") {
      if (eventType === "agent_end" && raw.willRetry === true) return;
      if (Array.isArray(raw.messages)) {
        for (let i = raw.messages.length - 1; i >= 0; i -= 1) {
          const item = raw.messages[i];
          if (item?.role === "assistant") {
            this.handleAssistantMessageSnapshot(turnId, item);
            break;
          }
        }
      }
      if (eventType === "agent_end" && typeof raw.willRetry === "boolean") return;
      this.finishTurn(raw.aborted === true ? "aborted" : this.turnErrorEmitted ? "error" : "stop");
      return;
    }
    if (eventType === "response" && raw.success === false) {
      this.emitErrorOnce(
        turnId,
        "PI_RPC_ERROR",
        String(raw.error ?? "Pi RPC command rejected")
      );
      this.finishTurn("error");
    }
  }
};

// packages/gateway/src/adapters/registry.ts
var AdapterRegistry = class {
  updates = new CliUpdates();
  adapters = /* @__PURE__ */ new Map();
  builtinIds = /* @__PURE__ */ new Set();
  store;
  constructor(configStorePath) {
    this.store = new AgentConfigStore(configStorePath);
    this.registerBuiltin(new DemoAgentAdapter());
    this.registerBuiltin(new GeminiApiAdapter(() => this.store.getOverride("gemini-api")));
    this.registerBuiltin(new PiRpcAdapter(() => this.store.getOverride("pi")));
    for (const scaffold of createExternalCliScaffolds((id) => this.store.getOverride(id))) {
      this.registerBuiltin(scaffold);
    }
    for (const preset of BUILTIN_ACP_PRESETS) {
      this.registerBuiltin(
        new AcpAgentAdapter(preset, () => this.store.getOverride(preset.id))
      );
    }
    for (const custom of this.store.getCustomAgents()) {
      this.registerCustomAdapter(custom);
    }
  }
  registerBuiltin(adapter) {
    this.builtinIds.add(adapter.id);
    this.adapters.set(adapter.id, adapter);
  }
  registerCustomAdapter(config2) {
    const adapter = new AcpAgentAdapter(
      {
        id: config2.id,
        name: config2.name,
        description: config2.description || `Custom ACP agent (${config2.executable})`,
        category: "custom",
        executable: config2.executable,
        args: config2.args,
        env: config2.env,
        docsUrl: config2.docsUrl,
        sessionMcpSupported: config2.sessionMcpSupported ?? true,
        isCustom: true
      },
      () => this.store.getOverride(config2.id)
    );
    this.adapters.set(adapter.id, adapter);
  }
  register(adapter) {
    this.adapters.set(adapter.id, adapter);
  }
  get(id) {
    return this.adapters.get(id);
  }
  saveCustomAgent(agent) {
    const normalizedId = String(agent.id ?? "").trim().toLowerCase();
    if (this.builtinIds.has(normalizedId)) {
      throw new Error(
        `Adapter ID "${normalizedId}" belongs to a built-in preset. Use an executable override instead.`
      );
    }
    const saved = this.store.saveCustomAgent(agent);
    this.registerCustomAdapter(saved);
    return saved;
  }
  removeCustomAgent(adapterId) {
    if (this.builtinIds.has(adapterId)) {
      throw new Error(`Cannot remove built-in adapter "${adapterId}".`);
    }
    const removed = this.store.removeCustomAgent(adapterId);
    if (removed) {
      this.adapters.delete(adapterId);
    }
    return removed;
  }
  setAdapterOverride(adapterId, override) {
    if (!this.adapters.has(adapterId)) {
      throw new Error(`Unknown adapter "${adapterId}".`);
    }
    this.store.setOverride(adapterId, override);
    this.updates.invalidate(adapterId);
  }
  async listInfo() {
    const entries = Array.from(this.adapters.values());
    const index = /* @__PURE__ */ new Map();
    const infos = await Promise.all(entries.map((adapter) => adapter.getInfo(index)));
    return infos.map((info) => this.updates.decorate(info));
  }
  async checkUpdates(current) {
    const infos = current ?? await this.listInfo();
    return this.updates.check(infos.filter((info) => {
      const override = this.store.getOverride(info.id)?.executable;
      return this.builtinIds.has(info.id) && (!override || import_node_path13.default.dirname(override) === getManagedToolsBinDir());
    }));
  }
};

// packages/gateway/src/agent-deploy-manager.ts
var import_node_child_process4 = require("node:child_process");
var import_node_crypto9 = __toESM(require("node:crypto"), 1);
var import_node_fs10 = __toESM(require("node:fs"), 1);
var import_node_os12 = __toESM(require("node:os"), 1);
var import_node_path14 = __toESM(require("node:path"), 1);
var MAX_LOGS_PER_JOB = 220;
var MAX_JOBS_RETAINED = 40;
var LOG_FLUSH_INTERVAL_MS = 180;
var ANSI_ESCAPE_RE = /\x1B(?:[@-Z\\-_]|\[[0-?]*[ -/]*[@-~])/g;
function cleanLine(raw) {
  return raw.replace(ANSI_ESCAPE_RE, "").replace(/\r/g, "").trimEnd();
}
function createInitialStages(mode) {
  if (mode === "test-only") {
    return [
      { id: "prepare", status: "pending" },
      { id: "download", status: "skipped" },
      { id: "install", status: "skipped" },
      { id: "test", status: "pending" }
    ];
  }
  return [
    { id: "prepare", status: "pending" },
    { id: "download", status: "pending" },
    { id: "install", status: "pending" },
    { id: "test", status: "pending" }
  ];
}
function cloneJob(job) {
  return {
    ...job,
    stages: job.stages.map((s) => ({ ...s })),
    logs: job.logs.map((l) => ({ ...l }))
  };
}
var AgentDeployManager = class {
  constructor(registry2, callbacks) {
    this.registry = registry2;
    this.callbacks = callbacks;
  }
  registry;
  callbacks;
  jobsByAdapter = /* @__PURE__ */ new Map();
  jobsById = /* @__PURE__ */ new Map();
  executions = /* @__PURE__ */ new Map();
  flushTimers = /* @__PURE__ */ new Map();
  listJobs() {
    return Array.from(this.jobsByAdapter.values()).sort((a, b) => b.updatedAt - a.updatedAt).map(cloneJob);
  }
  hasActiveJobs() {
    for (const job of this.jobsByAdapter.values()) {
      if (job.status === "running") return true;
    }
    return false;
  }
  async startDeploy(options) {
    const adapter = this.registry.get(options.adapterId);
    if (!adapter) {
      throw new Error(`Unknown adapter: ${options.adapterId}`);
    }
    const existing = this.jobsByAdapter.get(options.adapterId);
    if (existing && existing.status === "running") {
      return cloneJob(existing);
    }
    const mode = options.mode === "test-only" ? "test-only" : "deploy";
    const now = Date.now();
    const jobId = import_node_crypto9.default.randomUUID();
    const job = {
      jobId,
      adapterId: adapter.id,
      adapterName: adapter.name,
      status: "running",
      mode,
      recipeId: options.recipeId,
      command: options.customCommand?.trim() || void 0,
      stages: createInitialStages(mode),
      logs: [],
      startedAt: now,
      updatedAt: now
    };
    this.jobsByAdapter.set(adapter.id, job);
    this.jobsById.set(jobId, job);
    this.pruneOldJobs();
    const execCtx = {
      jobId,
      adapterId: adapter.id,
      cancelled: false
    };
    this.executions.set(jobId, execCtx);
    this.emitImmediate(job, options.requestId);
    void this.runPipeline(job, execCtx, options);
    return cloneJob(job);
  }
  cancelDeploy(target) {
    const job = (target.jobId ? this.jobsById.get(target.jobId) : void 0) ?? (target.adapterId ? this.jobsByAdapter.get(target.adapterId) : void 0);
    if (!job || job.status !== "running") {
      return job ? cloneJob(job) : null;
    }
    const execCtx = this.executions.get(job.jobId);
    if (execCtx) {
      execCtx.cancelled = true;
      try {
        execCtx.abortController?.abort();
      } catch {
      }
      if (execCtx.child) {
        killProcessTree(execCtx.child);
        execCtx.child = void 0;
      }
    }
    const now = Date.now();
    for (const stage of job.stages) {
      if (stage.status === "running") {
        stage.status = "error";
        stage.detail = "Cancelled by user";
        stage.endedAt = now;
      }
    }
    this.appendLog(job, this.currentStageId(job), "info", "Deployment cancelled by user.");
    job.status = "cancelled";
    job.error = "Deployment cancelled by user.";
    job.endedAt = now;
    job.updatedAt = now;
    this.emitImmediate(job, target.requestId);
    return cloneJob(job);
  }
  shutdownAll() {
    for (const job of this.jobsByAdapter.values()) {
      if (job.status === "running") {
        this.cancelDeploy({ jobId: job.jobId });
      }
    }
    for (const timer of this.flushTimers.values()) {
      clearTimeout(timer);
    }
    this.flushTimers.clear();
  }
  pruneOldJobs() {
    if (this.jobsById.size <= MAX_JOBS_RETAINED) return;
    const sorted = Array.from(this.jobsById.values()).sort((a, b) => a.updatedAt - b.updatedAt);
    for (const item of sorted) {
      if (this.jobsById.size <= MAX_JOBS_RETAINED) break;
      if (item.status === "running") continue;
      this.jobsById.delete(item.jobId);
      if (this.jobsByAdapter.get(item.adapterId)?.jobId === item.jobId) {
        this.jobsByAdapter.delete(item.adapterId);
      }
    }
  }
  currentStageId(job) {
    const running = job.stages.find((s) => s.status === "running");
    if (running) return running.id;
    const lastNonPending = [...job.stages].reverse().find((s) => s.status !== "pending");
    return lastNonPending?.id ?? "prepare";
  }
  setStage(job, stageId, status, detail, progress) {
    const stage = job.stages.find((s) => s.id === stageId);
    if (!stage) return;
    const now = Date.now();
    if (status === "running" && !stage.startedAt) {
      stage.startedAt = now;
    }
    if (status === "done" || status === "error" || status === "skipped") {
      if (!stage.startedAt) stage.startedAt = now;
      stage.endedAt = now;
    }
    stage.status = status;
    if (detail !== void 0) stage.detail = detail;
    if (progress !== void 0) stage.progress = progress;
    job.updatedAt = now;
    this.emitImmediate(job);
  }
  appendLog(job, stage, stream, text) {
    const lines = text.split("\n");
    let added = false;
    for (const raw of lines) {
      const cleaned = cleanLine(raw);
      if (!cleaned) continue;
      job.logs.push({
        ts: Date.now(),
        stage,
        stream,
        text: cleaned.slice(0, 600)
      });
      if (job.logs.length > MAX_LOGS_PER_JOB) {
        job.logs.shift();
      }
      added = true;
    }
    if (added) {
      job.updatedAt = Date.now();
      this.scheduleFlush(job);
    }
  }
  emitImmediate(job, requestId) {
    const existingTimer = this.flushTimers.get(job.jobId);
    if (existingTimer) {
      clearTimeout(existingTimer);
      this.flushTimers.delete(job.jobId);
    }
    this.callbacks.touchActivity();
    this.callbacks.onJobUpdate(cloneJob(job), requestId);
  }
  scheduleFlush(job) {
    if (this.flushTimers.has(job.jobId)) return;
    const timer = setTimeout(() => {
      this.flushTimers.delete(job.jobId);
      this.callbacks.touchActivity();
      this.callbacks.onJobUpdate(cloneJob(job));
    }, LOG_FLUSH_INTERVAL_MS);
    this.flushTimers.set(job.jobId, timer);
  }
  failJob(job, stageId, message) {
    if (job.status === "cancelled") return;
    const now = Date.now();
    this.appendLog(job, stageId, "error", message);
    this.setStage(job, stageId, "error", message);
    job.status = "failed";
    job.error = message;
    job.endedAt = now;
    job.updatedAt = now;
    this.emitImmediate(job);
  }
  async runPipeline(job, execCtx, options) {
    try {
      this.setStage(job, "prepare", "running", `Checking ${process.platform} environment...`);
      this.appendLog(
        job,
        "prepare",
        "info",
        `Host platform: ${process.platform} (${process.arch}), Node ${process.version}`
      );
      if (options.executableOverride !== void 0) {
        const trimmedPath = options.executableOverride.trim();
        this.registry.setAdapterOverride(
          job.adapterId,
          trimmedPath ? { executable: trimmedPath } : null
        );
        this.appendLog(
          job,
          "prepare",
          "info",
          trimmedPath ? `Configured custom executable path: ${trimmedPath}` : "Cleared custom executable path override."
        );
      }
      const adapter = this.registry.get(job.adapterId);
      if (!adapter) {
        this.failJob(job, "prepare", `Adapter "${job.adapterId}" is no longer registered.`);
        return;
      }
      const initialInfo = await adapter.getInfo();
      if (execCtx.cancelled) return;
      if (job.mode === "test-only") {
        this.setStage(job, "prepare", "done", "Environment checked (test-only mode)");
        await this.runTestStage(job, execCtx, adapter);
        return;
      }
      const customCommand = options.customCommand?.trim() || "";
      const recipes = initialInfo.installRecipes ?? [];
      const selectedRecipe = options.recipeId ? recipes.find((r) => r.id === options.recipeId) : recipes.find((r) => r.autoInstallable) ?? recipes[0];
      if (!customCommand && (!selectedRecipe || !selectedRecipe.autoInstallable)) {
        this.failJob(
          job,
          "prepare",
          selectedRecipe?.noteEn || "No automatic install recipe is available for this agent on this platform. Enter a custom install command or specify an executable path."
        );
        return;
      }
      job.recipeId = customCommand ? "custom" : selectedRecipe?.id;
      job.command = customCommand || selectedRecipe?.command;
      let useManagedNpmPrefix = false;
      let expectedCodex;
      if (!customCommand && selectedRecipe?.kind === "npm") {
        const npmBin = resolveExecutable("npm");
        if (!npmBin) {
          this.failJob(
            job,
            "prepare",
            "npm was not found in PATH on the target host. Install Node.js / npm first or provide a custom install command."
          );
          return;
        }
        this.appendLog(job, "prepare", "info", `Found npm: ${npmBin}`);
        const prefixCheck = await this.checkNpmGlobalWritable(npmBin, execCtx);
        if (execCtx.cancelled) return;
        if (!prefixCheck.writable) {
          useManagedNpmPrefix = true;
          const managedPrefix = getManagedToolsPrefix();
          import_node_fs10.default.mkdirSync(managedPrefix, { recursive: true });
          this.appendLog(
            job,
            "prepare",
            "info",
            `Global npm prefix (${prefixCheck.prefix ?? "default"}) is not writable; using user prefix ${managedPrefix}`
          );
        } else {
          this.appendLog(
            job,
            "prepare",
            "info",
            `Using global npm prefix: ${prefixCheck.prefix ?? "default"}`
          );
        }
      } else if (!customCommand && selectedRecipe?.kind === "script") {
        if (process.platform === "win32") {
          const ps = resolveExecutable("powershell.exe") || resolveExecutable("pwsh");
          if (!ps) {
            this.failJob(job, "prepare", "PowerShell was not found on this Windows host.");
            return;
          }
          this.appendLog(job, "prepare", "info", `Found PowerShell: ${ps}`);
        } else {
          const shellBin = resolveExecutable("bash") || resolveExecutable("sh");
          if (!shellBin) {
            this.failJob(job, "prepare", "Neither bash nor sh was found on this host.");
            return;
          }
          this.appendLog(job, "prepare", "info", `Found shell: ${shellBin}`);
        }
      } else if (!customCommand && selectedRecipe?.kind === "uv") {
        const uvBin = resolveExecutable("uv");
        if (!uvBin) {
          this.failJob(
            job,
            "prepare",
            "`uv` was not found in PATH. Install uv (https://docs.astral.sh/uv/) or try the pip method."
          );
          return;
        }
        this.appendLog(job, "prepare", "info", `Found uv: ${uvBin}`);
      } else if (!customCommand && selectedRecipe?.kind === "pip") {
        const pipBin = resolveExecutable("pip3") || resolveExecutable("pip");
        if (!pipBin) {
          this.failJob(
            job,
            "prepare",
            "`pip` / `pip3` was not found in PATH. Install Python pip or use a custom command."
          );
          return;
        }
        this.appendLog(job, "prepare", "info", `Found pip: ${pipBin}`);
      } else if (customCommand) {
        this.appendLog(job, "prepare", "info", `Using custom install command: ${customCommand}`);
      }
      this.setStage(job, "prepare", "done", `Ready (${job.recipeId ?? "deploy"})`);
      if (execCtx.cancelled) return;
      if (!customCommand && selectedRecipe?.kind === "npm" && selectedRecipe.packageName) {
        const pkg = selectedRecipe.packageName;
        const npmBin = resolveExecutable("npm");
        this.setStage(job, "download", "running", `Fetching ${pkg} from npm registry...`, 20);
        this.appendLog(job, "download", "info", `$ npm view ${pkg} version`);
        const viewRes = await this.runCommand(
          npmBin,
          ["view", pkg, "version"],
          { stage: "download", timeoutMs: 45e3 },
          job,
          execCtx
        );
        if (execCtx.cancelled) return;
        let resolvedVersion = "";
        if (viewRes.code === 0) {
          resolvedVersion = viewRes.stdout.trim().split(/\r?\n/).pop()?.trim() || "";
          if (resolvedVersion) {
            this.setStage(
              job,
              "download",
              "running",
              `Downloading ${pkg}@${resolvedVersion}...`,
              55
            );
          }
        } else {
          this.failJob(
            job,
            "download",
            `Failed to reach npm package "${pkg}" (exit ${viewRes.code ?? "?"}): ${this.extractFailureSummary(viewRes.stderr, viewRes.stdout)}`
          );
          return;
        }
        if (job.adapterId === "codex") {
          const advertised = this.registry.updates.decorate(initialInfo).cliUpdate?.latest;
          if (!/^\d+\.\d+\.\d+$/.test(resolvedVersion) || advertised && isNewer(resolvedVersion, advertised)) {
            this.failJob(job, "download", `npm returned ${resolvedVersion || "no version"} for Codex, expected ${advertised || "a stable version"}. Check the npm registry or mirror.`);
            return;
          }
          expectedCodex = resolvedVersion;
        }
        const installSpec = expectedCodex ? `${pkg}@${expectedCodex}` : pkg;
        this.appendLog(job, "download", "info", `$ npm cache add ${installSpec}`);
        const cacheRes = await this.runCommand(
          npmBin,
          ["cache", "add", installSpec],
          { stage: "download", timeoutMs: 12e4 },
          job,
          execCtx
        );
        if (execCtx.cancelled) return;
        if (cacheRes.code !== 0) {
          this.appendLog(
            job,
            "download",
            "info",
            "npm cache pre-fetch returned non-zero; proceeding directly with npm install."
          );
        }
        this.setStage(
          job,
          "download",
          "done",
          resolvedVersion ? `Fetched ${pkg}@${resolvedVersion}` : `Fetched ${pkg}`,
          100
        );
        if (execCtx.cancelled) return;
        const installArgs = ["install", "-g", "--no-audit", "--no-fund"];
        if (useManagedNpmPrefix) {
          installArgs.push("--prefix", getManagedToolsPrefix());
        }
        installArgs.push(installSpec);
        this.setStage(job, "install", "running", `Installing ${pkg}...`, 35);
        this.appendLog(job, "install", "info", `$ npm ${installArgs.join(" ")}`);
        const installRes = await this.runCommand(
          npmBin,
          installArgs,
          { stage: "install", timeoutMs: 3e5 },
          job,
          execCtx
        );
        if (execCtx.cancelled) return;
        if (installRes.code !== 0) {
          this.failJob(
            job,
            "install",
            `npm install failed (exit ${installRes.code ?? "?"}): ${this.extractFailureSummary(installRes.stderr, installRes.stdout)}`
          );
          return;
        }
        this.setStage(job, "install", "done", `Installed ${pkg}`, 100);
      } else if (!customCommand && selectedRecipe?.kind === "script" && selectedRecipe.scriptUrl) {
        const scriptUrl = selectedRecipe.scriptUrl;
        this.setStage(job, "download", "running", `Downloading installer from ${scriptUrl}...`, 25);
        this.appendLog(job, "download", "info", `GET ${scriptUrl}`);
        const ac = new AbortController();
        execCtx.abortController = ac;
        const timeoutTimer = setTimeout(() => ac.abort(), 45e3);
        let scriptText;
        try {
          const res = await fetch(scriptUrl, {
            signal: ac.signal,
            redirect: "follow",
            headers: { "User-Agent": `danmo-deployer/${DANMO_VERSION}` }
          });
          if (!res.ok) {
            throw new Error(`HTTP ${res.status} ${res.statusText}`);
          }
          scriptText = await res.text();
        } catch (err) {
          clearTimeout(timeoutTimer);
          execCtx.abortController = void 0;
          if (execCtx.cancelled) return;
          this.failJob(
            job,
            "download",
            `Failed to download installer script: ${err instanceof Error ? err.message : String(err)}`
          );
          return;
        } finally {
          clearTimeout(timeoutTimer);
          execCtx.abortController = void 0;
        }
        if (execCtx.cancelled) return;
        const ext = process.platform === "win32" ? ".ps1" : ".sh";
        const tempScript = import_node_path14.default.join(import_node_os12.default.tmpdir(), `danmo-install-${job.jobId.slice(0, 8)}${ext}`);
        import_node_fs10.default.writeFileSync(tempScript, scriptText, { encoding: "utf8", mode: 448 });
        const kb = (Buffer.byteLength(scriptText, "utf8") / 1024).toFixed(1);
        this.appendLog(job, "download", "info", `Downloaded ${kb} KB to ${tempScript}`);
        this.setStage(job, "download", "done", `Downloaded installer (${kb} KB)`, 100);
        this.setStage(job, "install", "running", "Running official installer script...", 35);
        try {
          const runner = process.platform === "win32" ? resolveExecutable("powershell.exe") || resolveExecutable("pwsh") || "powershell.exe" : resolveExecutable("bash") || resolveExecutable("sh") || "sh";
          const runnerArgs = process.platform === "win32" ? ["-NoProfile", "-ExecutionPolicy", "Bypass", "-File", tempScript] : [tempScript];
          const extraEnv = {
            CONFIGURE: "false",
            NONINTERACTIVE: "1",
            CI: "true"
          };
          this.appendLog(job, "install", "info", `$ ${import_node_path14.default.basename(runner)} ${tempScript}`);
          const runRes = await this.runCommand(
            runner,
            runnerArgs,
            { stage: "install", timeoutMs: 3e5, extraEnv },
            job,
            execCtx
          );
          if (execCtx.cancelled) return;
          if (runRes.code !== 0) {
            this.failJob(
              job,
              "install",
              `Installer script exited with code ${runRes.code ?? "?"}: ${this.extractFailureSummary(runRes.stderr, runRes.stdout)}`
            );
            return;
          }
          this.setStage(job, "install", "done", "Installer script completed", 100);
        } finally {
          try {
            import_node_fs10.default.unlinkSync(tempScript);
          } catch {
          }
        }
      } else {
        const shellCmd = customCommand || selectedRecipe?.command || "";
        this.setStage(job, "download", "running", "Downloading & preparing package...", 25);
        this.appendLog(job, "download", "info", `$ ${shellCmd}`);
        let movedToInstall = false;
        const onOutputLine = (line) => {
          if (!movedToInstall && /\b(installing|installed|unpacking|building|linking|setting up|added \d+|successfully installed|prepared \d+)\b/i.test(
            line
          )) {
            movedToInstall = true;
            this.setStage(job, "download", "done", "Package downloaded", 100);
            this.setStage(job, "install", "running", "Installing package...", 60);
          }
        };
        const runRes = await this.runShellCommand(
          shellCmd,
          {
            stageGetter: () => movedToInstall ? "install" : "download",
            timeoutMs: 3e5,
            onLine: onOutputLine
          },
          job,
          execCtx
        );
        if (execCtx.cancelled) return;
        if (runRes.code !== 0) {
          const failedStage = movedToInstall ? "install" : "download";
          this.failJob(
            job,
            failedStage,
            `Install command exited with code ${runRes.code ?? "?"}: ${this.extractFailureSummary(runRes.stderr, runRes.stdout)}`
          );
          return;
        }
        if (!movedToInstall) {
          this.setStage(job, "download", "done", "Package fetched", 100);
        }
        this.setStage(job, "install", "done", "Installation completed", 100);
      }
      if (execCtx.cancelled) return;
      adapter.resetExecutableCache?.();
      if (!expectedCodex) await this.callbacks.onAdaptersChanged(job.adapterId);
      await this.runTestStage(job, execCtx, adapter, expectedCodex);
      if (expectedCodex && job.status === "failed") await this.callbacks.onAdaptersChanged(job.adapterId);
    } catch (err) {
      if (execCtx.cancelled) return;
      const msg = err instanceof Error ? err.message : String(err);
      log("warn", "agent-deploy", `Deploy pipeline error for ${job.adapterId}`, { error: msg });
      this.failJob(job, this.currentStageId(job), msg);
    } finally {
      this.executions.delete(job.jobId);
    }
  }
  async runTestStage(job, execCtx, adapter, expectedCodex) {
    this.setStage(job, "test", "running", "Locating installed executable...", 20);
    let info = await adapter.getInfo();
    if (execCtx.cancelled) return;
    if ((!info.available || !info.resolvedPath) && info.executable) {
      const managedBin = getManagedToolsBinDir();
      const candidate = resolveExecutable(info.executable, withAugmentedPath(process.env, [managedBin]));
      if (candidate) {
        this.registry.setAdapterOverride(job.adapterId, { executable: candidate });
        info = await adapter.getInfo();
      }
    }
    if (!info.available || !info.resolvedPath) {
      this.failJob(
        job,
        "test",
        `Executable "${info.executable || job.adapterId}" was still not detected in PATH or user bin folders. Specify its full path and click Test.`
      );
      return;
    }
    const resolvedPath = info.resolvedPath;
    job.resolvedPath = resolvedPath;
    this.appendLog(job, "test", "info", `Detected binary: ${resolvedPath}`);
    this.setStage(job, "test", "running", "Verifying executable (--version)...", 50);
    const versionProbe = await this.probeVersion(resolvedPath, job, execCtx, !!expectedCodex);
    if (execCtx.cancelled) return;
    if (versionProbe.output) {
      job.versionOutput = versionProbe.output;
      this.appendLog(job, "test", "info", `Version check: ${versionProbe.output}`);
    }
    if (expectedCodex) {
      const current = versionProbe.ok && parseVersion(versionProbe.output ?? "");
      if (!current || isNewer(current, expectedCodex)) {
        this.failJob(job, "test", `Codex ${expectedCodex} was requested, but ${resolvedPath} reports ${current || "an unknown version"}. Check PATH or the configured executable.`);
        return;
      }
    }
    let testSummary = versionProbe.ok ? `CLI verified (${versionProbe.output || import_node_path14.default.basename(resolvedPath)})` : "";
    let warning;
    if (info.protocol === "acp") {
      this.setStage(job, "test", "running", "Testing ACP protocol handshake (initialize)...", 80);
      const acpProbe = await this.probeAcpInitialize(
        resolvedPath,
        info.args ?? [],
        job,
        execCtx
      );
      if (execCtx.cancelled) return;
      if (acpProbe.ok) {
        testSummary = acpProbe.detail;
        this.appendLog(job, "test", "info", `ACP probe passed: ${acpProbe.detail}`);
      } else if (versionProbe.ok && !acpProbe.fatalCrash) {
        testSummary = `CLI executable verified (${versionProbe.output || import_node_path14.default.basename(resolvedPath)})`;
        warning = acpProbe.detail;
        this.appendLog(job, "test", "info", `Notice: ${acpProbe.detail}`);
      } else {
        this.failJob(job, "test", acpProbe.detail);
        return;
      }
    } else if (!versionProbe.ok) {
      this.failJob(
        job,
        "test",
        `Executable "${resolvedPath}" failed smoke test: ${versionProbe.error || "Non-zero exit code"}`
      );
      return;
    }
    job.testSummary = testSummary;
    job.warning = warning;
    const now = Date.now();
    this.setStage(job, "test", "done", testSummary || "Smoke test passed", 100);
    job.status = "succeeded";
    job.endedAt = now;
    job.updatedAt = now;
    this.emitImmediate(job);
    await this.callbacks.onAdaptersChanged(job.adapterId);
  }
  async checkNpmGlobalWritable(npmBin, execCtx) {
    const res = await new Promise((resolve) => {
      const child = spawnResolved(npmBin, ["prefix", "-g"], {
        cwd: import_node_os12.default.homedir(),
        env: withAugmentedPath(process.env)
      });
      execCtx.child = child;
      let stdout = "";
      const timer = setTimeout(() => {
        killProcessTree(child);
      }, 1e4);
      child.stdout?.on("data", (chunk) => {
        stdout += chunk.toString("utf8");
      });
      child.once("error", () => {
        clearTimeout(timer);
        if (execCtx.child === child) execCtx.child = void 0;
        resolve({ code: -1, stdout });
      });
      child.once("close", (code) => {
        clearTimeout(timer);
        if (execCtx.child === child) execCtx.child = void 0;
        resolve({ code, stdout });
      });
    });
    const prefix = res.stdout.trim();
    if (res.code !== 0 || !prefix) {
      return { writable: false };
    }
    const targetsToCheck = process.platform === "win32" ? [prefix, import_node_path14.default.join(prefix, "node_modules")] : [import_node_path14.default.join(prefix, "bin"), import_node_path14.default.join(prefix, "lib", "node_modules")];
    for (const dir of targetsToCheck) {
      try {
        if (import_node_fs10.default.existsSync(dir)) {
          import_node_fs10.default.accessSync(dir, import_node_fs10.default.constants.W_OK);
        } else {
          import_node_fs10.default.accessSync(import_node_path14.default.dirname(dir), import_node_fs10.default.constants.W_OK);
        }
      } catch {
        return { writable: false, prefix };
      }
    }
    return { writable: true, prefix };
  }
  async probeVersion(resolvedPath, job, execCtx, strict = false) {
    const attempts = strict ? [["--version"]] : [["--version"], ["-v"], ["--help"]];
    let lastErr = "";
    for (const args of attempts) {
      if (execCtx.cancelled) return { ok: false, error: "Cancelled" };
      this.appendLog(job, "test", "info", `$ ${import_node_path14.default.basename(resolvedPath)} ${args.join(" ")}`);
      const res = await this.runCommand(
        resolvedPath,
        args,
        { stage: "test", timeoutMs: 1e4, quietStdout: true },
        job,
        execCtx
      );
      if (execCtx.cancelled) return { ok: false, error: "Cancelled" };
      const combined = `${res.stdout}
${res.stderr}`.trim();
      const firstLine = combined.split(/\r?\n/).map((l) => cleanLine(l).trim()).find(Boolean);
      if (res.code === 0) {
        return {
          ok: true,
          output: strict ? parseVersion(combined) : firstLine ? firstLine.slice(0, 120) : "exit 0"
        };
      }
      lastErr = firstLine || `Exited with code ${String(res.code)}`;
    }
    return { ok: false, error: lastErr };
  }
  async probeAcpInitialize(resolvedPath, args, job, execCtx) {
    return new Promise((resolve) => {
      const child = spawnResolved(resolvedPath, args, {
        cwd: import_node_os12.default.homedir(),
        env: withAugmentedPath(process.env)
      });
      execCtx.child = child;
      let settled = false;
      let stdoutBuf = "";
      let stderrBuf = "";
      const finish = (result) => {
        if (settled) return;
        settled = true;
        clearTimeout(timer);
        if (execCtx.child === child) execCtx.child = void 0;
        killProcessTree(child);
        resolve(result);
      };
      const timer = setTimeout(() => {
        const stderrTail = cleanLine(stderrBuf).trim();
        finish({
          ok: false,
          detail: stderrTail ? `ACP handshake timed out (${stderrTail.slice(0, 160)})` : "ACP initialize probe timed out (agent may require interactive login or API key)."
        });
      }, 8e3);
      child.stdout?.on("data", (chunk) => {
        stdoutBuf += chunk.toString("utf8");
        const lines = stdoutBuf.split(/\r?\n/);
        stdoutBuf = lines.pop() ?? "";
        for (const rawLine of lines) {
          const trimmed = rawLine.trim();
          if (!trimmed.startsWith("{")) continue;
          try {
            const parsed = JSON.parse(trimmed);
            if (parsed.id === 1 && parsed.result) {
              const agentInfo = parsed.result.agentInfo;
              const label = agentInfo?.name ? `${agentInfo.name}${agentInfo.version ? ` v${agentInfo.version}` : ""}` : import_node_path14.default.basename(resolvedPath);
              finish({ ok: true, detail: `ACP handshake verified (${label})` });
              return;
            }
            if (parsed.id === 1 && parsed.error) {
              finish({
                ok: false,
                detail: `ACP initialize returned error: ${parsed.error.message || "unknown error"}`
              });
              return;
            }
          } catch {
          }
        }
      });
      child.stderr?.on("data", (chunk) => {
        const text = chunk.toString("utf8");
        stderrBuf += text;
        this.appendLog(job, "test", "stderr", text);
      });
      child.once("error", (err) => {
        finish({
          ok: false,
          detail: `Failed to spawn ACP process: ${err.message}`,
          fatalCrash: true
        });
      });
      child.once("close", (code) => {
        const errTail = cleanLine(stderrBuf).trim();
        const isCrash = /cannot find module|syntaxerror|enoent|permission denied|not recognized|command not found/i.test(
          errTail
        );
        finish({
          ok: false,
          detail: errTail ? `ACP process exited (${String(code)}): ${errTail.slice(0, 180)}` : `ACP process exited before responding (code ${String(code)}).`,
          fatalCrash: isCrash
        });
      });
      try {
        const initReq = JSON.stringify({
          jsonrpc: "2.0",
          id: 1,
          method: "initialize",
          params: {
            protocolVersion: 1,
            clientCapabilities: {},
            clientInfo: { name: "danmo-verify", version: DANMO_VERSION }
          }
        });
        child.stdin?.write(`${initReq}
`);
      } catch (err) {
        finish({
          ok: false,
          detail: `Failed to write ACP initialize request: ${err instanceof Error ? err.message : String(err)}`,
          fatalCrash: true
        });
      }
    });
  }
  runCommand(resolvedExecutable, args, opts, job, execCtx) {
    return new Promise((resolve) => {
      const env = withAugmentedPath({
        ...process.env,
        ...opts.extraEnv ?? {},
        npm_config_color: "false",
        NO_COLOR: "1"
      });
      const child = spawnResolved(resolvedExecutable, args, {
        cwd: import_node_os12.default.homedir(),
        env
      });
      execCtx.child = child;
      let stdout = "";
      let stderr = "";
      let settled = false;
      const finish = (code) => {
        if (settled) return;
        settled = true;
        clearTimeout(timer);
        if (execCtx.child === child) execCtx.child = void 0;
        resolve({ code, stdout, stderr });
      };
      const timer = setTimeout(() => {
        this.appendLog(job, opts.stage, "error", `Command timed out after ${Math.round(opts.timeoutMs / 1e3)}s.`);
        killProcessTree(child);
        finish(-1);
      }, opts.timeoutMs);
      child.stdout?.on("data", (chunk) => {
        const text = chunk.toString("utf8");
        stdout += text;
        if (!opts.quietStdout) {
          this.appendLog(job, opts.stage, "stdout", text);
        }
        if (opts.onLine) {
          for (const line of text.split(/\r?\n/)) {
            if (line.trim()) opts.onLine(cleanLine(line));
          }
        }
      });
      child.stderr?.on("data", (chunk) => {
        const text = chunk.toString("utf8");
        stderr += text;
        this.appendLog(job, opts.stage, "stderr", text);
        if (opts.onLine) {
          for (const line of text.split(/\r?\n/)) {
            if (line.trim()) opts.onLine(cleanLine(line));
          }
        }
      });
      child.once("error", (err) => {
        stderr += `
${err.message}`;
        this.appendLog(job, opts.stage, "error", err.message);
        finish(-1);
      });
      child.once("close", (code) => {
        finish(code);
      });
    });
  }
  runShellCommand(commandLine, opts, job, execCtx) {
    return new Promise((resolve) => {
      const env = withAugmentedPath({
        ...process.env,
        npm_config_color: "false",
        NO_COLOR: "1",
        NONINTERACTIVE: "1",
        CI: "true"
      });
      let child;
      if (process.platform === "win32") {
        const looksPowerShell = /^\s*(?:irm|iwr|invoke-restmethod|invoke-webrequest|&)\b/i.test(
          commandLine
        );
        if (looksPowerShell) {
          child = (0, import_node_child_process4.spawn)(
            "powershell.exe",
            ["-NoProfile", "-ExecutionPolicy", "Bypass", "-Command", commandLine],
            { cwd: import_node_os12.default.homedir(), env, windowsHide: true, stdio: ["ignore", "pipe", "pipe"] }
          );
        } else {
          child = (0, import_node_child_process4.spawn)("cmd.exe", ["/d", "/s", "/c", `"${commandLine}"`], {
            cwd: import_node_os12.default.homedir(),
            env,
            windowsHide: true,
            windowsVerbatimArguments: true,
            stdio: ["ignore", "pipe", "pipe"]
          });
        }
      } else {
        const shellBin = resolveExecutable("bash") || "/bin/sh";
        child = (0, import_node_child_process4.spawn)(shellBin, ["-c", commandLine], {
          cwd: import_node_os12.default.homedir(),
          env,
          stdio: ["ignore", "pipe", "pipe"]
        });
      }
      execCtx.child = child;
      let stdout = "";
      let stderr = "";
      let settled = false;
      const finish = (code) => {
        if (settled) return;
        settled = true;
        clearTimeout(timer);
        if (execCtx.child === child) execCtx.child = void 0;
        resolve({ code, stdout, stderr });
      };
      const timer = setTimeout(() => {
        this.appendLog(
          job,
          opts.stageGetter(),
          "error",
          `Command timed out after ${Math.round(opts.timeoutMs / 1e3)}s.`
        );
        killProcessTree(child);
        finish(-1);
      }, opts.timeoutMs);
      child.stdout?.on("data", (chunk) => {
        const text = chunk.toString("utf8");
        stdout += text;
        this.appendLog(job, opts.stageGetter(), "stdout", text);
        if (opts.onLine) {
          for (const line of text.split(/\r?\n/)) {
            if (line.trim()) opts.onLine(cleanLine(line));
          }
        }
      });
      child.stderr?.on("data", (chunk) => {
        const text = chunk.toString("utf8");
        stderr += text;
        this.appendLog(job, opts.stageGetter(), "stderr", text);
        if (opts.onLine) {
          for (const line of text.split(/\r?\n/)) {
            if (line.trim()) opts.onLine(cleanLine(line));
          }
        }
      });
      child.once("error", (err) => {
        stderr += `
${err.message}`;
        this.appendLog(job, opts.stageGetter(), "error", err.message);
        finish(-1);
      });
      child.once("close", (code) => {
        finish(code);
      });
    });
  }
  extractFailureSummary(stderr, stdout) {
    const combined = `${stderr}
${stdout}`;
    const lines = combined.split(/\r?\n/).map((l) => cleanLine(l).trim()).filter(Boolean);
    const errLine = [...lines].reverse().find((l) => /error|err!|eacces|enoent|enotfound|404|failed|denied/i.test(l));
    return (errLine || lines[lines.length - 1] || "Unknown error").slice(0, 220);
  }
};

// packages/gateway/src/browser-bridge.ts
var import_node_crypto10 = __toESM(require("node:crypto"), 1);
var BrowserBridge = class {
  pending = /* @__PURE__ */ new Map();
  dispatcher = null;
  setDispatcher(dispatcher) {
    this.dispatcher = dispatcher;
  }
  isReady() {
    return this.dispatcher !== null;
  }
  async invoke(tool, args = {}, timeoutMs = 2e4) {
    if (!this.dispatcher) {
      throw new Error(
        "No Chrome Extension browser bridge is currently connected to the local gateway."
      );
    }
    const callId = import_node_crypto10.default.randomUUID();
    const request = { callId, tool, args };
    return new Promise((resolve, reject) => {
      const timer = setTimeout(() => {
        this.pending.delete(callId);
        reject(new Error(`Browser tool "${tool}" timed out after ${timeoutMs}ms`));
      }, timeoutMs);
      this.pending.set(callId, { resolve, reject, timer });
      const dispatched = this.dispatcher?.(request) ?? false;
      if (!dispatched) {
        clearTimeout(timer);
        this.pending.delete(callId);
        reject(new Error(`Failed to dispatch browser tool "${tool}" to Chrome Extension.`));
      }
    });
  }
  handleResult(result) {
    const entry = this.pending.get(result.callId);
    if (!entry) return;
    clearTimeout(entry.timer);
    this.pending.delete(result.callId);
    if (result.ok) {
      entry.resolve(result.data);
    } else {
      entry.reject(new Error(result.error ?? `Browser tool call ${result.callId} failed`));
    }
  }
  rejectAll(reason) {
    for (const [callId, entry] of this.pending.entries()) {
      clearTimeout(entry.timer);
      entry.reject(new Error(reason));
      this.pending.delete(callId);
    }
  }
};

// packages/gateway/src/mcp-server.ts
var VALID_TOOLS = new Set(BROWSER_TOOL_DEFINITIONS.map((t) => t.name));
var BuiltinMcpServer = class {
  constructor(bridge, token, touchActivity) {
    this.bridge = bridge;
    this.token = token;
    this.touchActivity = touchActivity;
  }
  bridge;
  token;
  touchActivity;
  async handleHttpRequest(req, res) {
    this.touchActivity();
    if (!this.isAuthorized(req)) {
      this.writeJson(res, 401, {
        jsonrpc: "2.0",
        id: null,
        error: { code: -32001, message: "Unauthorized: missing or invalid Bearer token" }
      });
      return;
    }
    if (req.method === "GET") {
      this.writeJson(res, 200, {
        name: "danmo-browser-mcp",
        version: DANMO_VERSION,
        protocolVersion: "2025-03-26",
        transport: "streamable-http",
        browserBridgeReady: this.bridge.isReady(),
        tools: BROWSER_TOOL_DEFINITIONS
      });
      return;
    }
    if (req.method === "DELETE") {
      res.writeHead(204);
      res.end();
      return;
    }
    if (req.method !== "POST") {
      res.writeHead(405, { Allow: "GET, POST, DELETE" });
      res.end("Method Not Allowed");
      return;
    }
    let bodyRaw = "";
    try {
      bodyRaw = await readRequestBody(req);
    } catch (err) {
      this.writeJson(res, 400, {
        jsonrpc: "2.0",
        id: null,
        error: {
          code: -32700,
          message: err instanceof Error ? err.message : "Failed reading request body"
        }
      });
      return;
    }
    let rpc;
    try {
      rpc = JSON.parse(bodyRaw);
    } catch {
      this.writeJson(res, 400, {
        jsonrpc: "2.0",
        id: null,
        error: { code: -32700, message: "Parse error: invalid JSON" }
      });
      return;
    }
    if (rpc.jsonrpc !== "2.0" || typeof rpc.method !== "string") {
      this.writeJson(res, 400, {
        jsonrpc: "2.0",
        id: rpc.id ?? null,
        error: { code: -32600, message: "Invalid JSON-RPC 2.0 request" }
      });
      return;
    }
    if (rpc.id === void 0 && rpc.method.startsWith("notifications/")) {
      res.writeHead(202);
      res.end();
      return;
    }
    const id = rpc.id ?? null;
    try {
      switch (rpc.method) {
        case "initialize": {
          this.writeJson(res, 200, {
            jsonrpc: "2.0",
            id,
            result: {
              protocolVersion: "2025-03-26",
              capabilities: {
                tools: { listChanged: false }
              },
              serverInfo: {
                name: "danmo-browser-mcp",
                version: DANMO_VERSION
              }
            }
          });
          return;
        }
        case "ping": {
          this.writeJson(res, 200, { jsonrpc: "2.0", id, result: {} });
          return;
        }
        case "tools/list": {
          this.writeJson(res, 200, {
            jsonrpc: "2.0",
            id,
            result: {
              tools: BROWSER_TOOL_DEFINITIONS
            }
          });
          return;
        }
        case "tools/call": {
          const name = rpc.params?.name;
          const args = rpc.params?.arguments ?? {};
          if (typeof name !== "string" || !VALID_TOOLS.has(name)) {
            this.writeJson(res, 200, {
              jsonrpc: "2.0",
              id,
              error: { code: -32602, message: `Unknown browser tool: ${String(name)}` }
            });
            return;
          }
          log("info", "mcp", `Invoking browser tool ${name}`);
          const data = await this.bridge.invoke(name, args);
          const content = formatToolResultAsMcpContent(name, data);
          this.writeJson(res, 200, {
            jsonrpc: "2.0",
            id,
            result: {
              content,
              isError: false
            }
          });
          return;
        }
        default: {
          this.writeJson(res, 200, {
            jsonrpc: "2.0",
            id,
            error: { code: -32601, message: `Method not found: ${rpc.method}` }
          });
        }
      }
    } catch (err) {
      const message = err instanceof Error ? err.message : String(err);
      log("warn", "mcp", `Tool or RPC execution failed: ${message}`);
      this.writeJson(res, 200, {
        jsonrpc: "2.0",
        id,
        result: {
          content: [{ type: "text", text: `Error: ${message}` }],
          isError: true
        }
      });
    }
  }
  isAuthorized(req) {
    const bearer = extractBearerToken(req.headers.authorization);
    return timingSafeTokenEqual(bearer, this.token);
  }
  writeJson(res, status, payload) {
    const body = JSON.stringify(payload);
    res.writeHead(status, {
      "Content-Type": "application/json; charset=utf-8",
      "Content-Length": Buffer.byteLength(body)
    });
    res.end(body);
  }
};
function formatToolResultAsMcpContent(tool, data) {
  if (tool === "browser_screenshot" && typeof data === "object" && data !== null && "dataUrl" in data && typeof data.dataUrl === "string") {
    const dataUrl = data.dataUrl;
    const match = /^data:(image\/[a-zA-Z0-9.+-]+);base64,(.+)$/.exec(dataUrl);
    if (match) {
      return [
        {
          type: "image",
          mimeType: match[1],
          data: match[2]
        },
        {
          type: "text",
          text: JSON.stringify({
            capturedAt: data.capturedAt ?? Date.now(),
            tabTitle: data.title,
            tabUrl: data.url
          })
        }
      ];
    }
  }
  return [
    {
      type: "text",
      text: typeof data === "string" ? data : JSON.stringify(data, null, 2)
    }
  ];
}
function readRequestBody(req, maxBytes = 10 * 1024 * 1024) {
  return new Promise((resolve, reject) => {
    const chunks = [];
    let total = 0;
    req.on("data", (chunk) => {
      total += chunk.length;
      if (total > maxBytes) {
        reject(new Error("Request body exceeds 10MB limit"));
        req.destroy();
        return;
      }
      chunks.push(chunk);
    });
    req.on("end", () => resolve(Buffer.concat(chunks).toString("utf8")));
    req.on("error", reject);
  });
}

// packages/gateway/src/remote-forward-manager.ts
var import_node_net = __toESM(require("node:net"), 1);
var FORWARD_IDLE_TTL_MS = 30 * 60 * 1e3;
var FORWARD_CLEANUP_INTERVAL_MS = 60 * 1e3;
var WS_BACKPRESSURE_HIGH_WATER = 512 * 1024;
var PROBE_TIMEOUT_MS = 4e3;
var TUNNEL_HANDSHAKE_TIMEOUT_MS = 8e3;
function rawDataToBuffer(data) {
  if (Buffer.isBuffer(data)) return data;
  if (Array.isArray(data)) return Buffer.concat(data);
  return Buffer.from(data);
}
function buildRemoteTunnelWsUrl(gatewayWsUrl, remoteHost, remotePort, probe = false) {
  const parsed = new URL(gatewayWsUrl.trim());
  if (parsed.protocol !== "ws:" && parsed.protocol !== "wss:") {
    throw new Error(`Unsupported gateway WebSocket protocol: ${parsed.protocol}`);
  }
  const cleanPath = parsed.pathname.replace(/\/ws\/?$/i, "").replace(/\/+$/, "");
  parsed.pathname = `${cleanPath}/tunnel`;
  parsed.search = "";
  parsed.searchParams.set("host", remoteHost);
  parsed.searchParams.set("port", String(remotePort));
  if (probe) {
    parsed.searchParams.set("probe", "1");
  }
  return parsed.toString();
}
function bindLoopbackServer(preferredPort, disallowedPort, onConnection) {
  const tryListen = (port) => new Promise((resolve, reject) => {
    const server = import_node_net.default.createServer({ allowHalfOpen: false }, onConnection);
    const onError = (err) => {
      server.removeListener("listening", onListening);
      try {
        server.close();
      } catch {
      }
      reject(err);
    };
    const onListening = () => {
      server.removeListener("error", onError);
      const addr = server.address();
      const boundPort = typeof addr === "object" && addr ? addr.port : 0;
      if (!boundPort) {
        try {
          server.close();
        } catch {
        }
        reject(new Error("Failed to determine bound local port."));
        return;
      }
      resolve({ server, port: boundPort });
    };
    server.once("error", onError);
    server.once("listening", onListening);
    server.listen({ host: "127.0.0.1", port, exclusive: true });
  });
  const canTryPreferred = Number.isInteger(preferredPort) && preferredPort >= 1024 && preferredPort <= 65535 && preferredPort !== disallowedPort;
  if (!canTryPreferred) {
    return tryListen(0);
  }
  return tryListen(preferredPort).catch((err) => {
    if (err?.code === "EADDRINUSE" || err?.code === "EACCES") {
      return tryListen(0);
    }
    throw err;
  });
}
function probeRemoteTunnel(gatewayWsUrl, gatewayToken, remoteHost, remotePort) {
  return new Promise((resolve) => {
    let tunnelUrl;
    try {
      tunnelUrl = buildRemoteTunnelWsUrl(gatewayWsUrl, remoteHost, remotePort, true);
    } catch (err) {
      resolve({
        ok: false,
        code: "invalid_request",
        error: err instanceof Error ? err.message : "Invalid gateway WebSocket URL."
      });
      return;
    }
    let settled = false;
    const finish = (result) => {
      if (settled) return;
      settled = true;
      clearTimeout(timer);
      resolve(result);
    };
    const ws = new wrapper_default(tunnelUrl, {
      headers: { Authorization: `Bearer ${gatewayToken}` },
      handshakeTimeout: PROBE_TIMEOUT_MS
    });
    const timer = setTimeout(() => {
      try {
        ws.terminate();
      } catch {
      }
      finish({
        ok: false,
        code: "remote_port_unreachable",
        error: `Timed out reaching remote service ${remoteHost}:${remotePort}.`
      });
    }, PROBE_TIMEOUT_MS + 500);
    ws.on("unexpected-response", (_req, res) => {
      const status = res.statusCode ?? 0;
      res.resume();
      if (status === 404 || status === 400 || status === 426) {
        finish({
          ok: false,
          code: "remote_gateway_outdated",
          error: "Remote gateway does not support port forwarding (/tunnel). Update or restart the remote gateway."
        });
      } else if (status === 401) {
        finish({
          ok: false,
          code: "unknown",
          error: "Remote gateway rejected tunnel authentication (invalid token)."
        });
      } else if (status === 403) {
        finish({
          ok: false,
          code: "invalid_request",
          error: `Remote gateway refused forwarding to host "${remoteHost}".`
        });
      } else {
        finish({
          ok: false,
          code: "unknown",
          error: `Remote gateway tunnel returned HTTP ${status || "error"}.`
        });
      }
    });
    ws.on("close", (code, reasonBuf) => {
      const reason = reasonBuf.toString("utf8").trim();
      if (code === 1e3) {
        finish({ ok: true });
      } else if (code === 4502) {
        finish({
          ok: false,
          code: "remote_port_unreachable",
          error: `Remote service at ${remoteHost}:${remotePort} is not reachable (${reason || "connection refused"}).`
        });
      } else {
        finish({
          ok: false,
          code: "remote_port_unreachable",
          error: reason || `Remote tunnel probe closed unexpectedly (code ${code}).`
        });
      }
    });
    ws.on("error", (err) => {
      finish({
        ok: false,
        code: "remote_port_unreachable",
        error: `Cannot reach remote gateway tunnel: ${err.message}`
      });
    });
  });
}
var RemoteForwardManager = class {
  constructor(onActivity = () => {
  }) {
    this.onActivity = onActivity;
    this.cleanupTimer = setInterval(() => {
      this.cleanupIdleForwards();
    }, FORWARD_CLEANUP_INTERVAL_MS);
    this.cleanupTimer.unref();
  }
  onActivity;
  forwards = /* @__PURE__ */ new Map();
  opening = /* @__PURE__ */ new Map();
  cleanupTimer;
  gatewayPort = 0;
  setGatewayPort(port) {
    this.gatewayPort = port;
  }
  hasActiveForwards() {
    return this.forwards.size > 0;
  }
  listForwards() {
    return Array.from(this.forwards.values()).map((item) => ({
      targetId: item.targetId,
      localHost: item.localHost,
      localPort: item.localPort,
      remoteHost: item.remoteHost,
      remotePort: item.remotePort,
      activeConnections: item.activeSockets.size,
      startedAt: item.startedAt,
      lastActivityAt: item.lastActivityAt
    }));
  }
  async openForward(request) {
    const targetId = String(request?.targetId ?? "").trim();
    const gatewayWsUrl = String(request?.gatewayWsUrl ?? "").trim();
    const gatewayToken = String(request?.gatewayToken ?? "");
    const normalizedHost = normalizeLoopbackHostForTunnel(request?.remoteHost ?? "");
    const remotePort = Number(request?.remotePort);
    if (!targetId || !gatewayWsUrl || !gatewayToken) {
      return {
        ok: false,
        code: "invalid_request",
        error: "Missing required targetId, gatewayWsUrl, or gatewayToken."
      };
    }
    if (!normalizedHost) {
      return {
        ok: false,
        code: "invalid_request",
        error: `Only remote loopback hosts can be forwarded (got "${request?.remoteHost ?? ""}").`
      };
    }
    if (!Number.isInteger(remotePort) || remotePort < 1 || remotePort > 65535) {
      return {
        ok: false,
        code: "invalid_request",
        error: `Invalid remote port: ${request?.remotePort}`
      };
    }
    const key = `${targetId}|${normalizedHost}|${remotePort}`;
    const inFlight = this.opening.get(key);
    if (inFlight) return inFlight;
    const task = this.performOpen({
      key,
      targetId,
      gatewayWsUrl,
      gatewayToken,
      remoteHost: normalizedHost,
      remotePort,
      probeRemote: request.probeRemote !== false
    }).finally(() => {
      this.opening.delete(key);
    });
    this.opening.set(key, task);
    return task;
  }
  closeForTarget(targetId, remotePort) {
    let closed = 0;
    for (const [key, item] of this.forwards.entries()) {
      if (item.targetId !== targetId) continue;
      if (remotePort !== void 0 && item.remotePort !== remotePort) continue;
      this.teardownForward(item);
      this.forwards.delete(key);
      closed += 1;
    }
    return closed;
  }
  shutdownAll() {
    clearInterval(this.cleanupTimer);
    for (const item of this.forwards.values()) {
      this.teardownForward(item);
    }
    this.forwards.clear();
  }
  async performOpen(opts) {
    if (opts.probeRemote) {
      const probe = await probeRemoteTunnel(
        opts.gatewayWsUrl,
        opts.gatewayToken,
        opts.remoteHost,
        opts.remotePort
      );
      if (!probe.ok) {
        return probe;
      }
    }
    const existing = this.forwards.get(opts.key);
    if (existing && existing.server.listening) {
      existing.gatewayWsUrl = opts.gatewayWsUrl;
      existing.gatewayToken = opts.gatewayToken;
      existing.lastActivityAt = Date.now();
      this.onActivity();
      return {
        ok: true,
        targetId: existing.targetId,
        localHost: existing.localHost,
        localPort: existing.localPort,
        remoteHost: existing.remoteHost,
        remotePort: existing.remotePort,
        reused: true
      };
    }
    if (existing) {
      this.teardownForward(existing);
      this.forwards.delete(opts.key);
    }
    const pendingRef = { current: null };
    let bound;
    try {
      bound = await bindLoopbackServer(opts.remotePort, this.gatewayPort, (socket) => {
        if (pendingRef.current) {
          this.handleClientSocket(pendingRef.current, socket);
        } else {
          socket.destroy();
        }
      });
    } catch (err) {
      return {
        ok: false,
        code: "bind_failed",
        error: `Failed to bind local forwarding port on 127.0.0.1: ${err instanceof Error ? err.message : String(err)}`
      };
    }
    const now = Date.now();
    const managed = {
      key: opts.key,
      targetId: opts.targetId,
      gatewayWsUrl: opts.gatewayWsUrl,
      gatewayToken: opts.gatewayToken,
      localHost: "127.0.0.1",
      localPort: bound.port,
      remoteHost: opts.remoteHost,
      remotePort: opts.remotePort,
      server: bound.server,
      activeSockets: /* @__PURE__ */ new Set(),
      activeWs: /* @__PURE__ */ new Set(),
      startedAt: now,
      lastActivityAt: now
    };
    pendingRef.current = managed;
    this.forwards.set(opts.key, managed);
    this.onActivity();
    bound.server.on("error", (err) => {
      log("warn", "remote-forward", "Forward listener error", {
        targetId: managed.targetId,
        localPort: managed.localPort,
        remotePort: managed.remotePort,
        error: err.message
      });
    });
    log("info", "remote-forward", "Opened local port forward", {
      targetId: managed.targetId,
      local: `${managed.localHost}:${managed.localPort}`,
      remote: `${managed.remoteHost}:${managed.remotePort}`
    });
    return {
      ok: true,
      targetId: managed.targetId,
      localHost: managed.localHost,
      localPort: managed.localPort,
      remoteHost: managed.remoteHost,
      remotePort: managed.remotePort,
      reused: false
    };
  }
  handleClientSocket(forward, clientSocket) {
    forward.lastActivityAt = Date.now();
    this.onActivity();
    forward.activeSockets.add(clientSocket);
    clientSocket.setNoDelay(true);
    clientSocket.pause();
    let tunnelUrl;
    try {
      tunnelUrl = buildRemoteTunnelWsUrl(
        forward.gatewayWsUrl,
        forward.remoteHost,
        forward.remotePort,
        false
      );
    } catch {
      forward.activeSockets.delete(clientSocket);
      clientSocket.destroy();
      return;
    }
    const ws = new wrapper_default(tunnelUrl, {
      headers: { Authorization: `Bearer ${forward.gatewayToken}` },
      handshakeTimeout: TUNNEL_HANDSHAKE_TIMEOUT_MS
    });
    forward.activeWs.add(ws);
    let wsOpened = false;
    let receivedBytes = false;
    const cleanup = () => {
      forward.activeSockets.delete(clientSocket);
      forward.activeWs.delete(ws);
    };
    ws.on("open", () => {
      wsOpened = true;
      forward.lastActivityAt = Date.now();
      this.onActivity();
      if (!clientSocket.destroyed) {
        clientSocket.resume();
      } else {
        ws.close(1e3);
      }
    });
    ws.on("message", (data) => {
      forward.lastActivityAt = Date.now();
      this.onActivity();
      if (clientSocket.destroyed) return;
      receivedBytes = true;
      const buf = rawDataToBuffer(data);
      const ok = clientSocket.write(buf);
      if (!ok) {
        ws.pause();
        clientSocket.once("drain", () => {
          if (ws.readyState === wrapper_default.OPEN) {
            ws.resume();
          }
        });
      }
    });
    ws.on("close", (code) => {
      cleanup();
      if (clientSocket.destroyed) return;
      if (wsOpened && (code === 1e3 || code === 1005 || receivedBytes)) {
        clientSocket.end();
      } else {
        clientSocket.destroy();
      }
    });
    ws.on("unexpected-response", (_req, res) => {
      res.resume();
      cleanup();
      if (!clientSocket.destroyed) {
        clientSocket.destroy();
      }
    });
    ws.on("error", () => {
      cleanup();
      if (!clientSocket.destroyed) {
        clientSocket.destroy();
      }
    });
    clientSocket.on("data", (chunk) => {
      forward.lastActivityAt = Date.now();
      this.onActivity();
      if (ws.readyState !== wrapper_default.OPEN) return;
      if (ws.bufferedAmount > WS_BACKPRESSURE_HIGH_WATER) {
        clientSocket.pause();
        ws.send(chunk, { binary: true }, () => {
          if (!clientSocket.destroyed) {
            clientSocket.resume();
          }
        });
      } else {
        ws.send(chunk, { binary: true });
      }
    });
    clientSocket.on("end", () => {
      if (ws.readyState === wrapper_default.OPEN) {
        ws.close(1e3);
      } else if (ws.readyState === wrapper_default.CONNECTING) {
        ws.terminate();
      }
    });
    clientSocket.on("error", () => {
      cleanup();
      if (ws.readyState === wrapper_default.OPEN || ws.readyState === wrapper_default.CONNECTING) {
        ws.terminate();
      }
    });
    clientSocket.on("close", () => {
      cleanup();
      if (ws.readyState === wrapper_default.OPEN) {
        ws.close(1e3);
      } else if (ws.readyState === wrapper_default.CONNECTING) {
        ws.terminate();
      }
    });
  }
  cleanupIdleForwards() {
    const now = Date.now();
    for (const [key, item] of this.forwards.entries()) {
      if (item.activeSockets.size > 0) continue;
      if (now - item.lastActivityAt >= FORWARD_IDLE_TTL_MS) {
        log("info", "remote-forward", "Closing idle port forward", {
          targetId: item.targetId,
          localPort: item.localPort,
          remotePort: item.remotePort
        });
        this.teardownForward(item);
        this.forwards.delete(key);
      }
    }
  }
  teardownForward(item) {
    for (const ws of item.activeWs) {
      try {
        ws.terminate();
      } catch {
      }
    }
    item.activeWs.clear();
    for (const socket of item.activeSockets) {
      try {
        socket.destroy();
      } catch {
      }
    }
    item.activeSockets.clear();
    try {
      item.server.close();
    } catch {
    }
  }
};

// packages/gateway/src/remote-ssh-manager.ts
var import_node_crypto11 = __toESM(require("node:crypto"), 1);
var import_node_child_process5 = require("node:child_process");
var import_node_fs11 = __toESM(require("node:fs"), 1);
var import_node_net2 = __toESM(require("node:net"), 1);
var import_node_os13 = __toESM(require("node:os"), 1);
var import_node_path15 = __toESM(require("node:path"), 1);
var import_node_url2 = require("node:url");
var import_meta2 = {};
var DEFAULT_REMOTE_SERVER_DIR = "~/.danmo-server";
var DEFAULT_REMOTE_IDLE_MS = 30 * 60 * 1e3;
function getModuleDir() {
  try {
    if (typeof __dirname === "string" && __dirname) {
      return __dirname;
    }
  } catch {
  }
  try {
    if (typeof import_meta2?.url === "string" && import_meta2.url) {
      return import_node_path15.default.dirname((0, import_node_url2.fileURLToPath)(import_meta2.url));
    }
  } catch {
  }
  return process.argv[1] ? import_node_path15.default.dirname(import_node_path15.default.resolve(process.argv[1])) : process.cwd();
}
function resolveRemoteBundlePath() {
  const dir = getModuleDir();
  const candidates = [
    import_node_path15.default.resolve(dir, "remote-gateway.cjs"),
    import_node_path15.default.resolve(dir, "../dist/remote-gateway.cjs"),
    import_node_path15.default.resolve(dir, "../../dist/remote-gateway.cjs")
  ];
  for (const candidate of candidates) {
    if (import_node_fs11.default.existsSync(candidate)) {
      return candidate;
    }
  }
  return null;
}
function normalizeSshTargetInput(raw) {
  let text = String(raw.sshTarget ?? "").trim();
  let sshPort = raw.sshPort;
  let sshIdentityFile = raw.sshIdentityFile?.trim() || void 0;
  if (/^ssh\s+/i.test(text)) {
    const tokens = text.replace(/^ssh\s+/i, "").trim().split(/\s+/);
    let destination = "";
    for (let i = 0; i < tokens.length; i += 1) {
      const tok = tokens[i];
      if (tok === "-p" && tokens[i + 1]) {
        const parsed = Number(tokens[i + 1]);
        if (Number.isInteger(parsed) && parsed >= 1 && parsed <= 65535 && !sshPort) {
          sshPort = parsed;
        }
        i += 1;
      } else if (tok === "-i" && tokens[i + 1]) {
        if (!sshIdentityFile) sshIdentityFile = tokens[i + 1];
        i += 1;
      } else if (tok === "-L" || tok === "-R" || tok === "-o" || tok === "-F" || tok === "-J") {
        i += 1;
      } else if (tok.startsWith("-")) {
        continue;
      } else {
        destination = tok;
      }
    }
    text = destination;
  }
  if (!text.includes("[")) {
    const portSuffix = text.match(/^([^:\s]+):(\d{1,5})$/);
    if (portSuffix) {
      const candidatePort = Number(portSuffix[2]);
      if (candidatePort >= 1 && candidatePort <= 65535) {
        text = portSuffix[1];
        if (!sshPort) sshPort = candidatePort;
      }
    }
  }
  if (!text) {
    throw new Error("SSH target is required (e.g. user@192.168.1.5).");
  }
  if (text.startsWith("-")) {
    throw new Error('Invalid SSH target: destination cannot start with "-".');
  }
  if (/[\s;&|`$()<>\r\n'"\\]/.test(text)) {
    throw new Error("Invalid SSH target: contains unsupported whitespace or shell characters.");
  }
  if (sshPort !== void 0) {
    if (!Number.isInteger(sshPort) || sshPort < 1 || sshPort > 65535) {
      throw new Error(`Invalid SSH port: ${sshPort}`);
    }
  }
  if (sshIdentityFile && /[\r\n\0]/.test(sshIdentityFile)) {
    throw new Error("Invalid SSH identity file path.");
  }
  return { sshTarget: text, sshPort, sshIdentityFile };
}
function sanitizeRemoteServerDir(rawDir) {
  const dir = (rawDir?.trim() || DEFAULT_REMOTE_SERVER_DIR).replace(/\/+$/, "");
  if (!dir || /[\r\n\0'"`$;|&<>\\]/.test(dir)) {
    throw new Error("Invalid remote server directory path.");
  }
  return dir;
}
function shellSingleQuote(value) {
  return `'${value.replace(/'/g, `'\\''`)}'`;
}
function classifySshFailure(stderr, spawnErr) {
  if (spawnErr?.code === "ENOENT") return "ssh_not_found";
  const lower = stderr.toLowerCase();
  if (lower.includes("permission denied") || lower.includes("authentication failed") || lower.includes("no more authentication methods") || lower.includes("keyboard-interactive") || lower.includes("passphrase")) {
    return "auth_required";
  }
  if (lower.includes("remote host identification has changed") || lower.includes("host key verification failed")) {
    return "host_key";
  }
  if (lower.includes("connection refused") || lower.includes("no route to host") || lower.includes("could not resolve hostname") || lower.includes("network is unreachable")) {
    return "connection_refused";
  }
  if (lower.includes("timed out") || lower.includes("timeout")) {
    return "timeout";
  }
  return "unknown";
}
function createAskPassHelper() {
  const dir = import_node_fs11.default.mkdtempSync(import_node_path15.default.join(import_node_os13.default.tmpdir(), "danmo-askpass-"));
  const nodeExe = process.execPath;
  const isWin = process.platform === "win32";
  const scriptPath = import_node_path15.default.join(dir, isWin ? "askpass.cmd" : "askpass.sh");
  if (isWin) {
    const escapedNode = nodeExe.replaceAll("%", "%%");
    const content = `@echo off\r
"${escapedNode}" -e "process.stdout.write((process.env.DANMO_SSH_PASS || '') + '\\n')"\r
`;
    import_node_fs11.default.writeFileSync(scriptPath, content, { encoding: "ascii" });
  } else {
    const content = `#!/bin/sh
exec ${shellSingleQuote(nodeExe)} -e "process.stdout.write((process.env.DANMO_SSH_PASS || '') + '\\n')"
`;
    import_node_fs11.default.writeFileSync(scriptPath, content, { encoding: "utf8", mode: 448 });
    import_node_fs11.default.chmodSync(scriptPath, 448);
  }
  let cleaned = false;
  return {
    scriptPath,
    cleanup: () => {
      if (cleaned) return;
      cleaned = true;
      try {
        import_node_fs11.default.rmSync(dir, { recursive: true, force: true });
      } catch {
      }
    }
  };
}
function allocateFreeLoopbackPort() {
  return new Promise((resolve, reject) => {
    const srv = import_node_net2.default.createServer();
    srv.unref();
    srv.once("error", reject);
    srv.listen(0, "127.0.0.1", () => {
      const addr = srv.address();
      const port = typeof addr === "object" && addr ? addr.port : 0;
      srv.close((err) => {
        if (err) reject(err);
        else if (!port) reject(new Error("Failed to allocate a free local port."));
        else resolve(port);
      });
    });
  });
}
async function probeLocalHealth(healthUrl, timeoutMs = 1500) {
  try {
    const res = await fetch(healthUrl, { signal: AbortSignal.timeout(timeoutMs) });
    if (!res.ok) return false;
    const body = await res.json().catch(() => null);
    return body?.ok === true;
  } catch {
    return false;
  }
}
function buildRemoteNodeFinderSnippet() {
  return `
find_node() {
  for cand in \\
    "$(command -v node 2>/dev/null || true)" \\
    "$HOME/.volta/bin/node" \\
    "$HOME/.fnm/current/bin/node" \\
    "$HOME/.local/share/fnm/aliases/default/bin/node" \\
    "/opt/homebrew/bin/node" \\
    "/usr/local/bin/node" \\
    "/usr/bin/node" \\
    "$HOME/.nvm/versions/node/"*/bin/node; do
    if [ -n "$cand" ] && [ -x "$cand" ]; then
      ver=$("$cand" -v 2>/dev/null || true)
      major=$(printf '%s' "$ver" | sed 's/^v//' | cut -d. -f1)
      case "$major" in
        ''|*[!0-9]*) ;;
        *)
          if [ "$major" -ge 18 ]; then
            NODE_BIN="$cand"
            NODE_VER="$ver"
            return 0
          fi
          ;;
      esac
    fi
  done
  return 1
}
`;
}
function buildProbeScript(opts) {
  const dirExpr = opts.rawServerDir.startsWith("~/") ? `"$HOME/${opts.rawServerDir.slice(2)}"` : opts.rawServerDir === "~" ? '"$HOME"' : shellSingleQuote(opts.rawServerDir);
  return `#!/bin/sh
set -u
SERVER_DIR=${dirExpr}
BUNDLE_HASH=${shellSingleQuote(opts.bundleHash)}
REQ_PORT=${shellSingleQuote(opts.requestedPort ? String(opts.requestedPort) : "")}
FORCE_REDEPLOY=${opts.forceRedeploy ? "1" : "0"}
NODE_BIN=""
NODE_VER=""
${buildRemoteNodeFinderSnippet()}
if ! find_node; then
  printf 'DANMO_PROBE:{"ok":false,"reason":"node_not_found"}\\n'
  exit 0
fi
"$NODE_BIN" -e '
const fs = require("node:fs");
const path = require("node:path");
const os = require("node:os");
const serverDir = process.argv[1];
const hash = process.argv[2];
const reqPort = process.argv[3] ? Number(process.argv[3]) : 0;
const forceRedeploy = process.argv[4] === "1";
const nodeBin = process.argv[5];
const nodeVersion = process.argv[6];
const bundlePath = path.join(serverDir, hash, "remote-gateway.cjs");
const statePath = path.join(serverDir, "state.json");
const bundlePresent = !forceRedeploy && fs.existsSync(bundlePath) && fs.statSync(bundlePath).size > 1024;

async function main() {
  let reuse = false;
  let pid = 0;
  let port = 0;
  let token = "";
  if (!forceRedeploy && bundlePresent && fs.existsSync(statePath)) {
    try {
      const state = JSON.parse(fs.readFileSync(statePath, "utf8"));
      if (
        state &&
        state.hash === hash &&
        Number.isInteger(state.pid) &&
        Number.isInteger(state.port) &&
        typeof state.token === "string" &&
        state.token.length > 0 &&
        (!reqPort || state.port === reqPort)
      ) {
        process.kill(state.pid, 0);
        const res = await fetch("http://127.0.0.1:" + state.port + "/health", {
          signal: AbortSignal.timeout(2000)
        });
        if (res.ok) {
          const data = await res.json().catch(() => null);
          if (data && data.ok === true && data.status && data.status.pid === state.pid) {
            reuse = true;
            pid = state.pid;
            port = state.port;
            token = state.token;
          }
        }
      }
    } catch {}
  }
  console.log("DANMO_PROBE:" + JSON.stringify({
    ok: true,
    homeDir: os.homedir(),
    serverDir,
    nodeBin,
    nodeVersion,
    bundlePresent,
    reuse,
    pid,
    port,
    token
  }));
}
main();
' "$SERVER_DIR" "$BUNDLE_HASH" "$REQ_PORT" "$FORCE_REDEPLOY" "$NODE_BIN" "$NODE_VER"
`;
}
function buildStartServerScript(opts) {
  const statePath = `${opts.serverDir}/state.json`;
  const logPath = `${opts.serverDir}/server.log`;
  return `#!/bin/sh
set -u
SERVER_DIR=${shellSingleQuote(opts.serverDir)}
BUNDLE_PATH=${shellSingleQuote(opts.bundlePath)}
NODE_BIN=${shellSingleQuote(opts.nodeBin)}
BUNDLE_HASH=${shellSingleQuote(opts.bundleHash)}
STATE_PATH=${shellSingleQuote(statePath)}
LOG_PATH=${shellSingleQuote(logPath)}
REQ_PORT=${shellSingleQuote(String(opts.remotePort))}
IDLE_MS=${shellSingleQuote(String(opts.idleMs))}
NODE_DIR=$(dirname "$NODE_BIN")

mkdir -p "$SERVER_DIR"

# Augment PATH so remote ACP/CLI agents (codex, claude, pi, gemini, opencode, etc.) are discoverable
EXTRA_PATHS="$NODE_DIR:$HOME/.local/bin:$HOME/.cargo/bin:$HOME/.volta/bin:$HOME/.npm-global/bin:$HOME/.local/share/pnpm:/opt/homebrew/bin:/usr/local/bin"
export PATH="$EXTRA_PATHS:$PATH"

# Gracefully stop stale danmo server recorded in state.json (e.g., older bundle hash)
if [ -f "$STATE_PATH" ]; then
  OLD_PID=$("$NODE_BIN" -e 'try{const s=JSON.parse(require("fs").readFileSync(process.argv[1],"utf8"));if(Number.isInteger(s.pid))console.log(s.pid);}catch{}' "$STATE_PATH" 2>/dev/null || true)
  if [ -n "$OLD_PID" ]; then
    kill "$OLD_PID" 2>/dev/null || true
    sleep 0.2
  fi
  rm -f "$STATE_PATH"
fi

# Launch detached background remote server (token passed via env, never on ps argv)
DANMO_GATEWAY_TOKEN=${shellSingleQuote(opts.token)} nohup "$NODE_BIN" "$BUNDLE_PATH"   --remote-server   --host 127.0.0.1   --port "$REQ_PORT"   --idle-ms "$IDLE_MS"   --state-file "$STATE_PATH"   --bundle-hash "$BUNDLE_HASH"   > "$LOG_PATH" 2>&1 < /dev/null &
SERVER_PID=$!

# Wait until state.json is written and local /health responds
"$NODE_BIN" -e '
const fs = require("node:fs");
const statePath = process.argv[1];
const logPath = process.argv[2];
const expectedPid = Number(process.argv[3]);
const expectedHash = process.argv[4];

function readLogTail() {
  try {
    const text = fs.readFileSync(logPath, "utf8");
    return text.slice(-800).trim();
  } catch {
    return "";
  }
}

async function main() {
  const deadline = Date.now() + 12000;
  while (Date.now() < deadline) {
    try {
      process.kill(expectedPid, 0);
    } catch {
      console.log("DANMO_START:" + JSON.stringify({
        ok: false,
        reason: "Remote server exited unexpectedly during startup.",
        logTail: readLogTail()
      }));
      return;
    }
    if (fs.existsSync(statePath)) {
      try {
        const state = JSON.parse(fs.readFileSync(statePath, "utf8"));
        if (state && state.pid === expectedPid && state.hash === expectedHash && state.port > 0) {
          const res = await fetch("http://127.0.0.1:" + state.port + "/health", {
            signal: AbortSignal.timeout(1500)
          });
          if (res.ok) {
            console.log("DANMO_START:" + JSON.stringify({
              ok: true,
              pid: state.pid,
              port: state.port,
              token: state.token
            }));
            return;
          }
        }
      } catch {}
    }
    await new Promise((r) => setTimeout(r, 200));
  }
  console.log("DANMO_START:" + JSON.stringify({
    ok: false,
    reason: "Timed out waiting for remote server health endpoint.",
    logTail: readLogTail()
  }));
}
main();
' "$STATE_PATH" "$LOG_PATH" "$SERVER_PID" "$BUNDLE_HASH"
`;
}
function listSshConfigHosts() {
  const configPath = import_node_path15.default.join(import_node_os13.default.homedir(), ".ssh", "config");
  if (!import_node_fs11.default.existsSync(configPath)) return [];
  let raw = "";
  try {
    raw = import_node_fs11.default.readFileSync(configPath, "utf8");
  } catch {
    return [];
  }
  const entries = [];
  let current = [];
  for (const rawLine of raw.split(/\r?\n/)) {
    const line = rawLine.replace(/#.*$/, "").trim();
    if (!line) continue;
    const match = line.match(/^(\S+)(?:\s*=\s*|\s+)(.+)$/);
    if (!match) continue;
    const key = match[1].toLowerCase();
    const val = match[2].trim();
    if (key === "host") {
      const aliases = val.split(/\s+/).filter((alias) => alias && !/[*?!/]/.test(alias));
      current = aliases.map((alias) => {
        const entry = { alias };
        entries.push(entry);
        return entry;
      });
      continue;
    }
    if (current.length === 0) continue;
    for (const item of current) {
      if (key === "hostname" && !item.hostName) item.hostName = val;
      else if (key === "user" && !item.user) item.user = val;
      else if (key === "port" && !item.port) {
        const parsed = Number(val);
        if (Number.isInteger(parsed) && parsed >= 1 && parsed <= 65535) item.port = parsed;
      } else if (key === "identityfile" && !item.identityFile) {
        item.identityFile = val.replace(/^["']|["']$/g, "");
      }
    }
  }
  const seen = /* @__PURE__ */ new Set();
  return entries.filter((entry) => {
    if (seen.has(entry.alias)) return false;
    seen.add(entry.alias);
    return true;
  });
}
var RemoteSshManager = class {
  tunnels = /* @__PURE__ */ new Map();
  connecting = /* @__PURE__ */ new Map();
  /** Transient in-memory password cache (never persisted to disk; cleared on disconnect/shutdown). */
  sessionPasswords = /* @__PURE__ */ new Map();
  sshBinary;
  sshArgsPrefix;
  constructor(options) {
    this.sshBinary = options?.sshBinary ?? process.env.DANMO_SSH_BIN ?? process.env.EX_AGENT_SSH_BIN ?? "ssh";
    this.sshArgsPrefix = options?.sshArgsPrefix ?? [];
  }
  hasActiveTunnels() {
    return this.tunnels.size > 0;
  }
  listTunnels() {
    return Array.from(this.tunnels.values()).map((t) => ({
      targetId: t.targetId,
      sshTarget: t.sshTarget,
      localPort: t.localPort,
      remotePort: t.remotePort,
      wsUrl: t.wsUrl,
      connected: !t.child.killed && t.child.exitCode === null,
      reusedServer: t.reusedServer,
      remoteServerDir: t.remoteServerDir,
      startedAt: t.startedAt
    }));
  }
  async connect(request) {
    const existingFlight = this.connecting.get(request.targetId);
    if (existingFlight) return existingFlight;
    const task = this.performConnect(request).finally(() => {
      this.connecting.delete(request.targetId);
    });
    this.connecting.set(request.targetId, task);
    return task;
  }
  async disconnect(targetId, stopRemoteServer = false) {
    const existing = this.tunnels.get(targetId);
    this.tunnels.delete(targetId);
    const cachedPassword = this.sessionPasswords.get(targetId);
    this.sessionPasswords.delete(targetId);
    if (existing) {
      this.killTunnelProcess(existing.child);
      if (stopRemoteServer) {
        const stopScript = `#!/bin/sh
STATE_PATH=${shellSingleQuote(`${existing.remoteServerDir}/state.json`)}
if [ -f "$STATE_PATH" ]; then
  PID=$(sed -n 's/.*"pid":[[:space:]]*\\([0-9][0-9]*\\).*/\\1/p' "$STATE_PATH" | head -n 1)
  if [ -n "$PID" ]; then
    kill "$PID" 2>/dev/null || true
  fi
  rm -f "$STATE_PATH"
fi
`;
        await this.execSsh({
          sshTarget: existing.sshTarget,
          sshPort: existing.sshPort,
          sshIdentityFile: existing.sshIdentityFile,
          password: cachedPassword,
          remoteCommand: "sh -s",
          stdinData: stopScript,
          timeoutMs: 8e3
        }).catch(() => {
        });
      }
    }
    return { ok: true };
  }
  shutdownAll() {
    for (const tunnel of this.tunnels.values()) {
      this.killTunnelProcess(tunnel.child);
    }
    this.tunnels.clear();
    this.sessionPasswords.clear();
  }
  killTunnelProcess(child) {
    try {
      if (!child.killed && child.exitCode === null) {
        child.kill("SIGTERM");
      }
    } catch {
    }
  }
  buildBaseSshArgs(opts) {
    const args = [
      "-o",
      "StrictHostKeyChecking=accept-new",
      "-o",
      "ConnectTimeout=12",
      "-o",
      "ServerAliveInterval=15",
      "-o",
      "ServerAliveCountMax=3"
    ];
    if (opts.hasPassword) {
      args.push("-o", "NumberOfPasswordPrompts=1");
    } else {
      args.push("-o", "BatchMode=yes");
    }
    if (opts.sshPort) {
      args.push("-p", String(opts.sshPort));
    }
    if (opts.sshIdentityFile) {
      args.push("-i", opts.sshIdentityFile);
    }
    return args;
  }
  execSsh(opts) {
    return new Promise((resolve) => {
      const hasPassword = typeof opts.password === "string" && opts.password.length > 0;
      const askpass = hasPassword ? createAskPassHelper() : null;
      const args = [
        ...this.sshArgsPrefix,
        ...this.buildBaseSshArgs({
          sshPort: opts.sshPort,
          sshIdentityFile: opts.sshIdentityFile,
          hasPassword
        }),
        "-T",
        opts.sshTarget,
        opts.remoteCommand
      ];
      const env = { ...process.env };
      if (askpass && hasPassword) {
        env.SSH_ASKPASS = askpass.scriptPath;
        env.SSH_ASKPASS_REQUIRE = "force";
        env.DISPLAY = "danmo:0";
        env.DANMO_SSH_PASS = opts.password;
      }
      const child = (0, import_node_child_process5.spawn)(this.sshBinary, args, {
        stdio: ["pipe", "pipe", "pipe"],
        env,
        windowsHide: true
      });
      let stdout = "";
      let stderr = "";
      let settled = false;
      let spawnError = null;
      const finish = (exitCode) => {
        if (settled) return;
        settled = true;
        clearTimeout(timer);
        askpass?.cleanup();
        resolve({ exitCode, stdout, stderr, spawnError });
      };
      const timeoutMs = opts.timeoutMs ?? 25e3;
      const timer = setTimeout(() => {
        stderr += "\nSSH command timed out.";
        this.killTunnelProcess(child);
        finish(124);
      }, timeoutMs);
      child.stdout.on("data", (chunk) => {
        stdout += chunk.toString("utf8");
      });
      child.stderr.on("data", (chunk) => {
        stderr += chunk.toString("utf8");
      });
      child.on("error", (err) => {
        spawnError = err;
        finish(null);
      });
      child.on("close", (code) => {
        finish(code);
      });
      if (opts.stdinData !== void 0) {
        child.stdin.on("error", () => {
        });
        child.stdin.end(opts.stdinData);
      } else {
        child.stdin.end();
      }
    });
  }
  async performConnect(request) {
    const t0 = Date.now();
    const stages = [];
    let normalized;
    let rawServerDir;
    try {
      normalized = normalizeSshTargetInput({
        sshTarget: request.sshTarget,
        sshPort: request.sshPort,
        sshIdentityFile: request.sshIdentityFile
      });
      rawServerDir = sanitizeRemoteServerDir(request.remoteServerDir);
    } catch (err) {
      return {
        ok: false,
        stage: "ssh",
        code: "unknown",
        detail: err instanceof Error ? err.message : String(err),
        stages
      };
    }
    const password = typeof request.password === "string" && request.password.length > 0 ? request.password : this.sessionPasswords.get(request.targetId);
    const bundleFilePath = resolveRemoteBundlePath();
    if (!bundleFilePath) {
      return {
        ok: false,
        stage: "deploy",
        code: "unknown",
        detail: "Remote gateway bundle (dist/remote-gateway.cjs) not found. Run `pnpm build` in the project root first.",
        stages
      };
    }
    const bundleBuffer = import_node_fs11.default.readFileSync(bundleFilePath);
    const bundleHash = import_node_crypto11.default.createHash("sha256").update(bundleBuffer).digest("hex").slice(0, 16);
    const existingTunnel = this.tunnels.get(request.targetId);
    if (!request.forceRedeploy && existingTunnel && existingTunnel.sshTarget === normalized.sshTarget && existingTunnel.sshPort === normalized.sshPort && existingTunnel.bundleHash === bundleHash && !existingTunnel.child.killed && existingTunnel.child.exitCode === null && (!request.remotePort || existingTunnel.remotePort === request.remotePort)) {
      const alive = await probeLocalHealth(existingTunnel.healthUrl, 1200);
      if (alive) {
        if (password) this.sessionPasswords.set(request.targetId, password);
        stages.push({
          stage: "tunnel",
          ok: true,
          detail: `Reused active SSH tunnel (127.0.0.1:${existingTunnel.localPort} -> ${existingTunnel.sshTarget}:${existingTunnel.remotePort}).`
        });
        return {
          ok: true,
          targetId: request.targetId,
          sshTarget: existingTunnel.sshTarget,
          localPort: existingTunnel.localPort,
          remotePort: existingTunnel.remotePort,
          wsUrl: existingTunnel.wsUrl,
          healthUrl: existingTunnel.healthUrl,
          mcpUrl: existingTunnel.mcpUrl,
          token: existingTunnel.token,
          reusedServer: true,
          deployedBundle: false,
          remoteServerDir: existingTunnel.remoteServerDir,
          bundleHash,
          latencyMs: Math.max(1, Date.now() - t0),
          stages
        };
      }
      this.killTunnelProcess(existingTunnel.child);
      this.tunnels.delete(request.targetId);
    }
    const probeStart = Date.now();
    const probeRes = await this.execSsh({
      sshTarget: normalized.sshTarget,
      sshPort: normalized.sshPort,
      sshIdentityFile: normalized.sshIdentityFile,
      password,
      remoteCommand: "sh -s",
      stdinData: buildProbeScript({
        rawServerDir,
        bundleHash,
        requestedPort: request.remotePort,
        forceRedeploy: request.forceRedeploy
      }),
      timeoutMs: 2e4
    });
    const probeLine = probeRes.stdout.split(/\r?\n/).find((line) => line.startsWith("DANMO_PROBE:"));
    if (!probeLine) {
      const code = classifySshFailure(probeRes.stderr, probeRes.spawnError);
      const detail = probeRes.spawnError?.code === "ENOENT" ? `OpenSSH client ("${this.sshBinary}") not found in PATH.` : probeRes.stderr.trim() || `SSH exited with code ${probeRes.exitCode ?? "unknown"}.`;
      stages.push({
        stage: "ssh",
        ok: false,
        detail,
        durationMs: Date.now() - probeStart
      });
      return { ok: false, stage: "ssh", code, detail, stages };
    }
    const probe = JSON.parse(probeLine.slice("DANMO_PROBE:".length));
    if (!probe.ok) {
      const detail = probe.reason === "node_not_found" ? "Node.js >= 18 was not found on the remote host (checked PATH, nvm, fnm, volta, /usr/local/bin, /opt/homebrew/bin)." : probe.reason || "Remote host environment check failed.";
      stages.push({
        stage: "node",
        ok: false,
        detail,
        durationMs: Date.now() - probeStart
      });
      return {
        ok: false,
        stage: "node",
        code: probe.reason === "node_not_found" ? "node_not_found" : "unknown",
        detail,
        stages
      };
    }
    stages.push({
      stage: "ssh",
      ok: true,
      detail: `Connected to ${normalized.sshTarget} (Node ${probe.nodeVersion ?? "detected"})`,
      durationMs: Date.now() - probeStart
    });
    const resolvedServerDir = probe.serverDir || rawServerDir;
    const remoteVersionDir = `${resolvedServerDir}/${bundleHash}`;
    const remoteBundlePath = `${remoteVersionDir}/remote-gateway.cjs`;
    let deployedBundle = false;
    if (!probe.bundlePresent || request.forceRedeploy) {
      const deployStart = Date.now();
      const uploadCmd = `sh -c 'mkdir -p "$1" && cat > "$2.tmp" && mv -f "$2.tmp" "$2"' _ ${shellSingleQuote(remoteVersionDir)} ${shellSingleQuote(remoteBundlePath)}`;
      const uploadRes = await this.execSsh({
        sshTarget: normalized.sshTarget,
        sshPort: normalized.sshPort,
        sshIdentityFile: normalized.sshIdentityFile,
        password,
        remoteCommand: uploadCmd,
        stdinData: bundleBuffer,
        timeoutMs: 3e4
      });
      if (uploadRes.exitCode !== 0) {
        const code = classifySshFailure(uploadRes.stderr, uploadRes.spawnError);
        const detail = uploadRes.stderr.trim() || `Failed to upload remote server bundle (exit ${uploadRes.exitCode ?? "unknown"}).`;
        stages.push({
          stage: "deploy",
          ok: false,
          detail,
          durationMs: Date.now() - deployStart
        });
        return { ok: false, stage: "deploy", code, detail, stages };
      }
      deployedBundle = true;
      stages.push({
        stage: "deploy",
        ok: true,
        detail: `Deployed remote-gateway.cjs (${(bundleBuffer.length / 1024).toFixed(0)} KB) to ${remoteVersionDir}`,
        durationMs: Date.now() - deployStart
      });
    } else {
      stages.push({
        stage: "deploy",
        ok: true,
        detail: `Remote server bundle (${bundleHash}) already cached in ${remoteVersionDir}`
      });
    }
    let remotePort = probe.port ?? 0;
    let remoteToken = probe.token ?? "";
    let reusedServer = Boolean(probe.reuse && remotePort > 0 && remoteToken);
    if (reusedServer) {
      stages.push({
        stage: "server",
        ok: true,
        detail: `Reused running remote server (PID ${probe.pid}, 127.0.0.1:${remotePort})`
      });
    } else {
      const serverStart = Date.now();
      const desiredToken = request.token?.trim() || `exg_${import_node_crypto11.default.randomBytes(16).toString("hex")}`;
      const desiredPort = request.remotePort && Number.isInteger(request.remotePort) && request.remotePort > 0 ? request.remotePort : 0;
      const startRes = await this.execSsh({
        sshTarget: normalized.sshTarget,
        sshPort: normalized.sshPort,
        sshIdentityFile: normalized.sshIdentityFile,
        password,
        remoteCommand: "sh -s",
        stdinData: buildStartServerScript({
          serverDir: resolvedServerDir,
          bundlePath: remoteBundlePath,
          nodeBin: probe.nodeBin || "node",
          bundleHash,
          token: desiredToken,
          remotePort: desiredPort,
          idleMs: DEFAULT_REMOTE_IDLE_MS
        }),
        timeoutMs: 25e3
      });
      const startLine = startRes.stdout.split(/\r?\n/).find((line) => line.startsWith("DANMO_START:"));
      if (!startLine) {
        const detail = startRes.stderr.trim() || `Failed to start remote server (exit ${startRes.exitCode ?? "unknown"}).`;
        stages.push({
          stage: "server",
          ok: false,
          detail,
          durationMs: Date.now() - serverStart
        });
        return {
          ok: false,
          stage: "server",
          code: classifySshFailure(startRes.stderr, startRes.spawnError),
          detail,
          stages
        };
      }
      const started = JSON.parse(startLine.slice("DANMO_START:".length));
      if (!started.ok || !started.port || !started.token) {
        const detail = [started.reason, started.logTail].filter(Boolean).join("\n");
        stages.push({
          stage: "server",
          ok: false,
          detail: detail || "Remote server failed to become healthy.",
          durationMs: Date.now() - serverStart
        });
        return {
          ok: false,
          stage: "server",
          code: "unknown",
          detail: detail || "Remote server failed to become healthy.",
          stages
        };
      }
      remotePort = started.port;
      remoteToken = started.token;
      reusedServer = false;
      stages.push({
        stage: "server",
        ok: true,
        detail: `Started detached remote server (PID ${started.pid}, 127.0.0.1:${remotePort})`,
        durationMs: Date.now() - serverStart
      });
    }
    const tunnelStart = Date.now();
    const localPort = await allocateFreeLoopbackPort();
    const hasPassword = typeof password === "string" && password.length > 0;
    const askpass = hasPassword ? createAskPassHelper() : null;
    const tunnelArgs = [
      ...this.sshArgsPrefix,
      ...this.buildBaseSshArgs({
        sshPort: normalized.sshPort,
        sshIdentityFile: normalized.sshIdentityFile,
        hasPassword
      }),
      "-N",
      "-o",
      "ExitOnForwardFailure=yes",
      "-L",
      `127.0.0.1:${localPort}:127.0.0.1:${remotePort}`,
      normalized.sshTarget
    ];
    const tunnelEnv = { ...process.env };
    if (askpass && hasPassword) {
      tunnelEnv.SSH_ASKPASS = askpass.scriptPath;
      tunnelEnv.SSH_ASKPASS_REQUIRE = "force";
      tunnelEnv.DISPLAY = "danmo:0";
      tunnelEnv.DANMO_SSH_PASS = password;
    }
    const tunnelChild = (0, import_node_child_process5.spawn)(this.sshBinary, tunnelArgs, {
      stdio: ["ignore", "ignore", "pipe"],
      env: tunnelEnv,
      windowsHide: true
    });
    let tunnelStderr = "";
    let tunnelExited = false;
    let tunnelExitCode = null;
    let tunnelSpawnError = null;
    tunnelChild.stderr?.on("data", (chunk) => {
      tunnelStderr = (tunnelStderr + chunk.toString("utf8")).slice(-2e3);
    });
    tunnelChild.on("error", (err) => {
      tunnelSpawnError = err;
      tunnelExited = true;
    });
    tunnelChild.on("close", (code) => {
      tunnelExited = true;
      tunnelExitCode = code;
      const active = this.tunnels.get(request.targetId);
      if (active?.child === tunnelChild) {
        this.tunnels.delete(request.targetId);
        log("info", "remote-ssh", "Managed SSH tunnel closed", {
          targetId: request.targetId,
          sshTarget: normalized.sshTarget,
          exitCode: code
        });
      }
    });
    const healthUrl = `http://127.0.0.1:${localPort}/health`;
    const wsUrl = `ws://127.0.0.1:${localPort}/ws`;
    const mcpUrl = `http://127.0.0.1:${localPort}/mcp`;
    let tunnelReady = false;
    const deadline = Date.now() + 15e3;
    while (Date.now() < deadline) {
      if (tunnelExited) break;
      if (await probeLocalHealth(healthUrl, 800)) {
        tunnelReady = true;
        break;
      }
      await new Promise((r) => setTimeout(r, 150));
    }
    askpass?.cleanup();
    if (!tunnelReady) {
      this.killTunnelProcess(tunnelChild);
      const code = classifySshFailure(tunnelStderr, tunnelSpawnError);
      const detail = tunnelStderr.trim() || (tunnelExited ? `SSH tunnel exited prematurely (code ${tunnelExitCode ?? "unknown"}).` : `Timed out waiting for SSH tunnel health at ${healthUrl}.`);
      stages.push({
        stage: "tunnel",
        ok: false,
        detail,
        durationMs: Date.now() - tunnelStart
      });
      return { ok: false, stage: "tunnel", code, detail, stages };
    }
    const prev = this.tunnels.get(request.targetId);
    if (prev && prev.child !== tunnelChild) {
      this.killTunnelProcess(prev.child);
    }
    const managed = {
      targetId: request.targetId,
      sshTarget: normalized.sshTarget,
      sshPort: normalized.sshPort,
      sshIdentityFile: normalized.sshIdentityFile,
      localPort,
      remotePort,
      token: remoteToken,
      wsUrl,
      healthUrl,
      mcpUrl,
      reusedServer,
      remoteServerDir: resolvedServerDir,
      bundleHash,
      startedAt: Date.now(),
      child: tunnelChild
    };
    this.tunnels.set(request.targetId, managed);
    if (password) {
      this.sessionPasswords.set(request.targetId, password);
    }
    stages.push({
      stage: "tunnel",
      ok: true,
      detail: `Tunnel ready: 127.0.0.1:${localPort} -> ${normalized.sshTarget}:127.0.0.1:${remotePort}`,
      durationMs: Date.now() - tunnelStart
    });
    log("info", "remote-ssh", "Remote-SSH ready", {
      targetId: request.targetId,
      sshTarget: normalized.sshTarget,
      localPort,
      remotePort,
      reusedServer,
      deployedBundle
    });
    return {
      ok: true,
      targetId: request.targetId,
      sshTarget: normalized.sshTarget,
      localPort,
      remotePort,
      wsUrl,
      healthUrl,
      mcpUrl,
      token: remoteToken,
      reusedServer,
      deployedBundle,
      remoteNodeVersion: probe.nodeVersion,
      remoteServerDir: resolvedServerDir,
      bundleHash,
      latencyMs: Math.max(1, Date.now() - t0),
      stages
    };
  }
};

// packages/gateway/src/gateway-server.ts
var LocalGatewayServer = class {
  host;
  requestedPort;
  token;
  idleTimeoutMs;
  allowRemoteSshControl;
  bundleHash;
  onIdleShutdown;
  registry = new AdapterRegistry();
  history = new NativeHistory();
  listed = /* @__PURE__ */ new Map();
  deployManager;
  bridge = new BrowserBridge();
  mcpServer;
  remoteSsh = new RemoteSshManager();
  remoteForward;
  clients = /* @__PURE__ */ new Map();
  activeTunnelSockets = /* @__PURE__ */ new Set();
  sessions = /* @__PURE__ */ new Map();
  workspaceTickets = new WorkspaceTicketStore();
  httpServer = null;
  wss = null;
  tunnelWss = null;
  boundPort = 0;
  startedAt = 0;
  lastActivityAt = Date.now();
  idleTimer = null;
  statusTimer = null;
  shuttingDown = false;
  constructor(options = {}) {
    this.host = options.host ?? "127.0.0.1";
    this.requestedPort = options.port ?? 0;
    this.token = options.token ?? import_node_crypto12.default.randomBytes(24).toString("hex");
    this.idleTimeoutMs = options.idleTimeoutMs ?? DEFAULT_IDLE_TIMEOUT_MS;
    this.allowRemoteSshControl = options.allowRemoteSshControl ?? true;
    this.bundleHash = options.bundleHash;
    this.onIdleShutdown = options.onIdleShutdown;
    this.mcpServer = new BuiltinMcpServer(this.bridge, this.token, () => this.touchActivity());
    this.remoteForward = new RemoteForwardManager(() => this.touchActivity());
    this.deployManager = new AgentDeployManager(this.registry, {
      onJobUpdate: (job, requestId) => {
        this.broadcast({ type: "adapters.deploy.update", requestId, job });
      },
      onAdaptersChanged: async (adapterId) => {
        this.registry.updates.invalidate(adapterId);
        const adapters = await this.registry.listInfo();
        this.broadcast({ type: "adapters.updated", adapters });
        this.checkCliUpdates(adapters);
      },
      touchActivity: () => this.touchActivity()
    });
  }
  async start() {
    this.startedAt = Date.now();
    this.lastActivityAt = this.startedAt;
    this.httpServer = import_node_http.default.createServer((req, res) => {
      void this.handleHttpRequest(req, res);
    });
    this.wss = new import_websocket_server.default({
      noServer: true,
      maxPayload: 32 * 1024 * 1024
      // 32MB for screenshots & large DOM payloads
    });
    this.wss.on("connection", (socket, req) => {
      this.handleWsConnection(socket, req);
    });
    this.tunnelWss = new import_websocket_server.default({
      noServer: true,
      maxPayload: 32 * 1024 * 1024
    });
    this.httpServer.on("upgrade", (req, socket, head) => {
      this.handleHttpUpgrade(req, socket, head);
    });
    await new Promise((resolve, reject) => {
      this.httpServer.once("error", reject);
      this.httpServer.listen(this.requestedPort, this.host, () => {
        const addr = this.httpServer.address();
        this.boundPort = addr.port;
        this.remoteForward.setGatewayPort(this.boundPort);
        resolve();
      });
    });
    this.startWatchdogs();
    const info = this.getConnectionInfo();
    log("info", "gateway", "Local gateway listening", {
      port: info.port,
      wsUrl: info.wsUrl,
      mcpUrl: info.mcpUrl,
      idleTimeoutMs: info.idleTimeoutMs
    });
    return info;
  }
  getInternalMcpHost() {
    if (this.host === "0.0.0.0") return "127.0.0.1";
    if (this.host === "::" || this.host === "[::]") return "[::1]";
    return this.host;
  }
  getInternalMcpUrl() {
    return `http://${this.getInternalMcpHost()}:${this.boundPort}/mcp`;
  }
  getConnectionInfo() {
    const baseHttp = `http://${this.host}:${this.boundPort}`;
    return {
      port: this.boundPort,
      wsUrl: `ws://${this.host}:${this.boundPort}/ws`,
      mcpUrl: `${baseHttp}/mcp`,
      healthUrl: `${baseHttp}/health`,
      token: this.token,
      pid: process.pid,
      idleTimeoutMs: this.idleTimeoutMs,
      startedAt: this.startedAt
    };
  }
  getRuntimeStatus() {
    const now = Date.now();
    const isBusy = this.clients.size > 0 || this.sessions.size > 0 || this.deployManager.hasActiveJobs() || this.remoteSsh.hasActiveTunnels() || this.remoteForward.hasActiveForwards() || this.activeTunnelSockets.size > 0;
    const elapsed = isBusy ? 0 : now - this.lastActivityAt;
    const idleRemainingMs = Math.max(0, this.idleTimeoutMs - elapsed);
    return {
      pid: process.pid,
      port: this.boundPort,
      mcpUrl: this.getInternalMcpUrl(),
      sessionHistory: true,
      piSteering: true,
      workspaceStream: true,
      version: DANMO_VERSION,
      protocolVersion: GATEWAY_PROTOCOL,
      connectedClients: this.clients.size,
      activeSessions: this.sessions.size,
      idleTimeoutMs: this.idleTimeoutMs,
      idleRemainingMs,
      browserBridgeReady: this.bridge.isReady(),
      uptimeMs: now - this.startedAt,
      hostInfo: getHostInfo()
    };
  }
  async shutdown(reason = "manual") {
    if (this.shuttingDown) return;
    this.shuttingDown = true;
    log("info", "gateway", `Shutting down gateway (${reason})`);
    if (this.idleTimer) clearInterval(this.idleTimer);
    if (this.statusTimer) clearInterval(this.statusTimer);
    this.deployManager.shutdownAll();
    this.remoteForward.shutdownAll();
    this.remoteSsh.shutdownAll();
    this.bridge.rejectAll(`Gateway shutting down (${reason})`);
    this.workspaceTickets.clear();
    for (const tunnelWs of this.activeTunnelSockets) {
      try {
        tunnelWs.terminate();
      } catch {
      }
    }
    this.activeTunnelSockets.clear();
    for (const session of this.sessions.values()) {
      await session.dispose().catch(() => {
      });
    }
    this.sessions.clear();
    for (const client2 of this.clients.values()) {
      for (const controller of client2.adapterRequests.values()) controller.abort();
      try {
        client2.socket.close(1001, `Gateway shutdown: ${reason}`);
      } catch {
      }
    }
    this.clients.clear();
    await new Promise((resolve) => {
      if (!this.tunnelWss) return resolve();
      this.tunnelWss.close(() => resolve());
    });
    await new Promise((resolve) => {
      if (!this.wss) return resolve();
      this.wss.close(() => resolve());
    });
    await new Promise((resolve) => {
      if (!this.httpServer) return resolve();
      this.httpServer.close(() => resolve());
    });
  }
  touchActivity() {
    this.lastActivityAt = Date.now();
  }
  startWatchdogs() {
    this.idleTimer = setInterval(() => {
      const hasClients = this.clients.size > 0;
      const hasSessions = this.sessions.size > 0;
      const hasDeployJobs = this.deployManager.hasActiveJobs();
      const hasTunnels = this.remoteSsh.hasActiveTunnels();
      const hasForwards = this.remoteForward.hasActiveForwards() || this.activeTunnelSockets.size > 0;
      if (hasClients || hasSessions || hasDeployJobs || hasTunnels || hasForwards) {
        this.lastActivityAt = Date.now();
        return;
      }
      const idleMs = Date.now() - this.lastActivityAt;
      if (idleMs >= this.idleTimeoutMs) {
        log("info", "watchdog", `Idle timeout (${this.idleTimeoutMs}ms) reached; self-destructing.`);
        void this.shutdown("idle_timeout").then(() => {
          this.onIdleShutdown?.();
        });
      }
    }, 5e3);
    this.statusTimer = setInterval(() => {
      if (this.clients.size > 0) {
        this.broadcast({ type: "gateway.status", status: this.getRuntimeStatus() });
        this.checkCliUpdates();
      }
    }, 1e4);
  }
  isAuthorizedHttpRequest(req) {
    const bearer = extractBearerToken(req.headers.authorization);
    return timingSafeTokenEqual(bearer, this.token);
  }
  async readJsonBody(req) {
    const chunks = [];
    let total = 0;
    for await (const chunk of req) {
      const buf = Buffer.isBuffer(chunk) ? chunk : Buffer.from(chunk);
      total += buf.length;
      if (total > 2 * 1024 * 1024) {
        throw new Error("Request payload too large");
      }
      chunks.push(buf);
    }
    const raw = Buffer.concat(chunks).toString("utf8").trim();
    return raw ? JSON.parse(raw) : {};
  }
  sendJson(res, statusCode, body) {
    res.writeHead(statusCode, { "Content-Type": "application/json; charset=utf-8" });
    res.end(JSON.stringify(body));
  }
  async handleRemoteSshHttpRequest(req, res, pathname) {
    if (!this.allowRemoteSshControl) {
      this.sendJson(res, 403, { ok: false, error: "Remote-SSH control is disabled on this gateway." });
      return;
    }
    if (!this.isAuthorizedHttpRequest(req)) {
      this.sendJson(res, 401, { ok: false, error: "Unauthorized" });
      return;
    }
    this.touchActivity();
    if (pathname === "/remote-ssh/hosts" && req.method === "GET") {
      this.sendJson(res, 200, { ok: true, hosts: listSshConfigHosts() });
      return;
    }
    if (pathname === "/remote-ssh/status" && req.method === "GET") {
      this.sendJson(res, 200, { ok: true, tunnels: this.remoteSsh.listTunnels() });
      return;
    }
    if (pathname === "/remote-ssh/connect" && req.method === "POST") {
      try {
        const body = await this.readJsonBody(req);
        if (!body || typeof body.targetId !== "string" || typeof body.sshTarget !== "string") {
          this.sendJson(res, 400, {
            ok: false,
            stage: "ssh",
            code: "unknown",
            detail: "Missing required targetId or sshTarget.",
            stages: []
          });
          return;
        }
        const result = await this.remoteSsh.connect(body);
        this.sendJson(res, 200, result);
      } catch (err) {
        this.sendJson(res, 400, {
          ok: false,
          stage: "ssh",
          code: "unknown",
          detail: err instanceof Error ? err.message : String(err),
          stages: []
        });
      }
      return;
    }
    if (pathname === "/remote-ssh/disconnect" && req.method === "POST") {
      try {
        const body = await this.readJsonBody(req);
        if (!body?.targetId) {
          this.sendJson(res, 400, { ok: false, error: "Missing targetId" });
          return;
        }
        this.remoteForward.closeForTarget(body.targetId);
        const result = await this.remoteSsh.disconnect(body.targetId, Boolean(body.stopRemoteServer));
        this.sendJson(res, 200, result);
      } catch (err) {
        this.sendJson(res, 400, {
          ok: false,
          error: err instanceof Error ? err.message : String(err)
        });
      }
      return;
    }
    this.sendJson(res, 404, { ok: false, error: "Not Found" });
  }
  async handleRemoteForwardHttpRequest(req, res, pathname) {
    if (!this.allowRemoteSshControl) {
      this.sendJson(res, 403, {
        ok: false,
        code: "invalid_request",
        error: "Remote port forwarding control is disabled on this gateway."
      });
      return;
    }
    if (!this.isAuthorizedHttpRequest(req)) {
      this.sendJson(res, 401, { ok: false, code: "unknown", error: "Unauthorized" });
      return;
    }
    this.touchActivity();
    if (pathname === "/remote-forward/list" && req.method === "GET") {
      this.sendJson(res, 200, { ok: true, forwards: this.remoteForward.listForwards() });
      return;
    }
    if (pathname === "/remote-forward/open" && req.method === "POST") {
      try {
        const body = await this.readJsonBody(req);
        const result = await this.remoteForward.openForward(body);
        this.sendJson(res, 200, result);
      } catch (err) {
        this.sendJson(res, 400, {
          ok: false,
          code: "invalid_request",
          error: err instanceof Error ? err.message : String(err)
        });
      }
      return;
    }
    if (pathname === "/remote-forward/close" && req.method === "POST") {
      try {
        const body = await this.readJsonBody(req);
        if (!body?.targetId) {
          this.sendJson(res, 400, { ok: false, error: "Missing targetId" });
          return;
        }
        const closed = this.remoteForward.closeForTarget(
          body.targetId,
          typeof body.remotePort === "number" ? body.remotePort : void 0
        );
        this.sendJson(res, 200, { ok: true, closed });
      } catch (err) {
        this.sendJson(res, 400, {
          ok: false,
          error: err instanceof Error ? err.message : String(err)
        });
      }
      return;
    }
    this.sendJson(res, 404, { ok: false, error: "Not Found" });
  }
  rejectUpgrade(socket, statusCode, statusText) {
    try {
      socket.write(
        `HTTP/1.1 ${statusCode} ${statusText}\r
Connection: close\r
Content-Length: 0\r
\r
`
      );
    } catch {
    }
    socket.destroy();
  }
  handleHttpUpgrade(req, socket, head) {
    const origin = typeof req.headers.origin === "string" ? req.headers.origin : void 0;
    if (origin && !isAllowedGatewayOrigin(origin)) {
      this.rejectUpgrade(socket, 403, "Forbidden");
      return;
    }
    let url2;
    try {
      url2 = new URL(req.url ?? "/", `http://${this.host}:${this.boundPort || 80}`);
    } catch {
      this.rejectUpgrade(socket, 400, "Bad Request");
      return;
    }
    if (url2.pathname === "/ws") {
      if (!this.wss) {
        this.rejectUpgrade(socket, 503, "Service Unavailable");
        return;
      }
      this.wss.handleUpgrade(req, socket, head, (ws) => {
        this.wss.emit("connection", ws, req);
      });
      return;
    }
    if (url2.pathname === "/tunnel") {
      if (!this.tunnelWss) {
        this.rejectUpgrade(socket, 503, "Service Unavailable");
        return;
      }
      if (!this.isAuthorizedHttpRequest(req)) {
        this.rejectUpgrade(socket, 401, "Unauthorized");
        return;
      }
      const rawHost = url2.searchParams.get("host") ?? "127.0.0.1";
      const normalizedHost = normalizeLoopbackHostForTunnel(rawHost);
      if (!normalizedHost) {
        this.rejectUpgrade(socket, 403, "Forbidden");
        return;
      }
      const port = Number(url2.searchParams.get("port"));
      if (!Number.isInteger(port) || port < 1 || port > 65535) {
        this.rejectUpgrade(socket, 400, "Bad Request");
        return;
      }
      const probe = url2.searchParams.get("probe") === "1";
      this.tunnelWss.handleUpgrade(req, socket, head, (ws) => {
        this.handleTunnelWsConnection(ws, normalizedHost, port, probe);
      });
      return;
    }
    this.rejectUpgrade(socket, 404, "Not Found");
  }
  connectLoopbackTcp(normalizedHost, port, timeoutMs) {
    const candidates = normalizedHost === "::1" ? ["::1", "127.0.0.1"] : normalizedHost === "localhost" || normalizedHost === "127.0.0.1" ? ["127.0.0.1", "::1"] : [normalizedHost];
    const attempt = (host, ms) => new Promise((resolve, reject) => {
      const tcp = import_node_net3.default.connect({ host, port });
      tcp.setNoDelay(true);
      let settled = false;
      const timer = setTimeout(() => {
        if (settled) return;
        settled = true;
        tcp.destroy();
        const err = new Error(`Timed out connecting to ${host}:${port}`);
        err.code = "ETIMEDOUT";
        reject(err);
      }, ms);
      tcp.once("connect", () => {
        if (settled) return;
        settled = true;
        clearTimeout(timer);
        resolve(tcp);
      });
      tcp.once("error", (err) => {
        if (settled) return;
        settled = true;
        clearTimeout(timer);
        tcp.destroy();
        reject(err);
      });
    });
    return (async () => {
      let lastError;
      for (const host of candidates) {
        try {
          return await attempt(host, timeoutMs);
        } catch (err) {
          lastError = err;
          const code = err?.code;
          if (code !== "ECONNREFUSED" && code !== "EADDRNOTAVAIL" && code !== "ENETUNREACH") {
            throw err;
          }
        }
      }
      throw lastError ?? new Error(`Failed to connect to ${normalizedHost}:${port}`);
    })();
  }
  handleTunnelWsConnection(ws, remoteHost, remotePort, probe) {
    this.touchActivity();
    this.activeTunnelSockets.add(ws);
    const removeWs = () => {
      this.activeTunnelSockets.delete(ws);
    };
    if (probe) {
      let closedEarly = false;
      ws.once("close", () => {
        closedEarly = true;
        removeWs();
      });
      ws.once("error", () => {
        closedEarly = true;
        removeWs();
      });
      void this.connectLoopbackTcp(remoteHost, remotePort, 1800).then(
        (tcp) => {
          tcp.destroy();
          if (!closedEarly && ws.readyState === ws.OPEN) {
            ws.close(1e3, "ok");
          }
          removeWs();
        },
        (err) => {
          const code = err?.code || "ECONNREFUSED";
          if (!closedEarly && ws.readyState === ws.OPEN) {
            ws.close(4502, code);
          }
          removeWs();
        }
      );
      return;
    }
    let tcpSocket = null;
    let wsClosed = false;
    const pendingChunks = [];
    let pendingBytes = 0;
    const MAX_PENDING_BYTES = 4 * 1024 * 1024;
    const toBuffer = (data) => {
      if (Buffer.isBuffer(data)) return data;
      if (Array.isArray(data)) return Buffer.concat(data);
      return Buffer.from(data);
    };
    const writeToTcp = (tcp, buf) => {
      if (tcp.destroyed) return;
      const ok = tcp.write(buf);
      if (!ok) {
        ws.pause();
        tcp.once("drain", () => {
          if (ws.readyState === ws.OPEN) {
            ws.resume();
          }
        });
      }
    };
    ws.on("message", (data) => {
      this.touchActivity();
      const buf = toBuffer(data);
      if (tcpSocket) {
        writeToTcp(tcpSocket, buf);
        return;
      }
      pendingBytes += buf.length;
      if (pendingBytes > MAX_PENDING_BYTES) {
        ws.close(1009, "Buffer overflow");
        return;
      }
      pendingChunks.push(buf);
    });
    ws.on("close", () => {
      wsClosed = true;
      removeWs();
      if (tcpSocket && !tcpSocket.destroyed) {
        tcpSocket.end();
      }
    });
    ws.on("error", () => {
      wsClosed = true;
      removeWs();
      if (tcpSocket && !tcpSocket.destroyed) {
        tcpSocket.destroy();
      }
    });
    void this.connectLoopbackTcp(remoteHost, remotePort, 5e3).then(
      (tcp) => {
        if (wsClosed || ws.readyState !== ws.OPEN) {
          tcp.destroy();
          removeWs();
          return;
        }
        tcpSocket = tcp;
        for (const chunk of pendingChunks) {
          writeToTcp(tcp, chunk);
        }
        pendingChunks.length = 0;
        pendingBytes = 0;
        tcp.on("data", (chunk) => {
          this.touchActivity();
          if (ws.readyState !== ws.OPEN) {
            tcp.destroy();
            return;
          }
          if (ws.bufferedAmount > 512 * 1024) {
            tcp.pause();
            ws.send(chunk, { binary: true }, () => {
              if (!tcp.destroyed) tcp.resume();
            });
          } else {
            ws.send(chunk, { binary: true });
          }
        });
        tcp.on("end", () => {
          if (ws.readyState === ws.OPEN) {
            ws.close(1e3);
          }
        });
        tcp.on("error", (err) => {
          if (ws.readyState === ws.OPEN) {
            ws.close(4502, err.code || "TCP_ERROR");
          }
        });
        tcp.on("close", () => {
          if (ws.readyState === ws.OPEN) {
            ws.close(1e3);
          }
        });
      },
      (err) => {
        const code = err?.code || "ECONNREFUSED";
        if (!wsClosed && ws.readyState === ws.OPEN) {
          ws.close(4502, code);
        }
        removeWs();
      }
    );
  }
  async handleWorkspaceContextRequest(req, res, url2) {
    if (req.method !== "GET" && req.method !== "HEAD") {
      this.sendJson(res, 405, { error: "Method Not Allowed" });
      return;
    }
    res.setHeader("Referrer-Policy", "no-referrer");
    const rootPath = url2.searchParams.get("root") ?? "";
    const ticket = url2.searchParams.get("ticket");
    const authorized = this.isAuthorizedHttpRequest(req) || this.workspaceTickets.verify(ticket, { scope: "context", root: rootPath || void 0 });
    if (!authorized) {
      this.sendJson(res, 401, { error: "Unauthorized" });
      return;
    }
    const maxCharsParam = Number.parseInt(url2.searchParams.get("maxChars") ?? "", 10);
    const maxChars = Number.isFinite(maxCharsParam) ? maxCharsParam : 24e3;
    const recentImagesOnly = url2.searchParams.get("recentImages") === "1";
    const maxImagesParam = Number.parseInt(url2.searchParams.get("maxImages") ?? "", 10);
    const maxImages = Number.isFinite(maxImagesParam) ? Math.max(1, Math.min(24, maxImagesParam)) : 12;
    this.touchActivity();
    const result = await buildWorkspaceContextSummary({
      action: "context-summary",
      root: rootPath,
      maxChars
    });
    if (!result.ok || result.action !== "context-summary") {
      this.sendJson(res, 400, { error: !result.ok ? result.error : "Failed to build context summary." });
      return;
    }
    const esc2 = (value) => value.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
    const allImageEntries = result.files.filter((f) => f.kind === "image");
    const filteredImageEntries = recentImagesOnly ? allImageEntries.filter((f) => f.recent) : allImageEntries;
    const imageEntries = filteredImageEntries.slice(0, maxImages);
    const contextTicket = this.workspaceTickets.issue({ scope: "context", root: result.root });
    const mediaTicket = this.workspaceTickets.issue({ scope: "media", root: result.root });
    const toggleParams = new URLSearchParams({ root: result.root, ticket: contextTicket.ticket, maxChars: String(maxChars) });
    if (!recentImagesOnly) {
      toggleParams.set("recentImages", "1");
    } else {
      toggleParams.set("maxImages", "24");
    }
    const toggleHref = `/workspace/context?${toggleParams.toString()}`;
    const expandParams = new URLSearchParams({ root: result.root, ticket: contextTicket.ticket, maxChars: String(maxChars), maxImages: "24" });
    const expandHref = `/workspace/context?${expandParams.toString()}`;
    const imagesHtml = allImageEntries.length > 0 ? `<div class="section-head">
    <h2>2. \u56FE\u7247\u8D44\u6E90\uFF08\u663E\u793A ${imageEntries.length} / ${filteredImageEntries.length} \u5F20\uFF09</h2>
    <div class="section-actions">
      ${imageEntries.length > 1 ? '<button type="button" class="ctx-btn" id="btn-copy-collage">\u62FC\u56FE\u5E76\u590D\u5236 (\u524D 4 \u5F20)</button>' : ""}
      <a class="ctx-btn" href="${esc2(toggleHref)}">${recentImagesOnly ? "\u663E\u793A\u5168\u90E8\u56FE\u7247" : "\u4EC5\u770B\u6700\u8FD1 24h"}</a>
      ${!recentImagesOnly && filteredImageEntries.length > maxImages && maxImages < 24 ? `<a class="ctx-btn" href="${esc2(expandHref)}">\u5C55\u5F00\u81F3 24 \u5F20</a>` : ""}
    </div>
  </div>
  ${imageEntries.length === 0 ? '<p class="meta">\u6700\u8FD1 24 \u5C0F\u65F6\u5185\u6682\u65E0\u65B0\u589E\u6216\u4FEE\u6539\u7684\u56FE\u7247\u3002</p>' : `<div class="image-grid">
    ${imageEntries.map((f, idx) => {
      const imgParams = new URLSearchParams({
        path: f.fullPath,
        root: result.root,
        ticket: mediaTicket.ticket
      });
      const imgSrc = `/workspace/media?${imgParams.toString()}`;
      return `<figure class="image-card">
      <figcaption>
        <span><code>${esc2(f.relativePath)}</code> (${f.size} bytes)</span>
        <button type="button" class="ctx-btn ctx-copy-img" data-idx="${idx}">\u590D\u5236\u56FE\u7247</button>
      </figcaption>
      <img src="${esc2(imgSrc)}" alt="${esc2(f.relativePath)}" data-name="${esc2(f.relativePath)}" loading="eager" />
    </figure>`;
    }).join("\n    ")}
  </div>`}` : "";
    const excerptsHtml = result.files.filter((f) => typeof f.content === "string" && f.content.length > 0).map(
      (f) => `<section>
  <h3>${esc2(f.relativePath)}${f.truncated ? " [truncated]" : ""}</h3>
  <pre><code>${esc2(f.content)}</code></pre>
</section>`
    ).join("\n");
    const omittedHtml = result.files.filter((f) => (typeof f.content !== "string" || f.content.length === 0) && f.kind !== "image").map((f) => `<li><code>${esc2(f.relativePath)}</code> (${f.size} bytes${f.omittedReason ? ` \xB7 ${esc2(f.omittedReason)}` : ""})</li>`).join("\n");
    const geminiFaviconSvg = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><path d="M20.616 10.835a14.147 14.147 0 01-4.45-3.001 14.111 14.111 0 01-3.678-6.452.503.503 0 00-.975 0 14.134 14.134 0 01-3.679 6.452 14.155 14.155 0 01-4.45 3.001c-.65.28-1.318.505-2.002.678a.502.502 0 000 .975c.684.172 1.35.397 2.002.677a14.147 14.147 0 014.45 3.001 14.112 14.112 0 013.679 6.453.502.502 0 00.975 0c.172-.685.397-1.351.677-2.003a14.145 14.145 0 013.001-4.45 14.113 14.113 0 016.453-3.678.503.503 0 000-.975 13.245 13.245 0 01-2.003-.678z" fill="#3186FF"/><path d="M20.616 10.835a14.147 14.147 0 01-4.45-3.001 14.111 14.111 0 01-3.678-6.452.503.503 0 00-.975 0 14.134 14.134 0 01-3.679 6.452 14.155 14.155 0 01-4.45 3.001c-.65.28-1.318.505-2.002.678a.502.502 0 000 .975c.684.172 1.35.397 2.002.677a14.147 14.147 0 014.45 3.001 14.112 14.112 0 013.679 6.453.502.502 0 00.975 0c.172-.685.397-1.351.677-2.003a14.145 14.145 0 013.001-4.45 14.113 14.113 0 016.453-3.678.503.503 0 000-.975 13.245 13.245 0 01-2.003-.678z" fill="url(#g0)"/><path d="M20.616 10.835a14.147 14.147 0 01-4.45-3.001 14.111 14.111 0 01-3.678-6.452.503.503 0 00-.975 0 14.134 14.134 0 01-3.679 6.452 14.155 14.155 0 01-4.45 3.001c-.65.28-1.318.505-2.002.678a.502.502 0 000 .975c.684.172 1.35.397 2.002.677a14.147 14.147 0 014.45 3.001 14.112 14.112 0 013.679 6.453.502.502 0 00.975 0c.172-.685.397-1.351.677-2.003a14.145 14.145 0 013.001-4.45 14.113 14.113 0 016.453-3.678.503.503 0 000-.975 13.245 13.245 0 01-2.003-.678z" fill="url(#g1)"/><path d="M20.616 10.835a14.147 14.147 0 01-4.45-3.001 14.111 14.111 0 01-3.678-6.452.503.503 0 00-.975 0 14.134 14.134 0 01-3.679 6.452 14.155 14.155 0 01-4.45 3.001c-.65.28-1.318.505-2.002.678a.502.502 0 000 .975c.684.172 1.35.397 2.002.677a14.147 14.147 0 014.45 3.001 14.112 14.112 0 013.679 6.453.502.502 0 00.975 0c.172-.685.397-1.351.677-2.003a14.145 14.145 0 013.001-4.45 14.113 14.113 0 016.453-3.678.503.503 0 000-.975 13.245 13.245 0 01-2.003-.678z" fill="url(#g2)"/><defs><linearGradient id="g0" x1="7" x2="11" y1="15.5" y2="12" gradientUnits="userSpaceOnUse"><stop stop-color="#08B962"/><stop offset="1" stop-color="#08B962" stop-opacity="0"/></linearGradient><linearGradient id="g1" x1="8" x2="11.5" y1="5.5" y2="11" gradientUnits="userSpaceOnUse"><stop stop-color="#F94543"/><stop offset="1" stop-color="#F94543" stop-opacity="0"/></linearGradient><linearGradient id="g2" x1="3.5" x2="17.5" y1="13.5" y2="12" gradientUnits="userSpaceOnUse"><stop stop-color="#FABC12"/><stop offset=".46" stop-color="#FABC12" stop-opacity="0"/></linearGradient></defs></svg>';
    const geminiFaviconHref = `data:image/svg+xml,${encodeURIComponent(geminiFaviconSvg)}`;
    const html = `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<link rel="icon" type="image/svg+xml" href="${geminiFaviconHref}">
<title>Gemini \u4E0A\u4E0B\u6587 \xB7 ${esc2(result.name)} \xB7 Danmo</title>
<style>
  body { font-family: system-ui, -apple-system, sans-serif; max-width: 960px; margin: 24px auto; padding: 0 16px; line-height: 1.6; color: #1f2328; }
  pre { background: #f6f8fa; padding: 12px 14px; border-radius: 8px; overflow: auto; white-space: pre-wrap; word-break: break-word; font-size: 13px; }
  h1 { font-size: 1.5rem; margin: 6px 0 4px; }
  .gemini-bind-badge { display: inline-flex; align-items: center; gap: 6px; padding: 3px 10px; border-radius: 999px; background: #eef4ff; border: 1px solid #c6dcff; color: #1a56db; font-size: 12px; font-weight: 600; }
  .gemini-bind-badge svg { width: 14px; height: 14px; flex-shrink: 0; }
  .meta { color: #59636e; font-size: 13px; margin-bottom: 20px; }
  .section-head { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 10px; margin: 18px 0 10px; }
  .section-head h2 { margin: 0; }
  .section-actions { display: flex; flex-wrap: wrap; gap: 8px; }
  .ctx-btn { display: inline-flex; align-items: center; padding: 4px 10px; border: 1px solid #d0d7de; border-radius: 999px; background: #f6f8fa; color: #1f2328; font-size: 12px; text-decoration: none; cursor: pointer; }
  .ctx-btn:hover { background: #eaeef2; }
  .image-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(300px, 1fr)); gap: 14px; margin: 12px 0 20px; }
  .image-card { margin: 0; padding: 10px; border: 1px solid #d0d7de; border-radius: 8px; background: #fff; }
  .image-card figcaption { display: flex; align-items: center; justify-content: space-between; gap: 8px; font-size: 12px; color: #59636e; margin-bottom: 8px; word-break: break-all; }
  .image-card img { display: block; width: 100%; max-height: 460px; object-fit: contain; border-radius: 6px; background: #f6f8fa; }
</style>
</head>
<body>
<article>
  <div class="gemini-bind-badge">${geminiFaviconSvg}<span>\u5DF2\u7ED1\u5B9A Gemini \u4FA7\u8FB9\u680F \xB7 \u6309 Alt+G \u8F93\u5165 @ \u5373\u53EF\u5F15\u7528</span></div>
  <h1>Gemini \u4E0A\u4E0B\u6587\u6C47\u603B\uFF1A${esc2(result.name)}</h1>
  <p class="meta">\u76EE\u5F55\uFF1A<code>${esc2(result.root)}</code> \xB7 ${result.totalDirs} \u4E2A\u76EE\u5F55 / ${result.totalFiles} \u4E2A\u6587\u4EF6 \xB7 \u5DF2\u7528 ${result.usedChars} / ${result.charBudget} \u5B57\u7B26</p>
  <h2>1. \u76EE\u5F55\u7ED3\u6784</h2>
  <pre><code>${esc2(result.tree)}</code></pre>
  ${imagesHtml}
  <h2>${allImageEntries.length > 0 ? "3" : "2"}. \u6838\u5FC3\u6587\u6863\u4E0E\u4EE3\u7801\u6B63\u6587</h2>
  ${excerptsHtml || "<p>\u6682\u65E0\u53EF\u63D0\u53D6\u6B63\u6587\u3002</p>"}
  ${omittedHtml ? `<h2>${allImageEntries.length > 0 ? "4" : "3"}. \u5176\u4ED6\u7701\u7565\u6E05\u5355</h2><ul>${omittedHtml}</ul>` : ""}
</article>
<script>
(function () {
  function toPngBlob(canvas) {
    return new Promise(function (resolve, reject) {
      canvas.toBlob(function (blob) {
        if (blob) resolve(blob);
        else reject(new Error('Canvas export failed'));
      }, 'image/png');
    });
  }
  async function writePng(blob) {
    await navigator.clipboard.write([new ClipboardItem({ 'image/png': blob })]);
  }
  function flash(btn, text) {
    var orig = btn.textContent;
    btn.textContent = text;
    setTimeout(function () { btn.textContent = orig; }, 2200);
  }
  document.querySelectorAll('.ctx-copy-img').forEach(function (btn) {
    btn.addEventListener('click', async function () {
      var card = btn.closest('.image-card');
      var img = card && card.querySelector('img');
      if (!img || !img.complete || !img.naturalWidth) return;
      try {
        var maxSide = 2048;
        var scale = Math.min(1, maxSide / Math.max(img.naturalWidth, img.naturalHeight));
        var canvas = document.createElement('canvas');
        canvas.width = Math.max(1, Math.round(img.naturalWidth * scale));
        canvas.height = Math.max(1, Math.round(img.naturalHeight * scale));
        canvas.getContext('2d').drawImage(img, 0, 0, canvas.width, canvas.height);
        await writePng(await toPngBlob(canvas));
        flash(btn, '\u5DF2\u590D\u5236 (Ctrl+V)');
      } catch (e) {
        flash(btn, '\u590D\u5236\u5931\u8D25');
      }
    });
  });
  var collageBtn = document.getElementById('btn-copy-collage');
  if (collageBtn) {
    collageBtn.addEventListener('click', async function () {
      var imgs = Array.from(document.querySelectorAll('.image-card img')).filter(function (el) {
        return el.complete && el.naturalWidth > 0;
      }).slice(0, 4);
      if (!imgs.length) return;
      try {
        var cols = imgs.length === 1 ? 1 : 2;
        var rows = Math.ceil(imgs.length / cols);
        var cellW = 720, labelH = 28, pad = 16;
        var cellHeights = imgs.map(function (im) { return Math.round(cellW * (im.naturalHeight / im.naturalWidth)); });
        var rowHeights = [];
        for (var r = 0; r < rows; r++) {
          var h0 = cellHeights[r * cols] || 0;
          var h1 = (r * cols + 1 < imgs.length) ? cellHeights[r * cols + 1] : 0;
          rowHeights.push(Math.max(h0, h1) + labelH);
        }
        var totalW = cols * cellW + (cols + 1) * pad;
        var totalH = rowHeights.reduce(function (a, b) { return a + b; }, 0) + (rows + 1) * pad;
        var canvas = document.createElement('canvas');
        canvas.width = totalW;
        canvas.height = totalH;
        var ctx = canvas.getContext('2d');
        ctx.fillStyle = '#ffffff';
        ctx.fillRect(0, 0, totalW, totalH);
        ctx.font = '600 15px system-ui, sans-serif';
        var y = pad;
        for (var r2 = 0; r2 < rows; r2++) {
          for (var c = 0; c < cols; c++) {
            var idx = r2 * cols + c;
            if (idx >= imgs.length) break;
            var im = imgs[idx];
            var x = pad + c * (cellW + pad);
            ctx.fillStyle = '#1f2328';
            ctx.fillText(im.dataset.name || ('Image ' + (idx + 1)), x, y + 18);
            ctx.drawImage(im, x, y + labelH, cellW, cellHeights[idx]);
          }
          y += rowHeights[r2] + pad;
        }
        await writePng(await toPngBlob(canvas));
        flash(collageBtn, '\u5DF2\u590D\u5236\u62FC\u56FE (Ctrl+V)');
      } catch (e) {
        flash(collageBtn, '\u62FC\u56FE\u5931\u8D25');
      }
    });
  }
})();
</script>
</body>
</html>`;
    const buf = Buffer.from(html, "utf8");
    res.writeHead(200, {
      "Content-Type": "text/html; charset=utf-8",
      "Content-Length": String(buf.length),
      "Cache-Control": "no-store"
    });
    if (req.method === "HEAD") {
      res.end();
      return;
    }
    res.end(buf);
  }
  async handleWorkspaceMediaRequest(req, res, url2) {
    if (req.method !== "GET" && req.method !== "HEAD") {
      this.sendJson(res, 405, { error: "Method Not Allowed" });
      return;
    }
    res.setHeader("Referrer-Policy", "no-referrer");
    const filePath = url2.searchParams.get("path") ?? "";
    const rootPath = url2.searchParams.get("root") || void 0;
    const ticket = url2.searchParams.get("ticket");
    const authorized = this.isAuthorizedHttpRequest(req) || this.workspaceTickets.verify(ticket, {
      scope: "media",
      root: rootPath,
      path: filePath || void 0
    });
    if (!authorized) {
      this.sendJson(res, 401, { error: "Unauthorized" });
      return;
    }
    const mime = mediaMimeForPath(filePath);
    if (!mime) {
      this.sendJson(res, 415, { error: "Unsupported media type" });
      return;
    }
    this.touchActivity();
    try {
      const { resolved, stat } = await resolveWorkspaceFile(filePath, rootPath);
      const total = stat.size;
      const rangeHeader = req.headers.range;
      res.setHeader("Accept-Ranges", "bytes");
      res.setHeader("Cache-Control", "no-store");
      res.setHeader("Content-Type", mime);
      if (rangeHeader) {
        const match = /^bytes=(\d*)-(\d*)$/i.exec(rangeHeader.trim());
        if (!match || !match[1] && !match[2]) {
          res.writeHead(416, { "Content-Range": `bytes */${total}` });
          res.end();
          return;
        }
        let start;
        let end;
        if (!match[1]) {
          const suffix = Number.parseInt(match[2], 10);
          start = Math.max(0, total - suffix);
          end = total - 1;
        } else {
          start = Number.parseInt(match[1], 10);
          end = match[2] ? Math.min(total - 1, Number.parseInt(match[2], 10)) : total - 1;
        }
        if (total === 0 || start >= total || start > end || Number.isNaN(start) || Number.isNaN(end)) {
          res.writeHead(416, { "Content-Range": `bytes */${total}` });
          res.end();
          return;
        }
        res.writeHead(206, {
          "Content-Range": `bytes ${start}-${end}/${total}`,
          "Content-Length": String(end - start + 1)
        });
        if (req.method === "HEAD") {
          res.end();
          return;
        }
        const stream2 = import_node_fs12.default.createReadStream(resolved, { start, end });
        res.on("close", () => stream2.destroy());
        stream2.on("error", () => {
          if (!res.destroyed) res.destroy();
        });
        stream2.pipe(res);
        return;
      }
      res.writeHead(200, { "Content-Length": String(total) });
      if (req.method === "HEAD") {
        res.end();
        return;
      }
      const stream = import_node_fs12.default.createReadStream(resolved);
      res.on("close", () => stream.destroy());
      stream.on("error", () => {
        if (!res.destroyed) res.destroy();
      });
      stream.pipe(res);
    } catch (error2) {
      const message = error2 instanceof Error ? error2.message : String(error2);
      const status = /outside this workspace|Invalid workspace/i.test(message) ? 403 : 404;
      this.sendJson(res, status, { error: message });
    }
  }
  async handleWorkspaceTicketRequest(req, res) {
    if (req.method !== "POST") {
      this.sendJson(res, 405, { ok: false, error: "Method Not Allowed" });
      return;
    }
    if (!this.isAuthorizedHttpRequest(req)) {
      this.sendJson(res, 401, { ok: false, error: "Unauthorized" });
      return;
    }
    this.touchActivity();
    let body;
    try {
      body = await this.readJsonBody(req);
    } catch (err) {
      this.sendJson(res, 400, {
        ok: false,
        error: err instanceof Error ? err.message : "Invalid JSON request body"
      });
      return;
    }
    if (body.scope !== "context" && body.scope !== "media") {
      this.sendJson(res, 400, { ok: false, error: "Invalid ticket scope" });
      return;
    }
    const { ticket, expiresAt } = this.workspaceTickets.issue({
      scope: body.scope,
      root: typeof body.root === "string" && body.root ? body.root : void 0,
      path: typeof body.path === "string" && body.path ? body.path : void 0
    });
    this.sendJson(res, 200, { ok: true, ticket, expiresAt });
  }
  async handleHttpRequest(req, res) {
    const origin = typeof req.headers.origin === "string" ? req.headers.origin : void 0;
    if (origin && !isAllowedGatewayOrigin(origin)) {
      this.sendJson(res, 403, { error: "Forbidden origin" });
      return;
    }
    if (origin) {
      res.setHeader("Access-Control-Allow-Origin", origin);
      res.setHeader("Vary", "Origin");
    }
    res.setHeader(
      "Access-Control-Allow-Headers",
      "Content-Type, Authorization, Range, MCP-Session-Id, MCP-Protocol-Version"
    );
    res.setHeader("Access-Control-Expose-Headers", "Accept-Ranges, Content-Range, Content-Length, Content-Type");
    res.setHeader("Access-Control-Allow-Methods", "GET, HEAD, POST, DELETE, OPTIONS");
    if (req.method === "OPTIONS") {
      res.writeHead(204);
      res.end();
      return;
    }
    const url2 = new URL(req.url ?? "/", `http://${this.host}:${this.boundPort || 80}`);
    if (url2.pathname === "/health") {
      const payload = JSON.stringify({
        ok: true,
        bundleHash: this.bundleHash,
        capabilities: {
          portForward: true,
          agentDeploy: true,
          workspaceStream: true,
          remoteSsh: this.allowRemoteSshControl,
          remoteForwardControl: this.allowRemoteSshControl
        },
        status: this.getRuntimeStatus()
      });
      res.writeHead(200, { "Content-Type": "application/json; charset=utf-8" });
      res.end(payload);
      return;
    }
    if (url2.pathname === "/workspace/ticket") {
      await this.handleWorkspaceTicketRequest(req, res);
      return;
    }
    if (url2.pathname === "/workspace/media") {
      await this.handleWorkspaceMediaRequest(req, res, url2);
      return;
    }
    if (url2.pathname === "/workspace/context") {
      await this.handleWorkspaceContextRequest(req, res, url2);
      return;
    }
    if (url2.pathname === "/mcp") {
      await this.mcpServer.handleHttpRequest(req, res);
      return;
    }
    if (url2.pathname.startsWith("/remote-ssh/")) {
      await this.handleRemoteSshHttpRequest(req, res, url2.pathname);
      return;
    }
    if (url2.pathname.startsWith("/remote-forward/")) {
      await this.handleRemoteForwardHttpRequest(req, res, url2.pathname);
      return;
    }
    res.writeHead(404, { "Content-Type": "application/json; charset=utf-8" });
    res.end(JSON.stringify({ error: "Not Found" }));
  }
  handleWsConnection(socket, req) {
    this.touchActivity();
    const url2 = new URL(req.url ?? "/ws", `http://${this.host}:${this.boundPort}`);
    const queryRole = url2.searchParams.get("role");
    const ctx = {
      socket,
      adapterRequests: /* @__PURE__ */ new Map(),
      authenticated: false,
      role: queryRole === "background" || queryRole === "sidepanel" ? queryRole : null,
      authTimer: setTimeout(() => {
        ctx.authTimer = null;
        if (!ctx.authenticated && socket.readyState === socket.OPEN) {
          socket.close(4001, "Auth timeout");
        }
      }, 1e4)
    };
    this.clients.set(socket, ctx);
    socket.on("message", (raw) => {
      this.touchActivity();
      void this.handleWsMessage(ctx, raw.toString("utf8"));
    });
    socket.on("close", () => {
      if (ctx.authTimer) {
        clearTimeout(ctx.authTimer);
        ctx.authTimer = null;
      }
      for (const controller of ctx.adapterRequests.values()) controller.abort();
      this.clients.delete(socket);
      this.refreshBridgeDispatcher();
      this.touchActivity();
      log("info", "ws", "Client disconnected", { remainingClients: this.clients.size });
    });
    socket.on("error", (err) => {
      log("warn", "ws", "WebSocket client error", { error: err.message });
    });
  }
  checkCliUpdates(adapters) {
    if (!this.registry.updates.due()) return;
    void this.registry.checkUpdates(adapters).then(async (changed) => {
      if (changed) this.broadcast({ type: "adapters.updated", adapters: await this.registry.listInfo() });
    }).catch((err) => log("warn", "updates", String(err)));
  }
  async sendAuthOk(socket) {
    const adapters = await this.registry.listInfo();
    this.sendTo(socket, {
      type: "auth.ok",
      status: this.getRuntimeStatus(),
      adapters,
      deployJobs: this.deployManager.listJobs()
    });
    this.checkCliUpdates(adapters);
  }
  refreshBridgeDispatcher() {
    let target = null;
    for (const ctx of this.clients.values()) {
      if (!ctx.authenticated || ctx.role === "workspace") continue;
      if (ctx.role === "background") {
        target = ctx;
        break;
      }
      if (!target) {
        target = ctx;
      }
    }
    if (!target) {
      this.bridge.setDispatcher(null);
      return;
    }
    const socket = target.socket;
    this.bridge.setDispatcher((request) => {
      if (socket.readyState !== socket.OPEN) return false;
      this.sendTo(socket, { type: "browser.tool.call", payload: request });
      return true;
    });
  }
  async queryHistory(query, progress) {
    if (query.action === "list" && !query.adapterId) return this.history.list(progress);
    if (query.action === "read" && query.session.source === "file") return this.history.read(query.session);
    const adapterId = query.action === "list" ? query.adapterId : query.session.adapterId;
    if (!adapterId || !BUILTIN_ACP_PRESETS.some((preset) => preset.id === adapterId)) {
      throw new Error("Unknown history provider.");
    }
    const adapter = this.registry.get(adapterId);
    if (!adapter?.history) throw new Error("History unavailable.");
    const key = (id) => JSON.stringify([adapterId, id]);
    if (query.action !== "list") {
      const session = this.listed.get(key(query.session.nativeId));
      if (!session || query.session.source !== "acp") throw new Error("Refresh the session list.");
      if (query.action === "delete" && (!session.deletable || [...this.sessions.values()].some((s) => (s.adapterId === adapterId || s.adapterId + "-acp" === adapterId) && s.nativeId === session.nativeId))) {
        throw new Error("Cannot delete an active or protected session.");
      }
      query = { action: query.action, session };
    }
    const result = await adapter.history({
      sessionId: import_node_crypto12.default.randomUUID(),
      bridge: this.bridge,
      emit: () => {
      },
      token: "",
      mcpUrl: "",
      probeSignal: AbortSignal.timeout(3e4)
    }, query);
    if (query.action === "list" && !query.cursor && !result.error && result.sessions) {
      for (const [id, previous] of this.listed) {
        if (previous.adapterId === adapterId) this.listed.delete(id);
      }
    }
    for (const session of result.sessions ?? []) this.listed.set(key(session.nativeId), session);
    if (query.action === "delete") this.listed.delete(key(query.session.nativeId));
    return result;
  }
  async handleWsMessage(ctx, raw) {
    let msg;
    try {
      msg = JSON.parse(raw);
    } catch {
      this.sendTo(ctx.socket, { type: "error", message: "Invalid JSON message" });
      return;
    }
    if (msg.type === "auth") {
      if (!timingSafeTokenEqual(msg.token, this.token)) {
        this.sendTo(ctx.socket, { type: "auth.error", message: "Invalid gateway token" });
        ctx.socket.close(4001, "Unauthorized");
        return;
      }
      if (ctx.authTimer) {
        clearTimeout(ctx.authTimer);
        ctx.authTimer = null;
      }
      ctx.authenticated = true;
      ctx.role = msg.clientRole;
      this.refreshBridgeDispatcher();
      if (ctx.role === "workspace") {
        this.sendTo(ctx.socket, { type: "auth.ok", status: this.getRuntimeStatus(), adapters: [] });
      } else {
        await this.sendAuthOk(ctx.socket);
      }
      return;
    }
    if (!ctx.authenticated) {
      this.sendTo(ctx.socket, { type: "auth.error", message: "Authenticate before sending frames" });
      return;
    }
    if (ctx.role === "workspace" && msg.type !== "workspace.preview") return;
    switch (msg.type) {
      case "ping": {
        this.sendTo(ctx.socket, { type: "pong", timestamp: msg.timestamp });
        return;
      }
      case "history.query": {
        const result = await this.queryHistory(msg.query, (completed, total) => {
          this.sendTo(ctx.socket, { type: "history.progress", requestId: msg.requestId, completed, total });
        }).catch((err) => ({
          error: err instanceof Error ? err.message : "History unavailable."
        }));
        this.sendTo(ctx.socket, { type: "history.result", requestId: msg.requestId, result });
        return;
      }
      case "adapters.list": {
        const adapters = await this.registry.listInfo();
        this.sendTo(ctx.socket, {
          type: "adapters.list.result",
          requestId: msg.requestId,
          adapters
        });
        return;
      }
      case "adapters.models.cancel":
      case "adapters.usage.cancel":
      case "adapters.auth.cancel": {
        ctx.adapterRequests.get(msg.requestId)?.abort();
        return;
      }
      case "adapters.usage":
      case "adapters.models": {
        if (typeof msg.requestId !== "string" || msg.requestId.length > 80 || ctx.adapterRequests.has(msg.requestId)) return;
        const adapter = this.registry.get(msg.adapterId);
        const reply = { type: "adapters.models.result", requestId: msg.requestId };
        const usageReply = { type: "adapters.usage.result", requestId: msg.requestId };
        if (!adapter || ctx.adapterRequests.size >= 3) {
          this.sendTo(ctx.socket, msg.type === "adapters.usage" ? usageReply : { ...reply, reason: "unavailable" });
          return;
        }
        const controller = new AbortController();
        ctx.adapterRequests.set(msg.requestId, controller);
        try {
          const probe = {
            sessionId: import_node_crypto12.default.randomUUID(),
            cwd: resolveValidatedSessionCwd(msg.cwd),
            bridge: this.bridge,
            mcpUrl: "",
            token: "",
            probeSignal: AbortSignal.any([controller.signal, AbortSignal.timeout(msg.type === "adapters.usage" ? 12e3 : 3e4)]),
            emit: () => {
            }
          };
          if (msg.type === "adapters.usage") {
            const usage = await adapter.readUsage?.(probe, msg.provider);
            if (!controller.signal.aborted) this.sendTo(ctx.socket, { ...usageReply, usage });
            return;
          }
          const catalog = await adapter.readModelCatalog?.(probe);
          if (!controller.signal.aborted) {
            this.sendTo(ctx.socket, catalog?.models.length ? { ...reply, catalog } : { ...reply, reason: "unavailable" });
          }
        } catch (error2) {
          if (!controller.signal.aborted) {
            const authRequired = error2 instanceof RequestError && error2.code === -32e3;
            this.sendTo(ctx.socket, msg.type === "adapters.usage" ? usageReply : { ...reply, reason: authRequired ? "auth_required" : "failed" });
          }
        } finally {
          ctx.adapterRequests.delete(msg.requestId);
        }
        return;
      }
      case "adapters.auth": {
        const adapter = this.registry.get(msg.adapterId);
        if (typeof msg.requestId !== "string" || msg.requestId.length > 80 || ctx.adapterRequests.has(msg.requestId)) return;
        if (!adapter || ctx.adapterRequests.size >= 3 || msg.action === "verify" && msg.model !== void 0 && (typeof msg.model !== "string" || msg.model.length > 256 || /[\0\r\n]/.test(msg.model)) || msg.action === "login" && (typeof msg.methodId !== "string" || msg.methodId.length > 256)) {
          this.sendTo(ctx.socket, {
            type: "adapters.auth.result",
            requestId: msg.requestId,
            result: { status: "failed", reason: "unavailable" }
          });
          return;
        }
        const controller = new AbortController();
        ctx.adapterRequests.set(msg.requestId, controller);
        const timeout = msg.action === "login" ? 18e4 : msg.action === "verify" ? 75e3 : 2e4;
        try {
          const signal = AbortSignal.any([controller.signal, AbortSignal.timeout(timeout)]);
          const result = await runAgentAuth(adapter, msg, signal, this.bridge);
          this.sendTo(ctx.socket, { type: "adapters.auth.result", requestId: msg.requestId, result });
        } finally {
          ctx.adapterRequests.delete(msg.requestId);
        }
        return;
      }
      case "adapters.save_custom": {
        try {
          this.registry.saveCustomAgent(msg.agent);
          const adapters = await this.registry.listInfo();
          this.broadcast({
            type: "adapters.updated",
            requestId: msg.requestId,
            adapters
          });
        } catch (err) {
          this.sendTo(ctx.socket, {
            type: "error",
            requestId: msg.requestId,
            message: err instanceof Error ? err.message : String(err)
          });
        }
        return;
      }
      case "adapters.remove_custom": {
        try {
          this.registry.removeCustomAgent(msg.adapterId);
          const adapters = await this.registry.listInfo();
          this.broadcast({
            type: "adapters.updated",
            requestId: msg.requestId,
            adapters
          });
        } catch (err) {
          this.sendTo(ctx.socket, {
            type: "error",
            requestId: msg.requestId,
            message: err instanceof Error ? err.message : String(err)
          });
        }
        return;
      }
      case "adapters.set_override": {
        try {
          this.registry.setAdapterOverride(msg.adapterId, msg.override);
          for (const [id, previous] of this.listed) {
            if (previous.adapterId === msg.adapterId) this.listed.delete(id);
          }
          const adapters = await this.registry.listInfo();
          this.broadcast({
            type: "adapters.updated",
            requestId: msg.requestId,
            adapters
          });
        } catch (err) {
          this.sendTo(ctx.socket, {
            type: "error",
            requestId: msg.requestId,
            message: err instanceof Error ? err.message : String(err)
          });
        }
        return;
      }
      case "adapters.deploy.list": {
        this.sendTo(ctx.socket, {
          type: "adapters.deploy.list.result",
          requestId: msg.requestId,
          jobs: this.deployManager.listJobs()
        });
        return;
      }
      case "adapters.deploy.start": {
        try {
          await this.deployManager.startDeploy({
            adapterId: msg.adapterId,
            mode: msg.mode,
            recipeId: msg.recipeId,
            customCommand: msg.customCommand,
            executableOverride: msg.executableOverride,
            requestId: msg.requestId
          });
        } catch (err) {
          this.sendTo(ctx.socket, {
            type: "error",
            requestId: msg.requestId,
            message: err instanceof Error ? err.message : String(err)
          });
        }
        return;
      }
      case "adapters.deploy.cancel": {
        this.deployManager.cancelDeploy({
          jobId: msg.jobId,
          adapterId: msg.adapterId,
          requestId: msg.requestId
        });
        return;
      }
      case "session.permission.reply": {
        const session = this.sessions.get(msg.sessionId);
        const ok = Boolean(
          session?.resolvePermission?.(msg.permissionRequestId, {
            optionId: msg.optionId,
            cancelled: msg.cancelled
          })
        );
        this.sendTo(ctx.socket, {
          type: "session.permission.reply.result",
          requestId: msg.requestId,
          sessionId: msg.sessionId,
          permissionRequestId: msg.permissionRequestId,
          ok
        });
        return;
      }
      case "browser.tool.result": {
        this.bridge.handleResult(msg.payload);
        return;
      }
      case "workspace.list_dir": {
        const offset = Number.isSafeInteger(msg.offset) && (msg.offset ?? 0) > 0 ? msg.offset : 0;
        const result = listWorkspaceDirectory(msg.path, msg.includeFiles === true, offset, msg.sortKey, msg.sortDir, msg.includeHidden === true);
        this.sendTo(ctx.socket, {
          type: "workspace.list_dir.result",
          requestId: msg.requestId,
          result
        });
        return;
      }
      case "workspace.create_dir": {
        const result = createWorkspaceDirectory(msg.parent, msg.name);
        this.sendTo(ctx.socket, { type: "workspace.create_dir.result", requestId: msg.requestId, result });
        return;
      }
      case "workspace.validate": {
        const result = validateWorkspacePath(msg.path);
        this.sendTo(ctx.socket, {
          type: "workspace.validate.result",
          requestId: msg.requestId,
          result
        });
        return;
      }
      case "workspace.preview": {
        const result = (msg.request?.action === "open-folder" || msg.request?.action === "archive-download") && !this.allowRemoteSshControl ? { ok: false, error: "This workspace action is unavailable on a remote gateway." } : await previewWorkspace(msg.request);
        this.sendTo(ctx.socket, { type: "workspace.preview.result", requestId: msg.requestId, result });
        return;
      }
      case "session.create": {
        const adapter = this.registry.get(msg.adapterId);
        if (!adapter) {
          this.sendTo(ctx.socket, {
            type: "error",
            requestId: msg.requestId,
            message: `Unknown adapter: ${msg.adapterId}`
          });
          return;
        }
        const sessionId = import_node_crypto12.default.randomUUID();
        try {
          const validatedCwd = resolveValidatedSessionCwd(msg.cwd);
          const session = await adapter.createSession({
            sessionId,
            nativeId: msg.nativeId,
            cwd: validatedCwd,
            model: msg.model,
            thinkingLevel: msg.thinkingLevel,
            permissionMode: msg.permissionMode,
            mcpUrl: this.getInternalMcpUrl(),
            token: this.token,
            bridge: this.bridge,
            emit: (event) => {
              this.touchActivity();
              this.broadcast({ type: "agent.event", event });
            }
          });
          this.sessions.set(sessionId, session);
          this.sendTo(ctx.socket, {
            type: "session.create.result",
            nativeId: session.nativeId,
            requestId: msg.requestId,
            sessionId,
            adapterId: adapter.id,
            model: msg.model,
            thinkingLevel: msg.thinkingLevel
          });
          this.broadcast({
            type: "agent.event",
            event: {
              type: "session.created",
              sessionId,
              adapterId: adapter.id,
              timestamp: Date.now()
            }
          });
          this.broadcast({ type: "gateway.status", status: this.getRuntimeStatus() });
        } catch (err) {
          this.sendTo(ctx.socket, {
            type: "error",
            requestId: msg.requestId,
            message: err instanceof Error ? err.message : String(err)
          });
        }
        return;
      }
      case "session.configure": {
        const session = this.sessions.get(msg.sessionId);
        if (!session) {
          this.sendTo(ctx.socket, {
            type: "error",
            requestId: msg.requestId,
            message: `SESSION_NOT_FOUND: Session ${msg.sessionId} does not exist.`
          });
          return;
        }
        try {
          if (msg.permissionMode !== void 0) {
            if (!session.setPermissionMode) {
              throw new Error("This agent does not support changing permission modes.");
            }
            await session.setPermissionMode(msg.permissionMode);
          }
          if (msg.model !== void 0 || msg.thinkingLevel !== void 0) {
            await session.configure?.({ model: msg.model, thinkingLevel: msg.thinkingLevel });
          }
          this.sendTo(ctx.socket, {
            type: "session.configure.result",
            requestId: msg.requestId,
            sessionId: msg.sessionId,
            model: msg.model,
            thinkingLevel: msg.thinkingLevel
          });
        } catch (err) {
          this.sendTo(ctx.socket, {
            type: "error",
            requestId: msg.requestId,
            message: err instanceof Error ? err.message : String(err)
          });
        }
        return;
      }
      case "session.prompt": {
        let session = this.sessions.get(msg.sessionId);
        let recoveredWithoutNativeHistory = false;
        const sessionDead = session && typeof session.isAlive === "function" && !session.isAlive();
        if (!session || sessionDead) {
          if (sessionDead && session) {
            await session.dispose().catch(() => {
            });
            this.sessions.delete(msg.sessionId);
          }
          if (msg.adapterId) {
            const adapter = this.registry.get(msg.adapterId);
            if (adapter) {
              try {
                const effectiveNativeId = msg.nativeId ?? session?.nativeId;
                recoveredWithoutNativeHistory = !effectiveNativeId;
                log("info", "gateway", `Auto-recovering session ${msg.sessionId}`, {
                  adapterId: adapter.id,
                  cwd: msg.cwd,
                  model: msg.model,
                  thinkingLevel: msg.thinkingLevel
                });
                const validatedCwd = resolveValidatedSessionCwd(msg.cwd);
                session = await adapter.createSession({
                  nativeId: effectiveNativeId,
                  sessionId: msg.sessionId,
                  cwd: validatedCwd,
                  model: msg.model,
                  thinkingLevel: msg.thinkingLevel,
                  permissionMode: msg.permissionMode,
                  mcpUrl: this.getInternalMcpUrl(),
                  token: this.token,
                  bridge: this.bridge,
                  emit: (event) => {
                    this.touchActivity();
                    this.broadcast({ type: "agent.event", event });
                  }
                });
                this.sessions.set(msg.sessionId, session);
                this.broadcast({ type: "gateway.status", status: this.getRuntimeStatus() });
              } catch (err) {
                this.sendTo(ctx.socket, {
                  type: "error",
                  requestId: msg.requestId,
                  message: err instanceof Error ? err.message : String(err)
                });
                return;
              }
            }
          }
        }
        if (!session) {
          this.sendTo(ctx.socket, {
            type: "error",
            requestId: msg.requestId,
            message: `SESSION_NOT_FOUND: Session ${msg.sessionId} expired or does not exist.`
          });
          return;
        }
        const promptToSend = recoveredWithoutNativeHistory && msg.priorContext ? `${msg.priorContext}

[Current User Request]
${msg.prompt}` : msg.prompt;
        void session.sendPrompt(promptToSend, msg.context, msg.images).catch((err) => {
          this.broadcast({
            type: "agent.event",
            event: {
              type: "error",
              sessionId: msg.sessionId,
              code: "PROMPT_ERROR",
              message: err instanceof Error ? err.message : String(err),
              timestamp: Date.now()
            }
          });
        });
        return;
      }
      case "session.steer": {
        const { requestId, sessionId } = msg;
        const session = this.sessions.get(sessionId);
        try {
          if (!session?.steer || !msg.prompt?.trim()) throw new Error("Steering is unavailable.");
          await session.steer(msg.turnId, msg.prompt);
          this.sendTo(ctx.socket, { type: "session.steer.result", requestId, sessionId, accepted: true });
        } catch (error2) {
          this.sendTo(ctx.socket, { type: "session.steer.result", requestId, sessionId, accepted: false, error: String(error2) });
        }
        return;
      }
      case "session.abort": {
        const session = this.sessions.get(msg.sessionId);
        if (session) {
          await session.abort();
        }
        return;
      }
      case "session.close": {
        const session = this.sessions.get(msg.sessionId);
        if (session) {
          await session.dispose();
          this.sessions.delete(msg.sessionId);
          this.broadcast({ type: "gateway.status", status: this.getRuntimeStatus() });
        }
        return;
      }
    }
  }
  sendTo(socket, message) {
    if (socket.readyState === socket.OPEN) {
      socket.send(JSON.stringify(message));
    }
  }
  broadcast(message) {
    const encoded = JSON.stringify(message);
    for (const ctx of this.clients.values()) {
      if (ctx.authenticated && ctx.role !== "workspace" && ctx.socket.readyState === ctx.socket.OPEN) {
        ctx.socket.send(encoded);
      }
    }
  }
};

// packages/gateway/src/host-update.ts
var import_node_child_process6 = require("node:child_process");
var import_node_crypto13 = require("node:crypto");
var import_node_fs13 = __toESM(require("node:fs"), 1);
var import_node_os14 = __toESM(require("node:os"), 1);
var import_node_path16 = __toESM(require("node:path"), 1);
var bundleName = "remote-gateway.cjs";
var metadataName = "remote-gateway.meta.json";
var maxBundleBytes = 16 * 1024 * 1024;
function parseMetadata(value) {
  const meta2 = value;
  if (!meta2 || typeof meta2.hash !== "string" || !/^[a-f0-9]{16}$/.test(meta2.hash) || typeof meta2.builtAt !== "string" || !Number.isFinite(Date.parse(meta2.builtAt)) || typeof meta2.size !== "number" || !Number.isSafeInteger(meta2.size) || meta2.size < 1 || meta2.size > maxBundleBytes) return;
  if (meta2.sha256 !== void 0 && (typeof meta2.sha256 !== "string" || !/^[a-f0-9]{64}$/.test(meta2.sha256) || !meta2.sha256.startsWith(meta2.hash))) return;
  return { hash: meta2.hash, builtAt: meta2.builtAt, size: meta2.size, sha256: meta2.sha256 };
}
function readJson(file) {
  try {
    return JSON.parse(import_node_fs13.default.readFileSync(file, "utf8"));
  } catch {
    return void 0;
  }
}
function matchesBundle(meta2, size, sha256) {
  return size === meta2.size && sha256.startsWith(meta2.sha256 ?? meta2.hash);
}
function installedBundlePath() {
  const hostRoot = process.platform === "win32" ? process.env.LOCALAPPDATA && import_node_path16.default.join(process.env.LOCALAPPDATA, "Danmo", "host") : import_node_path16.default.join(process.env.XDG_DATA_HOME || import_node_path16.default.join(import_node_os14.default.homedir(), ".local", "share"), "danmo", "host");
  if (!hostRoot || !process.argv[1]) return;
  try {
    const entry = import_node_fs13.default.realpathSync(process.argv[1]);
    const expected = import_node_path16.default.join(import_node_fs13.default.realpathSync(hostRoot), "dist", bundleName);
    if (!import_node_path16.default.relative(expected, entry)) return entry;
  } catch {
    return;
  }
}
async function download(name, limit) {
  const response = await fetch(`${DANMO_HOST_RAW_BASE_URL}/dist/${name}`, {
    signal: AbortSignal.timeout(12e3),
    redirect: "error",
    cache: "no-store"
  });
  if (!response.ok || !response.body) throw new Error(`GitHub returned HTTP ${response.status} for ${name}.`);
  const reader = response.body.getReader();
  const chunks = [];
  let size = 0;
  for (; ; ) {
    const { done, value } = await reader.read();
    if (done) return Buffer.concat(chunks, size);
    size += value.length;
    if (size > limit) {
      await reader.cancel();
      throw new Error(`GitHub file exceeds the expected size: ${name}.`);
    }
    chunks.push(value);
  }
}
function readInstalled(bundlePath) {
  const bundle = import_node_fs13.default.readFileSync(bundlePath);
  const sha256 = (0, import_node_crypto13.createHash)("sha256").update(bundle).digest("hex");
  const dir = import_node_path16.default.dirname(bundlePath);
  const update = readJson(import_node_path16.default.join(dir, "remote-gateway.update.json"));
  const candidates = [
    ...Array.isArray(update) ? update : [],
    readJson(import_node_path16.default.join(dir, metadataName))
  ];
  return candidates.map(parseMetadata).find((meta2) => meta2 && matchesBundle(meta2, bundle.length, sha256));
}
function buildInfo({ hash, builtAt }) {
  return { hash, builtAt };
}
function getNativeHostBuild() {
  try {
    const bundlePath = installedBundlePath();
    const installed = bundlePath && readInstalled(bundlePath);
    return installed ? buildInfo(installed) : void 0;
  } catch {
    return void 0;
  }
}
function isNewerBuild(installed, latest) {
  return installed.hash !== latest.hash && Date.parse(latest.builtAt) > Date.parse(installed.builtAt);
}
function replaceBundle(bundlePath, bundle, installed, latest) {
  const dir = import_node_path16.default.dirname(bundlePath);
  const lock = import_node_path16.default.join(dir, "remote-gateway.update.lock");
  const journal = import_node_path16.default.join(dir, "remote-gateway.update.json");
  const suffix = `.${(0, import_node_crypto13.randomUUID)()}.tmp`;
  const staged = import_node_path16.default.join(dir, `remote-gateway${suffix}.cjs`);
  const stagedJournal = journal + suffix;
  const priorLock = import_node_fs13.default.statSync(lock, { throwIfNoEntry: false });
  if (priorLock && Date.now() - priorLock.mtimeMs > 12e4) import_node_fs13.default.rmSync(lock, { force: true });
  const fd = import_node_fs13.default.openSync(lock, "wx", 384);
  try {
    const current = readInstalled(bundlePath);
    if (current?.hash === latest.hash) return;
    if (current?.hash !== installed.hash) throw new Error("Host changed during the update. Check again.");
    import_node_fs13.default.writeFileSync(staged, bundle, { flag: "wx", mode: 384 });
    const syntax = (0, import_node_child_process6.spawnSync)(process.execPath, ["--check", staged], { timeout: 5e3, windowsHide: true });
    if (syntax.error || syntax.status !== 0) throw new Error("Downloaded Host bundle failed the Node.js syntax check.");
    import_node_fs13.default.writeFileSync(stagedJournal, JSON.stringify([current, latest]), { flag: "wx", mode: 384 });
    import_node_fs13.default.renameSync(stagedJournal, journal);
    import_node_fs13.default.renameSync(staged, bundlePath);
  } finally {
    import_node_fs13.default.closeSync(fd);
    for (const file of [staged, stagedJournal, lock]) {
      try {
        import_node_fs13.default.rmSync(file, { force: true });
      } catch {
      }
    }
  }
}
async function handleHostUpdate(expectedHash) {
  const bundlePath = installedBundlePath();
  if (!bundlePath) return { status: "unmanaged" };
  let installed;
  try {
    installed = readInstalled(bundlePath);
    if (!installed) return { status: "legacy" };
    if (expectedHash === installed.hash) {
      return { status: "updated", installed: buildInfo(installed), reconnect: true };
    }
    const latest = parseMetadata(JSON.parse((await download(metadataName, 16384)).toString("utf8")));
    if (!latest) throw new Error("GitHub did not return valid Host build metadata.");
    if (expectedHash === void 0) {
      return {
        status: isNewerBuild(installed, latest) ? "available" : "current",
        installed: buildInfo(installed),
        latest: buildInfo(latest)
      };
    }
    if (latest.hash !== expectedHash || !isNewerBuild(installed, latest)) {
      throw new Error("The available Host build has changed. Check again.");
    }
    const bundle = await download(bundleName, latest.size);
    const sha256 = (0, import_node_crypto13.createHash)("sha256").update(bundle).digest("hex");
    if (!matchesBundle(latest, bundle.length, sha256)) {
      throw new Error("Downloaded Host bundle does not match its published checksum.");
    }
    replaceBundle(bundlePath, bundle, installed, { ...latest, sha256 });
    return { status: "updated", installed: buildInfo(latest), reconnect: true };
  } catch (err) {
    return {
      status: "error",
      installed: installed && buildInfo(installed),
      detail: err instanceof Error ? err.message : String(err)
    };
  }
}

// packages/gateway/src/mcp-stdio-relay.ts
var import_node_readline4 = __toESM(require("node:readline"), 1);
function runMcpStdioRelay() {
  const endpointUrl = process.env.DANMO_MCP_URL || process.env.EX_AGENT_MCP_URL;
  const bearerToken = process.env.DANMO_MCP_TOKEN || process.env.EX_AGENT_MCP_TOKEN;
  if (!endpointUrl || !bearerToken) {
    process.stderr.write("[danmo-mcp-relay] Missing DANMO_MCP_URL or DANMO_MCP_TOKEN\n");
    process.exit(1);
  }
  let mcpSessionId = null;
  let negotiatedProtocolVersion = null;
  const activeRequests = /* @__PURE__ */ new Map();
  const inflightTasks = /* @__PURE__ */ new Set();
  let initGate = Promise.resolve();
  const emitStdoutJson = (payload) => {
    process.stdout.write(`${JSON.stringify(payload)}
`);
  };
  const emitRawJsonLine = (text) => {
    const trimmed = text.trim();
    if (!trimmed) return;
    try {
      emitStdoutJson(JSON.parse(trimmed));
    } catch {
      process.stdout.write(`${trimmed}
`);
    }
  };
  const drainEventStream = async (body) => {
    const reader = body.getReader();
    const decoder = new TextDecoder();
    let remainder = "";
    let dataLines = [];
    const dispatchEvent = () => {
      if (dataLines.length === 0) return;
      const joined = dataLines.join("\n").trim();
      dataLines = [];
      if (joined) emitRawJsonLine(joined);
    };
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      remainder += decoder.decode(value, { stream: true });
      const lines = remainder.split(/\r?\n/);
      remainder = lines.pop() ?? "";
      for (const line of lines) {
        if (line === "") {
          dispatchEvent();
        } else if (line.startsWith("data:")) {
          dataLines.push(line.slice(5).trimStart());
        }
      }
    }
    remainder += decoder.decode();
    for (const line of remainder.split(/\r?\n/)) {
      if (line === "") {
        dispatchEvent();
      } else if (line.startsWith("data:")) {
        dataLines.push(line.slice(5).trimStart());
      }
    }
    dispatchEvent();
  };
  const forwardJsonRpc = async (message, rawLine, controller) => {
    const headers = {
      Authorization: `Bearer ${bearerToken}`,
      "Content-Type": "application/json",
      Accept: "application/json, text/event-stream"
    };
    if (mcpSessionId) {
      headers["MCP-Session-Id"] = mcpSessionId;
    }
    if (negotiatedProtocolVersion && message.method !== "initialize") {
      headers["MCP-Protocol-Version"] = negotiatedProtocolVersion;
    }
    try {
      const response = await fetch(endpointUrl, {
        method: "POST",
        headers,
        body: rawLine,
        signal: controller ? controller.signal : void 0
      });
      const returnedSession = response.headers.get("mcp-session-id");
      if (returnedSession) {
        mcpSessionId = returnedSession;
      }
      if (!response.ok) {
        if (message.id !== void 0) {
          emitStdoutJson({
            jsonrpc: "2.0",
            id: message.id,
            error: {
              code: -32e3,
              message: `Local MCP server responded with HTTP ${response.status}`
            }
          });
        }
        return;
      }
      if (response.status === 202 || response.status === 204) {
        return;
      }
      const contentType = response.headers.get("content-type") || "";
      if (contentType.includes("text/event-stream") && response.body) {
        await drainEventStream(response.body);
      } else {
        const bodyText = await response.text();
        emitRawJsonLine(bodyText);
      }
    } catch (err) {
      if (controller?.signal.aborted) {
        return;
      }
      if (message.id !== void 0) {
        emitStdoutJson({
          jsonrpc: "2.0",
          id: message.id,
          error: {
            code: -32e3,
            message: err instanceof Error ? err.message : String(err)
          }
        });
      }
    } finally {
      if (controller && message.id !== void 0 && activeRequests.get(message.id) === controller) {
        activeRequests.delete(message.id);
      }
    }
  };
  const lineReader = import_node_readline4.default.createInterface({
    input: process.stdin,
    crlfDelay: Infinity
  });
  lineReader.on("line", (line) => {
    const trimmed = line.trim();
    if (!trimmed) return;
    let parsed;
    try {
      parsed = JSON.parse(trimmed);
    } catch {
      return;
    }
    if (!parsed || typeof parsed !== "object") return;
    if (parsed.method === "notifications/cancelled") {
      const targetId = parsed.params?.requestId;
      const ctrl = targetId !== void 0 ? activeRequests.get(targetId) : void 0;
      if (ctrl) ctrl.abort();
      return;
    }
    let controller;
    if (parsed.id !== void 0 && typeof parsed.method === "string") {
      controller = new AbortController();
      activeRequests.set(parsed.id, controller);
    }
    let task;
    if (parsed.method === "initialize") {
      if (typeof parsed.params?.protocolVersion === "string") {
        negotiatedProtocolVersion = parsed.params.protocolVersion;
      }
      task = initGate = forwardJsonRpc(parsed, trimmed, controller);
    } else {
      task = initGate.then(() => forwardJsonRpc(parsed, trimmed, controller));
    }
    inflightTasks.add(task);
    void task.finally(() => inflightTasks.delete(task));
  });
  lineReader.on("close", () => {
    void Promise.allSettled(Array.from(inflightTasks)).then(() => {
      process.exit(0);
    });
  });
}

// packages/gateway/src/native-messaging.ts
var NativeMessagingChannel = class {
  constructor(onMessage) {
    this.onMessage = onMessage;
  }
  onMessage;
  buffer = Buffer.alloc(0);
  closed = false;
  start() {
    process.stdin.on("data", (chunk) => {
      this.buffer = Buffer.concat([this.buffer, chunk]);
      this.drainBuffer();
    });
    process.stdin.on("end", () => {
      this.closed = true;
      log("info", "native-stdio", "stdin closed by Chrome host; gateway stays alive until idle timeout");
    });
    process.stdin.on("error", (err) => {
      log("error", "native-stdio", "stdin error", { error: err.message });
    });
    process.stdin.resume();
  }
  send(payload) {
    if (this.closed) return;
    const json = Buffer.from(JSON.stringify(payload), "utf8");
    const header = Buffer.alloc(4);
    header.writeUInt32LE(json.length, 0);
    process.stdout.write(Buffer.concat([header, json]));
  }
  drainBuffer() {
    while (this.buffer.length >= 4) {
      const length = this.buffer.readUInt32LE(0);
      if (length === 0 || length > 1024 * 1024) {
        log("error", "native-stdio", "Invalid native message length", { length });
        this.buffer = Buffer.alloc(0);
        return;
      }
      if (this.buffer.length < 4 + length) {
        return;
      }
      const raw = this.buffer.subarray(4, 4 + length).toString("utf8");
      this.buffer = this.buffer.subarray(4 + length);
      try {
        const parsed = JSON.parse(raw);
        Promise.resolve(this.onMessage(parsed)).catch((err) => {
          log("error", "native-stdio", "Failed handling native message", {
            error: err instanceof Error ? err.message : String(err)
          });
          this.send({
            type: "gateway.error",
            message: err instanceof Error ? err.message : String(err)
          });
        });
      } catch (err) {
        log("error", "native-stdio", "Invalid JSON frame from Chrome", {
          error: err instanceof Error ? err.message : String(err)
        });
      }
    }
  }
};

// packages/gateway/src/cli.ts
var DEFAULT_REMOTE_SERVER_IDLE_MS = 30 * 60 * 1e3;
function isLoopbackHost(host) {
  const normalized = host.trim().toLowerCase();
  return normalized === "127.0.0.1" || normalized === "localhost" || normalized === "::1" || normalized === "[::1]";
}
function parseArgs(argv) {
  let dev = false;
  let native = false;
  let remoteServer = false;
  let mcpStdioRelay = false;
  let host = "127.0.0.1";
  let port;
  let token = process.env.DANMO_GATEWAY_TOKEN || process.env.EX_AGENT_GATEWAY_TOKEN || void 0;
  let stateFile;
  let bundleHash;
  let explicitIdleMs;
  for (let i = 0; i < argv.length; i += 1) {
    const arg = argv[i];
    if (arg === "--dev") dev = true;
    else if (arg === "--native") native = true;
    else if (arg === "--remote-server") remoteServer = true;
    else if (arg === "--mcp-stdio-relay") mcpStdioRelay = true;
    else if (arg === "--host" && argv[i + 1]) {
      host = argv[i + 1].trim();
      i += 1;
    } else if (arg.startsWith("--host=")) {
      host = arg.slice("--host=".length).trim();
    } else if (arg === "--port" && argv[i + 1]) {
      port = Number(argv[i + 1]);
      i += 1;
    } else if (arg.startsWith("--port=")) {
      port = Number(arg.slice("--port=".length));
    } else if (arg === "--token" && argv[i + 1]) {
      token = argv[i + 1];
      i += 1;
    } else if (arg.startsWith("--token=")) {
      token = arg.slice("--token=".length);
    } else if (arg === "--state-file" && argv[i + 1]) {
      stateFile = argv[i + 1].trim();
      i += 1;
    } else if (arg.startsWith("--state-file=")) {
      stateFile = arg.slice("--state-file=".length).trim();
    } else if (arg === "--bundle-hash" && argv[i + 1]) {
      bundleHash = argv[i + 1].trim();
      i += 1;
    } else if (arg.startsWith("--bundle-hash=")) {
      bundleHash = arg.slice("--bundle-hash=".length).trim();
    } else if (arg === "--idle-ms" && argv[i + 1]) {
      explicitIdleMs = Number(argv[i + 1]);
      i += 1;
    } else if (arg.startsWith("--idle-ms=")) {
      explicitIdleMs = Number(arg.slice("--idle-ms=".length));
    } else if (arg.startsWith("chrome-extension://")) {
      native = true;
    }
  }
  if (!dev && !native && !remoteServer && !mcpStdioRelay) {
    native = !process.stdin.isTTY;
    dev = !native;
  }
  const defaultIdle = remoteServer ? DEFAULT_REMOTE_SERVER_IDLE_MS : Number(process.env.DANMO_IDLE_MS ?? process.env.EX_AGENT_IDLE_MS ?? DEFAULT_IDLE_TIMEOUT_MS);
  const idleMs = explicitIdleMs !== void 0 && Number.isFinite(explicitIdleMs) && explicitIdleMs > 0 ? explicitIdleMs : defaultIdle;
  return {
    dev,
    native,
    remoteServer,
    mcpStdioRelay,
    host: host || "127.0.0.1",
    port,
    token,
    stateFile,
    bundleHash,
    idleMs
  };
}
function writeStateFile(stateFile, ready, bundleHash) {
  try {
    import_node_fs14.default.mkdirSync(import_node_path17.default.dirname(stateFile), { recursive: true });
    const tmpFile = `${stateFile}.${process.pid}.tmp`;
    const payload = JSON.stringify(
      {
        pid: ready.pid,
        port: ready.port,
        token: ready.token,
        hash: bundleHash ?? "",
        startedAt: ready.startedAt,
        nodeVersion: process.version
      },
      null,
      2
    );
    import_node_fs14.default.writeFileSync(tmpFile, payload, { encoding: "utf8", mode: 384 });
    import_node_fs14.default.renameSync(tmpFile, stateFile);
  } catch (err) {
    log("warn", "cli", "Failed to write remote state file", {
      stateFile,
      error: err instanceof Error ? err.message : String(err)
    });
  }
}
function cleanupStateFile(stateFile) {
  if (!stateFile) return;
  try {
    if (!import_node_fs14.default.existsSync(stateFile)) return;
    const raw = JSON.parse(import_node_fs14.default.readFileSync(stateFile, "utf8"));
    if (raw?.pid === process.pid) {
      import_node_fs14.default.unlinkSync(stateFile);
    }
  } catch {
  }
}
async function main() {
  const args = parseArgs(process.argv.slice(2));
  if (args.mcpStdioRelay) {
    runMcpStdioRelay();
    return;
  }
  let server = null;
  let startup = null;
  const ensureStarted = (idleOverride) => {
    if (startup) return startup;
    const nonLoopback = !isLoopbackHost(args.host);
    let resolvedToken = args.dev ? args.token ?? DEFAULT_DEV_TOKEN : args.token;
    if (nonLoopback && (!resolvedToken || resolvedToken === DEFAULT_DEV_TOKEN)) {
      log(
        "warn",
        "cli",
        "Non-loopback --host binding cannot use the default dev token; generating a random token."
      );
      resolvedToken = void 0;
    }
    const resolvedPort = args.remoteServer ? args.port ?? 0 : args.dev ? args.port ?? DEFAULT_DEV_PORT : args.port ?? 0;
    server = new LocalGatewayServer({
      host: args.host,
      port: resolvedPort,
      token: resolvedToken,
      idleTimeoutMs: idleOverride ?? args.idleMs,
      allowRemoteSshControl: !args.remoteServer && !nonLoopback,
      bundleHash: args.bundleHash,
      onIdleShutdown: () => {
        cleanupStateFile(args.stateFile);
        process.exit(0);
      }
    });
    startup = server.start().then((ready2) => {
      if (args.stateFile) {
        writeStateFile(args.stateFile, ready2, args.bundleHash);
      }
      return ready2;
    });
    return startup;
  };
  const handleSignal = (signal) => {
    log("info", "cli", `Received ${signal}; closing gateway`);
    cleanupStateFile(args.stateFile);
    if (!server) process.exit(0);
    void server.shutdown(signal).finally(() => process.exit(0));
  };
  process.on("SIGINT", () => handleSignal("SIGINT"));
  process.on("SIGTERM", () => handleSignal("SIGTERM"));
  if (args.native) {
    log("info", "cli", "Starting gateway in Chrome Native Messaging mode");
    const nativeHostBuild = getNativeHostBuild();
    const channel = new NativeMessagingChannel(async (message) => {
      if (message.type === "host.check_update" || message.type === "host.update") {
        channel.send({ type: "host.update_started" });
        const result = await handleHostUpdate(message.type === "host.update" ? message.hash : void 0);
        channel.send({ type: "host.update_result", result });
        return;
      }
      if (message.type === "ping") {
        channel.send({ type: "pong", timestamp: Date.now() });
        return;
      }
      if (message.type === "shutdown") {
        if (server) await server.shutdown("native_shutdown");
        cleanupStateFile(args.stateFile);
        process.exit(0);
      }
      if (message.type === "ignite") {
        const ready3 = await ensureStarted(message.idleTimeoutMs);
        channel.send({ type: "gateway.ready", gateway: { ...ready3, nativeHostBuild } });
      }
    });
    channel.start();
    const ready2 = await ensureStarted();
    channel.send({ type: "gateway.ready", gateway: { ...ready2, nativeHostBuild } });
    return;
  }
  const ready = await ensureStarted();
  if (args.remoteServer) {
    log("info", "cli", "Gateway running in detached --remote-server mode", {
      port: ready.port,
      pid: ready.pid,
      bundleHash: args.bundleHash ?? "unknown"
    });
    return;
  }
  log("info", "cli", "Gateway running in standalone --dev mode");
  log("info", "cli", `  WebSocket : ${ready.wsUrl}`);
  log("info", "cli", `  MCP HTTP  : ${ready.mcpUrl}`);
  log("info", "cli", `  Health    : ${ready.healthUrl}`);
  log("info", "cli", `  Token     : ${ready.token}`);
}
main().catch((err) => {
  log("error", "cli", "Fatal gateway startup error", {
    error: err instanceof Error ? err.stack ?? err.message : String(err)
  });
  process.exit(1);
});
