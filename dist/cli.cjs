#!/usr/bin/env node
"use strict";
var __create = Object.create;
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __getProtoOf = Object.getPrototypeOf;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __commonJS = (cb, mod) => function __require() {
  return mod || (0, cb[__getOwnPropNames(cb)[0]])((mod = { exports: {} }).exports, mod), mod.exports;
};
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key2 of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key2) && key2 !== except)
        __defProp(to, key2, { get: () => from[key2], enumerable: !(desc = __getOwnPropDesc(from, key2)) || desc.enumerable });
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

// node_modules/yaml/dist/nodes/identity.js
var require_identity = __commonJS({
  "node_modules/yaml/dist/nodes/identity.js"(exports2) {
    "use strict";
    var ALIAS = Symbol.for("yaml.alias");
    var DOC = Symbol.for("yaml.document");
    var MAP = Symbol.for("yaml.map");
    var PAIR = Symbol.for("yaml.pair");
    var SCALAR = Symbol.for("yaml.scalar");
    var SEQ = Symbol.for("yaml.seq");
    var NODE_TYPE = Symbol.for("yaml.node.type");
    var isAlias = (node) => !!node && typeof node === "object" && node[NODE_TYPE] === ALIAS;
    var isDocument = (node) => !!node && typeof node === "object" && node[NODE_TYPE] === DOC;
    var isMap = (node) => !!node && typeof node === "object" && node[NODE_TYPE] === MAP;
    var isPair = (node) => !!node && typeof node === "object" && node[NODE_TYPE] === PAIR;
    var isScalar = (node) => !!node && typeof node === "object" && node[NODE_TYPE] === SCALAR;
    var isSeq = (node) => !!node && typeof node === "object" && node[NODE_TYPE] === SEQ;
    function isCollection(node) {
      if (node && typeof node === "object")
        switch (node[NODE_TYPE]) {
          case MAP:
          case SEQ:
            return true;
        }
      return false;
    }
    function isNode(node) {
      if (node && typeof node === "object")
        switch (node[NODE_TYPE]) {
          case ALIAS:
          case MAP:
          case SCALAR:
          case SEQ:
            return true;
        }
      return false;
    }
    var hasAnchor = (node) => (isScalar(node) || isCollection(node)) && !!node.anchor;
    exports2.ALIAS = ALIAS;
    exports2.DOC = DOC;
    exports2.MAP = MAP;
    exports2.NODE_TYPE = NODE_TYPE;
    exports2.PAIR = PAIR;
    exports2.SCALAR = SCALAR;
    exports2.SEQ = SEQ;
    exports2.hasAnchor = hasAnchor;
    exports2.isAlias = isAlias;
    exports2.isCollection = isCollection;
    exports2.isDocument = isDocument;
    exports2.isMap = isMap;
    exports2.isNode = isNode;
    exports2.isPair = isPair;
    exports2.isScalar = isScalar;
    exports2.isSeq = isSeq;
  }
});

// node_modules/yaml/dist/visit.js
var require_visit = __commonJS({
  "node_modules/yaml/dist/visit.js"(exports2) {
    "use strict";
    var identity = require_identity();
    var BREAK = Symbol("break visit");
    var SKIP = Symbol("skip children");
    var REMOVE = Symbol("remove node");
    function visit(node, visitor) {
      const visitor_ = initVisitor(visitor);
      if (identity.isDocument(node)) {
        const cd = visit_(null, node.contents, visitor_, Object.freeze([node]));
        if (cd === REMOVE)
          node.contents = null;
      } else
        visit_(null, node, visitor_, Object.freeze([]));
    }
    visit.BREAK = BREAK;
    visit.SKIP = SKIP;
    visit.REMOVE = REMOVE;
    function visit_(key2, node, visitor, path) {
      const ctrl = callVisitor(key2, node, visitor, path);
      if (identity.isNode(ctrl) || identity.isPair(ctrl)) {
        replaceNode(key2, path, ctrl);
        return visit_(key2, ctrl, visitor, path);
      }
      if (typeof ctrl !== "symbol") {
        if (identity.isCollection(node)) {
          path = Object.freeze(path.concat(node));
          for (let i = 0; i < node.items.length; ++i) {
            const ci = visit_(i, node.items[i], visitor, path);
            if (typeof ci === "number")
              i = ci - 1;
            else if (ci === BREAK)
              return BREAK;
            else if (ci === REMOVE) {
              node.items.splice(i, 1);
              i -= 1;
            }
          }
        } else if (identity.isPair(node)) {
          path = Object.freeze(path.concat(node));
          const ck = visit_("key", node.key, visitor, path);
          if (ck === BREAK)
            return BREAK;
          else if (ck === REMOVE)
            node.key = null;
          const cv = visit_("value", node.value, visitor, path);
          if (cv === BREAK)
            return BREAK;
          else if (cv === REMOVE)
            node.value = null;
        }
      }
      return ctrl;
    }
    async function visitAsync(node, visitor) {
      const visitor_ = initVisitor(visitor);
      if (identity.isDocument(node)) {
        const cd = await visitAsync_(null, node.contents, visitor_, Object.freeze([node]));
        if (cd === REMOVE)
          node.contents = null;
      } else
        await visitAsync_(null, node, visitor_, Object.freeze([]));
    }
    visitAsync.BREAK = BREAK;
    visitAsync.SKIP = SKIP;
    visitAsync.REMOVE = REMOVE;
    async function visitAsync_(key2, node, visitor, path) {
      const ctrl = await callVisitor(key2, node, visitor, path);
      if (identity.isNode(ctrl) || identity.isPair(ctrl)) {
        replaceNode(key2, path, ctrl);
        return visitAsync_(key2, ctrl, visitor, path);
      }
      if (typeof ctrl !== "symbol") {
        if (identity.isCollection(node)) {
          path = Object.freeze(path.concat(node));
          for (let i = 0; i < node.items.length; ++i) {
            const ci = await visitAsync_(i, node.items[i], visitor, path);
            if (typeof ci === "number")
              i = ci - 1;
            else if (ci === BREAK)
              return BREAK;
            else if (ci === REMOVE) {
              node.items.splice(i, 1);
              i -= 1;
            }
          }
        } else if (identity.isPair(node)) {
          path = Object.freeze(path.concat(node));
          const ck = await visitAsync_("key", node.key, visitor, path);
          if (ck === BREAK)
            return BREAK;
          else if (ck === REMOVE)
            node.key = null;
          const cv = await visitAsync_("value", node.value, visitor, path);
          if (cv === BREAK)
            return BREAK;
          else if (cv === REMOVE)
            node.value = null;
        }
      }
      return ctrl;
    }
    function initVisitor(visitor) {
      if (typeof visitor === "object" && (visitor.Collection || visitor.Node || visitor.Value)) {
        return Object.assign({
          Alias: visitor.Node,
          Map: visitor.Node,
          Scalar: visitor.Node,
          Seq: visitor.Node
        }, visitor.Value && {
          Map: visitor.Value,
          Scalar: visitor.Value,
          Seq: visitor.Value
        }, visitor.Collection && {
          Map: visitor.Collection,
          Seq: visitor.Collection
        }, visitor);
      }
      return visitor;
    }
    function callVisitor(key2, node, visitor, path) {
      if (typeof visitor === "function")
        return visitor(key2, node, path);
      if (identity.isMap(node))
        return visitor.Map?.(key2, node, path);
      if (identity.isSeq(node))
        return visitor.Seq?.(key2, node, path);
      if (identity.isPair(node))
        return visitor.Pair?.(key2, node, path);
      if (identity.isScalar(node))
        return visitor.Scalar?.(key2, node, path);
      if (identity.isAlias(node))
        return visitor.Alias?.(key2, node, path);
      return void 0;
    }
    function replaceNode(key2, path, node) {
      const parent = path[path.length - 1];
      if (identity.isCollection(parent)) {
        parent.items[key2] = node;
      } else if (identity.isPair(parent)) {
        if (key2 === "key")
          parent.key = node;
        else
          parent.value = node;
      } else if (identity.isDocument(parent)) {
        parent.contents = node;
      } else {
        const pt = identity.isAlias(parent) ? "alias" : "scalar";
        throw new Error(`Cannot replace node with ${pt} parent`);
      }
    }
    exports2.visit = visit;
    exports2.visitAsync = visitAsync;
  }
});

// node_modules/yaml/dist/doc/directives.js
var require_directives = __commonJS({
  "node_modules/yaml/dist/doc/directives.js"(exports2) {
    "use strict";
    var identity = require_identity();
    var visit = require_visit();
    var escapeChars = {
      "!": "%21",
      ",": "%2C",
      "[": "%5B",
      "]": "%5D",
      "{": "%7B",
      "}": "%7D"
    };
    var escapeTagName = (tn) => tn.replace(/[!,[\]{}]/g, (ch) => escapeChars[ch]);
    var Directives = class _Directives {
      constructor(yaml, tags) {
        this.docStart = null;
        this.docEnd = false;
        this.yaml = Object.assign({}, _Directives.defaultYaml, yaml);
        this.tags = Object.assign({}, _Directives.defaultTags, tags);
      }
      clone() {
        const copy = new _Directives(this.yaml, this.tags);
        copy.docStart = this.docStart;
        return copy;
      }
      /**
       * During parsing, get a Directives instance for the current document and
       * update the stream state according to the current version's spec.
       */
      atDocument() {
        const res = new _Directives(this.yaml, this.tags);
        switch (this.yaml.version) {
          case "1.1":
            this.atNextDocument = true;
            break;
          case "1.2":
            this.atNextDocument = false;
            this.yaml = {
              explicit: _Directives.defaultYaml.explicit,
              version: "1.2"
            };
            this.tags = Object.assign({}, _Directives.defaultTags);
            break;
        }
        return res;
      }
      /**
       * @param onError - May be called even if the action was successful
       * @returns `true` on success
       */
      add(line, onError) {
        if (this.atNextDocument) {
          this.yaml = { explicit: _Directives.defaultYaml.explicit, version: "1.1" };
          this.tags = Object.assign({}, _Directives.defaultTags);
          this.atNextDocument = false;
        }
        const parts = line.trim().split(/[ \t]+/);
        const name = parts.shift();
        switch (name) {
          case "%TAG": {
            if (parts.length !== 2) {
              onError(0, "%TAG directive should contain exactly two parts");
              if (parts.length < 2)
                return false;
            }
            const [handle, prefix] = parts;
            this.tags[handle] = prefix;
            return true;
          }
          case "%YAML": {
            this.yaml.explicit = true;
            if (parts.length !== 1) {
              onError(0, "%YAML directive should contain exactly one part");
              return false;
            }
            const [version] = parts;
            if (version === "1.1" || version === "1.2") {
              this.yaml.version = version;
              return true;
            } else {
              const isValid = /^\d+\.\d+$/.test(version);
              onError(6, `Unsupported YAML version ${version}`, isValid);
              return false;
            }
          }
          default:
            onError(0, `Unknown directive ${name}`, true);
            return false;
        }
      }
      /**
       * Resolves a tag, matching handles to those defined in %TAG directives.
       *
       * @returns Resolved tag, which may also be the non-specific tag `'!'` or a
       *   `'!local'` tag, or `null` if unresolvable.
       */
      tagName(source, onError) {
        if (source === "!")
          return "!";
        if (source[0] !== "!") {
          onError(`Not a valid tag: ${source}`);
          return null;
        }
        if (source[1] === "<") {
          const verbatim = source.slice(2, -1);
          if (verbatim === "!" || verbatim === "!!") {
            onError(`Verbatim tags aren't resolved, so ${source} is invalid.`);
            return null;
          }
          if (source[source.length - 1] !== ">")
            onError("Verbatim tags must end with a >");
          return verbatim;
        }
        const [, handle, suffix] = source.match(/^(.*!)([^!]*)$/s);
        if (!suffix)
          onError(`The ${source} tag has no suffix`);
        const prefix = this.tags[handle];
        if (prefix) {
          try {
            return prefix + decodeURIComponent(suffix);
          } catch (error) {
            onError(String(error));
            return null;
          }
        }
        if (handle === "!")
          return source;
        onError(`Could not resolve tag: ${source}`);
        return null;
      }
      /**
       * Given a fully resolved tag, returns its printable string form,
       * taking into account current tag prefixes and defaults.
       */
      tagString(tag) {
        for (const [handle, prefix] of Object.entries(this.tags)) {
          if (tag.startsWith(prefix))
            return handle + escapeTagName(tag.substring(prefix.length));
        }
        return tag[0] === "!" ? tag : `!<${tag}>`;
      }
      toString(doc) {
        const lines = this.yaml.explicit ? [`%YAML ${this.yaml.version || "1.2"}`] : [];
        const tagEntries = Object.entries(this.tags);
        let tagNames;
        if (doc && tagEntries.length > 0 && identity.isNode(doc.contents)) {
          const tags = {};
          visit.visit(doc.contents, (_key, node) => {
            if (identity.isNode(node) && node.tag)
              tags[node.tag] = true;
          });
          tagNames = Object.keys(tags);
        } else
          tagNames = [];
        for (const [handle, prefix] of tagEntries) {
          if (handle === "!!" && prefix === "tag:yaml.org,2002:")
            continue;
          if (!doc || tagNames.some((tn) => tn.startsWith(prefix)))
            lines.push(`%TAG ${handle} ${prefix}`);
        }
        return lines.join("\n");
      }
    };
    Directives.defaultYaml = { explicit: false, version: "1.2" };
    Directives.defaultTags = { "!!": "tag:yaml.org,2002:" };
    exports2.Directives = Directives;
  }
});

// node_modules/yaml/dist/doc/anchors.js
var require_anchors = __commonJS({
  "node_modules/yaml/dist/doc/anchors.js"(exports2) {
    "use strict";
    var identity = require_identity();
    var visit = require_visit();
    function anchorIsValid(anchor) {
      if (/[\x00-\x19\s,[\]{}]/.test(anchor)) {
        const sa = JSON.stringify(anchor);
        const msg = `Anchor must not contain whitespace or control characters: ${sa}`;
        throw new Error(msg);
      }
      return true;
    }
    function anchorNames(root) {
      const anchors = /* @__PURE__ */ new Set();
      visit.visit(root, {
        Value(_key, node) {
          if (node.anchor)
            anchors.add(node.anchor);
        }
      });
      return anchors;
    }
    function findNewAnchor(prefix, exclude) {
      for (let i = 1; true; ++i) {
        const name = `${prefix}${i}`;
        if (!exclude.has(name))
          return name;
      }
    }
    function createNodeAnchors(doc, prefix) {
      const aliasObjects = [];
      const sourceObjects = /* @__PURE__ */ new Map();
      let prevAnchors = null;
      return {
        onAnchor: (source) => {
          aliasObjects.push(source);
          prevAnchors ?? (prevAnchors = anchorNames(doc));
          const anchor = findNewAnchor(prefix, prevAnchors);
          prevAnchors.add(anchor);
          return anchor;
        },
        /**
         * With circular references, the source node is only resolved after all
         * of its child nodes are. This is why anchors are set only after all of
         * the nodes have been created.
         */
        setAnchors: () => {
          for (const source of aliasObjects) {
            const ref = sourceObjects.get(source);
            if (typeof ref === "object" && ref.anchor && (identity.isScalar(ref.node) || identity.isCollection(ref.node))) {
              ref.node.anchor = ref.anchor;
            } else {
              const error = new Error("Failed to resolve repeated object (this should not happen)");
              error.source = source;
              throw error;
            }
          }
        },
        sourceObjects
      };
    }
    exports2.anchorIsValid = anchorIsValid;
    exports2.anchorNames = anchorNames;
    exports2.createNodeAnchors = createNodeAnchors;
    exports2.findNewAnchor = findNewAnchor;
  }
});

// node_modules/yaml/dist/doc/applyReviver.js
var require_applyReviver = __commonJS({
  "node_modules/yaml/dist/doc/applyReviver.js"(exports2) {
    "use strict";
    function applyReviver(reviver, obj, key2, val) {
      if (val && typeof val === "object") {
        if (Array.isArray(val)) {
          for (let i = 0, len = val.length; i < len; ++i) {
            const v0 = val[i];
            const v1 = applyReviver(reviver, val, String(i), v0);
            if (v1 === void 0)
              delete val[i];
            else if (v1 !== v0)
              val[i] = v1;
          }
        } else if (val instanceof Map) {
          for (const k of Array.from(val.keys())) {
            const v0 = val.get(k);
            const v1 = applyReviver(reviver, val, k, v0);
            if (v1 === void 0)
              val.delete(k);
            else if (v1 !== v0)
              val.set(k, v1);
          }
        } else if (val instanceof Set) {
          for (const v0 of Array.from(val)) {
            const v1 = applyReviver(reviver, val, v0, v0);
            if (v1 === void 0)
              val.delete(v0);
            else if (v1 !== v0) {
              val.delete(v0);
              val.add(v1);
            }
          }
        } else {
          for (const [k, v0] of Object.entries(val)) {
            const v1 = applyReviver(reviver, val, k, v0);
            if (v1 === void 0)
              delete val[k];
            else if (v1 !== v0)
              val[k] = v1;
          }
        }
      }
      return reviver.call(obj, key2, val);
    }
    exports2.applyReviver = applyReviver;
  }
});

// node_modules/yaml/dist/nodes/toJS.js
var require_toJS = __commonJS({
  "node_modules/yaml/dist/nodes/toJS.js"(exports2) {
    "use strict";
    var identity = require_identity();
    function toJS(value, arg, ctx) {
      if (Array.isArray(value))
        return value.map((v, i) => toJS(v, String(i), ctx));
      if (value && typeof value.toJSON === "function") {
        if (!ctx || !identity.hasAnchor(value))
          return value.toJSON(arg, ctx);
        const data = { aliasCount: 0, count: 1, res: void 0 };
        ctx.anchors.set(value, data);
        ctx.onCreate = (res2) => {
          data.res = res2;
          delete ctx.onCreate;
        };
        const res = value.toJSON(arg, ctx);
        if (ctx.onCreate)
          ctx.onCreate(res);
        return res;
      }
      if (typeof value === "bigint" && !ctx?.keep)
        return Number(value);
      return value;
    }
    exports2.toJS = toJS;
  }
});

// node_modules/yaml/dist/nodes/Node.js
var require_Node = __commonJS({
  "node_modules/yaml/dist/nodes/Node.js"(exports2) {
    "use strict";
    var applyReviver = require_applyReviver();
    var identity = require_identity();
    var toJS = require_toJS();
    var NodeBase = class {
      constructor(type) {
        Object.defineProperty(this, identity.NODE_TYPE, { value: type });
      }
      /** Create a copy of this node.  */
      clone() {
        const copy = Object.create(Object.getPrototypeOf(this), Object.getOwnPropertyDescriptors(this));
        if (this.range)
          copy.range = this.range.slice();
        return copy;
      }
      /** A plain JavaScript representation of this node. */
      toJS(doc, { mapAsMap, maxAliasCount, onAnchor, reviver } = {}) {
        if (!identity.isDocument(doc))
          throw new TypeError("A document argument is required");
        const ctx = {
          anchors: /* @__PURE__ */ new Map(),
          doc,
          keep: true,
          mapAsMap: mapAsMap === true,
          mapKeyWarned: false,
          maxAliasCount: typeof maxAliasCount === "number" ? maxAliasCount : 100
        };
        const res = toJS.toJS(this, "", ctx);
        if (typeof onAnchor === "function")
          for (const { count: count2, res: res2 } of ctx.anchors.values())
            onAnchor(res2, count2);
        return typeof reviver === "function" ? applyReviver.applyReviver(reviver, { "": res }, "", res) : res;
      }
    };
    exports2.NodeBase = NodeBase;
  }
});

// node_modules/yaml/dist/nodes/Alias.js
var require_Alias = __commonJS({
  "node_modules/yaml/dist/nodes/Alias.js"(exports2) {
    "use strict";
    var anchors = require_anchors();
    var visit = require_visit();
    var identity = require_identity();
    var Node = require_Node();
    var toJS = require_toJS();
    var Alias = class extends Node.NodeBase {
      constructor(source) {
        super(identity.ALIAS);
        this.source = source;
        Object.defineProperty(this, "tag", {
          set() {
            throw new Error("Alias nodes cannot have tags");
          }
        });
      }
      /**
       * Resolve the value of this alias within `doc`, finding the last
       * instance of the `source` anchor before this node.
       */
      resolve(doc, ctx) {
        let nodes;
        if (ctx?.aliasResolveCache) {
          nodes = ctx.aliasResolveCache;
        } else {
          nodes = [];
          visit.visit(doc, {
            Node: (_key, node) => {
              if (identity.isAlias(node) || identity.hasAnchor(node))
                nodes.push(node);
            }
          });
          if (ctx)
            ctx.aliasResolveCache = nodes;
        }
        let found = void 0;
        for (const node of nodes) {
          if (node === this)
            break;
          if (node.anchor === this.source)
            found = node;
        }
        return found;
      }
      toJSON(_arg, ctx) {
        if (!ctx)
          return { source: this.source };
        const { anchors: anchors2, doc, maxAliasCount } = ctx;
        const source = this.resolve(doc, ctx);
        if (!source) {
          const msg = `Unresolved alias (the anchor must be set before the alias): ${this.source}`;
          throw new ReferenceError(msg);
        }
        let data = anchors2.get(source);
        if (!data) {
          toJS.toJS(source, null, ctx);
          data = anchors2.get(source);
        }
        if (!data || data.res === void 0) {
          const msg = "This should not happen: Alias anchor was not resolved?";
          throw new ReferenceError(msg);
        }
        if (maxAliasCount >= 0) {
          data.count += 1;
          if (data.aliasCount === 0)
            data.aliasCount = getAliasCount(doc, source, anchors2);
          if (data.count * data.aliasCount > maxAliasCount) {
            const msg = "Excessive alias count indicates a resource exhaustion attack";
            throw new ReferenceError(msg);
          }
        }
        return data.res;
      }
      toString(ctx, _onComment, _onChompKeep) {
        const src = `*${this.source}`;
        if (ctx) {
          anchors.anchorIsValid(this.source);
          if (ctx.options.verifyAliasOrder && !ctx.anchors.has(this.source)) {
            const msg = `Unresolved alias (the anchor must be set before the alias): ${this.source}`;
            throw new Error(msg);
          }
          if (ctx.implicitKey)
            return `${src} `;
        }
        return src;
      }
    };
    function getAliasCount(doc, node, anchors2) {
      if (identity.isAlias(node)) {
        const source = node.resolve(doc);
        const anchor = anchors2 && source && anchors2.get(source);
        return anchor ? anchor.count * anchor.aliasCount : 0;
      } else if (identity.isCollection(node)) {
        let count2 = 0;
        for (const item of node.items) {
          const c = getAliasCount(doc, item, anchors2);
          if (c > count2)
            count2 = c;
        }
        return count2;
      } else if (identity.isPair(node)) {
        const kc = getAliasCount(doc, node.key, anchors2);
        const vc = getAliasCount(doc, node.value, anchors2);
        return Math.max(kc, vc);
      }
      return 1;
    }
    exports2.Alias = Alias;
  }
});

// node_modules/yaml/dist/nodes/Scalar.js
var require_Scalar = __commonJS({
  "node_modules/yaml/dist/nodes/Scalar.js"(exports2) {
    "use strict";
    var identity = require_identity();
    var Node = require_Node();
    var toJS = require_toJS();
    var isScalarValue = (value) => !value || typeof value !== "function" && typeof value !== "object";
    var Scalar = class extends Node.NodeBase {
      constructor(value) {
        super(identity.SCALAR);
        this.value = value;
      }
      toJSON(arg, ctx) {
        return ctx?.keep ? this.value : toJS.toJS(this.value, arg, ctx);
      }
      toString() {
        return String(this.value);
      }
    };
    Scalar.BLOCK_FOLDED = "BLOCK_FOLDED";
    Scalar.BLOCK_LITERAL = "BLOCK_LITERAL";
    Scalar.PLAIN = "PLAIN";
    Scalar.QUOTE_DOUBLE = "QUOTE_DOUBLE";
    Scalar.QUOTE_SINGLE = "QUOTE_SINGLE";
    exports2.Scalar = Scalar;
    exports2.isScalarValue = isScalarValue;
  }
});

// node_modules/yaml/dist/doc/createNode.js
var require_createNode = __commonJS({
  "node_modules/yaml/dist/doc/createNode.js"(exports2) {
    "use strict";
    var Alias = require_Alias();
    var identity = require_identity();
    var Scalar = require_Scalar();
    var defaultTagPrefix = "tag:yaml.org,2002:";
    function findTagObject(value, tagName, tags) {
      if (tagName) {
        const match = tags.filter((t) => t.tag === tagName);
        const tagObj = match.find((t) => !t.format) ?? match[0];
        if (!tagObj)
          throw new Error(`Tag ${tagName} not found`);
        return tagObj;
      }
      return tags.find((t) => t.identify?.(value) && !t.format);
    }
    function createNode(value, tagName, ctx) {
      if (identity.isDocument(value))
        value = value.contents;
      if (identity.isNode(value))
        return value;
      if (identity.isPair(value)) {
        const map = ctx.schema[identity.MAP].createNode?.(ctx.schema, null, ctx);
        map.items.push(value);
        return map;
      }
      if (value instanceof String || value instanceof Number || value instanceof Boolean || typeof BigInt !== "undefined" && value instanceof BigInt) {
        value = value.valueOf();
      }
      const { aliasDuplicateObjects, onAnchor, onTagObj, schema, sourceObjects } = ctx;
      let ref = void 0;
      if (aliasDuplicateObjects && value && typeof value === "object") {
        ref = sourceObjects.get(value);
        if (ref) {
          ref.anchor ?? (ref.anchor = onAnchor(value));
          return new Alias.Alias(ref.anchor);
        } else {
          ref = { anchor: null, node: null };
          sourceObjects.set(value, ref);
        }
      }
      if (tagName?.startsWith("!!"))
        tagName = defaultTagPrefix + tagName.slice(2);
      let tagObj = findTagObject(value, tagName, schema.tags);
      if (!tagObj) {
        if (value && typeof value.toJSON === "function") {
          value = value.toJSON();
        }
        if (!value || typeof value !== "object") {
          const node2 = new Scalar.Scalar(value);
          if (ref)
            ref.node = node2;
          return node2;
        }
        tagObj = value instanceof Map ? schema[identity.MAP] : Symbol.iterator in Object(value) ? schema[identity.SEQ] : schema[identity.MAP];
      }
      if (onTagObj) {
        onTagObj(tagObj);
        delete ctx.onTagObj;
      }
      const node = tagObj?.createNode ? tagObj.createNode(ctx.schema, value, ctx) : typeof tagObj?.nodeClass?.from === "function" ? tagObj.nodeClass.from(ctx.schema, value, ctx) : new Scalar.Scalar(value);
      if (tagName)
        node.tag = tagName;
      else if (!tagObj.default)
        node.tag = tagObj.tag;
      if (ref)
        ref.node = node;
      return node;
    }
    exports2.createNode = createNode;
  }
});

// node_modules/yaml/dist/nodes/Collection.js
var require_Collection = __commonJS({
  "node_modules/yaml/dist/nodes/Collection.js"(exports2) {
    "use strict";
    var createNode = require_createNode();
    var identity = require_identity();
    var Node = require_Node();
    function collectionFromPath(schema, path, value) {
      let v = value;
      for (let i = path.length - 1; i >= 0; --i) {
        const k = path[i];
        if (typeof k === "number" && Number.isInteger(k) && k >= 0) {
          const a = [];
          a[k] = v;
          v = a;
        } else {
          v = /* @__PURE__ */ new Map([[k, v]]);
        }
      }
      return createNode.createNode(v, void 0, {
        aliasDuplicateObjects: false,
        keepUndefined: false,
        onAnchor: () => {
          throw new Error("This should not happen, please report a bug.");
        },
        schema,
        sourceObjects: /* @__PURE__ */ new Map()
      });
    }
    var isEmptyPath = (path) => path == null || typeof path === "object" && !!path[Symbol.iterator]().next().done;
    var Collection = class extends Node.NodeBase {
      constructor(type, schema) {
        super(type);
        Object.defineProperty(this, "schema", {
          value: schema,
          configurable: true,
          enumerable: false,
          writable: true
        });
      }
      /**
       * Create a copy of this collection.
       *
       * @param schema - If defined, overwrites the original's schema
       */
      clone(schema) {
        const copy = Object.create(Object.getPrototypeOf(this), Object.getOwnPropertyDescriptors(this));
        if (schema)
          copy.schema = schema;
        copy.items = copy.items.map((it) => identity.isNode(it) || identity.isPair(it) ? it.clone(schema) : it);
        if (this.range)
          copy.range = this.range.slice();
        return copy;
      }
      /**
       * Adds a value to the collection. For `!!map` and `!!omap` the value must
       * be a Pair instance or a `{ key, value }` object, which may not have a key
       * that already exists in the map.
       */
      addIn(path, value) {
        if (isEmptyPath(path))
          this.add(value);
        else {
          const [key2, ...rest] = path;
          const node = this.get(key2, true);
          if (identity.isCollection(node))
            node.addIn(rest, value);
          else if (node === void 0 && this.schema)
            this.set(key2, collectionFromPath(this.schema, rest, value));
          else
            throw new Error(`Expected YAML collection at ${key2}. Remaining path: ${rest}`);
        }
      }
      /**
       * Removes a value from the collection.
       * @returns `true` if the item was found and removed.
       */
      deleteIn(path) {
        const [key2, ...rest] = path;
        if (rest.length === 0)
          return this.delete(key2);
        const node = this.get(key2, true);
        if (identity.isCollection(node))
          return node.deleteIn(rest);
        else
          throw new Error(`Expected YAML collection at ${key2}. Remaining path: ${rest}`);
      }
      /**
       * Returns item at `key`, or `undefined` if not found. By default unwraps
       * scalar values from their surrounding node; to disable set `keepScalar` to
       * `true` (collections are always returned intact).
       */
      getIn(path, keepScalar) {
        const [key2, ...rest] = path;
        const node = this.get(key2, true);
        if (rest.length === 0)
          return !keepScalar && identity.isScalar(node) ? node.value : node;
        else
          return identity.isCollection(node) ? node.getIn(rest, keepScalar) : void 0;
      }
      hasAllNullValues(allowScalar) {
        return this.items.every((node) => {
          if (!identity.isPair(node))
            return false;
          const n = node.value;
          return n == null || allowScalar && identity.isScalar(n) && n.value == null && !n.commentBefore && !n.comment && !n.tag;
        });
      }
      /**
       * Checks if the collection includes a value with the key `key`.
       */
      hasIn(path) {
        const [key2, ...rest] = path;
        if (rest.length === 0)
          return this.has(key2);
        const node = this.get(key2, true);
        return identity.isCollection(node) ? node.hasIn(rest) : false;
      }
      /**
       * Sets a value in this collection. For `!!set`, `value` needs to be a
       * boolean to add/remove the item from the set.
       */
      setIn(path, value) {
        const [key2, ...rest] = path;
        if (rest.length === 0) {
          this.set(key2, value);
        } else {
          const node = this.get(key2, true);
          if (identity.isCollection(node))
            node.setIn(rest, value);
          else if (node === void 0 && this.schema)
            this.set(key2, collectionFromPath(this.schema, rest, value));
          else
            throw new Error(`Expected YAML collection at ${key2}. Remaining path: ${rest}`);
        }
      }
    };
    exports2.Collection = Collection;
    exports2.collectionFromPath = collectionFromPath;
    exports2.isEmptyPath = isEmptyPath;
  }
});

// node_modules/yaml/dist/stringify/stringifyComment.js
var require_stringifyComment = __commonJS({
  "node_modules/yaml/dist/stringify/stringifyComment.js"(exports2) {
    "use strict";
    var stringifyComment = (str) => str.replace(/^(?!$)(?: $)?/gm, "#");
    function indentComment(comment, indent) {
      if (/^\n+$/.test(comment))
        return comment.substring(1);
      return indent ? comment.replace(/^(?! *$)/gm, indent) : comment;
    }
    var lineComment = (str, indent, comment) => str.endsWith("\n") ? indentComment(comment, indent) : comment.includes("\n") ? "\n" + indentComment(comment, indent) : (str.endsWith(" ") ? "" : " ") + comment;
    exports2.indentComment = indentComment;
    exports2.lineComment = lineComment;
    exports2.stringifyComment = stringifyComment;
  }
});

// node_modules/yaml/dist/stringify/foldFlowLines.js
var require_foldFlowLines = __commonJS({
  "node_modules/yaml/dist/stringify/foldFlowLines.js"(exports2) {
    "use strict";
    var FOLD_FLOW = "flow";
    var FOLD_BLOCK = "block";
    var FOLD_QUOTED = "quoted";
    function foldFlowLines(text, indent, mode = "flow", { indentAtStart, lineWidth = 80, minContentWidth = 20, onFold, onOverflow } = {}) {
      if (!lineWidth || lineWidth < 0)
        return text;
      if (lineWidth < minContentWidth)
        minContentWidth = 0;
      const endStep = Math.max(1 + minContentWidth, 1 + lineWidth - indent.length);
      if (text.length <= endStep)
        return text;
      const folds = [];
      const escapedFolds = {};
      let end = lineWidth - indent.length;
      if (typeof indentAtStart === "number") {
        if (indentAtStart > lineWidth - Math.max(2, minContentWidth))
          folds.push(0);
        else
          end = lineWidth - indentAtStart;
      }
      let split = void 0;
      let prev = void 0;
      let overflow2 = false;
      let i = -1;
      let escStart = -1;
      let escEnd = -1;
      if (mode === FOLD_BLOCK) {
        i = consumeMoreIndentedLines(text, i, indent.length);
        if (i !== -1)
          end = i + endStep;
      }
      for (let ch; ch = text[i += 1]; ) {
        if (mode === FOLD_QUOTED && ch === "\\") {
          escStart = i;
          switch (text[i + 1]) {
            case "x":
              i += 3;
              break;
            case "u":
              i += 5;
              break;
            case "U":
              i += 9;
              break;
            default:
              i += 1;
          }
          escEnd = i;
        }
        if (ch === "\n") {
          if (mode === FOLD_BLOCK)
            i = consumeMoreIndentedLines(text, i, indent.length);
          end = i + indent.length + endStep;
          split = void 0;
        } else {
          if (ch === " " && prev && prev !== " " && prev !== "\n" && prev !== "	") {
            const next2 = text[i + 1];
            if (next2 && next2 !== " " && next2 !== "\n" && next2 !== "	")
              split = i;
          }
          if (i >= end) {
            if (split) {
              folds.push(split);
              end = split + endStep;
              split = void 0;
            } else if (mode === FOLD_QUOTED) {
              while (prev === " " || prev === "	") {
                prev = ch;
                ch = text[i += 1];
                overflow2 = true;
              }
              const j = i > escEnd + 1 ? i - 2 : escStart - 1;
              if (escapedFolds[j])
                return text;
              folds.push(j);
              escapedFolds[j] = true;
              end = j + endStep;
              split = void 0;
            } else {
              overflow2 = true;
            }
          }
        }
        prev = ch;
      }
      if (overflow2 && onOverflow)
        onOverflow();
      if (folds.length === 0)
        return text;
      if (onFold)
        onFold();
      let res = text.slice(0, folds[0]);
      for (let i2 = 0; i2 < folds.length; ++i2) {
        const fold = folds[i2];
        const end2 = folds[i2 + 1] || text.length;
        if (fold === 0)
          res = `
${indent}${text.slice(0, end2)}`;
        else {
          if (mode === FOLD_QUOTED && escapedFolds[fold])
            res += `${text[fold]}\\`;
          res += `
${indent}${text.slice(fold + 1, end2)}`;
        }
      }
      return res;
    }
    function consumeMoreIndentedLines(text, i, indent) {
      let end = i;
      let start = i + 1;
      let ch = text[start];
      while (ch === " " || ch === "	") {
        if (i < start + indent) {
          ch = text[++i];
        } else {
          do {
            ch = text[++i];
          } while (ch && ch !== "\n");
          end = i;
          start = i + 1;
          ch = text[start];
        }
      }
      return end;
    }
    exports2.FOLD_BLOCK = FOLD_BLOCK;
    exports2.FOLD_FLOW = FOLD_FLOW;
    exports2.FOLD_QUOTED = FOLD_QUOTED;
    exports2.foldFlowLines = foldFlowLines;
  }
});

// node_modules/yaml/dist/stringify/stringifyString.js
var require_stringifyString = __commonJS({
  "node_modules/yaml/dist/stringify/stringifyString.js"(exports2) {
    "use strict";
    var Scalar = require_Scalar();
    var foldFlowLines = require_foldFlowLines();
    var getFoldOptions = (ctx, isBlock) => ({
      indentAtStart: isBlock ? ctx.indent.length : ctx.indentAtStart,
      lineWidth: ctx.options.lineWidth,
      minContentWidth: ctx.options.minContentWidth
    });
    var containsDocumentMarker = (str) => /^(%|---|\.\.\.)/m.test(str);
    function lineLengthOverLimit(str, lineWidth, indentLength) {
      if (!lineWidth || lineWidth < 0)
        return false;
      const limit2 = lineWidth - indentLength;
      const strLen = str.length;
      if (strLen <= limit2)
        return false;
      for (let i = 0, start = 0; i < strLen; ++i) {
        if (str[i] === "\n") {
          if (i - start > limit2)
            return true;
          start = i + 1;
          if (strLen - start <= limit2)
            return false;
        }
      }
      return true;
    }
    function doubleQuotedString(value, ctx) {
      const json = JSON.stringify(value);
      if (ctx.options.doubleQuotedAsJSON)
        return json;
      const { implicitKey } = ctx;
      const minMultiLineLength = ctx.options.doubleQuotedMinMultiLineLength;
      const indent = ctx.indent || (containsDocumentMarker(value) ? "  " : "");
      let str = "";
      let start = 0;
      for (let i = 0, ch = json[i]; ch; ch = json[++i]) {
        if (ch === " " && json[i + 1] === "\\" && json[i + 2] === "n") {
          str += json.slice(start, i) + "\\ ";
          i += 1;
          start = i;
          ch = "\\";
        }
        if (ch === "\\")
          switch (json[i + 1]) {
            case "u":
              {
                str += json.slice(start, i);
                const code = json.substr(i + 2, 4);
                switch (code) {
                  case "0000":
                    str += "\\0";
                    break;
                  case "0007":
                    str += "\\a";
                    break;
                  case "000b":
                    str += "\\v";
                    break;
                  case "001b":
                    str += "\\e";
                    break;
                  case "0085":
                    str += "\\N";
                    break;
                  case "00a0":
                    str += "\\_";
                    break;
                  case "2028":
                    str += "\\L";
                    break;
                  case "2029":
                    str += "\\P";
                    break;
                  default:
                    if (code.substr(0, 2) === "00")
                      str += "\\x" + code.substr(2);
                    else
                      str += json.substr(i, 6);
                }
                i += 5;
                start = i + 1;
              }
              break;
            case "n":
              if (implicitKey || json[i + 2] === '"' || json.length < minMultiLineLength) {
                i += 1;
              } else {
                str += json.slice(start, i) + "\n\n";
                while (json[i + 2] === "\\" && json[i + 3] === "n" && json[i + 4] !== '"') {
                  str += "\n";
                  i += 2;
                }
                str += indent;
                if (json[i + 2] === " ")
                  str += "\\";
                i += 1;
                start = i + 1;
              }
              break;
            default:
              i += 1;
          }
      }
      str = start ? str + json.slice(start) : json;
      return implicitKey ? str : foldFlowLines.foldFlowLines(str, indent, foldFlowLines.FOLD_QUOTED, getFoldOptions(ctx, false));
    }
    function singleQuotedString(value, ctx) {
      if (ctx.options.singleQuote === false || ctx.implicitKey && value.includes("\n") || /[ \t]\n|\n[ \t]/.test(value))
        return doubleQuotedString(value, ctx);
      const indent = ctx.indent || (containsDocumentMarker(value) ? "  " : "");
      const res = "'" + value.replace(/'/g, "''").replace(/\n+/g, `$&
${indent}`) + "'";
      return ctx.implicitKey ? res : foldFlowLines.foldFlowLines(res, indent, foldFlowLines.FOLD_FLOW, getFoldOptions(ctx, false));
    }
    function quotedString(value, ctx) {
      const { singleQuote } = ctx.options;
      let qs;
      if (singleQuote === false)
        qs = doubleQuotedString;
      else {
        const hasDouble = value.includes('"');
        const hasSingle = value.includes("'");
        if (hasDouble && !hasSingle)
          qs = singleQuotedString;
        else if (hasSingle && !hasDouble)
          qs = doubleQuotedString;
        else
          qs = singleQuote ? singleQuotedString : doubleQuotedString;
      }
      return qs(value, ctx);
    }
    var blockEndNewlines;
    try {
      blockEndNewlines = new RegExp("(^|(?<!\n))\n+(?!\n|$)", "g");
    } catch {
      blockEndNewlines = /\n+(?!\n|$)/g;
    }
    function blockString({ comment, type, value }, ctx, onComment, onChompKeep) {
      const { blockQuote, commentString, lineWidth } = ctx.options;
      if (!blockQuote || /\n[\t ]+$/.test(value)) {
        return quotedString(value, ctx);
      }
      const indent = ctx.indent || (ctx.forceBlockIndent || containsDocumentMarker(value) ? "  " : "");
      const literal = blockQuote === "literal" ? true : blockQuote === "folded" || type === Scalar.Scalar.BLOCK_FOLDED ? false : type === Scalar.Scalar.BLOCK_LITERAL ? true : !lineLengthOverLimit(value, lineWidth, indent.length);
      if (!value)
        return literal ? "|\n" : ">\n";
      let chomp;
      let endStart;
      for (endStart = value.length; endStart > 0; --endStart) {
        const ch = value[endStart - 1];
        if (ch !== "\n" && ch !== "	" && ch !== " ")
          break;
      }
      let end = value.substring(endStart);
      const endNlPos = end.indexOf("\n");
      if (endNlPos === -1) {
        chomp = "-";
      } else if (value === end || endNlPos !== end.length - 1) {
        chomp = "+";
        if (onChompKeep)
          onChompKeep();
      } else {
        chomp = "";
      }
      if (end) {
        value = value.slice(0, -end.length);
        if (end[end.length - 1] === "\n")
          end = end.slice(0, -1);
        end = end.replace(blockEndNewlines, `$&${indent}`);
      }
      let startWithSpace = false;
      let startEnd;
      let startNlPos = -1;
      for (startEnd = 0; startEnd < value.length; ++startEnd) {
        const ch = value[startEnd];
        if (ch === " ")
          startWithSpace = true;
        else if (ch === "\n")
          startNlPos = startEnd;
        else
          break;
      }
      let start = value.substring(0, startNlPos < startEnd ? startNlPos + 1 : startEnd);
      if (start) {
        value = value.substring(start.length);
        start = start.replace(/\n+/g, `$&${indent}`);
      }
      const indentSize = indent ? "2" : "1";
      let header2 = (startWithSpace ? indentSize : "") + chomp;
      if (comment) {
        header2 += " " + commentString(comment.replace(/ ?[\r\n]+/g, " "));
        if (onComment)
          onComment();
      }
      if (!literal) {
        const foldedValue = value.replace(/\n+/g, "\n$&").replace(/(?:^|\n)([\t ].*)(?:([\n\t ]*)\n(?![\n\t ]))?/g, "$1$2").replace(/\n+/g, `$&${indent}`);
        let literalFallback = false;
        const foldOptions = getFoldOptions(ctx, true);
        if (blockQuote !== "folded" && type !== Scalar.Scalar.BLOCK_FOLDED) {
          foldOptions.onOverflow = () => {
            literalFallback = true;
          };
        }
        const body = foldFlowLines.foldFlowLines(`${start}${foldedValue}${end}`, indent, foldFlowLines.FOLD_BLOCK, foldOptions);
        if (!literalFallback)
          return `>${header2}
${indent}${body}`;
      }
      value = value.replace(/\n+/g, `$&${indent}`);
      return `|${header2}
${indent}${start}${value}${end}`;
    }
    function plainString(item, ctx, onComment, onChompKeep) {
      const { type, value } = item;
      const { actualString, implicitKey, indent, indentStep, inFlow } = ctx;
      if (implicitKey && value.includes("\n") || inFlow && /[[\]{},]/.test(value)) {
        return quotedString(value, ctx);
      }
      if (/^[\n\t ,[\]{}#&*!|>'"%@`]|^[?-]$|^[?-][ \t]|[\n:][ \t]|[ \t]\n|[\n\t ]#|[\n\t :]$/.test(value)) {
        return implicitKey || inFlow || !value.includes("\n") ? quotedString(value, ctx) : blockString(item, ctx, onComment, onChompKeep);
      }
      if (!implicitKey && !inFlow && type !== Scalar.Scalar.PLAIN && value.includes("\n")) {
        return blockString(item, ctx, onComment, onChompKeep);
      }
      if (containsDocumentMarker(value)) {
        if (indent === "") {
          ctx.forceBlockIndent = true;
          return blockString(item, ctx, onComment, onChompKeep);
        } else if (implicitKey && indent === indentStep) {
          return quotedString(value, ctx);
        }
      }
      const str = value.replace(/\n+/g, `$&
${indent}`);
      if (actualString) {
        const test = (tag) => tag.default && tag.tag !== "tag:yaml.org,2002:str" && tag.test?.test(str);
        const { compat, tags } = ctx.doc.schema;
        if (tags.some(test) || compat?.some(test))
          return quotedString(value, ctx);
      }
      return implicitKey ? str : foldFlowLines.foldFlowLines(str, indent, foldFlowLines.FOLD_FLOW, getFoldOptions(ctx, false));
    }
    function stringifyString(item, ctx, onComment, onChompKeep) {
      const { implicitKey, inFlow } = ctx;
      const ss = typeof item.value === "string" ? item : Object.assign({}, item, { value: String(item.value) });
      let { type } = item;
      if (type !== Scalar.Scalar.QUOTE_DOUBLE) {
        if (/[\x00-\x08\x0b-\x1f\x7f-\x9f\u{D800}-\u{DFFF}]/u.test(ss.value))
          type = Scalar.Scalar.QUOTE_DOUBLE;
      }
      const _stringify = (_type) => {
        switch (_type) {
          case Scalar.Scalar.BLOCK_FOLDED:
          case Scalar.Scalar.BLOCK_LITERAL:
            return implicitKey || inFlow ? quotedString(ss.value, ctx) : blockString(ss, ctx, onComment, onChompKeep);
          case Scalar.Scalar.QUOTE_DOUBLE:
            return doubleQuotedString(ss.value, ctx);
          case Scalar.Scalar.QUOTE_SINGLE:
            return singleQuotedString(ss.value, ctx);
          case Scalar.Scalar.PLAIN:
            return plainString(ss, ctx, onComment, onChompKeep);
          default:
            return null;
        }
      };
      let res = _stringify(type);
      if (res === null) {
        const { defaultKeyType, defaultStringType } = ctx.options;
        const t = implicitKey && defaultKeyType || defaultStringType;
        res = _stringify(t);
        if (res === null)
          throw new Error(`Unsupported default string type ${t}`);
      }
      return res;
    }
    exports2.stringifyString = stringifyString;
  }
});

// node_modules/yaml/dist/stringify/stringify.js
var require_stringify = __commonJS({
  "node_modules/yaml/dist/stringify/stringify.js"(exports2) {
    "use strict";
    var anchors = require_anchors();
    var identity = require_identity();
    var stringifyComment = require_stringifyComment();
    var stringifyString = require_stringifyString();
    function createStringifyContext(doc, options) {
      const opt = Object.assign({
        blockQuote: true,
        commentString: stringifyComment.stringifyComment,
        defaultKeyType: null,
        defaultStringType: "PLAIN",
        directives: null,
        doubleQuotedAsJSON: false,
        doubleQuotedMinMultiLineLength: 40,
        falseStr: "false",
        flowCollectionPadding: true,
        indentSeq: true,
        lineWidth: 80,
        minContentWidth: 20,
        nullStr: "null",
        simpleKeys: false,
        singleQuote: null,
        trueStr: "true",
        verifyAliasOrder: true
      }, doc.schema.toStringOptions, options);
      let inFlow;
      switch (opt.collectionStyle) {
        case "block":
          inFlow = false;
          break;
        case "flow":
          inFlow = true;
          break;
        default:
          inFlow = null;
      }
      return {
        anchors: /* @__PURE__ */ new Set(),
        doc,
        flowCollectionPadding: opt.flowCollectionPadding ? " " : "",
        indent: "",
        indentStep: typeof opt.indent === "number" ? " ".repeat(opt.indent) : "  ",
        inFlow,
        options: opt
      };
    }
    function getTagObject(tags, item) {
      if (item.tag) {
        const match = tags.filter((t) => t.tag === item.tag);
        if (match.length > 0)
          return match.find((t) => t.format === item.format) ?? match[0];
      }
      let tagObj = void 0;
      let obj;
      if (identity.isScalar(item)) {
        obj = item.value;
        let match = tags.filter((t) => t.identify?.(obj));
        if (match.length > 1) {
          const testMatch = match.filter((t) => t.test);
          if (testMatch.length > 0)
            match = testMatch;
        }
        tagObj = match.find((t) => t.format === item.format) ?? match.find((t) => !t.format);
      } else {
        obj = item;
        tagObj = tags.find((t) => t.nodeClass && obj instanceof t.nodeClass);
      }
      if (!tagObj) {
        const name = obj?.constructor?.name ?? (obj === null ? "null" : typeof obj);
        throw new Error(`Tag not resolved for ${name} value`);
      }
      return tagObj;
    }
    function stringifyProps(node, tagObj, { anchors: anchors$1, doc }) {
      if (!doc.directives)
        return "";
      const props = [];
      const anchor = (identity.isScalar(node) || identity.isCollection(node)) && node.anchor;
      if (anchor && anchors.anchorIsValid(anchor)) {
        anchors$1.add(anchor);
        props.push(`&${anchor}`);
      }
      const tag = node.tag ?? (tagObj.default ? null : tagObj.tag);
      if (tag)
        props.push(doc.directives.tagString(tag));
      return props.join(" ");
    }
    function stringify(item, ctx, onComment, onChompKeep) {
      if (identity.isPair(item))
        return item.toString(ctx, onComment, onChompKeep);
      if (identity.isAlias(item)) {
        if (ctx.doc.directives)
          return item.toString(ctx);
        if (ctx.resolvedAliases?.has(item)) {
          throw new TypeError(`Cannot stringify circular structure without alias nodes`);
        } else {
          if (ctx.resolvedAliases)
            ctx.resolvedAliases.add(item);
          else
            ctx.resolvedAliases = /* @__PURE__ */ new Set([item]);
          item = item.resolve(ctx.doc);
        }
      }
      let tagObj = void 0;
      const node = identity.isNode(item) ? item : ctx.doc.createNode(item, { onTagObj: (o) => tagObj = o });
      tagObj ?? (tagObj = getTagObject(ctx.doc.schema.tags, node));
      const props = stringifyProps(node, tagObj, ctx);
      if (props.length > 0)
        ctx.indentAtStart = (ctx.indentAtStart ?? 0) + props.length + 1;
      const str = typeof tagObj.stringify === "function" ? tagObj.stringify(node, ctx, onComment, onChompKeep) : identity.isScalar(node) ? stringifyString.stringifyString(node, ctx, onComment, onChompKeep) : node.toString(ctx, onComment, onChompKeep);
      if (!props)
        return str;
      return identity.isScalar(node) || str[0] === "{" || str[0] === "[" ? `${props} ${str}` : `${props}
${ctx.indent}${str}`;
    }
    exports2.createStringifyContext = createStringifyContext;
    exports2.stringify = stringify;
  }
});

// node_modules/yaml/dist/stringify/stringifyPair.js
var require_stringifyPair = __commonJS({
  "node_modules/yaml/dist/stringify/stringifyPair.js"(exports2) {
    "use strict";
    var identity = require_identity();
    var Scalar = require_Scalar();
    var stringify = require_stringify();
    var stringifyComment = require_stringifyComment();
    function stringifyPair({ key: key2, value }, ctx, onComment, onChompKeep) {
      const { allNullValues, doc, indent, indentStep, options: { commentString, indentSeq, simpleKeys } } = ctx;
      let keyComment = identity.isNode(key2) && key2.comment || null;
      if (simpleKeys) {
        if (keyComment) {
          throw new Error("With simple keys, key nodes cannot have comments");
        }
        if (identity.isCollection(key2) || !identity.isNode(key2) && typeof key2 === "object") {
          const msg = "With simple keys, collection cannot be used as a key value";
          throw new Error(msg);
        }
      }
      let explicitKey = !simpleKeys && (!key2 || keyComment && value == null && !ctx.inFlow || identity.isCollection(key2) || (identity.isScalar(key2) ? key2.type === Scalar.Scalar.BLOCK_FOLDED || key2.type === Scalar.Scalar.BLOCK_LITERAL : typeof key2 === "object"));
      ctx = Object.assign({}, ctx, {
        allNullValues: false,
        implicitKey: !explicitKey && (simpleKeys || !allNullValues),
        indent: indent + indentStep
      });
      let keyCommentDone = false;
      let chompKeep = false;
      let str = stringify.stringify(key2, ctx, () => keyCommentDone = true, () => chompKeep = true);
      if (!explicitKey && !ctx.inFlow && str.length > 1024) {
        if (simpleKeys)
          throw new Error("With simple keys, single line scalar must not span more than 1024 characters");
        explicitKey = true;
      }
      if (ctx.inFlow) {
        if (allNullValues || value == null) {
          if (keyCommentDone && onComment)
            onComment();
          return str === "" ? "?" : explicitKey ? `? ${str}` : str;
        }
      } else if (allNullValues && !simpleKeys || value == null && explicitKey) {
        str = `? ${str}`;
        if (keyComment && !keyCommentDone) {
          str += stringifyComment.lineComment(str, ctx.indent, commentString(keyComment));
        } else if (chompKeep && onChompKeep)
          onChompKeep();
        return str;
      }
      if (keyCommentDone)
        keyComment = null;
      if (explicitKey) {
        if (keyComment)
          str += stringifyComment.lineComment(str, ctx.indent, commentString(keyComment));
        str = `? ${str}
${indent}:`;
      } else {
        str = `${str}:`;
        if (keyComment)
          str += stringifyComment.lineComment(str, ctx.indent, commentString(keyComment));
      }
      let vsb, vcb, valueComment;
      if (identity.isNode(value)) {
        vsb = !!value.spaceBefore;
        vcb = value.commentBefore;
        valueComment = value.comment;
      } else {
        vsb = false;
        vcb = null;
        valueComment = null;
        if (value && typeof value === "object")
          value = doc.createNode(value);
      }
      ctx.implicitKey = false;
      if (!explicitKey && !keyComment && identity.isScalar(value))
        ctx.indentAtStart = str.length + 1;
      chompKeep = false;
      if (!indentSeq && indentStep.length >= 2 && !ctx.inFlow && !explicitKey && identity.isSeq(value) && !value.flow && !value.tag && !value.anchor) {
        ctx.indent = ctx.indent.substring(2);
      }
      let valueCommentDone = false;
      const valueStr = stringify.stringify(value, ctx, () => valueCommentDone = true, () => chompKeep = true);
      let ws = " ";
      if (keyComment || vsb || vcb) {
        ws = vsb ? "\n" : "";
        if (vcb) {
          const cs = commentString(vcb);
          ws += `
${stringifyComment.indentComment(cs, ctx.indent)}`;
        }
        if (valueStr === "" && !ctx.inFlow) {
          if (ws === "\n")
            ws = "\n\n";
        } else {
          ws += `
${ctx.indent}`;
        }
      } else if (!explicitKey && identity.isCollection(value)) {
        const vs0 = valueStr[0];
        const nl0 = valueStr.indexOf("\n");
        const hasNewline = nl0 !== -1;
        const flow = ctx.inFlow ?? value.flow ?? value.items.length === 0;
        if (hasNewline || !flow) {
          let hasPropsLine = false;
          if (hasNewline && (vs0 === "&" || vs0 === "!")) {
            let sp0 = valueStr.indexOf(" ");
            if (vs0 === "&" && sp0 !== -1 && sp0 < nl0 && valueStr[sp0 + 1] === "!") {
              sp0 = valueStr.indexOf(" ", sp0 + 1);
            }
            if (sp0 === -1 || nl0 < sp0)
              hasPropsLine = true;
          }
          if (!hasPropsLine)
            ws = `
${ctx.indent}`;
        }
      } else if (valueStr === "" || valueStr[0] === "\n") {
        ws = "";
      }
      str += ws + valueStr;
      if (ctx.inFlow) {
        if (valueCommentDone && onComment)
          onComment();
      } else if (valueComment && !valueCommentDone) {
        str += stringifyComment.lineComment(str, ctx.indent, commentString(valueComment));
      } else if (chompKeep && onChompKeep) {
        onChompKeep();
      }
      return str;
    }
    exports2.stringifyPair = stringifyPair;
  }
});

// node_modules/yaml/dist/log.js
var require_log = __commonJS({
  "node_modules/yaml/dist/log.js"(exports2) {
    "use strict";
    var node_process = require("process");
    function debug(logLevel, ...messages) {
      if (logLevel === "debug")
        console.log(...messages);
    }
    function warn(logLevel, warning) {
      if (logLevel === "debug" || logLevel === "warn") {
        if (typeof node_process.emitWarning === "function")
          node_process.emitWarning(warning);
        else
          console.warn(warning);
      }
    }
    exports2.debug = debug;
    exports2.warn = warn;
  }
});

// node_modules/yaml/dist/schema/yaml-1.1/merge.js
var require_merge = __commonJS({
  "node_modules/yaml/dist/schema/yaml-1.1/merge.js"(exports2) {
    "use strict";
    var identity = require_identity();
    var Scalar = require_Scalar();
    var MERGE_KEY = "<<";
    var merge = {
      identify: (value) => value === MERGE_KEY || typeof value === "symbol" && value.description === MERGE_KEY,
      default: "key",
      tag: "tag:yaml.org,2002:merge",
      test: /^<<$/,
      resolve: () => Object.assign(new Scalar.Scalar(Symbol(MERGE_KEY)), {
        addToJSMap: addMergeToJSMap
      }),
      stringify: () => MERGE_KEY
    };
    var isMergeKey = (ctx, key2) => (merge.identify(key2) || identity.isScalar(key2) && (!key2.type || key2.type === Scalar.Scalar.PLAIN) && merge.identify(key2.value)) && ctx?.doc.schema.tags.some((tag) => tag.tag === merge.tag && tag.default);
    function addMergeToJSMap(ctx, map, value) {
      value = ctx && identity.isAlias(value) ? value.resolve(ctx.doc) : value;
      if (identity.isSeq(value))
        for (const it of value.items)
          mergeValue(ctx, map, it);
      else if (Array.isArray(value))
        for (const it of value)
          mergeValue(ctx, map, it);
      else
        mergeValue(ctx, map, value);
    }
    function mergeValue(ctx, map, value) {
      const source = ctx && identity.isAlias(value) ? value.resolve(ctx.doc) : value;
      if (!identity.isMap(source))
        throw new Error("Merge sources must be maps or map aliases");
      const srcMap = source.toJSON(null, ctx, Map);
      for (const [key2, value2] of srcMap) {
        if (map instanceof Map) {
          if (!map.has(key2))
            map.set(key2, value2);
        } else if (map instanceof Set) {
          map.add(key2);
        } else if (!Object.prototype.hasOwnProperty.call(map, key2)) {
          Object.defineProperty(map, key2, {
            value: value2,
            writable: true,
            enumerable: true,
            configurable: true
          });
        }
      }
      return map;
    }
    exports2.addMergeToJSMap = addMergeToJSMap;
    exports2.isMergeKey = isMergeKey;
    exports2.merge = merge;
  }
});

// node_modules/yaml/dist/nodes/addPairToJSMap.js
var require_addPairToJSMap = __commonJS({
  "node_modules/yaml/dist/nodes/addPairToJSMap.js"(exports2) {
    "use strict";
    var log = require_log();
    var merge = require_merge();
    var stringify = require_stringify();
    var identity = require_identity();
    var toJS = require_toJS();
    function addPairToJSMap(ctx, map, { key: key2, value }) {
      if (identity.isNode(key2) && key2.addToJSMap)
        key2.addToJSMap(ctx, map, value);
      else if (merge.isMergeKey(ctx, key2))
        merge.addMergeToJSMap(ctx, map, value);
      else {
        const jsKey = toJS.toJS(key2, "", ctx);
        if (map instanceof Map) {
          map.set(jsKey, toJS.toJS(value, jsKey, ctx));
        } else if (map instanceof Set) {
          map.add(jsKey);
        } else {
          const stringKey = stringifyKey(key2, jsKey, ctx);
          const jsValue = toJS.toJS(value, stringKey, ctx);
          if (stringKey in map)
            Object.defineProperty(map, stringKey, {
              value: jsValue,
              writable: true,
              enumerable: true,
              configurable: true
            });
          else
            map[stringKey] = jsValue;
        }
      }
      return map;
    }
    function stringifyKey(key2, jsKey, ctx) {
      if (jsKey === null)
        return "";
      if (typeof jsKey !== "object")
        return String(jsKey);
      if (identity.isNode(key2) && ctx?.doc) {
        const strCtx = stringify.createStringifyContext(ctx.doc, {});
        strCtx.anchors = /* @__PURE__ */ new Set();
        for (const node of ctx.anchors.keys())
          strCtx.anchors.add(node.anchor);
        strCtx.inFlow = true;
        strCtx.inStringifyKey = true;
        const strKey = key2.toString(strCtx);
        if (!ctx.mapKeyWarned) {
          let jsonStr = JSON.stringify(strKey);
          if (jsonStr.length > 40)
            jsonStr = jsonStr.substring(0, 36) + '..."';
          log.warn(ctx.doc.options.logLevel, `Keys with collection values will be stringified due to JS Object restrictions: ${jsonStr}. Set mapAsMap: true to use object keys.`);
          ctx.mapKeyWarned = true;
        }
        return strKey;
      }
      return JSON.stringify(jsKey);
    }
    exports2.addPairToJSMap = addPairToJSMap;
  }
});

// node_modules/yaml/dist/nodes/Pair.js
var require_Pair = __commonJS({
  "node_modules/yaml/dist/nodes/Pair.js"(exports2) {
    "use strict";
    var createNode = require_createNode();
    var stringifyPair = require_stringifyPair();
    var addPairToJSMap = require_addPairToJSMap();
    var identity = require_identity();
    function createPair(key2, value, ctx) {
      const k = createNode.createNode(key2, void 0, ctx);
      const v = createNode.createNode(value, void 0, ctx);
      return new Pair(k, v);
    }
    var Pair = class _Pair {
      constructor(key2, value = null) {
        Object.defineProperty(this, identity.NODE_TYPE, { value: identity.PAIR });
        this.key = key2;
        this.value = value;
      }
      clone(schema) {
        let { key: key2, value } = this;
        if (identity.isNode(key2))
          key2 = key2.clone(schema);
        if (identity.isNode(value))
          value = value.clone(schema);
        return new _Pair(key2, value);
      }
      toJSON(_, ctx) {
        const pair = ctx?.mapAsMap ? /* @__PURE__ */ new Map() : {};
        return addPairToJSMap.addPairToJSMap(ctx, pair, this);
      }
      toString(ctx, onComment, onChompKeep) {
        return ctx?.doc ? stringifyPair.stringifyPair(this, ctx, onComment, onChompKeep) : JSON.stringify(this);
      }
    };
    exports2.Pair = Pair;
    exports2.createPair = createPair;
  }
});

// node_modules/yaml/dist/stringify/stringifyCollection.js
var require_stringifyCollection = __commonJS({
  "node_modules/yaml/dist/stringify/stringifyCollection.js"(exports2) {
    "use strict";
    var identity = require_identity();
    var stringify = require_stringify();
    var stringifyComment = require_stringifyComment();
    function stringifyCollection(collection, ctx, options) {
      const flow = ctx.inFlow ?? collection.flow;
      const stringify2 = flow ? stringifyFlowCollection : stringifyBlockCollection;
      return stringify2(collection, ctx, options);
    }
    function stringifyBlockCollection({ comment, items }, ctx, { blockItemPrefix, flowChars, itemIndent, onChompKeep, onComment }) {
      const { indent, options: { commentString } } = ctx;
      const itemCtx = Object.assign({}, ctx, { indent: itemIndent, type: null });
      let chompKeep = false;
      const lines = [];
      for (let i = 0; i < items.length; ++i) {
        const item = items[i];
        let comment2 = null;
        if (identity.isNode(item)) {
          if (!chompKeep && item.spaceBefore)
            lines.push("");
          addCommentBefore(ctx, lines, item.commentBefore, chompKeep);
          if (item.comment)
            comment2 = item.comment;
        } else if (identity.isPair(item)) {
          const ik = identity.isNode(item.key) ? item.key : null;
          if (ik) {
            if (!chompKeep && ik.spaceBefore)
              lines.push("");
            addCommentBefore(ctx, lines, ik.commentBefore, chompKeep);
          }
        }
        chompKeep = false;
        let str2 = stringify.stringify(item, itemCtx, () => comment2 = null, () => chompKeep = true);
        if (comment2)
          str2 += stringifyComment.lineComment(str2, itemIndent, commentString(comment2));
        if (chompKeep && comment2)
          chompKeep = false;
        lines.push(blockItemPrefix + str2);
      }
      let str;
      if (lines.length === 0) {
        str = flowChars.start + flowChars.end;
      } else {
        str = lines[0];
        for (let i = 1; i < lines.length; ++i) {
          const line = lines[i];
          str += line ? `
${indent}${line}` : "\n";
        }
      }
      if (comment) {
        str += "\n" + stringifyComment.indentComment(commentString(comment), indent);
        if (onComment)
          onComment();
      } else if (chompKeep && onChompKeep)
        onChompKeep();
      return str;
    }
    function stringifyFlowCollection({ items }, ctx, { flowChars, itemIndent }) {
      const { indent, indentStep, flowCollectionPadding: fcPadding, options: { commentString } } = ctx;
      itemIndent += indentStep;
      const itemCtx = Object.assign({}, ctx, {
        indent: itemIndent,
        inFlow: true,
        type: null
      });
      let reqNewline = false;
      let linesAtValue = 0;
      const lines = [];
      for (let i = 0; i < items.length; ++i) {
        const item = items[i];
        let comment = null;
        if (identity.isNode(item)) {
          if (item.spaceBefore)
            lines.push("");
          addCommentBefore(ctx, lines, item.commentBefore, false);
          if (item.comment)
            comment = item.comment;
        } else if (identity.isPair(item)) {
          const ik = identity.isNode(item.key) ? item.key : null;
          if (ik) {
            if (ik.spaceBefore)
              lines.push("");
            addCommentBefore(ctx, lines, ik.commentBefore, false);
            if (ik.comment)
              reqNewline = true;
          }
          const iv = identity.isNode(item.value) ? item.value : null;
          if (iv) {
            if (iv.comment)
              comment = iv.comment;
            if (iv.commentBefore)
              reqNewline = true;
          } else if (item.value == null && ik?.comment) {
            comment = ik.comment;
          }
        }
        if (comment)
          reqNewline = true;
        let str = stringify.stringify(item, itemCtx, () => comment = null);
        if (i < items.length - 1)
          str += ",";
        if (comment)
          str += stringifyComment.lineComment(str, itemIndent, commentString(comment));
        if (!reqNewline && (lines.length > linesAtValue || str.includes("\n")))
          reqNewline = true;
        lines.push(str);
        linesAtValue = lines.length;
      }
      const { start, end } = flowChars;
      if (lines.length === 0) {
        return start + end;
      } else {
        if (!reqNewline) {
          const len = lines.reduce((sum, line) => sum + line.length + 2, 2);
          reqNewline = ctx.options.lineWidth > 0 && len > ctx.options.lineWidth;
        }
        if (reqNewline) {
          let str = start;
          for (const line of lines)
            str += line ? `
${indentStep}${indent}${line}` : "\n";
          return `${str}
${indent}${end}`;
        } else {
          return `${start}${fcPadding}${lines.join(" ")}${fcPadding}${end}`;
        }
      }
    }
    function addCommentBefore({ indent, options: { commentString } }, lines, comment, chompKeep) {
      if (comment && chompKeep)
        comment = comment.replace(/^\n+/, "");
      if (comment) {
        const ic = stringifyComment.indentComment(commentString(comment), indent);
        lines.push(ic.trimStart());
      }
    }
    exports2.stringifyCollection = stringifyCollection;
  }
});

// node_modules/yaml/dist/nodes/YAMLMap.js
var require_YAMLMap = __commonJS({
  "node_modules/yaml/dist/nodes/YAMLMap.js"(exports2) {
    "use strict";
    var stringifyCollection = require_stringifyCollection();
    var addPairToJSMap = require_addPairToJSMap();
    var Collection = require_Collection();
    var identity = require_identity();
    var Pair = require_Pair();
    var Scalar = require_Scalar();
    function findPair(items, key2) {
      const k = identity.isScalar(key2) ? key2.value : key2;
      for (const it of items) {
        if (identity.isPair(it)) {
          if (it.key === key2 || it.key === k)
            return it;
          if (identity.isScalar(it.key) && it.key.value === k)
            return it;
        }
      }
      return void 0;
    }
    var YAMLMap = class extends Collection.Collection {
      static get tagName() {
        return "tag:yaml.org,2002:map";
      }
      constructor(schema) {
        super(identity.MAP, schema);
        this.items = [];
      }
      /**
       * A generic collection parsing method that can be extended
       * to other node classes that inherit from YAMLMap
       */
      static from(schema, obj, ctx) {
        const { keepUndefined, replacer } = ctx;
        const map = new this(schema);
        const add = (key2, value) => {
          if (typeof replacer === "function")
            value = replacer.call(obj, key2, value);
          else if (Array.isArray(replacer) && !replacer.includes(key2))
            return;
          if (value !== void 0 || keepUndefined)
            map.items.push(Pair.createPair(key2, value, ctx));
        };
        if (obj instanceof Map) {
          for (const [key2, value] of obj)
            add(key2, value);
        } else if (obj && typeof obj === "object") {
          for (const key2 of Object.keys(obj))
            add(key2, obj[key2]);
        }
        if (typeof schema.sortMapEntries === "function") {
          map.items.sort(schema.sortMapEntries);
        }
        return map;
      }
      /**
       * Adds a value to the collection.
       *
       * @param overwrite - If not set `true`, using a key that is already in the
       *   collection will throw. Otherwise, overwrites the previous value.
       */
      add(pair, overwrite) {
        let _pair;
        if (identity.isPair(pair))
          _pair = pair;
        else if (!pair || typeof pair !== "object" || !("key" in pair)) {
          _pair = new Pair.Pair(pair, pair?.value);
        } else
          _pair = new Pair.Pair(pair.key, pair.value);
        const prev = findPair(this.items, _pair.key);
        const sortEntries = this.schema?.sortMapEntries;
        if (prev) {
          if (!overwrite)
            throw new Error(`Key ${_pair.key} already set`);
          if (identity.isScalar(prev.value) && Scalar.isScalarValue(_pair.value))
            prev.value.value = _pair.value;
          else
            prev.value = _pair.value;
        } else if (sortEntries) {
          const i = this.items.findIndex((item) => sortEntries(_pair, item) < 0);
          if (i === -1)
            this.items.push(_pair);
          else
            this.items.splice(i, 0, _pair);
        } else {
          this.items.push(_pair);
        }
      }
      delete(key2) {
        const it = findPair(this.items, key2);
        if (!it)
          return false;
        const del = this.items.splice(this.items.indexOf(it), 1);
        return del.length > 0;
      }
      get(key2, keepScalar) {
        const it = findPair(this.items, key2);
        const node = it?.value;
        return (!keepScalar && identity.isScalar(node) ? node.value : node) ?? void 0;
      }
      has(key2) {
        return !!findPair(this.items, key2);
      }
      set(key2, value) {
        this.add(new Pair.Pair(key2, value), true);
      }
      /**
       * @param ctx - Conversion context, originally set in Document#toJS()
       * @param {Class} Type - If set, forces the returned collection type
       * @returns Instance of Type, Map, or Object
       */
      toJSON(_, ctx, Type) {
        const map = Type ? new Type() : ctx?.mapAsMap ? /* @__PURE__ */ new Map() : {};
        if (ctx?.onCreate)
          ctx.onCreate(map);
        for (const item of this.items)
          addPairToJSMap.addPairToJSMap(ctx, map, item);
        return map;
      }
      toString(ctx, onComment, onChompKeep) {
        if (!ctx)
          return JSON.stringify(this);
        for (const item of this.items) {
          if (!identity.isPair(item))
            throw new Error(`Map items must all be pairs; found ${JSON.stringify(item)} instead`);
        }
        if (!ctx.allNullValues && this.hasAllNullValues(false))
          ctx = Object.assign({}, ctx, { allNullValues: true });
        return stringifyCollection.stringifyCollection(this, ctx, {
          blockItemPrefix: "",
          flowChars: { start: "{", end: "}" },
          itemIndent: ctx.indent || "",
          onChompKeep,
          onComment
        });
      }
    };
    exports2.YAMLMap = YAMLMap;
    exports2.findPair = findPair;
  }
});

// node_modules/yaml/dist/schema/common/map.js
var require_map = __commonJS({
  "node_modules/yaml/dist/schema/common/map.js"(exports2) {
    "use strict";
    var identity = require_identity();
    var YAMLMap = require_YAMLMap();
    var map = {
      collection: "map",
      default: true,
      nodeClass: YAMLMap.YAMLMap,
      tag: "tag:yaml.org,2002:map",
      resolve(map2, onError) {
        if (!identity.isMap(map2))
          onError("Expected a mapping for this tag");
        return map2;
      },
      createNode: (schema, obj, ctx) => YAMLMap.YAMLMap.from(schema, obj, ctx)
    };
    exports2.map = map;
  }
});

// node_modules/yaml/dist/nodes/YAMLSeq.js
var require_YAMLSeq = __commonJS({
  "node_modules/yaml/dist/nodes/YAMLSeq.js"(exports2) {
    "use strict";
    var createNode = require_createNode();
    var stringifyCollection = require_stringifyCollection();
    var Collection = require_Collection();
    var identity = require_identity();
    var Scalar = require_Scalar();
    var toJS = require_toJS();
    var YAMLSeq = class extends Collection.Collection {
      static get tagName() {
        return "tag:yaml.org,2002:seq";
      }
      constructor(schema) {
        super(identity.SEQ, schema);
        this.items = [];
      }
      add(value) {
        this.items.push(value);
      }
      /**
       * Removes a value from the collection.
       *
       * `key` must contain a representation of an integer for this to succeed.
       * It may be wrapped in a `Scalar`.
       *
       * @returns `true` if the item was found and removed.
       */
      delete(key2) {
        const idx = asItemIndex(key2);
        if (typeof idx !== "number")
          return false;
        const del = this.items.splice(idx, 1);
        return del.length > 0;
      }
      get(key2, keepScalar) {
        const idx = asItemIndex(key2);
        if (typeof idx !== "number")
          return void 0;
        const it = this.items[idx];
        return !keepScalar && identity.isScalar(it) ? it.value : it;
      }
      /**
       * Checks if the collection includes a value with the key `key`.
       *
       * `key` must contain a representation of an integer for this to succeed.
       * It may be wrapped in a `Scalar`.
       */
      has(key2) {
        const idx = asItemIndex(key2);
        return typeof idx === "number" && idx < this.items.length;
      }
      /**
       * Sets a value in this collection. For `!!set`, `value` needs to be a
       * boolean to add/remove the item from the set.
       *
       * If `key` does not contain a representation of an integer, this will throw.
       * It may be wrapped in a `Scalar`.
       */
      set(key2, value) {
        const idx = asItemIndex(key2);
        if (typeof idx !== "number")
          throw new Error(`Expected a valid index, not ${key2}.`);
        const prev = this.items[idx];
        if (identity.isScalar(prev) && Scalar.isScalarValue(value))
          prev.value = value;
        else
          this.items[idx] = value;
      }
      toJSON(_, ctx) {
        const seq = [];
        if (ctx?.onCreate)
          ctx.onCreate(seq);
        let i = 0;
        for (const item of this.items)
          seq.push(toJS.toJS(item, String(i++), ctx));
        return seq;
      }
      toString(ctx, onComment, onChompKeep) {
        if (!ctx)
          return JSON.stringify(this);
        return stringifyCollection.stringifyCollection(this, ctx, {
          blockItemPrefix: "- ",
          flowChars: { start: "[", end: "]" },
          itemIndent: (ctx.indent || "") + "  ",
          onChompKeep,
          onComment
        });
      }
      static from(schema, obj, ctx) {
        const { replacer } = ctx;
        const seq = new this(schema);
        if (obj && Symbol.iterator in Object(obj)) {
          let i = 0;
          for (let it of obj) {
            if (typeof replacer === "function") {
              const key2 = obj instanceof Set ? it : String(i++);
              it = replacer.call(obj, key2, it);
            }
            seq.items.push(createNode.createNode(it, void 0, ctx));
          }
        }
        return seq;
      }
    };
    function asItemIndex(key2) {
      let idx = identity.isScalar(key2) ? key2.value : key2;
      if (idx && typeof idx === "string")
        idx = Number(idx);
      return typeof idx === "number" && Number.isInteger(idx) && idx >= 0 ? idx : null;
    }
    exports2.YAMLSeq = YAMLSeq;
  }
});

// node_modules/yaml/dist/schema/common/seq.js
var require_seq = __commonJS({
  "node_modules/yaml/dist/schema/common/seq.js"(exports2) {
    "use strict";
    var identity = require_identity();
    var YAMLSeq = require_YAMLSeq();
    var seq = {
      collection: "seq",
      default: true,
      nodeClass: YAMLSeq.YAMLSeq,
      tag: "tag:yaml.org,2002:seq",
      resolve(seq2, onError) {
        if (!identity.isSeq(seq2))
          onError("Expected a sequence for this tag");
        return seq2;
      },
      createNode: (schema, obj, ctx) => YAMLSeq.YAMLSeq.from(schema, obj, ctx)
    };
    exports2.seq = seq;
  }
});

// node_modules/yaml/dist/schema/common/string.js
var require_string = __commonJS({
  "node_modules/yaml/dist/schema/common/string.js"(exports2) {
    "use strict";
    var stringifyString = require_stringifyString();
    var string = {
      identify: (value) => typeof value === "string",
      default: true,
      tag: "tag:yaml.org,2002:str",
      resolve: (str) => str,
      stringify(item, ctx, onComment, onChompKeep) {
        ctx = Object.assign({ actualString: true }, ctx);
        return stringifyString.stringifyString(item, ctx, onComment, onChompKeep);
      }
    };
    exports2.string = string;
  }
});

// node_modules/yaml/dist/schema/common/null.js
var require_null = __commonJS({
  "node_modules/yaml/dist/schema/common/null.js"(exports2) {
    "use strict";
    var Scalar = require_Scalar();
    var nullTag = {
      identify: (value) => value == null,
      createNode: () => new Scalar.Scalar(null),
      default: true,
      tag: "tag:yaml.org,2002:null",
      test: /^(?:~|[Nn]ull|NULL)?$/,
      resolve: () => new Scalar.Scalar(null),
      stringify: ({ source }, ctx) => typeof source === "string" && nullTag.test.test(source) ? source : ctx.options.nullStr
    };
    exports2.nullTag = nullTag;
  }
});

// node_modules/yaml/dist/schema/core/bool.js
var require_bool = __commonJS({
  "node_modules/yaml/dist/schema/core/bool.js"(exports2) {
    "use strict";
    var Scalar = require_Scalar();
    var boolTag = {
      identify: (value) => typeof value === "boolean",
      default: true,
      tag: "tag:yaml.org,2002:bool",
      test: /^(?:[Tt]rue|TRUE|[Ff]alse|FALSE)$/,
      resolve: (str) => new Scalar.Scalar(str[0] === "t" || str[0] === "T"),
      stringify({ source, value }, ctx) {
        if (source && boolTag.test.test(source)) {
          const sv = source[0] === "t" || source[0] === "T";
          if (value === sv)
            return source;
        }
        return value ? ctx.options.trueStr : ctx.options.falseStr;
      }
    };
    exports2.boolTag = boolTag;
  }
});

// node_modules/yaml/dist/stringify/stringifyNumber.js
var require_stringifyNumber = __commonJS({
  "node_modules/yaml/dist/stringify/stringifyNumber.js"(exports2) {
    "use strict";
    function stringifyNumber({ format, minFractionDigits, tag, value }) {
      if (typeof value === "bigint")
        return String(value);
      const num = typeof value === "number" ? value : Number(value);
      if (!isFinite(num))
        return isNaN(num) ? ".nan" : num < 0 ? "-.inf" : ".inf";
      let n = JSON.stringify(value);
      if (!format && minFractionDigits && (!tag || tag === "tag:yaml.org,2002:float") && /^\d/.test(n)) {
        let i = n.indexOf(".");
        if (i < 0) {
          i = n.length;
          n += ".";
        }
        let d = minFractionDigits - (n.length - i - 1);
        while (d-- > 0)
          n += "0";
      }
      return n;
    }
    exports2.stringifyNumber = stringifyNumber;
  }
});

// node_modules/yaml/dist/schema/core/float.js
var require_float = __commonJS({
  "node_modules/yaml/dist/schema/core/float.js"(exports2) {
    "use strict";
    var Scalar = require_Scalar();
    var stringifyNumber = require_stringifyNumber();
    var floatNaN = {
      identify: (value) => typeof value === "number",
      default: true,
      tag: "tag:yaml.org,2002:float",
      test: /^(?:[-+]?\.(?:inf|Inf|INF)|\.nan|\.NaN|\.NAN)$/,
      resolve: (str) => str.slice(-3).toLowerCase() === "nan" ? NaN : str[0] === "-" ? Number.NEGATIVE_INFINITY : Number.POSITIVE_INFINITY,
      stringify: stringifyNumber.stringifyNumber
    };
    var floatExp = {
      identify: (value) => typeof value === "number",
      default: true,
      tag: "tag:yaml.org,2002:float",
      format: "EXP",
      test: /^[-+]?(?:\.[0-9]+|[0-9]+(?:\.[0-9]*)?)[eE][-+]?[0-9]+$/,
      resolve: (str) => parseFloat(str),
      stringify(node) {
        const num = Number(node.value);
        return isFinite(num) ? num.toExponential() : stringifyNumber.stringifyNumber(node);
      }
    };
    var float = {
      identify: (value) => typeof value === "number",
      default: true,
      tag: "tag:yaml.org,2002:float",
      test: /^[-+]?(?:\.[0-9]+|[0-9]+\.[0-9]*)$/,
      resolve(str) {
        const node = new Scalar.Scalar(parseFloat(str));
        const dot = str.indexOf(".");
        if (dot !== -1 && str[str.length - 1] === "0")
          node.minFractionDigits = str.length - dot - 1;
        return node;
      },
      stringify: stringifyNumber.stringifyNumber
    };
    exports2.float = float;
    exports2.floatExp = floatExp;
    exports2.floatNaN = floatNaN;
  }
});

// node_modules/yaml/dist/schema/core/int.js
var require_int = __commonJS({
  "node_modules/yaml/dist/schema/core/int.js"(exports2) {
    "use strict";
    var stringifyNumber = require_stringifyNumber();
    var intIdentify = (value) => typeof value === "bigint" || Number.isInteger(value);
    var intResolve = (str, offset, radix, { intAsBigInt }) => intAsBigInt ? BigInt(str) : parseInt(str.substring(offset), radix);
    function intStringify(node, radix, prefix) {
      const { value } = node;
      if (intIdentify(value) && value >= 0)
        return prefix + value.toString(radix);
      return stringifyNumber.stringifyNumber(node);
    }
    var intOct = {
      identify: (value) => intIdentify(value) && value >= 0,
      default: true,
      tag: "tag:yaml.org,2002:int",
      format: "OCT",
      test: /^0o[0-7]+$/,
      resolve: (str, _onError, opt) => intResolve(str, 2, 8, opt),
      stringify: (node) => intStringify(node, 8, "0o")
    };
    var int = {
      identify: intIdentify,
      default: true,
      tag: "tag:yaml.org,2002:int",
      test: /^[-+]?[0-9]+$/,
      resolve: (str, _onError, opt) => intResolve(str, 0, 10, opt),
      stringify: stringifyNumber.stringifyNumber
    };
    var intHex = {
      identify: (value) => intIdentify(value) && value >= 0,
      default: true,
      tag: "tag:yaml.org,2002:int",
      format: "HEX",
      test: /^0x[0-9a-fA-F]+$/,
      resolve: (str, _onError, opt) => intResolve(str, 2, 16, opt),
      stringify: (node) => intStringify(node, 16, "0x")
    };
    exports2.int = int;
    exports2.intHex = intHex;
    exports2.intOct = intOct;
  }
});

// node_modules/yaml/dist/schema/core/schema.js
var require_schema = __commonJS({
  "node_modules/yaml/dist/schema/core/schema.js"(exports2) {
    "use strict";
    var map = require_map();
    var _null = require_null();
    var seq = require_seq();
    var string = require_string();
    var bool = require_bool();
    var float = require_float();
    var int = require_int();
    var schema = [
      map.map,
      seq.seq,
      string.string,
      _null.nullTag,
      bool.boolTag,
      int.intOct,
      int.int,
      int.intHex,
      float.floatNaN,
      float.floatExp,
      float.float
    ];
    exports2.schema = schema;
  }
});

// node_modules/yaml/dist/schema/json/schema.js
var require_schema2 = __commonJS({
  "node_modules/yaml/dist/schema/json/schema.js"(exports2) {
    "use strict";
    var Scalar = require_Scalar();
    var map = require_map();
    var seq = require_seq();
    function intIdentify(value) {
      return typeof value === "bigint" || Number.isInteger(value);
    }
    var stringifyJSON = ({ value }) => JSON.stringify(value);
    var jsonScalars = [
      {
        identify: (value) => typeof value === "string",
        default: true,
        tag: "tag:yaml.org,2002:str",
        resolve: (str) => str,
        stringify: stringifyJSON
      },
      {
        identify: (value) => value == null,
        createNode: () => new Scalar.Scalar(null),
        default: true,
        tag: "tag:yaml.org,2002:null",
        test: /^null$/,
        resolve: () => null,
        stringify: stringifyJSON
      },
      {
        identify: (value) => typeof value === "boolean",
        default: true,
        tag: "tag:yaml.org,2002:bool",
        test: /^true$|^false$/,
        resolve: (str) => str === "true",
        stringify: stringifyJSON
      },
      {
        identify: intIdentify,
        default: true,
        tag: "tag:yaml.org,2002:int",
        test: /^-?(?:0|[1-9][0-9]*)$/,
        resolve: (str, _onError, { intAsBigInt }) => intAsBigInt ? BigInt(str) : parseInt(str, 10),
        stringify: ({ value }) => intIdentify(value) ? value.toString() : JSON.stringify(value)
      },
      {
        identify: (value) => typeof value === "number",
        default: true,
        tag: "tag:yaml.org,2002:float",
        test: /^-?(?:0|[1-9][0-9]*)(?:\.[0-9]*)?(?:[eE][-+]?[0-9]+)?$/,
        resolve: (str) => parseFloat(str),
        stringify: stringifyJSON
      }
    ];
    var jsonError = {
      default: true,
      tag: "",
      test: /^/,
      resolve(str, onError) {
        onError(`Unresolved plain scalar ${JSON.stringify(str)}`);
        return str;
      }
    };
    var schema = [map.map, seq.seq].concat(jsonScalars, jsonError);
    exports2.schema = schema;
  }
});

// node_modules/yaml/dist/schema/yaml-1.1/binary.js
var require_binary = __commonJS({
  "node_modules/yaml/dist/schema/yaml-1.1/binary.js"(exports2) {
    "use strict";
    var node_buffer = require("buffer");
    var Scalar = require_Scalar();
    var stringifyString = require_stringifyString();
    var binary = {
      identify: (value) => value instanceof Uint8Array,
      // Buffer inherits from Uint8Array
      default: false,
      tag: "tag:yaml.org,2002:binary",
      /**
       * Returns a Buffer in node and an Uint8Array in browsers
       *
       * To use the resulting buffer as an image, you'll want to do something like:
       *
       *   const blob = new Blob([buffer], { type: 'image/jpeg' })
       *   document.querySelector('#photo').src = URL.createObjectURL(blob)
       */
      resolve(src, onError) {
        if (typeof node_buffer.Buffer === "function") {
          return node_buffer.Buffer.from(src, "base64");
        } else if (typeof atob === "function") {
          const str = atob(src.replace(/[\n\r]/g, ""));
          const buffer = new Uint8Array(str.length);
          for (let i = 0; i < str.length; ++i)
            buffer[i] = str.charCodeAt(i);
          return buffer;
        } else {
          onError("This environment does not support reading binary tags; either Buffer or atob is required");
          return src;
        }
      },
      stringify({ comment, type, value }, ctx, onComment, onChompKeep) {
        if (!value)
          return "";
        const buf = value;
        let str;
        if (typeof node_buffer.Buffer === "function") {
          str = buf instanceof node_buffer.Buffer ? buf.toString("base64") : node_buffer.Buffer.from(buf.buffer).toString("base64");
        } else if (typeof btoa === "function") {
          let s = "";
          for (let i = 0; i < buf.length; ++i)
            s += String.fromCharCode(buf[i]);
          str = btoa(s);
        } else {
          throw new Error("This environment does not support writing binary tags; either Buffer or btoa is required");
        }
        type ?? (type = Scalar.Scalar.BLOCK_LITERAL);
        if (type !== Scalar.Scalar.QUOTE_DOUBLE) {
          const lineWidth = Math.max(ctx.options.lineWidth - ctx.indent.length, ctx.options.minContentWidth);
          const n = Math.ceil(str.length / lineWidth);
          const lines = new Array(n);
          for (let i = 0, o = 0; i < n; ++i, o += lineWidth) {
            lines[i] = str.substr(o, lineWidth);
          }
          str = lines.join(type === Scalar.Scalar.BLOCK_LITERAL ? "\n" : " ");
        }
        return stringifyString.stringifyString({ comment, type, value: str }, ctx, onComment, onChompKeep);
      }
    };
    exports2.binary = binary;
  }
});

// node_modules/yaml/dist/schema/yaml-1.1/pairs.js
var require_pairs = __commonJS({
  "node_modules/yaml/dist/schema/yaml-1.1/pairs.js"(exports2) {
    "use strict";
    var identity = require_identity();
    var Pair = require_Pair();
    var Scalar = require_Scalar();
    var YAMLSeq = require_YAMLSeq();
    function resolvePairs(seq, onError) {
      if (identity.isSeq(seq)) {
        for (let i = 0; i < seq.items.length; ++i) {
          let item = seq.items[i];
          if (identity.isPair(item))
            continue;
          else if (identity.isMap(item)) {
            if (item.items.length > 1)
              onError("Each pair must have its own sequence indicator");
            const pair = item.items[0] || new Pair.Pair(new Scalar.Scalar(null));
            if (item.commentBefore)
              pair.key.commentBefore = pair.key.commentBefore ? `${item.commentBefore}
${pair.key.commentBefore}` : item.commentBefore;
            if (item.comment) {
              const cn = pair.value ?? pair.key;
              cn.comment = cn.comment ? `${item.comment}
${cn.comment}` : item.comment;
            }
            item = pair;
          }
          seq.items[i] = identity.isPair(item) ? item : new Pair.Pair(item);
        }
      } else
        onError("Expected a sequence for this tag");
      return seq;
    }
    function createPairs(schema, iterable, ctx) {
      const { replacer } = ctx;
      const pairs2 = new YAMLSeq.YAMLSeq(schema);
      pairs2.tag = "tag:yaml.org,2002:pairs";
      let i = 0;
      if (iterable && Symbol.iterator in Object(iterable))
        for (let it of iterable) {
          if (typeof replacer === "function")
            it = replacer.call(iterable, String(i++), it);
          let key2, value;
          if (Array.isArray(it)) {
            if (it.length === 2) {
              key2 = it[0];
              value = it[1];
            } else
              throw new TypeError(`Expected [key, value] tuple: ${it}`);
          } else if (it && it instanceof Object) {
            const keys = Object.keys(it);
            if (keys.length === 1) {
              key2 = keys[0];
              value = it[key2];
            } else {
              throw new TypeError(`Expected tuple with one key, not ${keys.length} keys`);
            }
          } else {
            key2 = it;
          }
          pairs2.items.push(Pair.createPair(key2, value, ctx));
        }
      return pairs2;
    }
    var pairs = {
      collection: "seq",
      default: false,
      tag: "tag:yaml.org,2002:pairs",
      resolve: resolvePairs,
      createNode: createPairs
    };
    exports2.createPairs = createPairs;
    exports2.pairs = pairs;
    exports2.resolvePairs = resolvePairs;
  }
});

// node_modules/yaml/dist/schema/yaml-1.1/omap.js
var require_omap = __commonJS({
  "node_modules/yaml/dist/schema/yaml-1.1/omap.js"(exports2) {
    "use strict";
    var identity = require_identity();
    var toJS = require_toJS();
    var YAMLMap = require_YAMLMap();
    var YAMLSeq = require_YAMLSeq();
    var pairs = require_pairs();
    var YAMLOMap = class _YAMLOMap extends YAMLSeq.YAMLSeq {
      constructor() {
        super();
        this.add = YAMLMap.YAMLMap.prototype.add.bind(this);
        this.delete = YAMLMap.YAMLMap.prototype.delete.bind(this);
        this.get = YAMLMap.YAMLMap.prototype.get.bind(this);
        this.has = YAMLMap.YAMLMap.prototype.has.bind(this);
        this.set = YAMLMap.YAMLMap.prototype.set.bind(this);
        this.tag = _YAMLOMap.tag;
      }
      /**
       * If `ctx` is given, the return type is actually `Map<unknown, unknown>`,
       * but TypeScript won't allow widening the signature of a child method.
       */
      toJSON(_, ctx) {
        if (!ctx)
          return super.toJSON(_);
        const map = /* @__PURE__ */ new Map();
        if (ctx?.onCreate)
          ctx.onCreate(map);
        for (const pair of this.items) {
          let key2, value;
          if (identity.isPair(pair)) {
            key2 = toJS.toJS(pair.key, "", ctx);
            value = toJS.toJS(pair.value, key2, ctx);
          } else {
            key2 = toJS.toJS(pair, "", ctx);
          }
          if (map.has(key2))
            throw new Error("Ordered maps must not include duplicate keys");
          map.set(key2, value);
        }
        return map;
      }
      static from(schema, iterable, ctx) {
        const pairs$1 = pairs.createPairs(schema, iterable, ctx);
        const omap2 = new this();
        omap2.items = pairs$1.items;
        return omap2;
      }
    };
    YAMLOMap.tag = "tag:yaml.org,2002:omap";
    var omap = {
      collection: "seq",
      identify: (value) => value instanceof Map,
      nodeClass: YAMLOMap,
      default: false,
      tag: "tag:yaml.org,2002:omap",
      resolve(seq, onError) {
        const pairs$1 = pairs.resolvePairs(seq, onError);
        const seenKeys = [];
        for (const { key: key2 } of pairs$1.items) {
          if (identity.isScalar(key2)) {
            if (seenKeys.includes(key2.value)) {
              onError(`Ordered maps must not include duplicate keys: ${key2.value}`);
            } else {
              seenKeys.push(key2.value);
            }
          }
        }
        return Object.assign(new YAMLOMap(), pairs$1);
      },
      createNode: (schema, iterable, ctx) => YAMLOMap.from(schema, iterable, ctx)
    };
    exports2.YAMLOMap = YAMLOMap;
    exports2.omap = omap;
  }
});

// node_modules/yaml/dist/schema/yaml-1.1/bool.js
var require_bool2 = __commonJS({
  "node_modules/yaml/dist/schema/yaml-1.1/bool.js"(exports2) {
    "use strict";
    var Scalar = require_Scalar();
    function boolStringify({ value, source }, ctx) {
      const boolObj = value ? trueTag : falseTag;
      if (source && boolObj.test.test(source))
        return source;
      return value ? ctx.options.trueStr : ctx.options.falseStr;
    }
    var trueTag = {
      identify: (value) => value === true,
      default: true,
      tag: "tag:yaml.org,2002:bool",
      test: /^(?:Y|y|[Yy]es|YES|[Tt]rue|TRUE|[Oo]n|ON)$/,
      resolve: () => new Scalar.Scalar(true),
      stringify: boolStringify
    };
    var falseTag = {
      identify: (value) => value === false,
      default: true,
      tag: "tag:yaml.org,2002:bool",
      test: /^(?:N|n|[Nn]o|NO|[Ff]alse|FALSE|[Oo]ff|OFF)$/,
      resolve: () => new Scalar.Scalar(false),
      stringify: boolStringify
    };
    exports2.falseTag = falseTag;
    exports2.trueTag = trueTag;
  }
});

// node_modules/yaml/dist/schema/yaml-1.1/float.js
var require_float2 = __commonJS({
  "node_modules/yaml/dist/schema/yaml-1.1/float.js"(exports2) {
    "use strict";
    var Scalar = require_Scalar();
    var stringifyNumber = require_stringifyNumber();
    var floatNaN = {
      identify: (value) => typeof value === "number",
      default: true,
      tag: "tag:yaml.org,2002:float",
      test: /^(?:[-+]?\.(?:inf|Inf|INF)|\.nan|\.NaN|\.NAN)$/,
      resolve: (str) => str.slice(-3).toLowerCase() === "nan" ? NaN : str[0] === "-" ? Number.NEGATIVE_INFINITY : Number.POSITIVE_INFINITY,
      stringify: stringifyNumber.stringifyNumber
    };
    var floatExp = {
      identify: (value) => typeof value === "number",
      default: true,
      tag: "tag:yaml.org,2002:float",
      format: "EXP",
      test: /^[-+]?(?:[0-9][0-9_]*)?(?:\.[0-9_]*)?[eE][-+]?[0-9]+$/,
      resolve: (str) => parseFloat(str.replace(/_/g, "")),
      stringify(node) {
        const num = Number(node.value);
        return isFinite(num) ? num.toExponential() : stringifyNumber.stringifyNumber(node);
      }
    };
    var float = {
      identify: (value) => typeof value === "number",
      default: true,
      tag: "tag:yaml.org,2002:float",
      test: /^[-+]?(?:[0-9][0-9_]*)?\.[0-9_]*$/,
      resolve(str) {
        const node = new Scalar.Scalar(parseFloat(str.replace(/_/g, "")));
        const dot = str.indexOf(".");
        if (dot !== -1) {
          const f = str.substring(dot + 1).replace(/_/g, "");
          if (f[f.length - 1] === "0")
            node.minFractionDigits = f.length;
        }
        return node;
      },
      stringify: stringifyNumber.stringifyNumber
    };
    exports2.float = float;
    exports2.floatExp = floatExp;
    exports2.floatNaN = floatNaN;
  }
});

// node_modules/yaml/dist/schema/yaml-1.1/int.js
var require_int2 = __commonJS({
  "node_modules/yaml/dist/schema/yaml-1.1/int.js"(exports2) {
    "use strict";
    var stringifyNumber = require_stringifyNumber();
    var intIdentify = (value) => typeof value === "bigint" || Number.isInteger(value);
    function intResolve(str, offset, radix, { intAsBigInt }) {
      const sign = str[0];
      if (sign === "-" || sign === "+")
        offset += 1;
      str = str.substring(offset).replace(/_/g, "");
      if (intAsBigInt) {
        switch (radix) {
          case 2:
            str = `0b${str}`;
            break;
          case 8:
            str = `0o${str}`;
            break;
          case 16:
            str = `0x${str}`;
            break;
        }
        const n2 = BigInt(str);
        return sign === "-" ? BigInt(-1) * n2 : n2;
      }
      const n = parseInt(str, radix);
      return sign === "-" ? -1 * n : n;
    }
    function intStringify(node, radix, prefix) {
      const { value } = node;
      if (intIdentify(value)) {
        const str = value.toString(radix);
        return value < 0 ? "-" + prefix + str.substr(1) : prefix + str;
      }
      return stringifyNumber.stringifyNumber(node);
    }
    var intBin = {
      identify: intIdentify,
      default: true,
      tag: "tag:yaml.org,2002:int",
      format: "BIN",
      test: /^[-+]?0b[0-1_]+$/,
      resolve: (str, _onError, opt) => intResolve(str, 2, 2, opt),
      stringify: (node) => intStringify(node, 2, "0b")
    };
    var intOct = {
      identify: intIdentify,
      default: true,
      tag: "tag:yaml.org,2002:int",
      format: "OCT",
      test: /^[-+]?0[0-7_]+$/,
      resolve: (str, _onError, opt) => intResolve(str, 1, 8, opt),
      stringify: (node) => intStringify(node, 8, "0")
    };
    var int = {
      identify: intIdentify,
      default: true,
      tag: "tag:yaml.org,2002:int",
      test: /^[-+]?[0-9][0-9_]*$/,
      resolve: (str, _onError, opt) => intResolve(str, 0, 10, opt),
      stringify: stringifyNumber.stringifyNumber
    };
    var intHex = {
      identify: intIdentify,
      default: true,
      tag: "tag:yaml.org,2002:int",
      format: "HEX",
      test: /^[-+]?0x[0-9a-fA-F_]+$/,
      resolve: (str, _onError, opt) => intResolve(str, 2, 16, opt),
      stringify: (node) => intStringify(node, 16, "0x")
    };
    exports2.int = int;
    exports2.intBin = intBin;
    exports2.intHex = intHex;
    exports2.intOct = intOct;
  }
});

// node_modules/yaml/dist/schema/yaml-1.1/set.js
var require_set = __commonJS({
  "node_modules/yaml/dist/schema/yaml-1.1/set.js"(exports2) {
    "use strict";
    var identity = require_identity();
    var Pair = require_Pair();
    var YAMLMap = require_YAMLMap();
    var YAMLSet = class _YAMLSet extends YAMLMap.YAMLMap {
      constructor(schema) {
        super(schema);
        this.tag = _YAMLSet.tag;
      }
      add(key2) {
        let pair;
        if (identity.isPair(key2))
          pair = key2;
        else if (key2 && typeof key2 === "object" && "key" in key2 && "value" in key2 && key2.value === null)
          pair = new Pair.Pair(key2.key, null);
        else
          pair = new Pair.Pair(key2, null);
        const prev = YAMLMap.findPair(this.items, pair.key);
        if (!prev)
          this.items.push(pair);
      }
      /**
       * If `keepPair` is `true`, returns the Pair matching `key`.
       * Otherwise, returns the value of that Pair's key.
       */
      get(key2, keepPair) {
        const pair = YAMLMap.findPair(this.items, key2);
        return !keepPair && identity.isPair(pair) ? identity.isScalar(pair.key) ? pair.key.value : pair.key : pair;
      }
      set(key2, value) {
        if (typeof value !== "boolean")
          throw new Error(`Expected boolean value for set(key, value) in a YAML set, not ${typeof value}`);
        const prev = YAMLMap.findPair(this.items, key2);
        if (prev && !value) {
          this.items.splice(this.items.indexOf(prev), 1);
        } else if (!prev && value) {
          this.items.push(new Pair.Pair(key2));
        }
      }
      toJSON(_, ctx) {
        return super.toJSON(_, ctx, Set);
      }
      toString(ctx, onComment, onChompKeep) {
        if (!ctx)
          return JSON.stringify(this);
        if (this.hasAllNullValues(true))
          return super.toString(Object.assign({}, ctx, { allNullValues: true }), onComment, onChompKeep);
        else
          throw new Error("Set items must all have null values");
      }
      static from(schema, iterable, ctx) {
        const { replacer } = ctx;
        const set2 = new this(schema);
        if (iterable && Symbol.iterator in Object(iterable))
          for (let value of iterable) {
            if (typeof replacer === "function")
              value = replacer.call(iterable, value, value);
            set2.items.push(Pair.createPair(value, null, ctx));
          }
        return set2;
      }
    };
    YAMLSet.tag = "tag:yaml.org,2002:set";
    var set = {
      collection: "map",
      identify: (value) => value instanceof Set,
      nodeClass: YAMLSet,
      default: false,
      tag: "tag:yaml.org,2002:set",
      createNode: (schema, iterable, ctx) => YAMLSet.from(schema, iterable, ctx),
      resolve(map, onError) {
        if (identity.isMap(map)) {
          if (map.hasAllNullValues(true))
            return Object.assign(new YAMLSet(), map);
          else
            onError("Set items must all have null values");
        } else
          onError("Expected a mapping for this tag");
        return map;
      }
    };
    exports2.YAMLSet = YAMLSet;
    exports2.set = set;
  }
});

// node_modules/yaml/dist/schema/yaml-1.1/timestamp.js
var require_timestamp = __commonJS({
  "node_modules/yaml/dist/schema/yaml-1.1/timestamp.js"(exports2) {
    "use strict";
    var stringifyNumber = require_stringifyNumber();
    function parseSexagesimal(str, asBigInt) {
      const sign = str[0];
      const parts = sign === "-" || sign === "+" ? str.substring(1) : str;
      const num = (n) => asBigInt ? BigInt(n) : Number(n);
      const res = parts.replace(/_/g, "").split(":").reduce((res2, p) => res2 * num(60) + num(p), num(0));
      return sign === "-" ? num(-1) * res : res;
    }
    function stringifySexagesimal(node) {
      let { value } = node;
      let num = (n) => n;
      if (typeof value === "bigint")
        num = (n) => BigInt(n);
      else if (isNaN(value) || !isFinite(value))
        return stringifyNumber.stringifyNumber(node);
      let sign = "";
      if (value < 0) {
        sign = "-";
        value *= num(-1);
      }
      const _60 = num(60);
      const parts = [value % _60];
      if (value < 60) {
        parts.unshift(0);
      } else {
        value = (value - parts[0]) / _60;
        parts.unshift(value % _60);
        if (value >= 60) {
          value = (value - parts[0]) / _60;
          parts.unshift(value);
        }
      }
      return sign + parts.map((n) => String(n).padStart(2, "0")).join(":").replace(/000000\d*$/, "");
    }
    var intTime = {
      identify: (value) => typeof value === "bigint" || Number.isInteger(value),
      default: true,
      tag: "tag:yaml.org,2002:int",
      format: "TIME",
      test: /^[-+]?[0-9][0-9_]*(?::[0-5]?[0-9])+$/,
      resolve: (str, _onError, { intAsBigInt }) => parseSexagesimal(str, intAsBigInt),
      stringify: stringifySexagesimal
    };
    var floatTime = {
      identify: (value) => typeof value === "number",
      default: true,
      tag: "tag:yaml.org,2002:float",
      format: "TIME",
      test: /^[-+]?[0-9][0-9_]*(?::[0-5]?[0-9])+\.[0-9_]*$/,
      resolve: (str) => parseSexagesimal(str, false),
      stringify: stringifySexagesimal
    };
    var timestamp = {
      identify: (value) => value instanceof Date,
      default: true,
      tag: "tag:yaml.org,2002:timestamp",
      // If the time zone is omitted, the timestamp is assumed to be specified in UTC. The time part
      // may be omitted altogether, resulting in a date format. In such a case, the time part is
      // assumed to be 00:00:00Z (start of day, UTC).
      test: RegExp("^([0-9]{4})-([0-9]{1,2})-([0-9]{1,2})(?:(?:t|T|[ \\t]+)([0-9]{1,2}):([0-9]{1,2}):([0-9]{1,2}(\\.[0-9]+)?)(?:[ \\t]*(Z|[-+][012]?[0-9](?::[0-9]{2})?))?)?$"),
      resolve(str) {
        const match = str.match(timestamp.test);
        if (!match)
          throw new Error("!!timestamp expects a date, starting with yyyy-mm-dd");
        const [, year, month, day, hour, minute, second] = match.map(Number);
        const millisec = match[7] ? Number((match[7] + "00").substr(1, 3)) : 0;
        let date = Date.UTC(year, month - 1, day, hour || 0, minute || 0, second || 0, millisec);
        const tz = match[8];
        if (tz && tz !== "Z") {
          let d = parseSexagesimal(tz, false);
          if (Math.abs(d) < 30)
            d *= 60;
          date -= 6e4 * d;
        }
        return new Date(date);
      },
      stringify: ({ value }) => value?.toISOString().replace(/(T00:00:00)?\.000Z$/, "") ?? ""
    };
    exports2.floatTime = floatTime;
    exports2.intTime = intTime;
    exports2.timestamp = timestamp;
  }
});

// node_modules/yaml/dist/schema/yaml-1.1/schema.js
var require_schema3 = __commonJS({
  "node_modules/yaml/dist/schema/yaml-1.1/schema.js"(exports2) {
    "use strict";
    var map = require_map();
    var _null = require_null();
    var seq = require_seq();
    var string = require_string();
    var binary = require_binary();
    var bool = require_bool2();
    var float = require_float2();
    var int = require_int2();
    var merge = require_merge();
    var omap = require_omap();
    var pairs = require_pairs();
    var set = require_set();
    var timestamp = require_timestamp();
    var schema = [
      map.map,
      seq.seq,
      string.string,
      _null.nullTag,
      bool.trueTag,
      bool.falseTag,
      int.intBin,
      int.intOct,
      int.int,
      int.intHex,
      float.floatNaN,
      float.floatExp,
      float.float,
      binary.binary,
      merge.merge,
      omap.omap,
      pairs.pairs,
      set.set,
      timestamp.intTime,
      timestamp.floatTime,
      timestamp.timestamp
    ];
    exports2.schema = schema;
  }
});

// node_modules/yaml/dist/schema/tags.js
var require_tags = __commonJS({
  "node_modules/yaml/dist/schema/tags.js"(exports2) {
    "use strict";
    var map = require_map();
    var _null = require_null();
    var seq = require_seq();
    var string = require_string();
    var bool = require_bool();
    var float = require_float();
    var int = require_int();
    var schema = require_schema();
    var schema$1 = require_schema2();
    var binary = require_binary();
    var merge = require_merge();
    var omap = require_omap();
    var pairs = require_pairs();
    var schema$2 = require_schema3();
    var set = require_set();
    var timestamp = require_timestamp();
    var schemas = /* @__PURE__ */ new Map([
      ["core", schema.schema],
      ["failsafe", [map.map, seq.seq, string.string]],
      ["json", schema$1.schema],
      ["yaml11", schema$2.schema],
      ["yaml-1.1", schema$2.schema]
    ]);
    var tagsByName = {
      binary: binary.binary,
      bool: bool.boolTag,
      float: float.float,
      floatExp: float.floatExp,
      floatNaN: float.floatNaN,
      floatTime: timestamp.floatTime,
      int: int.int,
      intHex: int.intHex,
      intOct: int.intOct,
      intTime: timestamp.intTime,
      map: map.map,
      merge: merge.merge,
      null: _null.nullTag,
      omap: omap.omap,
      pairs: pairs.pairs,
      seq: seq.seq,
      set: set.set,
      timestamp: timestamp.timestamp
    };
    var coreKnownTags = {
      "tag:yaml.org,2002:binary": binary.binary,
      "tag:yaml.org,2002:merge": merge.merge,
      "tag:yaml.org,2002:omap": omap.omap,
      "tag:yaml.org,2002:pairs": pairs.pairs,
      "tag:yaml.org,2002:set": set.set,
      "tag:yaml.org,2002:timestamp": timestamp.timestamp
    };
    function getTags(customTags, schemaName, addMergeTag) {
      const schemaTags = schemas.get(schemaName);
      if (schemaTags && !customTags) {
        return addMergeTag && !schemaTags.includes(merge.merge) ? schemaTags.concat(merge.merge) : schemaTags.slice();
      }
      let tags = schemaTags;
      if (!tags) {
        if (Array.isArray(customTags))
          tags = [];
        else {
          const keys = Array.from(schemas.keys()).filter((key2) => key2 !== "yaml11").map((key2) => JSON.stringify(key2)).join(", ");
          throw new Error(`Unknown schema "${schemaName}"; use one of ${keys} or define customTags array`);
        }
      }
      if (Array.isArray(customTags)) {
        for (const tag of customTags)
          tags = tags.concat(tag);
      } else if (typeof customTags === "function") {
        tags = customTags(tags.slice());
      }
      if (addMergeTag)
        tags = tags.concat(merge.merge);
      return tags.reduce((tags2, tag) => {
        const tagObj = typeof tag === "string" ? tagsByName[tag] : tag;
        if (!tagObj) {
          const tagName = JSON.stringify(tag);
          const keys = Object.keys(tagsByName).map((key2) => JSON.stringify(key2)).join(", ");
          throw new Error(`Unknown custom tag ${tagName}; use one of ${keys}`);
        }
        if (!tags2.includes(tagObj))
          tags2.push(tagObj);
        return tags2;
      }, []);
    }
    exports2.coreKnownTags = coreKnownTags;
    exports2.getTags = getTags;
  }
});

// node_modules/yaml/dist/schema/Schema.js
var require_Schema = __commonJS({
  "node_modules/yaml/dist/schema/Schema.js"(exports2) {
    "use strict";
    var identity = require_identity();
    var map = require_map();
    var seq = require_seq();
    var string = require_string();
    var tags = require_tags();
    var sortMapEntriesByKey = (a, b) => a.key < b.key ? -1 : a.key > b.key ? 1 : 0;
    var Schema = class _Schema {
      constructor({ compat, customTags, merge, resolveKnownTags, schema, sortMapEntries, toStringDefaults }) {
        this.compat = Array.isArray(compat) ? tags.getTags(compat, "compat") : compat ? tags.getTags(null, compat) : null;
        this.name = typeof schema === "string" && schema || "core";
        this.knownTags = resolveKnownTags ? tags.coreKnownTags : {};
        this.tags = tags.getTags(customTags, this.name, merge);
        this.toStringOptions = toStringDefaults ?? null;
        Object.defineProperty(this, identity.MAP, { value: map.map });
        Object.defineProperty(this, identity.SCALAR, { value: string.string });
        Object.defineProperty(this, identity.SEQ, { value: seq.seq });
        this.sortMapEntries = typeof sortMapEntries === "function" ? sortMapEntries : sortMapEntries === true ? sortMapEntriesByKey : null;
      }
      clone() {
        const copy = Object.create(_Schema.prototype, Object.getOwnPropertyDescriptors(this));
        copy.tags = this.tags.slice();
        return copy;
      }
    };
    exports2.Schema = Schema;
  }
});

// node_modules/yaml/dist/stringify/stringifyDocument.js
var require_stringifyDocument = __commonJS({
  "node_modules/yaml/dist/stringify/stringifyDocument.js"(exports2) {
    "use strict";
    var identity = require_identity();
    var stringify = require_stringify();
    var stringifyComment = require_stringifyComment();
    function stringifyDocument(doc, options) {
      const lines = [];
      let hasDirectives = options.directives === true;
      if (options.directives !== false && doc.directives) {
        const dir = doc.directives.toString(doc);
        if (dir) {
          lines.push(dir);
          hasDirectives = true;
        } else if (doc.directives.docStart)
          hasDirectives = true;
      }
      if (hasDirectives)
        lines.push("---");
      const ctx = stringify.createStringifyContext(doc, options);
      const { commentString } = ctx.options;
      if (doc.commentBefore) {
        if (lines.length !== 1)
          lines.unshift("");
        const cs = commentString(doc.commentBefore);
        lines.unshift(stringifyComment.indentComment(cs, ""));
      }
      let chompKeep = false;
      let contentComment = null;
      if (doc.contents) {
        if (identity.isNode(doc.contents)) {
          if (doc.contents.spaceBefore && hasDirectives)
            lines.push("");
          if (doc.contents.commentBefore) {
            const cs = commentString(doc.contents.commentBefore);
            lines.push(stringifyComment.indentComment(cs, ""));
          }
          ctx.forceBlockIndent = !!doc.comment;
          contentComment = doc.contents.comment;
        }
        const onChompKeep = contentComment ? void 0 : () => chompKeep = true;
        let body = stringify.stringify(doc.contents, ctx, () => contentComment = null, onChompKeep);
        if (contentComment)
          body += stringifyComment.lineComment(body, "", commentString(contentComment));
        if ((body[0] === "|" || body[0] === ">") && lines[lines.length - 1] === "---") {
          lines[lines.length - 1] = `--- ${body}`;
        } else
          lines.push(body);
      } else {
        lines.push(stringify.stringify(doc.contents, ctx));
      }
      if (doc.directives?.docEnd) {
        if (doc.comment) {
          const cs = commentString(doc.comment);
          if (cs.includes("\n")) {
            lines.push("...");
            lines.push(stringifyComment.indentComment(cs, ""));
          } else {
            lines.push(`... ${cs}`);
          }
        } else {
          lines.push("...");
        }
      } else {
        let dc = doc.comment;
        if (dc && chompKeep)
          dc = dc.replace(/^\n+/, "");
        if (dc) {
          if ((!chompKeep || contentComment) && lines[lines.length - 1] !== "")
            lines.push("");
          lines.push(stringifyComment.indentComment(commentString(dc), ""));
        }
      }
      return lines.join("\n") + "\n";
    }
    exports2.stringifyDocument = stringifyDocument;
  }
});

// node_modules/yaml/dist/doc/Document.js
var require_Document = __commonJS({
  "node_modules/yaml/dist/doc/Document.js"(exports2) {
    "use strict";
    var Alias = require_Alias();
    var Collection = require_Collection();
    var identity = require_identity();
    var Pair = require_Pair();
    var toJS = require_toJS();
    var Schema = require_Schema();
    var stringifyDocument = require_stringifyDocument();
    var anchors = require_anchors();
    var applyReviver = require_applyReviver();
    var createNode = require_createNode();
    var directives = require_directives();
    var Document = class _Document {
      constructor(value, replacer, options) {
        this.commentBefore = null;
        this.comment = null;
        this.errors = [];
        this.warnings = [];
        Object.defineProperty(this, identity.NODE_TYPE, { value: identity.DOC });
        let _replacer = null;
        if (typeof replacer === "function" || Array.isArray(replacer)) {
          _replacer = replacer;
        } else if (options === void 0 && replacer) {
          options = replacer;
          replacer = void 0;
        }
        const opt = Object.assign({
          intAsBigInt: false,
          keepSourceTokens: false,
          logLevel: "warn",
          prettyErrors: true,
          strict: true,
          stringKeys: false,
          uniqueKeys: true,
          version: "1.2"
        }, options);
        this.options = opt;
        let { version } = opt;
        if (options?._directives) {
          this.directives = options._directives.atDocument();
          if (this.directives.yaml.explicit)
            version = this.directives.yaml.version;
        } else
          this.directives = new directives.Directives({ version });
        this.setSchema(version, options);
        this.contents = value === void 0 ? null : this.createNode(value, _replacer, options);
      }
      /**
       * Create a deep copy of this Document and its contents.
       *
       * Custom Node values that inherit from `Object` still refer to their original instances.
       */
      clone() {
        const copy = Object.create(_Document.prototype, {
          [identity.NODE_TYPE]: { value: identity.DOC }
        });
        copy.commentBefore = this.commentBefore;
        copy.comment = this.comment;
        copy.errors = this.errors.slice();
        copy.warnings = this.warnings.slice();
        copy.options = Object.assign({}, this.options);
        if (this.directives)
          copy.directives = this.directives.clone();
        copy.schema = this.schema.clone();
        copy.contents = identity.isNode(this.contents) ? this.contents.clone(copy.schema) : this.contents;
        if (this.range)
          copy.range = this.range.slice();
        return copy;
      }
      /** Adds a value to the document. */
      add(value) {
        if (assertCollection(this.contents))
          this.contents.add(value);
      }
      /** Adds a value to the document. */
      addIn(path, value) {
        if (assertCollection(this.contents))
          this.contents.addIn(path, value);
      }
      /**
       * Create a new `Alias` node, ensuring that the target `node` has the required anchor.
       *
       * If `node` already has an anchor, `name` is ignored.
       * Otherwise, the `node.anchor` value will be set to `name`,
       * or if an anchor with that name is already present in the document,
       * `name` will be used as a prefix for a new unique anchor.
       * If `name` is undefined, the generated anchor will use 'a' as a prefix.
       */
      createAlias(node, name) {
        if (!node.anchor) {
          const prev = anchors.anchorNames(this);
          node.anchor = // eslint-disable-next-line @typescript-eslint/prefer-nullish-coalescing
          !name || prev.has(name) ? anchors.findNewAnchor(name || "a", prev) : name;
        }
        return new Alias.Alias(node.anchor);
      }
      createNode(value, replacer, options) {
        let _replacer = void 0;
        if (typeof replacer === "function") {
          value = replacer.call({ "": value }, "", value);
          _replacer = replacer;
        } else if (Array.isArray(replacer)) {
          const keyToStr = (v) => typeof v === "number" || v instanceof String || v instanceof Number;
          const asStr = replacer.filter(keyToStr).map(String);
          if (asStr.length > 0)
            replacer = replacer.concat(asStr);
          _replacer = replacer;
        } else if (options === void 0 && replacer) {
          options = replacer;
          replacer = void 0;
        }
        const { aliasDuplicateObjects, anchorPrefix, flow, keepUndefined, onTagObj, tag } = options ?? {};
        const { onAnchor, setAnchors, sourceObjects } = anchors.createNodeAnchors(
          this,
          // eslint-disable-next-line @typescript-eslint/prefer-nullish-coalescing
          anchorPrefix || "a"
        );
        const ctx = {
          aliasDuplicateObjects: aliasDuplicateObjects ?? true,
          keepUndefined: keepUndefined ?? false,
          onAnchor,
          onTagObj,
          replacer: _replacer,
          schema: this.schema,
          sourceObjects
        };
        const node = createNode.createNode(value, tag, ctx);
        if (flow && identity.isCollection(node))
          node.flow = true;
        setAnchors();
        return node;
      }
      /**
       * Convert a key and a value into a `Pair` using the current schema,
       * recursively wrapping all values as `Scalar` or `Collection` nodes.
       */
      createPair(key2, value, options = {}) {
        const k = this.createNode(key2, null, options);
        const v = this.createNode(value, null, options);
        return new Pair.Pair(k, v);
      }
      /**
       * Removes a value from the document.
       * @returns `true` if the item was found and removed.
       */
      delete(key2) {
        return assertCollection(this.contents) ? this.contents.delete(key2) : false;
      }
      /**
       * Removes a value from the document.
       * @returns `true` if the item was found and removed.
       */
      deleteIn(path) {
        if (Collection.isEmptyPath(path)) {
          if (this.contents == null)
            return false;
          this.contents = null;
          return true;
        }
        return assertCollection(this.contents) ? this.contents.deleteIn(path) : false;
      }
      /**
       * Returns item at `key`, or `undefined` if not found. By default unwraps
       * scalar values from their surrounding node; to disable set `keepScalar` to
       * `true` (collections are always returned intact).
       */
      get(key2, keepScalar) {
        return identity.isCollection(this.contents) ? this.contents.get(key2, keepScalar) : void 0;
      }
      /**
       * Returns item at `path`, or `undefined` if not found. By default unwraps
       * scalar values from their surrounding node; to disable set `keepScalar` to
       * `true` (collections are always returned intact).
       */
      getIn(path, keepScalar) {
        if (Collection.isEmptyPath(path))
          return !keepScalar && identity.isScalar(this.contents) ? this.contents.value : this.contents;
        return identity.isCollection(this.contents) ? this.contents.getIn(path, keepScalar) : void 0;
      }
      /**
       * Checks if the document includes a value with the key `key`.
       */
      has(key2) {
        return identity.isCollection(this.contents) ? this.contents.has(key2) : false;
      }
      /**
       * Checks if the document includes a value at `path`.
       */
      hasIn(path) {
        if (Collection.isEmptyPath(path))
          return this.contents !== void 0;
        return identity.isCollection(this.contents) ? this.contents.hasIn(path) : false;
      }
      /**
       * Sets a value in this document. For `!!set`, `value` needs to be a
       * boolean to add/remove the item from the set.
       */
      set(key2, value) {
        if (this.contents == null) {
          this.contents = Collection.collectionFromPath(this.schema, [key2], value);
        } else if (assertCollection(this.contents)) {
          this.contents.set(key2, value);
        }
      }
      /**
       * Sets a value in this document. For `!!set`, `value` needs to be a
       * boolean to add/remove the item from the set.
       */
      setIn(path, value) {
        if (Collection.isEmptyPath(path)) {
          this.contents = value;
        } else if (this.contents == null) {
          this.contents = Collection.collectionFromPath(this.schema, Array.from(path), value);
        } else if (assertCollection(this.contents)) {
          this.contents.setIn(path, value);
        }
      }
      /**
       * Change the YAML version and schema used by the document.
       * A `null` version disables support for directives, explicit tags, anchors, and aliases.
       * It also requires the `schema` option to be given as a `Schema` instance value.
       *
       * Overrides all previously set schema options.
       */
      setSchema(version, options = {}) {
        if (typeof version === "number")
          version = String(version);
        let opt;
        switch (version) {
          case "1.1":
            if (this.directives)
              this.directives.yaml.version = "1.1";
            else
              this.directives = new directives.Directives({ version: "1.1" });
            opt = { resolveKnownTags: false, schema: "yaml-1.1" };
            break;
          case "1.2":
          case "next":
            if (this.directives)
              this.directives.yaml.version = version;
            else
              this.directives = new directives.Directives({ version });
            opt = { resolveKnownTags: true, schema: "core" };
            break;
          case null:
            if (this.directives)
              delete this.directives;
            opt = null;
            break;
          default: {
            const sv = JSON.stringify(version);
            throw new Error(`Expected '1.1', '1.2' or null as first argument, but found: ${sv}`);
          }
        }
        if (options.schema instanceof Object)
          this.schema = options.schema;
        else if (opt)
          this.schema = new Schema.Schema(Object.assign(opt, options));
        else
          throw new Error(`With a null YAML version, the { schema: Schema } option is required`);
      }
      // json & jsonArg are only used from toJSON()
      toJS({ json, jsonArg, mapAsMap, maxAliasCount, onAnchor, reviver } = {}) {
        const ctx = {
          anchors: /* @__PURE__ */ new Map(),
          doc: this,
          keep: !json,
          mapAsMap: mapAsMap === true,
          mapKeyWarned: false,
          maxAliasCount: typeof maxAliasCount === "number" ? maxAliasCount : 100
        };
        const res = toJS.toJS(this.contents, jsonArg ?? "", ctx);
        if (typeof onAnchor === "function")
          for (const { count: count2, res: res2 } of ctx.anchors.values())
            onAnchor(res2, count2);
        return typeof reviver === "function" ? applyReviver.applyReviver(reviver, { "": res }, "", res) : res;
      }
      /**
       * A JSON representation of the document `contents`.
       *
       * @param jsonArg Used by `JSON.stringify` to indicate the array index or
       *   property name.
       */
      toJSON(jsonArg, onAnchor) {
        return this.toJS({ json: true, jsonArg, mapAsMap: false, onAnchor });
      }
      /** A YAML representation of the document. */
      toString(options = {}) {
        if (this.errors.length > 0)
          throw new Error("Document with errors cannot be stringified");
        if ("indent" in options && (!Number.isInteger(options.indent) || Number(options.indent) <= 0)) {
          const s = JSON.stringify(options.indent);
          throw new Error(`"indent" option must be a positive integer, not ${s}`);
        }
        return stringifyDocument.stringifyDocument(this, options);
      }
    };
    function assertCollection(contents) {
      if (identity.isCollection(contents))
        return true;
      throw new Error("Expected a YAML collection as document contents");
    }
    exports2.Document = Document;
  }
});

// node_modules/yaml/dist/errors.js
var require_errors = __commonJS({
  "node_modules/yaml/dist/errors.js"(exports2) {
    "use strict";
    var YAMLError = class extends Error {
      constructor(name, pos, code, message) {
        super();
        this.name = name;
        this.code = code;
        this.message = message;
        this.pos = pos;
      }
    };
    var YAMLParseError = class extends YAMLError {
      constructor(pos, code, message) {
        super("YAMLParseError", pos, code, message);
      }
    };
    var YAMLWarning = class extends YAMLError {
      constructor(pos, code, message) {
        super("YAMLWarning", pos, code, message);
      }
    };
    var prettifyError = (src, lc) => (error) => {
      if (error.pos[0] === -1)
        return;
      error.linePos = error.pos.map((pos) => lc.linePos(pos));
      const { line, col } = error.linePos[0];
      error.message += ` at line ${line}, column ${col}`;
      let ci = col - 1;
      let lineStr = src.substring(lc.lineStarts[line - 1], lc.lineStarts[line]).replace(/[\n\r]+$/, "");
      if (ci >= 60 && lineStr.length > 80) {
        const trimStart = Math.min(ci - 39, lineStr.length - 79);
        lineStr = "\u2026" + lineStr.substring(trimStart);
        ci -= trimStart - 1;
      }
      if (lineStr.length > 80)
        lineStr = lineStr.substring(0, 79) + "\u2026";
      if (line > 1 && /^ *$/.test(lineStr.substring(0, ci))) {
        let prev = src.substring(lc.lineStarts[line - 2], lc.lineStarts[line - 1]);
        if (prev.length > 80)
          prev = prev.substring(0, 79) + "\u2026\n";
        lineStr = prev + lineStr;
      }
      if (/[^ ]/.test(lineStr)) {
        let count2 = 1;
        const end = error.linePos[1];
        if (end && end.line === line && end.col > col) {
          count2 = Math.max(1, Math.min(end.col - col, 80 - ci));
        }
        const pointer = " ".repeat(ci) + "^".repeat(count2);
        error.message += `:

${lineStr}
${pointer}
`;
      }
    };
    exports2.YAMLError = YAMLError;
    exports2.YAMLParseError = YAMLParseError;
    exports2.YAMLWarning = YAMLWarning;
    exports2.prettifyError = prettifyError;
  }
});

// node_modules/yaml/dist/compose/resolve-props.js
var require_resolve_props = __commonJS({
  "node_modules/yaml/dist/compose/resolve-props.js"(exports2) {
    "use strict";
    function resolveProps(tokens, { flow, indicator, next: next2, offset, onError, parentIndent, startOnNewline }) {
      let spaceBefore = false;
      let atNewline = startOnNewline;
      let hasSpace = startOnNewline;
      let comment = "";
      let commentSep = "";
      let hasNewline = false;
      let reqSpace = false;
      let tab = null;
      let anchor = null;
      let tag = null;
      let newlineAfterProp = null;
      let comma = null;
      let found = null;
      let start = null;
      for (const token of tokens) {
        if (reqSpace) {
          if (token.type !== "space" && token.type !== "newline" && token.type !== "comma")
            onError(token.offset, "MISSING_CHAR", "Tags and anchors must be separated from the next token by white space");
          reqSpace = false;
        }
        if (tab) {
          if (atNewline && token.type !== "comment" && token.type !== "newline") {
            onError(tab, "TAB_AS_INDENT", "Tabs are not allowed as indentation");
          }
          tab = null;
        }
        switch (token.type) {
          case "space":
            if (!flow && (indicator !== "doc-start" || next2?.type !== "flow-collection") && token.source.includes("	")) {
              tab = token;
            }
            hasSpace = true;
            break;
          case "comment": {
            if (!hasSpace)
              onError(token, "MISSING_CHAR", "Comments must be separated from other tokens by white space characters");
            const cb = token.source.substring(1) || " ";
            if (!comment)
              comment = cb;
            else
              comment += commentSep + cb;
            commentSep = "";
            atNewline = false;
            break;
          }
          case "newline":
            if (atNewline) {
              if (comment)
                comment += token.source;
              else if (!found || indicator !== "seq-item-ind")
                spaceBefore = true;
            } else
              commentSep += token.source;
            atNewline = true;
            hasNewline = true;
            if (anchor || tag)
              newlineAfterProp = token;
            hasSpace = true;
            break;
          case "anchor":
            if (anchor)
              onError(token, "MULTIPLE_ANCHORS", "A node can have at most one anchor");
            if (token.source.endsWith(":"))
              onError(token.offset + token.source.length - 1, "BAD_ALIAS", "Anchor ending in : is ambiguous", true);
            anchor = token;
            start ?? (start = token.offset);
            atNewline = false;
            hasSpace = false;
            reqSpace = true;
            break;
          case "tag": {
            if (tag)
              onError(token, "MULTIPLE_TAGS", "A node can have at most one tag");
            tag = token;
            start ?? (start = token.offset);
            atNewline = false;
            hasSpace = false;
            reqSpace = true;
            break;
          }
          case indicator:
            if (anchor || tag)
              onError(token, "BAD_PROP_ORDER", `Anchors and tags must be after the ${token.source} indicator`);
            if (found)
              onError(token, "UNEXPECTED_TOKEN", `Unexpected ${token.source} in ${flow ?? "collection"}`);
            found = token;
            atNewline = indicator === "seq-item-ind" || indicator === "explicit-key-ind";
            hasSpace = false;
            break;
          case "comma":
            if (flow) {
              if (comma)
                onError(token, "UNEXPECTED_TOKEN", `Unexpected , in ${flow}`);
              comma = token;
              atNewline = false;
              hasSpace = false;
              break;
            }
          // else fallthrough
          default:
            onError(token, "UNEXPECTED_TOKEN", `Unexpected ${token.type} token`);
            atNewline = false;
            hasSpace = false;
        }
      }
      const last = tokens[tokens.length - 1];
      const end = last ? last.offset + last.source.length : offset;
      if (reqSpace && next2 && next2.type !== "space" && next2.type !== "newline" && next2.type !== "comma" && (next2.type !== "scalar" || next2.source !== "")) {
        onError(next2.offset, "MISSING_CHAR", "Tags and anchors must be separated from the next token by white space");
      }
      if (tab && (atNewline && tab.indent <= parentIndent || next2?.type === "block-map" || next2?.type === "block-seq"))
        onError(tab, "TAB_AS_INDENT", "Tabs are not allowed as indentation");
      return {
        comma,
        found,
        spaceBefore,
        comment,
        hasNewline,
        anchor,
        tag,
        newlineAfterProp,
        end,
        start: start ?? end
      };
    }
    exports2.resolveProps = resolveProps;
  }
});

// node_modules/yaml/dist/compose/util-contains-newline.js
var require_util_contains_newline = __commonJS({
  "node_modules/yaml/dist/compose/util-contains-newline.js"(exports2) {
    "use strict";
    function containsNewline(key2) {
      if (!key2)
        return null;
      switch (key2.type) {
        case "alias":
        case "scalar":
        case "double-quoted-scalar":
        case "single-quoted-scalar":
          if (key2.source.includes("\n"))
            return true;
          if (key2.end) {
            for (const st of key2.end)
              if (st.type === "newline")
                return true;
          }
          return false;
        case "flow-collection":
          for (const it of key2.items) {
            for (const st of it.start)
              if (st.type === "newline")
                return true;
            if (it.sep) {
              for (const st of it.sep)
                if (st.type === "newline")
                  return true;
            }
            if (containsNewline(it.key) || containsNewline(it.value))
              return true;
          }
          return false;
        default:
          return true;
      }
    }
    exports2.containsNewline = containsNewline;
  }
});

// node_modules/yaml/dist/compose/util-flow-indent-check.js
var require_util_flow_indent_check = __commonJS({
  "node_modules/yaml/dist/compose/util-flow-indent-check.js"(exports2) {
    "use strict";
    var utilContainsNewline = require_util_contains_newline();
    function flowIndentCheck(indent, fc, onError) {
      if (fc?.type === "flow-collection") {
        const end = fc.end[0];
        if (end.indent === indent && (end.source === "]" || end.source === "}") && utilContainsNewline.containsNewline(fc)) {
          const msg = "Flow end indicator should be more indented than parent";
          onError(end, "BAD_INDENT", msg, true);
        }
      }
    }
    exports2.flowIndentCheck = flowIndentCheck;
  }
});

// node_modules/yaml/dist/compose/util-map-includes.js
var require_util_map_includes = __commonJS({
  "node_modules/yaml/dist/compose/util-map-includes.js"(exports2) {
    "use strict";
    var identity = require_identity();
    function mapIncludes(ctx, items, search) {
      const { uniqueKeys } = ctx.options;
      if (uniqueKeys === false)
        return false;
      const isEqual = typeof uniqueKeys === "function" ? uniqueKeys : (a, b) => a === b || identity.isScalar(a) && identity.isScalar(b) && a.value === b.value;
      return items.some((pair) => isEqual(pair.key, search));
    }
    exports2.mapIncludes = mapIncludes;
  }
});

// node_modules/yaml/dist/compose/resolve-block-map.js
var require_resolve_block_map = __commonJS({
  "node_modules/yaml/dist/compose/resolve-block-map.js"(exports2) {
    "use strict";
    var Pair = require_Pair();
    var YAMLMap = require_YAMLMap();
    var resolveProps = require_resolve_props();
    var utilContainsNewline = require_util_contains_newline();
    var utilFlowIndentCheck = require_util_flow_indent_check();
    var utilMapIncludes = require_util_map_includes();
    var startColMsg = "All mapping items must start at the same column";
    function resolveBlockMap({ composeNode, composeEmptyNode }, ctx, bm, onError, tag) {
      const NodeClass = tag?.nodeClass ?? YAMLMap.YAMLMap;
      const map = new NodeClass(ctx.schema);
      if (ctx.atRoot)
        ctx.atRoot = false;
      let offset = bm.offset;
      let commentEnd = null;
      for (const collItem of bm.items) {
        const { start, key: key2, sep, value } = collItem;
        const keyProps = resolveProps.resolveProps(start, {
          indicator: "explicit-key-ind",
          next: key2 ?? sep?.[0],
          offset,
          onError,
          parentIndent: bm.indent,
          startOnNewline: true
        });
        const implicitKey = !keyProps.found;
        if (implicitKey) {
          if (key2) {
            if (key2.type === "block-seq")
              onError(offset, "BLOCK_AS_IMPLICIT_KEY", "A block sequence may not be used as an implicit map key");
            else if ("indent" in key2 && key2.indent !== bm.indent)
              onError(offset, "BAD_INDENT", startColMsg);
          }
          if (!keyProps.anchor && !keyProps.tag && !sep) {
            commentEnd = keyProps.end;
            if (keyProps.comment) {
              if (map.comment)
                map.comment += "\n" + keyProps.comment;
              else
                map.comment = keyProps.comment;
            }
            continue;
          }
          if (keyProps.newlineAfterProp || utilContainsNewline.containsNewline(key2)) {
            onError(key2 ?? start[start.length - 1], "MULTILINE_IMPLICIT_KEY", "Implicit keys need to be on a single line");
          }
        } else if (keyProps.found?.indent !== bm.indent) {
          onError(offset, "BAD_INDENT", startColMsg);
        }
        ctx.atKey = true;
        const keyStart = keyProps.end;
        const keyNode = key2 ? composeNode(ctx, key2, keyProps, onError) : composeEmptyNode(ctx, keyStart, start, null, keyProps, onError);
        if (ctx.schema.compat)
          utilFlowIndentCheck.flowIndentCheck(bm.indent, key2, onError);
        ctx.atKey = false;
        if (utilMapIncludes.mapIncludes(ctx, map.items, keyNode))
          onError(keyStart, "DUPLICATE_KEY", "Map keys must be unique");
        const valueProps = resolveProps.resolveProps(sep ?? [], {
          indicator: "map-value-ind",
          next: value,
          offset: keyNode.range[2],
          onError,
          parentIndent: bm.indent,
          startOnNewline: !key2 || key2.type === "block-scalar"
        });
        offset = valueProps.end;
        if (valueProps.found) {
          if (implicitKey) {
            if (value?.type === "block-map" && !valueProps.hasNewline)
              onError(offset, "BLOCK_AS_IMPLICIT_KEY", "Nested mappings are not allowed in compact mappings");
            if (ctx.options.strict && keyProps.start < valueProps.found.offset - 1024)
              onError(keyNode.range, "KEY_OVER_1024_CHARS", "The : indicator must be at most 1024 chars after the start of an implicit block mapping key");
          }
          const valueNode = value ? composeNode(ctx, value, valueProps, onError) : composeEmptyNode(ctx, offset, sep, null, valueProps, onError);
          if (ctx.schema.compat)
            utilFlowIndentCheck.flowIndentCheck(bm.indent, value, onError);
          offset = valueNode.range[2];
          const pair = new Pair.Pair(keyNode, valueNode);
          if (ctx.options.keepSourceTokens)
            pair.srcToken = collItem;
          map.items.push(pair);
        } else {
          if (implicitKey)
            onError(keyNode.range, "MISSING_CHAR", "Implicit map keys need to be followed by map values");
          if (valueProps.comment) {
            if (keyNode.comment)
              keyNode.comment += "\n" + valueProps.comment;
            else
              keyNode.comment = valueProps.comment;
          }
          const pair = new Pair.Pair(keyNode);
          if (ctx.options.keepSourceTokens)
            pair.srcToken = collItem;
          map.items.push(pair);
        }
      }
      if (commentEnd && commentEnd < offset)
        onError(commentEnd, "IMPOSSIBLE", "Map comment with trailing content");
      map.range = [bm.offset, offset, commentEnd ?? offset];
      return map;
    }
    exports2.resolveBlockMap = resolveBlockMap;
  }
});

// node_modules/yaml/dist/compose/resolve-block-seq.js
var require_resolve_block_seq = __commonJS({
  "node_modules/yaml/dist/compose/resolve-block-seq.js"(exports2) {
    "use strict";
    var YAMLSeq = require_YAMLSeq();
    var resolveProps = require_resolve_props();
    var utilFlowIndentCheck = require_util_flow_indent_check();
    function resolveBlockSeq({ composeNode, composeEmptyNode }, ctx, bs, onError, tag) {
      const NodeClass = tag?.nodeClass ?? YAMLSeq.YAMLSeq;
      const seq = new NodeClass(ctx.schema);
      if (ctx.atRoot)
        ctx.atRoot = false;
      if (ctx.atKey)
        ctx.atKey = false;
      let offset = bs.offset;
      let commentEnd = null;
      for (const { start, value } of bs.items) {
        const props = resolveProps.resolveProps(start, {
          indicator: "seq-item-ind",
          next: value,
          offset,
          onError,
          parentIndent: bs.indent,
          startOnNewline: true
        });
        if (!props.found) {
          if (props.anchor || props.tag || value) {
            if (value && value.type === "block-seq")
              onError(props.end, "BAD_INDENT", "All sequence items must start at the same column");
            else
              onError(offset, "MISSING_CHAR", "Sequence item without - indicator");
          } else {
            commentEnd = props.end;
            if (props.comment)
              seq.comment = props.comment;
            continue;
          }
        }
        const node = value ? composeNode(ctx, value, props, onError) : composeEmptyNode(ctx, props.end, start, null, props, onError);
        if (ctx.schema.compat)
          utilFlowIndentCheck.flowIndentCheck(bs.indent, value, onError);
        offset = node.range[2];
        seq.items.push(node);
      }
      seq.range = [bs.offset, offset, commentEnd ?? offset];
      return seq;
    }
    exports2.resolveBlockSeq = resolveBlockSeq;
  }
});

// node_modules/yaml/dist/compose/resolve-end.js
var require_resolve_end = __commonJS({
  "node_modules/yaml/dist/compose/resolve-end.js"(exports2) {
    "use strict";
    function resolveEnd(end, offset, reqSpace, onError) {
      let comment = "";
      if (end) {
        let hasSpace = false;
        let sep = "";
        for (const token of end) {
          const { source, type } = token;
          switch (type) {
            case "space":
              hasSpace = true;
              break;
            case "comment": {
              if (reqSpace && !hasSpace)
                onError(token, "MISSING_CHAR", "Comments must be separated from other tokens by white space characters");
              const cb = source.substring(1) || " ";
              if (!comment)
                comment = cb;
              else
                comment += sep + cb;
              sep = "";
              break;
            }
            case "newline":
              if (comment)
                sep += source;
              hasSpace = true;
              break;
            default:
              onError(token, "UNEXPECTED_TOKEN", `Unexpected ${type} at node end`);
          }
          offset += source.length;
        }
      }
      return { comment, offset };
    }
    exports2.resolveEnd = resolveEnd;
  }
});

// node_modules/yaml/dist/compose/resolve-flow-collection.js
var require_resolve_flow_collection = __commonJS({
  "node_modules/yaml/dist/compose/resolve-flow-collection.js"(exports2) {
    "use strict";
    var identity = require_identity();
    var Pair = require_Pair();
    var YAMLMap = require_YAMLMap();
    var YAMLSeq = require_YAMLSeq();
    var resolveEnd = require_resolve_end();
    var resolveProps = require_resolve_props();
    var utilContainsNewline = require_util_contains_newline();
    var utilMapIncludes = require_util_map_includes();
    var blockMsg = "Block collections are not allowed within flow collections";
    var isBlock = (token) => token && (token.type === "block-map" || token.type === "block-seq");
    function resolveFlowCollection({ composeNode, composeEmptyNode }, ctx, fc, onError, tag) {
      const isMap = fc.start.source === "{";
      const fcName = isMap ? "flow map" : "flow sequence";
      const NodeClass = tag?.nodeClass ?? (isMap ? YAMLMap.YAMLMap : YAMLSeq.YAMLSeq);
      const coll = new NodeClass(ctx.schema);
      coll.flow = true;
      const atRoot = ctx.atRoot;
      if (atRoot)
        ctx.atRoot = false;
      if (ctx.atKey)
        ctx.atKey = false;
      let offset = fc.offset + fc.start.source.length;
      for (let i = 0; i < fc.items.length; ++i) {
        const collItem = fc.items[i];
        const { start, key: key2, sep, value } = collItem;
        const props = resolveProps.resolveProps(start, {
          flow: fcName,
          indicator: "explicit-key-ind",
          next: key2 ?? sep?.[0],
          offset,
          onError,
          parentIndent: fc.indent,
          startOnNewline: false
        });
        if (!props.found) {
          if (!props.anchor && !props.tag && !sep && !value) {
            if (i === 0 && props.comma)
              onError(props.comma, "UNEXPECTED_TOKEN", `Unexpected , in ${fcName}`);
            else if (i < fc.items.length - 1)
              onError(props.start, "UNEXPECTED_TOKEN", `Unexpected empty item in ${fcName}`);
            if (props.comment) {
              if (coll.comment)
                coll.comment += "\n" + props.comment;
              else
                coll.comment = props.comment;
            }
            offset = props.end;
            continue;
          }
          if (!isMap && ctx.options.strict && utilContainsNewline.containsNewline(key2))
            onError(
              key2,
              // checked by containsNewline()
              "MULTILINE_IMPLICIT_KEY",
              "Implicit keys of flow sequence pairs need to be on a single line"
            );
        }
        if (i === 0) {
          if (props.comma)
            onError(props.comma, "UNEXPECTED_TOKEN", `Unexpected , in ${fcName}`);
        } else {
          if (!props.comma)
            onError(props.start, "MISSING_CHAR", `Missing , between ${fcName} items`);
          if (props.comment) {
            let prevItemComment = "";
            loop: for (const st of start) {
              switch (st.type) {
                case "comma":
                case "space":
                  break;
                case "comment":
                  prevItemComment = st.source.substring(1);
                  break loop;
                default:
                  break loop;
              }
            }
            if (prevItemComment) {
              let prev = coll.items[coll.items.length - 1];
              if (identity.isPair(prev))
                prev = prev.value ?? prev.key;
              if (prev.comment)
                prev.comment += "\n" + prevItemComment;
              else
                prev.comment = prevItemComment;
              props.comment = props.comment.substring(prevItemComment.length + 1);
            }
          }
        }
        if (!isMap && !sep && !props.found) {
          const valueNode = value ? composeNode(ctx, value, props, onError) : composeEmptyNode(ctx, props.end, sep, null, props, onError);
          coll.items.push(valueNode);
          offset = valueNode.range[2];
          if (isBlock(value))
            onError(valueNode.range, "BLOCK_IN_FLOW", blockMsg);
        } else {
          ctx.atKey = true;
          const keyStart = props.end;
          const keyNode = key2 ? composeNode(ctx, key2, props, onError) : composeEmptyNode(ctx, keyStart, start, null, props, onError);
          if (isBlock(key2))
            onError(keyNode.range, "BLOCK_IN_FLOW", blockMsg);
          ctx.atKey = false;
          const valueProps = resolveProps.resolveProps(sep ?? [], {
            flow: fcName,
            indicator: "map-value-ind",
            next: value,
            offset: keyNode.range[2],
            onError,
            parentIndent: fc.indent,
            startOnNewline: false
          });
          if (valueProps.found) {
            if (!isMap && !props.found && ctx.options.strict) {
              if (sep)
                for (const st of sep) {
                  if (st === valueProps.found)
                    break;
                  if (st.type === "newline") {
                    onError(st, "MULTILINE_IMPLICIT_KEY", "Implicit keys of flow sequence pairs need to be on a single line");
                    break;
                  }
                }
              if (props.start < valueProps.found.offset - 1024)
                onError(valueProps.found, "KEY_OVER_1024_CHARS", "The : indicator must be at most 1024 chars after the start of an implicit flow sequence key");
            }
          } else if (value) {
            if ("source" in value && value.source && value.source[0] === ":")
              onError(value, "MISSING_CHAR", `Missing space after : in ${fcName}`);
            else
              onError(valueProps.start, "MISSING_CHAR", `Missing , or : between ${fcName} items`);
          }
          const valueNode = value ? composeNode(ctx, value, valueProps, onError) : valueProps.found ? composeEmptyNode(ctx, valueProps.end, sep, null, valueProps, onError) : null;
          if (valueNode) {
            if (isBlock(value))
              onError(valueNode.range, "BLOCK_IN_FLOW", blockMsg);
          } else if (valueProps.comment) {
            if (keyNode.comment)
              keyNode.comment += "\n" + valueProps.comment;
            else
              keyNode.comment = valueProps.comment;
          }
          const pair = new Pair.Pair(keyNode, valueNode);
          if (ctx.options.keepSourceTokens)
            pair.srcToken = collItem;
          if (isMap) {
            const map = coll;
            if (utilMapIncludes.mapIncludes(ctx, map.items, keyNode))
              onError(keyStart, "DUPLICATE_KEY", "Map keys must be unique");
            map.items.push(pair);
          } else {
            const map = new YAMLMap.YAMLMap(ctx.schema);
            map.flow = true;
            map.items.push(pair);
            const endRange = (valueNode ?? keyNode).range;
            map.range = [keyNode.range[0], endRange[1], endRange[2]];
            coll.items.push(map);
          }
          offset = valueNode ? valueNode.range[2] : valueProps.end;
        }
      }
      const expectedEnd = isMap ? "}" : "]";
      const [ce, ...ee] = fc.end;
      let cePos = offset;
      if (ce && ce.source === expectedEnd)
        cePos = ce.offset + ce.source.length;
      else {
        const name = fcName[0].toUpperCase() + fcName.substring(1);
        const msg = atRoot ? `${name} must end with a ${expectedEnd}` : `${name} in block collection must be sufficiently indented and end with a ${expectedEnd}`;
        onError(offset, atRoot ? "MISSING_CHAR" : "BAD_INDENT", msg);
        if (ce && ce.source.length !== 1)
          ee.unshift(ce);
      }
      if (ee.length > 0) {
        const end = resolveEnd.resolveEnd(ee, cePos, ctx.options.strict, onError);
        if (end.comment) {
          if (coll.comment)
            coll.comment += "\n" + end.comment;
          else
            coll.comment = end.comment;
        }
        coll.range = [fc.offset, cePos, end.offset];
      } else {
        coll.range = [fc.offset, cePos, cePos];
      }
      return coll;
    }
    exports2.resolveFlowCollection = resolveFlowCollection;
  }
});

// node_modules/yaml/dist/compose/compose-collection.js
var require_compose_collection = __commonJS({
  "node_modules/yaml/dist/compose/compose-collection.js"(exports2) {
    "use strict";
    var identity = require_identity();
    var Scalar = require_Scalar();
    var YAMLMap = require_YAMLMap();
    var YAMLSeq = require_YAMLSeq();
    var resolveBlockMap = require_resolve_block_map();
    var resolveBlockSeq = require_resolve_block_seq();
    var resolveFlowCollection = require_resolve_flow_collection();
    function resolveCollection(CN, ctx, token, onError, tagName, tag) {
      const coll = token.type === "block-map" ? resolveBlockMap.resolveBlockMap(CN, ctx, token, onError, tag) : token.type === "block-seq" ? resolveBlockSeq.resolveBlockSeq(CN, ctx, token, onError, tag) : resolveFlowCollection.resolveFlowCollection(CN, ctx, token, onError, tag);
      const Coll = coll.constructor;
      if (tagName === "!" || tagName === Coll.tagName) {
        coll.tag = Coll.tagName;
        return coll;
      }
      if (tagName)
        coll.tag = tagName;
      return coll;
    }
    function composeCollection(CN, ctx, token, props, onError) {
      const tagToken = props.tag;
      const tagName = !tagToken ? null : ctx.directives.tagName(tagToken.source, (msg) => onError(tagToken, "TAG_RESOLVE_FAILED", msg));
      if (token.type === "block-seq") {
        const { anchor, newlineAfterProp: nl } = props;
        const lastProp = anchor && tagToken ? anchor.offset > tagToken.offset ? anchor : tagToken : anchor ?? tagToken;
        if (lastProp && (!nl || nl.offset < lastProp.offset)) {
          const message = "Missing newline after block sequence props";
          onError(lastProp, "MISSING_CHAR", message);
        }
      }
      const expType = token.type === "block-map" ? "map" : token.type === "block-seq" ? "seq" : token.start.source === "{" ? "map" : "seq";
      if (!tagToken || !tagName || tagName === "!" || tagName === YAMLMap.YAMLMap.tagName && expType === "map" || tagName === YAMLSeq.YAMLSeq.tagName && expType === "seq") {
        return resolveCollection(CN, ctx, token, onError, tagName);
      }
      let tag = ctx.schema.tags.find((t) => t.tag === tagName && t.collection === expType);
      if (!tag) {
        const kt = ctx.schema.knownTags[tagName];
        if (kt && kt.collection === expType) {
          ctx.schema.tags.push(Object.assign({}, kt, { default: false }));
          tag = kt;
        } else {
          if (kt) {
            onError(tagToken, "BAD_COLLECTION_TYPE", `${kt.tag} used for ${expType} collection, but expects ${kt.collection ?? "scalar"}`, true);
          } else {
            onError(tagToken, "TAG_RESOLVE_FAILED", `Unresolved tag: ${tagName}`, true);
          }
          return resolveCollection(CN, ctx, token, onError, tagName);
        }
      }
      const coll = resolveCollection(CN, ctx, token, onError, tagName, tag);
      const res = tag.resolve?.(coll, (msg) => onError(tagToken, "TAG_RESOLVE_FAILED", msg), ctx.options) ?? coll;
      const node = identity.isNode(res) ? res : new Scalar.Scalar(res);
      node.range = coll.range;
      node.tag = tagName;
      if (tag?.format)
        node.format = tag.format;
      return node;
    }
    exports2.composeCollection = composeCollection;
  }
});

// node_modules/yaml/dist/compose/resolve-block-scalar.js
var require_resolve_block_scalar = __commonJS({
  "node_modules/yaml/dist/compose/resolve-block-scalar.js"(exports2) {
    "use strict";
    var Scalar = require_Scalar();
    function resolveBlockScalar(ctx, scalar, onError) {
      const start = scalar.offset;
      const header2 = parseBlockScalarHeader(scalar, ctx.options.strict, onError);
      if (!header2)
        return { value: "", type: null, comment: "", range: [start, start, start] };
      const type = header2.mode === ">" ? Scalar.Scalar.BLOCK_FOLDED : Scalar.Scalar.BLOCK_LITERAL;
      const lines = scalar.source ? splitLines(scalar.source) : [];
      let chompStart = lines.length;
      for (let i = lines.length - 1; i >= 0; --i) {
        const content = lines[i][1];
        if (content === "" || content === "\r")
          chompStart = i;
        else
          break;
      }
      if (chompStart === 0) {
        const value2 = header2.chomp === "+" && lines.length > 0 ? "\n".repeat(Math.max(1, lines.length - 1)) : "";
        let end2 = start + header2.length;
        if (scalar.source)
          end2 += scalar.source.length;
        return { value: value2, type, comment: header2.comment, range: [start, end2, end2] };
      }
      let trimIndent = scalar.indent + header2.indent;
      let offset = scalar.offset + header2.length;
      let contentStart = 0;
      for (let i = 0; i < chompStart; ++i) {
        const [indent, content] = lines[i];
        if (content === "" || content === "\r") {
          if (header2.indent === 0 && indent.length > trimIndent)
            trimIndent = indent.length;
        } else {
          if (indent.length < trimIndent) {
            const message = "Block scalars with more-indented leading empty lines must use an explicit indentation indicator";
            onError(offset + indent.length, "MISSING_CHAR", message);
          }
          if (header2.indent === 0)
            trimIndent = indent.length;
          contentStart = i;
          if (trimIndent === 0 && !ctx.atRoot) {
            const message = "Block scalar values in collections must be indented";
            onError(offset, "BAD_INDENT", message);
          }
          break;
        }
        offset += indent.length + content.length + 1;
      }
      for (let i = lines.length - 1; i >= chompStart; --i) {
        if (lines[i][0].length > trimIndent)
          chompStart = i + 1;
      }
      let value = "";
      let sep = "";
      let prevMoreIndented = false;
      for (let i = 0; i < contentStart; ++i)
        value += lines[i][0].slice(trimIndent) + "\n";
      for (let i = contentStart; i < chompStart; ++i) {
        let [indent, content] = lines[i];
        offset += indent.length + content.length + 1;
        const crlf = content[content.length - 1] === "\r";
        if (crlf)
          content = content.slice(0, -1);
        if (content && indent.length < trimIndent) {
          const src = header2.indent ? "explicit indentation indicator" : "first line";
          const message = `Block scalar lines must not be less indented than their ${src}`;
          onError(offset - content.length - (crlf ? 2 : 1), "BAD_INDENT", message);
          indent = "";
        }
        if (type === Scalar.Scalar.BLOCK_LITERAL) {
          value += sep + indent.slice(trimIndent) + content;
          sep = "\n";
        } else if (indent.length > trimIndent || content[0] === "	") {
          if (sep === " ")
            sep = "\n";
          else if (!prevMoreIndented && sep === "\n")
            sep = "\n\n";
          value += sep + indent.slice(trimIndent) + content;
          sep = "\n";
          prevMoreIndented = true;
        } else if (content === "") {
          if (sep === "\n")
            value += "\n";
          else
            sep = "\n";
        } else {
          value += sep + content;
          sep = " ";
          prevMoreIndented = false;
        }
      }
      switch (header2.chomp) {
        case "-":
          break;
        case "+":
          for (let i = chompStart; i < lines.length; ++i)
            value += "\n" + lines[i][0].slice(trimIndent);
          if (value[value.length - 1] !== "\n")
            value += "\n";
          break;
        default:
          value += "\n";
      }
      const end = start + header2.length + scalar.source.length;
      return { value, type, comment: header2.comment, range: [start, end, end] };
    }
    function parseBlockScalarHeader({ offset, props }, strict, onError) {
      if (props[0].type !== "block-scalar-header") {
        onError(props[0], "IMPOSSIBLE", "Block scalar header not found");
        return null;
      }
      const { source } = props[0];
      const mode = source[0];
      let indent = 0;
      let chomp = "";
      let error = -1;
      for (let i = 1; i < source.length; ++i) {
        const ch = source[i];
        if (!chomp && (ch === "-" || ch === "+"))
          chomp = ch;
        else {
          const n = Number(ch);
          if (!indent && n)
            indent = n;
          else if (error === -1)
            error = offset + i;
        }
      }
      if (error !== -1)
        onError(error, "UNEXPECTED_TOKEN", `Block scalar header includes extra characters: ${source}`);
      let hasSpace = false;
      let comment = "";
      let length = source.length;
      for (let i = 1; i < props.length; ++i) {
        const token = props[i];
        switch (token.type) {
          case "space":
            hasSpace = true;
          // fallthrough
          case "newline":
            length += token.source.length;
            break;
          case "comment":
            if (strict && !hasSpace) {
              const message = "Comments must be separated from other tokens by white space characters";
              onError(token, "MISSING_CHAR", message);
            }
            length += token.source.length;
            comment = token.source.substring(1);
            break;
          case "error":
            onError(token, "UNEXPECTED_TOKEN", token.message);
            length += token.source.length;
            break;
          /* istanbul ignore next should not happen */
          default: {
            const message = `Unexpected token in block scalar header: ${token.type}`;
            onError(token, "UNEXPECTED_TOKEN", message);
            const ts = token.source;
            if (ts && typeof ts === "string")
              length += ts.length;
          }
        }
      }
      return { mode, indent, chomp, comment, length };
    }
    function splitLines(source) {
      const split = source.split(/\n( *)/);
      const first = split[0];
      const m = first.match(/^( *)/);
      const line0 = m?.[1] ? [m[1], first.slice(m[1].length)] : ["", first];
      const lines = [line0];
      for (let i = 1; i < split.length; i += 2)
        lines.push([split[i], split[i + 1]]);
      return lines;
    }
    exports2.resolveBlockScalar = resolveBlockScalar;
  }
});

// node_modules/yaml/dist/compose/resolve-flow-scalar.js
var require_resolve_flow_scalar = __commonJS({
  "node_modules/yaml/dist/compose/resolve-flow-scalar.js"(exports2) {
    "use strict";
    var Scalar = require_Scalar();
    var resolveEnd = require_resolve_end();
    function resolveFlowScalar(scalar, strict, onError) {
      const { offset, type, source, end } = scalar;
      let _type;
      let value;
      const _onError = (rel, code, msg) => onError(offset + rel, code, msg);
      switch (type) {
        case "scalar":
          _type = Scalar.Scalar.PLAIN;
          value = plainValue(source, _onError);
          break;
        case "single-quoted-scalar":
          _type = Scalar.Scalar.QUOTE_SINGLE;
          value = singleQuotedValue(source, _onError);
          break;
        case "double-quoted-scalar":
          _type = Scalar.Scalar.QUOTE_DOUBLE;
          value = doubleQuotedValue(source, _onError);
          break;
        /* istanbul ignore next should not happen */
        default:
          onError(scalar, "UNEXPECTED_TOKEN", `Expected a flow scalar value, but found: ${type}`);
          return {
            value: "",
            type: null,
            comment: "",
            range: [offset, offset + source.length, offset + source.length]
          };
      }
      const valueEnd = offset + source.length;
      const re = resolveEnd.resolveEnd(end, valueEnd, strict, onError);
      return {
        value,
        type: _type,
        comment: re.comment,
        range: [offset, valueEnd, re.offset]
      };
    }
    function plainValue(source, onError) {
      let badChar = "";
      switch (source[0]) {
        /* istanbul ignore next should not happen */
        case "	":
          badChar = "a tab character";
          break;
        case ",":
          badChar = "flow indicator character ,";
          break;
        case "%":
          badChar = "directive indicator character %";
          break;
        case "|":
        case ">": {
          badChar = `block scalar indicator ${source[0]}`;
          break;
        }
        case "@":
        case "`": {
          badChar = `reserved character ${source[0]}`;
          break;
        }
      }
      if (badChar)
        onError(0, "BAD_SCALAR_START", `Plain value cannot start with ${badChar}`);
      return foldLines(source);
    }
    function singleQuotedValue(source, onError) {
      if (source[source.length - 1] !== "'" || source.length === 1)
        onError(source.length, "MISSING_CHAR", "Missing closing 'quote");
      return foldLines(source.slice(1, -1)).replace(/''/g, "'");
    }
    function foldLines(source) {
      let first, line;
      try {
        first = new RegExp("(.*?)(?<![ 	])[ 	]*\r?\n", "sy");
        line = new RegExp("[ 	]*(.*?)(?:(?<![ 	])[ 	]*)?\r?\n", "sy");
      } catch {
        first = /(.*?)[ \t]*\r?\n/sy;
        line = /[ \t]*(.*?)[ \t]*\r?\n/sy;
      }
      let match = first.exec(source);
      if (!match)
        return source;
      let res = match[1];
      let sep = " ";
      let pos = first.lastIndex;
      line.lastIndex = pos;
      while (match = line.exec(source)) {
        if (match[1] === "") {
          if (sep === "\n")
            res += sep;
          else
            sep = "\n";
        } else {
          res += sep + match[1];
          sep = " ";
        }
        pos = line.lastIndex;
      }
      const last = /[ \t]*(.*)/sy;
      last.lastIndex = pos;
      match = last.exec(source);
      return res + sep + (match?.[1] ?? "");
    }
    function doubleQuotedValue(source, onError) {
      let res = "";
      for (let i = 1; i < source.length - 1; ++i) {
        const ch = source[i];
        if (ch === "\r" && source[i + 1] === "\n")
          continue;
        if (ch === "\n") {
          const { fold, offset } = foldNewline(source, i);
          res += fold;
          i = offset;
        } else if (ch === "\\") {
          let next2 = source[++i];
          const cc = escapeCodes[next2];
          if (cc)
            res += cc;
          else if (next2 === "\n") {
            next2 = source[i + 1];
            while (next2 === " " || next2 === "	")
              next2 = source[++i + 1];
          } else if (next2 === "\r" && source[i + 1] === "\n") {
            next2 = source[++i + 1];
            while (next2 === " " || next2 === "	")
              next2 = source[++i + 1];
          } else if (next2 === "x" || next2 === "u" || next2 === "U") {
            const length = { x: 2, u: 4, U: 8 }[next2];
            res += parseCharCode(source, i + 1, length, onError);
            i += length;
          } else {
            const raw = source.substr(i - 1, 2);
            onError(i - 1, "BAD_DQ_ESCAPE", `Invalid escape sequence ${raw}`);
            res += raw;
          }
        } else if (ch === " " || ch === "	") {
          const wsStart = i;
          let next2 = source[i + 1];
          while (next2 === " " || next2 === "	")
            next2 = source[++i + 1];
          if (next2 !== "\n" && !(next2 === "\r" && source[i + 2] === "\n"))
            res += i > wsStart ? source.slice(wsStart, i + 1) : ch;
        } else {
          res += ch;
        }
      }
      if (source[source.length - 1] !== '"' || source.length === 1)
        onError(source.length, "MISSING_CHAR", 'Missing closing "quote');
      return res;
    }
    function foldNewline(source, offset) {
      let fold = "";
      let ch = source[offset + 1];
      while (ch === " " || ch === "	" || ch === "\n" || ch === "\r") {
        if (ch === "\r" && source[offset + 2] !== "\n")
          break;
        if (ch === "\n")
          fold += "\n";
        offset += 1;
        ch = source[offset + 1];
      }
      if (!fold)
        fold = " ";
      return { fold, offset };
    }
    var escapeCodes = {
      "0": "\0",
      // null character
      a: "\x07",
      // bell character
      b: "\b",
      // backspace
      e: "\x1B",
      // escape character
      f: "\f",
      // form feed
      n: "\n",
      // line feed
      r: "\r",
      // carriage return
      t: "	",
      // horizontal tab
      v: "\v",
      // vertical tab
      N: "\x85",
      // Unicode next line
      _: "\xA0",
      // Unicode non-breaking space
      L: "\u2028",
      // Unicode line separator
      P: "\u2029",
      // Unicode paragraph separator
      " ": " ",
      '"': '"',
      "/": "/",
      "\\": "\\",
      "	": "	"
    };
    function parseCharCode(source, offset, length, onError) {
      const cc = source.substr(offset, length);
      const ok = cc.length === length && /^[0-9a-fA-F]+$/.test(cc);
      const code = ok ? parseInt(cc, 16) : NaN;
      if (isNaN(code)) {
        const raw = source.substr(offset - 2, length + 2);
        onError(offset - 2, "BAD_DQ_ESCAPE", `Invalid escape sequence ${raw}`);
        return raw;
      }
      return String.fromCodePoint(code);
    }
    exports2.resolveFlowScalar = resolveFlowScalar;
  }
});

// node_modules/yaml/dist/compose/compose-scalar.js
var require_compose_scalar = __commonJS({
  "node_modules/yaml/dist/compose/compose-scalar.js"(exports2) {
    "use strict";
    var identity = require_identity();
    var Scalar = require_Scalar();
    var resolveBlockScalar = require_resolve_block_scalar();
    var resolveFlowScalar = require_resolve_flow_scalar();
    function composeScalar(ctx, token, tagToken, onError) {
      const { value, type, comment, range } = token.type === "block-scalar" ? resolveBlockScalar.resolveBlockScalar(ctx, token, onError) : resolveFlowScalar.resolveFlowScalar(token, ctx.options.strict, onError);
      const tagName = tagToken ? ctx.directives.tagName(tagToken.source, (msg) => onError(tagToken, "TAG_RESOLVE_FAILED", msg)) : null;
      let tag;
      if (ctx.options.stringKeys && ctx.atKey) {
        tag = ctx.schema[identity.SCALAR];
      } else if (tagName)
        tag = findScalarTagByName(ctx.schema, value, tagName, tagToken, onError);
      else if (token.type === "scalar")
        tag = findScalarTagByTest(ctx, value, token, onError);
      else
        tag = ctx.schema[identity.SCALAR];
      let scalar;
      try {
        const res = tag.resolve(value, (msg) => onError(tagToken ?? token, "TAG_RESOLVE_FAILED", msg), ctx.options);
        scalar = identity.isScalar(res) ? res : new Scalar.Scalar(res);
      } catch (error) {
        const msg = error instanceof Error ? error.message : String(error);
        onError(tagToken ?? token, "TAG_RESOLVE_FAILED", msg);
        scalar = new Scalar.Scalar(value);
      }
      scalar.range = range;
      scalar.source = value;
      if (type)
        scalar.type = type;
      if (tagName)
        scalar.tag = tagName;
      if (tag.format)
        scalar.format = tag.format;
      if (comment)
        scalar.comment = comment;
      return scalar;
    }
    function findScalarTagByName(schema, value, tagName, tagToken, onError) {
      if (tagName === "!")
        return schema[identity.SCALAR];
      const matchWithTest = [];
      for (const tag of schema.tags) {
        if (!tag.collection && tag.tag === tagName) {
          if (tag.default && tag.test)
            matchWithTest.push(tag);
          else
            return tag;
        }
      }
      for (const tag of matchWithTest)
        if (tag.test?.test(value))
          return tag;
      const kt = schema.knownTags[tagName];
      if (kt && !kt.collection) {
        schema.tags.push(Object.assign({}, kt, { default: false, test: void 0 }));
        return kt;
      }
      onError(tagToken, "TAG_RESOLVE_FAILED", `Unresolved tag: ${tagName}`, tagName !== "tag:yaml.org,2002:str");
      return schema[identity.SCALAR];
    }
    function findScalarTagByTest({ atKey, directives, schema }, value, token, onError) {
      const tag = schema.tags.find((tag2) => (tag2.default === true || atKey && tag2.default === "key") && tag2.test?.test(value)) || schema[identity.SCALAR];
      if (schema.compat) {
        const compat = schema.compat.find((tag2) => tag2.default && tag2.test?.test(value)) ?? schema[identity.SCALAR];
        if (tag.tag !== compat.tag) {
          const ts = directives.tagString(tag.tag);
          const cs = directives.tagString(compat.tag);
          const msg = `Value may be parsed as either ${ts} or ${cs}`;
          onError(token, "TAG_RESOLVE_FAILED", msg, true);
        }
      }
      return tag;
    }
    exports2.composeScalar = composeScalar;
  }
});

// node_modules/yaml/dist/compose/util-empty-scalar-position.js
var require_util_empty_scalar_position = __commonJS({
  "node_modules/yaml/dist/compose/util-empty-scalar-position.js"(exports2) {
    "use strict";
    function emptyScalarPosition(offset, before, pos) {
      if (before) {
        pos ?? (pos = before.length);
        for (let i = pos - 1; i >= 0; --i) {
          let st = before[i];
          switch (st.type) {
            case "space":
            case "comment":
            case "newline":
              offset -= st.source.length;
              continue;
          }
          st = before[++i];
          while (st?.type === "space") {
            offset += st.source.length;
            st = before[++i];
          }
          break;
        }
      }
      return offset;
    }
    exports2.emptyScalarPosition = emptyScalarPosition;
  }
});

// node_modules/yaml/dist/compose/compose-node.js
var require_compose_node = __commonJS({
  "node_modules/yaml/dist/compose/compose-node.js"(exports2) {
    "use strict";
    var Alias = require_Alias();
    var identity = require_identity();
    var composeCollection = require_compose_collection();
    var composeScalar = require_compose_scalar();
    var resolveEnd = require_resolve_end();
    var utilEmptyScalarPosition = require_util_empty_scalar_position();
    var CN = { composeNode, composeEmptyNode };
    function composeNode(ctx, token, props, onError) {
      const atKey = ctx.atKey;
      const { spaceBefore, comment, anchor, tag } = props;
      let node;
      let isSrcToken = true;
      switch (token.type) {
        case "alias":
          node = composeAlias(ctx, token, onError);
          if (anchor || tag)
            onError(token, "ALIAS_PROPS", "An alias node must not specify any properties");
          break;
        case "scalar":
        case "single-quoted-scalar":
        case "double-quoted-scalar":
        case "block-scalar":
          node = composeScalar.composeScalar(ctx, token, tag, onError);
          if (anchor)
            node.anchor = anchor.source.substring(1);
          break;
        case "block-map":
        case "block-seq":
        case "flow-collection":
          node = composeCollection.composeCollection(CN, ctx, token, props, onError);
          if (anchor)
            node.anchor = anchor.source.substring(1);
          break;
        default: {
          const message = token.type === "error" ? token.message : `Unsupported token (type: ${token.type})`;
          onError(token, "UNEXPECTED_TOKEN", message);
          node = composeEmptyNode(ctx, token.offset, void 0, null, props, onError);
          isSrcToken = false;
        }
      }
      if (anchor && node.anchor === "")
        onError(anchor, "BAD_ALIAS", "Anchor cannot be an empty string");
      if (atKey && ctx.options.stringKeys && (!identity.isScalar(node) || typeof node.value !== "string" || node.tag && node.tag !== "tag:yaml.org,2002:str")) {
        const msg = "With stringKeys, all keys must be strings";
        onError(tag ?? token, "NON_STRING_KEY", msg);
      }
      if (spaceBefore)
        node.spaceBefore = true;
      if (comment) {
        if (token.type === "scalar" && token.source === "")
          node.comment = comment;
        else
          node.commentBefore = comment;
      }
      if (ctx.options.keepSourceTokens && isSrcToken)
        node.srcToken = token;
      return node;
    }
    function composeEmptyNode(ctx, offset, before, pos, { spaceBefore, comment, anchor, tag, end }, onError) {
      const token = {
        type: "scalar",
        offset: utilEmptyScalarPosition.emptyScalarPosition(offset, before, pos),
        indent: -1,
        source: ""
      };
      const node = composeScalar.composeScalar(ctx, token, tag, onError);
      if (anchor) {
        node.anchor = anchor.source.substring(1);
        if (node.anchor === "")
          onError(anchor, "BAD_ALIAS", "Anchor cannot be an empty string");
      }
      if (spaceBefore)
        node.spaceBefore = true;
      if (comment) {
        node.comment = comment;
        node.range[2] = end;
      }
      return node;
    }
    function composeAlias({ options }, { offset, source, end }, onError) {
      const alias = new Alias.Alias(source.substring(1));
      if (alias.source === "")
        onError(offset, "BAD_ALIAS", "Alias cannot be an empty string");
      if (alias.source.endsWith(":"))
        onError(offset + source.length - 1, "BAD_ALIAS", "Alias ending in : is ambiguous", true);
      const valueEnd = offset + source.length;
      const re = resolveEnd.resolveEnd(end, valueEnd, options.strict, onError);
      alias.range = [offset, valueEnd, re.offset];
      if (re.comment)
        alias.comment = re.comment;
      return alias;
    }
    exports2.composeEmptyNode = composeEmptyNode;
    exports2.composeNode = composeNode;
  }
});

// node_modules/yaml/dist/compose/compose-doc.js
var require_compose_doc = __commonJS({
  "node_modules/yaml/dist/compose/compose-doc.js"(exports2) {
    "use strict";
    var Document = require_Document();
    var composeNode = require_compose_node();
    var resolveEnd = require_resolve_end();
    var resolveProps = require_resolve_props();
    function composeDoc(options, directives, { offset, start, value, end }, onError) {
      const opts = Object.assign({ _directives: directives }, options);
      const doc = new Document.Document(void 0, opts);
      const ctx = {
        atKey: false,
        atRoot: true,
        directives: doc.directives,
        options: doc.options,
        schema: doc.schema
      };
      const props = resolveProps.resolveProps(start, {
        indicator: "doc-start",
        next: value ?? end?.[0],
        offset,
        onError,
        parentIndent: 0,
        startOnNewline: true
      });
      if (props.found) {
        doc.directives.docStart = true;
        if (value && (value.type === "block-map" || value.type === "block-seq") && !props.hasNewline)
          onError(props.end, "MISSING_CHAR", "Block collection cannot start on same line with directives-end marker");
      }
      doc.contents = value ? composeNode.composeNode(ctx, value, props, onError) : composeNode.composeEmptyNode(ctx, props.end, start, null, props, onError);
      const contentEnd = doc.contents.range[2];
      const re = resolveEnd.resolveEnd(end, contentEnd, false, onError);
      if (re.comment)
        doc.comment = re.comment;
      doc.range = [offset, contentEnd, re.offset];
      return doc;
    }
    exports2.composeDoc = composeDoc;
  }
});

// node_modules/yaml/dist/compose/composer.js
var require_composer = __commonJS({
  "node_modules/yaml/dist/compose/composer.js"(exports2) {
    "use strict";
    var node_process = require("process");
    var directives = require_directives();
    var Document = require_Document();
    var errors = require_errors();
    var identity = require_identity();
    var composeDoc = require_compose_doc();
    var resolveEnd = require_resolve_end();
    function getErrorPos(src) {
      if (typeof src === "number")
        return [src, src + 1];
      if (Array.isArray(src))
        return src.length === 2 ? src : [src[0], src[1]];
      const { offset, source } = src;
      return [offset, offset + (typeof source === "string" ? source.length : 1)];
    }
    function parsePrelude(prelude) {
      let comment = "";
      let atComment = false;
      let afterEmptyLine = false;
      for (let i = 0; i < prelude.length; ++i) {
        const source = prelude[i];
        switch (source[0]) {
          case "#":
            comment += (comment === "" ? "" : afterEmptyLine ? "\n\n" : "\n") + (source.substring(1) || " ");
            atComment = true;
            afterEmptyLine = false;
            break;
          case "%":
            if (prelude[i + 1]?.[0] !== "#")
              i += 1;
            atComment = false;
            break;
          default:
            if (!atComment)
              afterEmptyLine = true;
            atComment = false;
        }
      }
      return { comment, afterEmptyLine };
    }
    var Composer = class {
      constructor(options = {}) {
        this.doc = null;
        this.atDirectives = false;
        this.prelude = [];
        this.errors = [];
        this.warnings = [];
        this.onError = (source, code, message, warning) => {
          const pos = getErrorPos(source);
          if (warning)
            this.warnings.push(new errors.YAMLWarning(pos, code, message));
          else
            this.errors.push(new errors.YAMLParseError(pos, code, message));
        };
        this.directives = new directives.Directives({ version: options.version || "1.2" });
        this.options = options;
      }
      decorate(doc, afterDoc) {
        const { comment, afterEmptyLine } = parsePrelude(this.prelude);
        if (comment) {
          const dc = doc.contents;
          if (afterDoc) {
            doc.comment = doc.comment ? `${doc.comment}
${comment}` : comment;
          } else if (afterEmptyLine || doc.directives.docStart || !dc) {
            doc.commentBefore = comment;
          } else if (identity.isCollection(dc) && !dc.flow && dc.items.length > 0) {
            let it = dc.items[0];
            if (identity.isPair(it))
              it = it.key;
            const cb = it.commentBefore;
            it.commentBefore = cb ? `${comment}
${cb}` : comment;
          } else {
            const cb = dc.commentBefore;
            dc.commentBefore = cb ? `${comment}
${cb}` : comment;
          }
        }
        if (afterDoc) {
          Array.prototype.push.apply(doc.errors, this.errors);
          Array.prototype.push.apply(doc.warnings, this.warnings);
        } else {
          doc.errors = this.errors;
          doc.warnings = this.warnings;
        }
        this.prelude = [];
        this.errors = [];
        this.warnings = [];
      }
      /**
       * Current stream status information.
       *
       * Mostly useful at the end of input for an empty stream.
       */
      streamInfo() {
        return {
          comment: parsePrelude(this.prelude).comment,
          directives: this.directives,
          errors: this.errors,
          warnings: this.warnings
        };
      }
      /**
       * Compose tokens into documents.
       *
       * @param forceDoc - If the stream contains no document, still emit a final document including any comments and directives that would be applied to a subsequent document.
       * @param endOffset - Should be set if `forceDoc` is also set, to set the document range end and to indicate errors correctly.
       */
      *compose(tokens, forceDoc = false, endOffset = -1) {
        for (const token of tokens)
          yield* this.next(token);
        yield* this.end(forceDoc, endOffset);
      }
      /** Advance the composer by one CST token. */
      *next(token) {
        if (node_process.env.LOG_STREAM)
          console.dir(token, { depth: null });
        switch (token.type) {
          case "directive":
            this.directives.add(token.source, (offset, message, warning) => {
              const pos = getErrorPos(token);
              pos[0] += offset;
              this.onError(pos, "BAD_DIRECTIVE", message, warning);
            });
            this.prelude.push(token.source);
            this.atDirectives = true;
            break;
          case "document": {
            const doc = composeDoc.composeDoc(this.options, this.directives, token, this.onError);
            if (this.atDirectives && !doc.directives.docStart)
              this.onError(token, "MISSING_CHAR", "Missing directives-end/doc-start indicator line");
            this.decorate(doc, false);
            if (this.doc)
              yield this.doc;
            this.doc = doc;
            this.atDirectives = false;
            break;
          }
          case "byte-order-mark":
          case "space":
            break;
          case "comment":
          case "newline":
            this.prelude.push(token.source);
            break;
          case "error": {
            const msg = token.source ? `${token.message}: ${JSON.stringify(token.source)}` : token.message;
            const error = new errors.YAMLParseError(getErrorPos(token), "UNEXPECTED_TOKEN", msg);
            if (this.atDirectives || !this.doc)
              this.errors.push(error);
            else
              this.doc.errors.push(error);
            break;
          }
          case "doc-end": {
            if (!this.doc) {
              const msg = "Unexpected doc-end without preceding document";
              this.errors.push(new errors.YAMLParseError(getErrorPos(token), "UNEXPECTED_TOKEN", msg));
              break;
            }
            this.doc.directives.docEnd = true;
            const end = resolveEnd.resolveEnd(token.end, token.offset + token.source.length, this.doc.options.strict, this.onError);
            this.decorate(this.doc, true);
            if (end.comment) {
              const dc = this.doc.comment;
              this.doc.comment = dc ? `${dc}
${end.comment}` : end.comment;
            }
            this.doc.range[2] = end.offset;
            break;
          }
          default:
            this.errors.push(new errors.YAMLParseError(getErrorPos(token), "UNEXPECTED_TOKEN", `Unsupported token ${token.type}`));
        }
      }
      /**
       * Call at end of input to yield any remaining document.
       *
       * @param forceDoc - If the stream contains no document, still emit a final document including any comments and directives that would be applied to a subsequent document.
       * @param endOffset - Should be set if `forceDoc` is also set, to set the document range end and to indicate errors correctly.
       */
      *end(forceDoc = false, endOffset = -1) {
        if (this.doc) {
          this.decorate(this.doc, true);
          yield this.doc;
          this.doc = null;
        } else if (forceDoc) {
          const opts = Object.assign({ _directives: this.directives }, this.options);
          const doc = new Document.Document(void 0, opts);
          if (this.atDirectives)
            this.onError(endOffset, "MISSING_CHAR", "Missing directives-end indicator line");
          doc.range = [0, endOffset, endOffset];
          this.decorate(doc, false);
          yield doc;
        }
      }
    };
    exports2.Composer = Composer;
  }
});

// node_modules/yaml/dist/parse/cst-scalar.js
var require_cst_scalar = __commonJS({
  "node_modules/yaml/dist/parse/cst-scalar.js"(exports2) {
    "use strict";
    var resolveBlockScalar = require_resolve_block_scalar();
    var resolveFlowScalar = require_resolve_flow_scalar();
    var errors = require_errors();
    var stringifyString = require_stringifyString();
    function resolveAsScalar(token, strict = true, onError) {
      if (token) {
        const _onError = (pos, code, message) => {
          const offset = typeof pos === "number" ? pos : Array.isArray(pos) ? pos[0] : pos.offset;
          if (onError)
            onError(offset, code, message);
          else
            throw new errors.YAMLParseError([offset, offset + 1], code, message);
        };
        switch (token.type) {
          case "scalar":
          case "single-quoted-scalar":
          case "double-quoted-scalar":
            return resolveFlowScalar.resolveFlowScalar(token, strict, _onError);
          case "block-scalar":
            return resolveBlockScalar.resolveBlockScalar({ options: { strict } }, token, _onError);
        }
      }
      return null;
    }
    function createScalarToken(value, context) {
      const { implicitKey = false, indent, inFlow = false, offset = -1, type = "PLAIN" } = context;
      const source = stringifyString.stringifyString({ type, value }, {
        implicitKey,
        indent: indent > 0 ? " ".repeat(indent) : "",
        inFlow,
        options: { blockQuote: true, lineWidth: -1 }
      });
      const end = context.end ?? [
        { type: "newline", offset: -1, indent, source: "\n" }
      ];
      switch (source[0]) {
        case "|":
        case ">": {
          const he = source.indexOf("\n");
          const head2 = source.substring(0, he);
          const body = source.substring(he + 1) + "\n";
          const props = [
            { type: "block-scalar-header", offset, indent, source: head2 }
          ];
          if (!addEndtoBlockProps(props, end))
            props.push({ type: "newline", offset: -1, indent, source: "\n" });
          return { type: "block-scalar", offset, indent, props, source: body };
        }
        case '"':
          return { type: "double-quoted-scalar", offset, indent, source, end };
        case "'":
          return { type: "single-quoted-scalar", offset, indent, source, end };
        default:
          return { type: "scalar", offset, indent, source, end };
      }
    }
    function setScalarValue(token, value, context = {}) {
      let { afterKey = false, implicitKey = false, inFlow = false, type } = context;
      let indent = "indent" in token ? token.indent : null;
      if (afterKey && typeof indent === "number")
        indent += 2;
      if (!type)
        switch (token.type) {
          case "single-quoted-scalar":
            type = "QUOTE_SINGLE";
            break;
          case "double-quoted-scalar":
            type = "QUOTE_DOUBLE";
            break;
          case "block-scalar": {
            const header2 = token.props[0];
            if (header2.type !== "block-scalar-header")
              throw new Error("Invalid block scalar header");
            type = header2.source[0] === ">" ? "BLOCK_FOLDED" : "BLOCK_LITERAL";
            break;
          }
          default:
            type = "PLAIN";
        }
      const source = stringifyString.stringifyString({ type, value }, {
        implicitKey: implicitKey || indent === null,
        indent: indent !== null && indent > 0 ? " ".repeat(indent) : "",
        inFlow,
        options: { blockQuote: true, lineWidth: -1 }
      });
      switch (source[0]) {
        case "|":
        case ">":
          setBlockScalarValue(token, source);
          break;
        case '"':
          setFlowScalarValue(token, source, "double-quoted-scalar");
          break;
        case "'":
          setFlowScalarValue(token, source, "single-quoted-scalar");
          break;
        default:
          setFlowScalarValue(token, source, "scalar");
      }
    }
    function setBlockScalarValue(token, source) {
      const he = source.indexOf("\n");
      const head2 = source.substring(0, he);
      const body = source.substring(he + 1) + "\n";
      if (token.type === "block-scalar") {
        const header2 = token.props[0];
        if (header2.type !== "block-scalar-header")
          throw new Error("Invalid block scalar header");
        header2.source = head2;
        token.source = body;
      } else {
        const { offset } = token;
        const indent = "indent" in token ? token.indent : -1;
        const props = [
          { type: "block-scalar-header", offset, indent, source: head2 }
        ];
        if (!addEndtoBlockProps(props, "end" in token ? token.end : void 0))
          props.push({ type: "newline", offset: -1, indent, source: "\n" });
        for (const key2 of Object.keys(token))
          if (key2 !== "type" && key2 !== "offset")
            delete token[key2];
        Object.assign(token, { type: "block-scalar", indent, props, source: body });
      }
    }
    function addEndtoBlockProps(props, end) {
      if (end)
        for (const st of end)
          switch (st.type) {
            case "space":
            case "comment":
              props.push(st);
              break;
            case "newline":
              props.push(st);
              return true;
          }
      return false;
    }
    function setFlowScalarValue(token, source, type) {
      switch (token.type) {
        case "scalar":
        case "double-quoted-scalar":
        case "single-quoted-scalar":
          token.type = type;
          token.source = source;
          break;
        case "block-scalar": {
          const end = token.props.slice(1);
          let oa = source.length;
          if (token.props[0].type === "block-scalar-header")
            oa -= token.props[0].source.length;
          for (const tok of end)
            tok.offset += oa;
          delete token.props;
          Object.assign(token, { type, source, end });
          break;
        }
        case "block-map":
        case "block-seq": {
          const offset = token.offset + source.length;
          const nl = { type: "newline", offset, indent: token.indent, source: "\n" };
          delete token.items;
          Object.assign(token, { type, source, end: [nl] });
          break;
        }
        default: {
          const indent = "indent" in token ? token.indent : -1;
          const end = "end" in token && Array.isArray(token.end) ? token.end.filter((st) => st.type === "space" || st.type === "comment" || st.type === "newline") : [];
          for (const key2 of Object.keys(token))
            if (key2 !== "type" && key2 !== "offset")
              delete token[key2];
          Object.assign(token, { type, indent, source, end });
        }
      }
    }
    exports2.createScalarToken = createScalarToken;
    exports2.resolveAsScalar = resolveAsScalar;
    exports2.setScalarValue = setScalarValue;
  }
});

// node_modules/yaml/dist/parse/cst-stringify.js
var require_cst_stringify = __commonJS({
  "node_modules/yaml/dist/parse/cst-stringify.js"(exports2) {
    "use strict";
    var stringify = (cst) => "type" in cst ? stringifyToken(cst) : stringifyItem(cst);
    function stringifyToken(token) {
      switch (token.type) {
        case "block-scalar": {
          let res = "";
          for (const tok of token.props)
            res += stringifyToken(tok);
          return res + token.source;
        }
        case "block-map":
        case "block-seq": {
          let res = "";
          for (const item of token.items)
            res += stringifyItem(item);
          return res;
        }
        case "flow-collection": {
          let res = token.start.source;
          for (const item of token.items)
            res += stringifyItem(item);
          for (const st of token.end)
            res += st.source;
          return res;
        }
        case "document": {
          let res = stringifyItem(token);
          if (token.end)
            for (const st of token.end)
              res += st.source;
          return res;
        }
        default: {
          let res = token.source;
          if ("end" in token && token.end)
            for (const st of token.end)
              res += st.source;
          return res;
        }
      }
    }
    function stringifyItem({ start, key: key2, sep, value }) {
      let res = "";
      for (const st of start)
        res += st.source;
      if (key2)
        res += stringifyToken(key2);
      if (sep)
        for (const st of sep)
          res += st.source;
      if (value)
        res += stringifyToken(value);
      return res;
    }
    exports2.stringify = stringify;
  }
});

// node_modules/yaml/dist/parse/cst-visit.js
var require_cst_visit = __commonJS({
  "node_modules/yaml/dist/parse/cst-visit.js"(exports2) {
    "use strict";
    var BREAK = Symbol("break visit");
    var SKIP = Symbol("skip children");
    var REMOVE = Symbol("remove item");
    function visit(cst, visitor) {
      if ("type" in cst && cst.type === "document")
        cst = { start: cst.start, value: cst.value };
      _visit(Object.freeze([]), cst, visitor);
    }
    visit.BREAK = BREAK;
    visit.SKIP = SKIP;
    visit.REMOVE = REMOVE;
    visit.itemAtPath = (cst, path) => {
      let item = cst;
      for (const [field, index2] of path) {
        const tok = item?.[field];
        if (tok && "items" in tok) {
          item = tok.items[index2];
        } else
          return void 0;
      }
      return item;
    };
    visit.parentCollection = (cst, path) => {
      const parent = visit.itemAtPath(cst, path.slice(0, -1));
      const field = path[path.length - 1][0];
      const coll = parent?.[field];
      if (coll && "items" in coll)
        return coll;
      throw new Error("Parent collection not found");
    };
    function _visit(path, item, visitor) {
      let ctrl = visitor(item, path);
      if (typeof ctrl === "symbol")
        return ctrl;
      for (const field of ["key", "value"]) {
        const token = item[field];
        if (token && "items" in token) {
          for (let i = 0; i < token.items.length; ++i) {
            const ci = _visit(Object.freeze(path.concat([[field, i]])), token.items[i], visitor);
            if (typeof ci === "number")
              i = ci - 1;
            else if (ci === BREAK)
              return BREAK;
            else if (ci === REMOVE) {
              token.items.splice(i, 1);
              i -= 1;
            }
          }
          if (typeof ctrl === "function" && field === "key")
            ctrl = ctrl(item, path);
        }
      }
      return typeof ctrl === "function" ? ctrl(item, path) : ctrl;
    }
    exports2.visit = visit;
  }
});

// node_modules/yaml/dist/parse/cst.js
var require_cst = __commonJS({
  "node_modules/yaml/dist/parse/cst.js"(exports2) {
    "use strict";
    var cstScalar = require_cst_scalar();
    var cstStringify = require_cst_stringify();
    var cstVisit = require_cst_visit();
    var BOM = "\uFEFF";
    var DOCUMENT = "";
    var FLOW_END = "";
    var SCALAR = "";
    var isCollection = (token) => !!token && "items" in token;
    var isScalar = (token) => !!token && (token.type === "scalar" || token.type === "single-quoted-scalar" || token.type === "double-quoted-scalar" || token.type === "block-scalar");
    function prettyToken(token) {
      switch (token) {
        case BOM:
          return "<BOM>";
        case DOCUMENT:
          return "<DOC>";
        case FLOW_END:
          return "<FLOW_END>";
        case SCALAR:
          return "<SCALAR>";
        default:
          return JSON.stringify(token);
      }
    }
    function tokenType(source) {
      switch (source) {
        case BOM:
          return "byte-order-mark";
        case DOCUMENT:
          return "doc-mode";
        case FLOW_END:
          return "flow-error-end";
        case SCALAR:
          return "scalar";
        case "---":
          return "doc-start";
        case "...":
          return "doc-end";
        case "":
        case "\n":
        case "\r\n":
          return "newline";
        case "-":
          return "seq-item-ind";
        case "?":
          return "explicit-key-ind";
        case ":":
          return "map-value-ind";
        case "{":
          return "flow-map-start";
        case "}":
          return "flow-map-end";
        case "[":
          return "flow-seq-start";
        case "]":
          return "flow-seq-end";
        case ",":
          return "comma";
      }
      switch (source[0]) {
        case " ":
        case "	":
          return "space";
        case "#":
          return "comment";
        case "%":
          return "directive-line";
        case "*":
          return "alias";
        case "&":
          return "anchor";
        case "!":
          return "tag";
        case "'":
          return "single-quoted-scalar";
        case '"':
          return "double-quoted-scalar";
        case "|":
        case ">":
          return "block-scalar-header";
      }
      return null;
    }
    exports2.createScalarToken = cstScalar.createScalarToken;
    exports2.resolveAsScalar = cstScalar.resolveAsScalar;
    exports2.setScalarValue = cstScalar.setScalarValue;
    exports2.stringify = cstStringify.stringify;
    exports2.visit = cstVisit.visit;
    exports2.BOM = BOM;
    exports2.DOCUMENT = DOCUMENT;
    exports2.FLOW_END = FLOW_END;
    exports2.SCALAR = SCALAR;
    exports2.isCollection = isCollection;
    exports2.isScalar = isScalar;
    exports2.prettyToken = prettyToken;
    exports2.tokenType = tokenType;
  }
});

// node_modules/yaml/dist/parse/lexer.js
var require_lexer = __commonJS({
  "node_modules/yaml/dist/parse/lexer.js"(exports2) {
    "use strict";
    var cst = require_cst();
    function isEmpty(ch) {
      switch (ch) {
        case void 0:
        case " ":
        case "\n":
        case "\r":
        case "	":
          return true;
        default:
          return false;
      }
    }
    var hexDigits = new Set("0123456789ABCDEFabcdef");
    var tagChars = new Set("0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz-#;/?:@&=+$_.!~*'()");
    var flowIndicatorChars = new Set(",[]{}");
    var invalidAnchorChars = new Set(" ,[]{}\n\r	");
    var isNotAnchorChar = (ch) => !ch || invalidAnchorChars.has(ch);
    var Lexer = class {
      constructor() {
        this.atEnd = false;
        this.blockScalarIndent = -1;
        this.blockScalarKeep = false;
        this.buffer = "";
        this.flowKey = false;
        this.flowLevel = 0;
        this.indentNext = 0;
        this.indentValue = 0;
        this.lineEndPos = null;
        this.next = null;
        this.pos = 0;
      }
      /**
       * Generate YAML tokens from the `source` string. If `incomplete`,
       * a part of the last line may be left as a buffer for the next call.
       *
       * @returns A generator of lexical tokens
       */
      *lex(source, incomplete = false) {
        if (source) {
          if (typeof source !== "string")
            throw TypeError("source is not a string");
          this.buffer = this.buffer ? this.buffer + source : source;
          this.lineEndPos = null;
        }
        this.atEnd = !incomplete;
        let next2 = this.next ?? "stream";
        while (next2 && (incomplete || this.hasChars(1)))
          next2 = yield* this.parseNext(next2);
      }
      atLineEnd() {
        let i = this.pos;
        let ch = this.buffer[i];
        while (ch === " " || ch === "	")
          ch = this.buffer[++i];
        if (!ch || ch === "#" || ch === "\n")
          return true;
        if (ch === "\r")
          return this.buffer[i + 1] === "\n";
        return false;
      }
      charAt(n) {
        return this.buffer[this.pos + n];
      }
      continueScalar(offset) {
        let ch = this.buffer[offset];
        if (this.indentNext > 0) {
          let indent = 0;
          while (ch === " ")
            ch = this.buffer[++indent + offset];
          if (ch === "\r") {
            const next2 = this.buffer[indent + offset + 1];
            if (next2 === "\n" || !next2 && !this.atEnd)
              return offset + indent + 1;
          }
          return ch === "\n" || indent >= this.indentNext || !ch && !this.atEnd ? offset + indent : -1;
        }
        if (ch === "-" || ch === ".") {
          const dt = this.buffer.substr(offset, 3);
          if ((dt === "---" || dt === "...") && isEmpty(this.buffer[offset + 3]))
            return -1;
        }
        return offset;
      }
      getLine() {
        let end = this.lineEndPos;
        if (typeof end !== "number" || end !== -1 && end < this.pos) {
          end = this.buffer.indexOf("\n", this.pos);
          this.lineEndPos = end;
        }
        if (end === -1)
          return this.atEnd ? this.buffer.substring(this.pos) : null;
        if (this.buffer[end - 1] === "\r")
          end -= 1;
        return this.buffer.substring(this.pos, end);
      }
      hasChars(n) {
        return this.pos + n <= this.buffer.length;
      }
      setNext(state) {
        this.buffer = this.buffer.substring(this.pos);
        this.pos = 0;
        this.lineEndPos = null;
        this.next = state;
        return null;
      }
      peek(n) {
        return this.buffer.substr(this.pos, n);
      }
      *parseNext(next2) {
        switch (next2) {
          case "stream":
            return yield* this.parseStream();
          case "line-start":
            return yield* this.parseLineStart();
          case "block-start":
            return yield* this.parseBlockStart();
          case "doc":
            return yield* this.parseDocument();
          case "flow":
            return yield* this.parseFlowCollection();
          case "quoted-scalar":
            return yield* this.parseQuotedScalar();
          case "block-scalar":
            return yield* this.parseBlockScalar();
          case "plain-scalar":
            return yield* this.parsePlainScalar();
        }
      }
      *parseStream() {
        let line = this.getLine();
        if (line === null)
          return this.setNext("stream");
        if (line[0] === cst.BOM) {
          yield* this.pushCount(1);
          line = line.substring(1);
        }
        if (line[0] === "%") {
          let dirEnd = line.length;
          let cs = line.indexOf("#");
          while (cs !== -1) {
            const ch = line[cs - 1];
            if (ch === " " || ch === "	") {
              dirEnd = cs - 1;
              break;
            } else {
              cs = line.indexOf("#", cs + 1);
            }
          }
          while (true) {
            const ch = line[dirEnd - 1];
            if (ch === " " || ch === "	")
              dirEnd -= 1;
            else
              break;
          }
          const n = (yield* this.pushCount(dirEnd)) + (yield* this.pushSpaces(true));
          yield* this.pushCount(line.length - n);
          this.pushNewline();
          return "stream";
        }
        if (this.atLineEnd()) {
          const sp = yield* this.pushSpaces(true);
          yield* this.pushCount(line.length - sp);
          yield* this.pushNewline();
          return "stream";
        }
        yield cst.DOCUMENT;
        return yield* this.parseLineStart();
      }
      *parseLineStart() {
        const ch = this.charAt(0);
        if (!ch && !this.atEnd)
          return this.setNext("line-start");
        if (ch === "-" || ch === ".") {
          if (!this.atEnd && !this.hasChars(4))
            return this.setNext("line-start");
          const s = this.peek(3);
          if ((s === "---" || s === "...") && isEmpty(this.charAt(3))) {
            yield* this.pushCount(3);
            this.indentValue = 0;
            this.indentNext = 0;
            return s === "---" ? "doc" : "stream";
          }
        }
        this.indentValue = yield* this.pushSpaces(false);
        if (this.indentNext > this.indentValue && !isEmpty(this.charAt(1)))
          this.indentNext = this.indentValue;
        return yield* this.parseBlockStart();
      }
      *parseBlockStart() {
        const [ch0, ch1] = this.peek(2);
        if (!ch1 && !this.atEnd)
          return this.setNext("block-start");
        if ((ch0 === "-" || ch0 === "?" || ch0 === ":") && isEmpty(ch1)) {
          const n = (yield* this.pushCount(1)) + (yield* this.pushSpaces(true));
          this.indentNext = this.indentValue + 1;
          this.indentValue += n;
          return yield* this.parseBlockStart();
        }
        return "doc";
      }
      *parseDocument() {
        yield* this.pushSpaces(true);
        const line = this.getLine();
        if (line === null)
          return this.setNext("doc");
        let n = yield* this.pushIndicators();
        switch (line[n]) {
          case "#":
            yield* this.pushCount(line.length - n);
          // fallthrough
          case void 0:
            yield* this.pushNewline();
            return yield* this.parseLineStart();
          case "{":
          case "[":
            yield* this.pushCount(1);
            this.flowKey = false;
            this.flowLevel = 1;
            return "flow";
          case "}":
          case "]":
            yield* this.pushCount(1);
            return "doc";
          case "*":
            yield* this.pushUntil(isNotAnchorChar);
            return "doc";
          case '"':
          case "'":
            return yield* this.parseQuotedScalar();
          case "|":
          case ">":
            n += yield* this.parseBlockScalarHeader();
            n += yield* this.pushSpaces(true);
            yield* this.pushCount(line.length - n);
            yield* this.pushNewline();
            return yield* this.parseBlockScalar();
          default:
            return yield* this.parsePlainScalar();
        }
      }
      *parseFlowCollection() {
        let nl, sp;
        let indent = -1;
        do {
          nl = yield* this.pushNewline();
          if (nl > 0) {
            sp = yield* this.pushSpaces(false);
            this.indentValue = indent = sp;
          } else {
            sp = 0;
          }
          sp += yield* this.pushSpaces(true);
        } while (nl + sp > 0);
        const line = this.getLine();
        if (line === null)
          return this.setNext("flow");
        if (indent !== -1 && indent < this.indentNext && line[0] !== "#" || indent === 0 && (line.startsWith("---") || line.startsWith("...")) && isEmpty(line[3])) {
          const atFlowEndMarker = indent === this.indentNext - 1 && this.flowLevel === 1 && (line[0] === "]" || line[0] === "}");
          if (!atFlowEndMarker) {
            this.flowLevel = 0;
            yield cst.FLOW_END;
            return yield* this.parseLineStart();
          }
        }
        let n = 0;
        while (line[n] === ",") {
          n += yield* this.pushCount(1);
          n += yield* this.pushSpaces(true);
          this.flowKey = false;
        }
        n += yield* this.pushIndicators();
        switch (line[n]) {
          case void 0:
            return "flow";
          case "#":
            yield* this.pushCount(line.length - n);
            return "flow";
          case "{":
          case "[":
            yield* this.pushCount(1);
            this.flowKey = false;
            this.flowLevel += 1;
            return "flow";
          case "}":
          case "]":
            yield* this.pushCount(1);
            this.flowKey = true;
            this.flowLevel -= 1;
            return this.flowLevel ? "flow" : "doc";
          case "*":
            yield* this.pushUntil(isNotAnchorChar);
            return "flow";
          case '"':
          case "'":
            this.flowKey = true;
            return yield* this.parseQuotedScalar();
          case ":": {
            const next2 = this.charAt(1);
            if (this.flowKey || isEmpty(next2) || next2 === ",") {
              this.flowKey = false;
              yield* this.pushCount(1);
              yield* this.pushSpaces(true);
              return "flow";
            }
          }
          // fallthrough
          default:
            this.flowKey = false;
            return yield* this.parsePlainScalar();
        }
      }
      *parseQuotedScalar() {
        const quote = this.charAt(0);
        let end = this.buffer.indexOf(quote, this.pos + 1);
        if (quote === "'") {
          while (end !== -1 && this.buffer[end + 1] === "'")
            end = this.buffer.indexOf("'", end + 2);
        } else {
          while (end !== -1) {
            let n = 0;
            while (this.buffer[end - 1 - n] === "\\")
              n += 1;
            if (n % 2 === 0)
              break;
            end = this.buffer.indexOf('"', end + 1);
          }
        }
        const qb = this.buffer.substring(0, end);
        let nl = qb.indexOf("\n", this.pos);
        if (nl !== -1) {
          while (nl !== -1) {
            const cs = this.continueScalar(nl + 1);
            if (cs === -1)
              break;
            nl = qb.indexOf("\n", cs);
          }
          if (nl !== -1) {
            end = nl - (qb[nl - 1] === "\r" ? 2 : 1);
          }
        }
        if (end === -1) {
          if (!this.atEnd)
            return this.setNext("quoted-scalar");
          end = this.buffer.length;
        }
        yield* this.pushToIndex(end + 1, false);
        return this.flowLevel ? "flow" : "doc";
      }
      *parseBlockScalarHeader() {
        this.blockScalarIndent = -1;
        this.blockScalarKeep = false;
        let i = this.pos;
        while (true) {
          const ch = this.buffer[++i];
          if (ch === "+")
            this.blockScalarKeep = true;
          else if (ch > "0" && ch <= "9")
            this.blockScalarIndent = Number(ch) - 1;
          else if (ch !== "-")
            break;
        }
        return yield* this.pushUntil((ch) => isEmpty(ch) || ch === "#");
      }
      *parseBlockScalar() {
        let nl = this.pos - 1;
        let indent = 0;
        let ch;
        loop: for (let i2 = this.pos; ch = this.buffer[i2]; ++i2) {
          switch (ch) {
            case " ":
              indent += 1;
              break;
            case "\n":
              nl = i2;
              indent = 0;
              break;
            case "\r": {
              const next2 = this.buffer[i2 + 1];
              if (!next2 && !this.atEnd)
                return this.setNext("block-scalar");
              if (next2 === "\n")
                break;
            }
            // fallthrough
            default:
              break loop;
          }
        }
        if (!ch && !this.atEnd)
          return this.setNext("block-scalar");
        if (indent >= this.indentNext) {
          if (this.blockScalarIndent === -1)
            this.indentNext = indent;
          else {
            this.indentNext = this.blockScalarIndent + (this.indentNext === 0 ? 1 : this.indentNext);
          }
          do {
            const cs = this.continueScalar(nl + 1);
            if (cs === -1)
              break;
            nl = this.buffer.indexOf("\n", cs);
          } while (nl !== -1);
          if (nl === -1) {
            if (!this.atEnd)
              return this.setNext("block-scalar");
            nl = this.buffer.length;
          }
        }
        let i = nl + 1;
        ch = this.buffer[i];
        while (ch === " ")
          ch = this.buffer[++i];
        if (ch === "	") {
          while (ch === "	" || ch === " " || ch === "\r" || ch === "\n")
            ch = this.buffer[++i];
          nl = i - 1;
        } else if (!this.blockScalarKeep) {
          do {
            let i2 = nl - 1;
            let ch2 = this.buffer[i2];
            if (ch2 === "\r")
              ch2 = this.buffer[--i2];
            const lastChar = i2;
            while (ch2 === " ")
              ch2 = this.buffer[--i2];
            if (ch2 === "\n" && i2 >= this.pos && i2 + 1 + indent > lastChar)
              nl = i2;
            else
              break;
          } while (true);
        }
        yield cst.SCALAR;
        yield* this.pushToIndex(nl + 1, true);
        return yield* this.parseLineStart();
      }
      *parsePlainScalar() {
        const inFlow = this.flowLevel > 0;
        let end = this.pos - 1;
        let i = this.pos - 1;
        let ch;
        while (ch = this.buffer[++i]) {
          if (ch === ":") {
            const next2 = this.buffer[i + 1];
            if (isEmpty(next2) || inFlow && flowIndicatorChars.has(next2))
              break;
            end = i;
          } else if (isEmpty(ch)) {
            let next2 = this.buffer[i + 1];
            if (ch === "\r") {
              if (next2 === "\n") {
                i += 1;
                ch = "\n";
                next2 = this.buffer[i + 1];
              } else
                end = i;
            }
            if (next2 === "#" || inFlow && flowIndicatorChars.has(next2))
              break;
            if (ch === "\n") {
              const cs = this.continueScalar(i + 1);
              if (cs === -1)
                break;
              i = Math.max(i, cs - 2);
            }
          } else {
            if (inFlow && flowIndicatorChars.has(ch))
              break;
            end = i;
          }
        }
        if (!ch && !this.atEnd)
          return this.setNext("plain-scalar");
        yield cst.SCALAR;
        yield* this.pushToIndex(end + 1, true);
        return inFlow ? "flow" : "doc";
      }
      *pushCount(n) {
        if (n > 0) {
          yield this.buffer.substr(this.pos, n);
          this.pos += n;
          return n;
        }
        return 0;
      }
      *pushToIndex(i, allowEmpty) {
        const s = this.buffer.slice(this.pos, i);
        if (s) {
          yield s;
          this.pos += s.length;
          return s.length;
        } else if (allowEmpty)
          yield "";
        return 0;
      }
      *pushIndicators() {
        switch (this.charAt(0)) {
          case "!":
            return (yield* this.pushTag()) + (yield* this.pushSpaces(true)) + (yield* this.pushIndicators());
          case "&":
            return (yield* this.pushUntil(isNotAnchorChar)) + (yield* this.pushSpaces(true)) + (yield* this.pushIndicators());
          case "-":
          // this is an error
          case "?":
          // this is an error outside flow collections
          case ":": {
            const inFlow = this.flowLevel > 0;
            const ch1 = this.charAt(1);
            if (isEmpty(ch1) || inFlow && flowIndicatorChars.has(ch1)) {
              if (!inFlow)
                this.indentNext = this.indentValue + 1;
              else if (this.flowKey)
                this.flowKey = false;
              return (yield* this.pushCount(1)) + (yield* this.pushSpaces(true)) + (yield* this.pushIndicators());
            }
          }
        }
        return 0;
      }
      *pushTag() {
        if (this.charAt(1) === "<") {
          let i = this.pos + 2;
          let ch = this.buffer[i];
          while (!isEmpty(ch) && ch !== ">")
            ch = this.buffer[++i];
          return yield* this.pushToIndex(ch === ">" ? i + 1 : i, false);
        } else {
          let i = this.pos + 1;
          let ch = this.buffer[i];
          while (ch) {
            if (tagChars.has(ch))
              ch = this.buffer[++i];
            else if (ch === "%" && hexDigits.has(this.buffer[i + 1]) && hexDigits.has(this.buffer[i + 2])) {
              ch = this.buffer[i += 3];
            } else
              break;
          }
          return yield* this.pushToIndex(i, false);
        }
      }
      *pushNewline() {
        const ch = this.buffer[this.pos];
        if (ch === "\n")
          return yield* this.pushCount(1);
        else if (ch === "\r" && this.charAt(1) === "\n")
          return yield* this.pushCount(2);
        else
          return 0;
      }
      *pushSpaces(allowTabs) {
        let i = this.pos - 1;
        let ch;
        do {
          ch = this.buffer[++i];
        } while (ch === " " || allowTabs && ch === "	");
        const n = i - this.pos;
        if (n > 0) {
          yield this.buffer.substr(this.pos, n);
          this.pos = i;
        }
        return n;
      }
      *pushUntil(test) {
        let i = this.pos;
        let ch = this.buffer[i];
        while (!test(ch))
          ch = this.buffer[++i];
        return yield* this.pushToIndex(i, false);
      }
    };
    exports2.Lexer = Lexer;
  }
});

// node_modules/yaml/dist/parse/line-counter.js
var require_line_counter = __commonJS({
  "node_modules/yaml/dist/parse/line-counter.js"(exports2) {
    "use strict";
    var LineCounter = class {
      constructor() {
        this.lineStarts = [];
        this.addNewLine = (offset) => this.lineStarts.push(offset);
        this.linePos = (offset) => {
          let low = 0;
          let high = this.lineStarts.length;
          while (low < high) {
            const mid = low + high >> 1;
            if (this.lineStarts[mid] < offset)
              low = mid + 1;
            else
              high = mid;
          }
          if (this.lineStarts[low] === offset)
            return { line: low + 1, col: 1 };
          if (low === 0)
            return { line: 0, col: offset };
          const start = this.lineStarts[low - 1];
          return { line: low, col: offset - start + 1 };
        };
      }
    };
    exports2.LineCounter = LineCounter;
  }
});

// node_modules/yaml/dist/parse/parser.js
var require_parser = __commonJS({
  "node_modules/yaml/dist/parse/parser.js"(exports2) {
    "use strict";
    var node_process = require("process");
    var cst = require_cst();
    var lexer = require_lexer();
    function includesToken(list, type) {
      for (let i = 0; i < list.length; ++i)
        if (list[i].type === type)
          return true;
      return false;
    }
    function findNonEmptyIndex(list) {
      for (let i = 0; i < list.length; ++i) {
        switch (list[i].type) {
          case "space":
          case "comment":
          case "newline":
            break;
          default:
            return i;
        }
      }
      return -1;
    }
    function isFlowToken(token) {
      switch (token?.type) {
        case "alias":
        case "scalar":
        case "single-quoted-scalar":
        case "double-quoted-scalar":
        case "flow-collection":
          return true;
        default:
          return false;
      }
    }
    function getPrevProps(parent) {
      switch (parent.type) {
        case "document":
          return parent.start;
        case "block-map": {
          const it = parent.items[parent.items.length - 1];
          return it.sep ?? it.start;
        }
        case "block-seq":
          return parent.items[parent.items.length - 1].start;
        /* istanbul ignore next should not happen */
        default:
          return [];
      }
    }
    function getFirstKeyStartProps(prev) {
      if (prev.length === 0)
        return [];
      let i = prev.length;
      loop: while (--i >= 0) {
        switch (prev[i].type) {
          case "doc-start":
          case "explicit-key-ind":
          case "map-value-ind":
          case "seq-item-ind":
          case "newline":
            break loop;
        }
      }
      while (prev[++i]?.type === "space") {
      }
      return prev.splice(i, prev.length);
    }
    function fixFlowSeqItems(fc) {
      if (fc.start.type === "flow-seq-start") {
        for (const it of fc.items) {
          if (it.sep && !it.value && !includesToken(it.start, "explicit-key-ind") && !includesToken(it.sep, "map-value-ind")) {
            if (it.key)
              it.value = it.key;
            delete it.key;
            if (isFlowToken(it.value)) {
              if (it.value.end)
                Array.prototype.push.apply(it.value.end, it.sep);
              else
                it.value.end = it.sep;
            } else
              Array.prototype.push.apply(it.start, it.sep);
            delete it.sep;
          }
        }
      }
    }
    var Parser = class {
      /**
       * @param onNewLine - If defined, called separately with the start position of
       *   each new line (in `parse()`, including the start of input).
       */
      constructor(onNewLine) {
        this.atNewLine = true;
        this.atScalar = false;
        this.indent = 0;
        this.offset = 0;
        this.onKeyLine = false;
        this.stack = [];
        this.source = "";
        this.type = "";
        this.lexer = new lexer.Lexer();
        this.onNewLine = onNewLine;
      }
      /**
       * Parse `source` as a YAML stream.
       * If `incomplete`, a part of the last line may be left as a buffer for the next call.
       *
       * Errors are not thrown, but yielded as `{ type: 'error', message }` tokens.
       *
       * @returns A generator of tokens representing each directive, document, and other structure.
       */
      *parse(source, incomplete = false) {
        if (this.onNewLine && this.offset === 0)
          this.onNewLine(0);
        for (const lexeme of this.lexer.lex(source, incomplete))
          yield* this.next(lexeme);
        if (!incomplete)
          yield* this.end();
      }
      /**
       * Advance the parser by the `source` of one lexical token.
       */
      *next(source) {
        this.source = source;
        if (node_process.env.LOG_TOKENS)
          console.log("|", cst.prettyToken(source));
        if (this.atScalar) {
          this.atScalar = false;
          yield* this.step();
          this.offset += source.length;
          return;
        }
        const type = cst.tokenType(source);
        if (!type) {
          const message = `Not a YAML token: ${source}`;
          yield* this.pop({ type: "error", offset: this.offset, message, source });
          this.offset += source.length;
        } else if (type === "scalar") {
          this.atNewLine = false;
          this.atScalar = true;
          this.type = "scalar";
        } else {
          this.type = type;
          yield* this.step();
          switch (type) {
            case "newline":
              this.atNewLine = true;
              this.indent = 0;
              if (this.onNewLine)
                this.onNewLine(this.offset + source.length);
              break;
            case "space":
              if (this.atNewLine && source[0] === " ")
                this.indent += source.length;
              break;
            case "explicit-key-ind":
            case "map-value-ind":
            case "seq-item-ind":
              if (this.atNewLine)
                this.indent += source.length;
              break;
            case "doc-mode":
            case "flow-error-end":
              return;
            default:
              this.atNewLine = false;
          }
          this.offset += source.length;
        }
      }
      /** Call at end of input to push out any remaining constructions */
      *end() {
        while (this.stack.length > 0)
          yield* this.pop();
      }
      get sourceToken() {
        const st = {
          type: this.type,
          offset: this.offset,
          indent: this.indent,
          source: this.source
        };
        return st;
      }
      *step() {
        const top = this.peek(1);
        if (this.type === "doc-end" && (!top || top.type !== "doc-end")) {
          while (this.stack.length > 0)
            yield* this.pop();
          this.stack.push({
            type: "doc-end",
            offset: this.offset,
            source: this.source
          });
          return;
        }
        if (!top)
          return yield* this.stream();
        switch (top.type) {
          case "document":
            return yield* this.document(top);
          case "alias":
          case "scalar":
          case "single-quoted-scalar":
          case "double-quoted-scalar":
            return yield* this.scalar(top);
          case "block-scalar":
            return yield* this.blockScalar(top);
          case "block-map":
            return yield* this.blockMap(top);
          case "block-seq":
            return yield* this.blockSequence(top);
          case "flow-collection":
            return yield* this.flowCollection(top);
          case "doc-end":
            return yield* this.documentEnd(top);
        }
        yield* this.pop();
      }
      peek(n) {
        return this.stack[this.stack.length - n];
      }
      *pop(error) {
        const token = error ?? this.stack.pop();
        if (!token) {
          const message = "Tried to pop an empty stack";
          yield { type: "error", offset: this.offset, source: "", message };
        } else if (this.stack.length === 0) {
          yield token;
        } else {
          const top = this.peek(1);
          if (token.type === "block-scalar") {
            token.indent = "indent" in top ? top.indent : 0;
          } else if (token.type === "flow-collection" && top.type === "document") {
            token.indent = 0;
          }
          if (token.type === "flow-collection")
            fixFlowSeqItems(token);
          switch (top.type) {
            case "document":
              top.value = token;
              break;
            case "block-scalar":
              top.props.push(token);
              break;
            case "block-map": {
              const it = top.items[top.items.length - 1];
              if (it.value) {
                top.items.push({ start: [], key: token, sep: [] });
                this.onKeyLine = true;
                return;
              } else if (it.sep) {
                it.value = token;
              } else {
                Object.assign(it, { key: token, sep: [] });
                this.onKeyLine = !it.explicitKey;
                return;
              }
              break;
            }
            case "block-seq": {
              const it = top.items[top.items.length - 1];
              if (it.value)
                top.items.push({ start: [], value: token });
              else
                it.value = token;
              break;
            }
            case "flow-collection": {
              const it = top.items[top.items.length - 1];
              if (!it || it.value)
                top.items.push({ start: [], key: token, sep: [] });
              else if (it.sep)
                it.value = token;
              else
                Object.assign(it, { key: token, sep: [] });
              return;
            }
            /* istanbul ignore next should not happen */
            default:
              yield* this.pop();
              yield* this.pop(token);
          }
          if ((top.type === "document" || top.type === "block-map" || top.type === "block-seq") && (token.type === "block-map" || token.type === "block-seq")) {
            const last = token.items[token.items.length - 1];
            if (last && !last.sep && !last.value && last.start.length > 0 && findNonEmptyIndex(last.start) === -1 && (token.indent === 0 || last.start.every((st) => st.type !== "comment" || st.indent < token.indent))) {
              if (top.type === "document")
                top.end = last.start;
              else
                top.items.push({ start: last.start });
              token.items.splice(-1, 1);
            }
          }
        }
      }
      *stream() {
        switch (this.type) {
          case "directive-line":
            yield { type: "directive", offset: this.offset, source: this.source };
            return;
          case "byte-order-mark":
          case "space":
          case "comment":
          case "newline":
            yield this.sourceToken;
            return;
          case "doc-mode":
          case "doc-start": {
            const doc = {
              type: "document",
              offset: this.offset,
              start: []
            };
            if (this.type === "doc-start")
              doc.start.push(this.sourceToken);
            this.stack.push(doc);
            return;
          }
        }
        yield {
          type: "error",
          offset: this.offset,
          message: `Unexpected ${this.type} token in YAML stream`,
          source: this.source
        };
      }
      *document(doc) {
        if (doc.value)
          return yield* this.lineEnd(doc);
        switch (this.type) {
          case "doc-start": {
            if (findNonEmptyIndex(doc.start) !== -1) {
              yield* this.pop();
              yield* this.step();
            } else
              doc.start.push(this.sourceToken);
            return;
          }
          case "anchor":
          case "tag":
          case "space":
          case "comment":
          case "newline":
            doc.start.push(this.sourceToken);
            return;
        }
        const bv = this.startBlockValue(doc);
        if (bv)
          this.stack.push(bv);
        else {
          yield {
            type: "error",
            offset: this.offset,
            message: `Unexpected ${this.type} token in YAML document`,
            source: this.source
          };
        }
      }
      *scalar(scalar) {
        if (this.type === "map-value-ind") {
          const prev = getPrevProps(this.peek(2));
          const start = getFirstKeyStartProps(prev);
          let sep;
          if (scalar.end) {
            sep = scalar.end;
            sep.push(this.sourceToken);
            delete scalar.end;
          } else
            sep = [this.sourceToken];
          const map = {
            type: "block-map",
            offset: scalar.offset,
            indent: scalar.indent,
            items: [{ start, key: scalar, sep }]
          };
          this.onKeyLine = true;
          this.stack[this.stack.length - 1] = map;
        } else
          yield* this.lineEnd(scalar);
      }
      *blockScalar(scalar) {
        switch (this.type) {
          case "space":
          case "comment":
          case "newline":
            scalar.props.push(this.sourceToken);
            return;
          case "scalar":
            scalar.source = this.source;
            this.atNewLine = true;
            this.indent = 0;
            if (this.onNewLine) {
              let nl = this.source.indexOf("\n") + 1;
              while (nl !== 0) {
                this.onNewLine(this.offset + nl);
                nl = this.source.indexOf("\n", nl) + 1;
              }
            }
            yield* this.pop();
            break;
          /* istanbul ignore next should not happen */
          default:
            yield* this.pop();
            yield* this.step();
        }
      }
      *blockMap(map) {
        const it = map.items[map.items.length - 1];
        switch (this.type) {
          case "newline":
            this.onKeyLine = false;
            if (it.value) {
              const end = "end" in it.value ? it.value.end : void 0;
              const last = Array.isArray(end) ? end[end.length - 1] : void 0;
              if (last?.type === "comment")
                end?.push(this.sourceToken);
              else
                map.items.push({ start: [this.sourceToken] });
            } else if (it.sep) {
              it.sep.push(this.sourceToken);
            } else {
              it.start.push(this.sourceToken);
            }
            return;
          case "space":
          case "comment":
            if (it.value) {
              map.items.push({ start: [this.sourceToken] });
            } else if (it.sep) {
              it.sep.push(this.sourceToken);
            } else {
              if (this.atIndentedComment(it.start, map.indent)) {
                const prev = map.items[map.items.length - 2];
                const end = prev?.value?.end;
                if (Array.isArray(end)) {
                  Array.prototype.push.apply(end, it.start);
                  end.push(this.sourceToken);
                  map.items.pop();
                  return;
                }
              }
              it.start.push(this.sourceToken);
            }
            return;
        }
        if (this.indent >= map.indent) {
          const atMapIndent = !this.onKeyLine && this.indent === map.indent;
          const atNextItem = atMapIndent && (it.sep || it.explicitKey) && this.type !== "seq-item-ind";
          let start = [];
          if (atNextItem && it.sep && !it.value) {
            const nl = [];
            for (let i = 0; i < it.sep.length; ++i) {
              const st = it.sep[i];
              switch (st.type) {
                case "newline":
                  nl.push(i);
                  break;
                case "space":
                  break;
                case "comment":
                  if (st.indent > map.indent)
                    nl.length = 0;
                  break;
                default:
                  nl.length = 0;
              }
            }
            if (nl.length >= 2)
              start = it.sep.splice(nl[1]);
          }
          switch (this.type) {
            case "anchor":
            case "tag":
              if (atNextItem || it.value) {
                start.push(this.sourceToken);
                map.items.push({ start });
                this.onKeyLine = true;
              } else if (it.sep) {
                it.sep.push(this.sourceToken);
              } else {
                it.start.push(this.sourceToken);
              }
              return;
            case "explicit-key-ind":
              if (!it.sep && !it.explicitKey) {
                it.start.push(this.sourceToken);
                it.explicitKey = true;
              } else if (atNextItem || it.value) {
                start.push(this.sourceToken);
                map.items.push({ start, explicitKey: true });
              } else {
                this.stack.push({
                  type: "block-map",
                  offset: this.offset,
                  indent: this.indent,
                  items: [{ start: [this.sourceToken], explicitKey: true }]
                });
              }
              this.onKeyLine = true;
              return;
            case "map-value-ind":
              if (it.explicitKey) {
                if (!it.sep) {
                  if (includesToken(it.start, "newline")) {
                    Object.assign(it, { key: null, sep: [this.sourceToken] });
                  } else {
                    const start2 = getFirstKeyStartProps(it.start);
                    this.stack.push({
                      type: "block-map",
                      offset: this.offset,
                      indent: this.indent,
                      items: [{ start: start2, key: null, sep: [this.sourceToken] }]
                    });
                  }
                } else if (it.value) {
                  map.items.push({ start: [], key: null, sep: [this.sourceToken] });
                } else if (includesToken(it.sep, "map-value-ind")) {
                  this.stack.push({
                    type: "block-map",
                    offset: this.offset,
                    indent: this.indent,
                    items: [{ start, key: null, sep: [this.sourceToken] }]
                  });
                } else if (isFlowToken(it.key) && !includesToken(it.sep, "newline")) {
                  const start2 = getFirstKeyStartProps(it.start);
                  const key2 = it.key;
                  const sep = it.sep;
                  sep.push(this.sourceToken);
                  delete it.key;
                  delete it.sep;
                  this.stack.push({
                    type: "block-map",
                    offset: this.offset,
                    indent: this.indent,
                    items: [{ start: start2, key: key2, sep }]
                  });
                } else if (start.length > 0) {
                  it.sep = it.sep.concat(start, this.sourceToken);
                } else {
                  it.sep.push(this.sourceToken);
                }
              } else {
                if (!it.sep) {
                  Object.assign(it, { key: null, sep: [this.sourceToken] });
                } else if (it.value || atNextItem) {
                  map.items.push({ start, key: null, sep: [this.sourceToken] });
                } else if (includesToken(it.sep, "map-value-ind")) {
                  this.stack.push({
                    type: "block-map",
                    offset: this.offset,
                    indent: this.indent,
                    items: [{ start: [], key: null, sep: [this.sourceToken] }]
                  });
                } else {
                  it.sep.push(this.sourceToken);
                }
              }
              this.onKeyLine = true;
              return;
            case "alias":
            case "scalar":
            case "single-quoted-scalar":
            case "double-quoted-scalar": {
              const fs = this.flowScalar(this.type);
              if (atNextItem || it.value) {
                map.items.push({ start, key: fs, sep: [] });
                this.onKeyLine = true;
              } else if (it.sep) {
                this.stack.push(fs);
              } else {
                Object.assign(it, { key: fs, sep: [] });
                this.onKeyLine = true;
              }
              return;
            }
            default: {
              const bv = this.startBlockValue(map);
              if (bv) {
                if (bv.type === "block-seq") {
                  if (!it.explicitKey && it.sep && !includesToken(it.sep, "newline")) {
                    yield* this.pop({
                      type: "error",
                      offset: this.offset,
                      message: "Unexpected block-seq-ind on same line with key",
                      source: this.source
                    });
                    return;
                  }
                } else if (atMapIndent) {
                  map.items.push({ start });
                }
                this.stack.push(bv);
                return;
              }
            }
          }
        }
        yield* this.pop();
        yield* this.step();
      }
      *blockSequence(seq) {
        const it = seq.items[seq.items.length - 1];
        switch (this.type) {
          case "newline":
            if (it.value) {
              const end = "end" in it.value ? it.value.end : void 0;
              const last = Array.isArray(end) ? end[end.length - 1] : void 0;
              if (last?.type === "comment")
                end?.push(this.sourceToken);
              else
                seq.items.push({ start: [this.sourceToken] });
            } else
              it.start.push(this.sourceToken);
            return;
          case "space":
          case "comment":
            if (it.value)
              seq.items.push({ start: [this.sourceToken] });
            else {
              if (this.atIndentedComment(it.start, seq.indent)) {
                const prev = seq.items[seq.items.length - 2];
                const end = prev?.value?.end;
                if (Array.isArray(end)) {
                  Array.prototype.push.apply(end, it.start);
                  end.push(this.sourceToken);
                  seq.items.pop();
                  return;
                }
              }
              it.start.push(this.sourceToken);
            }
            return;
          case "anchor":
          case "tag":
            if (it.value || this.indent <= seq.indent)
              break;
            it.start.push(this.sourceToken);
            return;
          case "seq-item-ind":
            if (this.indent !== seq.indent)
              break;
            if (it.value || includesToken(it.start, "seq-item-ind"))
              seq.items.push({ start: [this.sourceToken] });
            else
              it.start.push(this.sourceToken);
            return;
        }
        if (this.indent > seq.indent) {
          const bv = this.startBlockValue(seq);
          if (bv) {
            this.stack.push(bv);
            return;
          }
        }
        yield* this.pop();
        yield* this.step();
      }
      *flowCollection(fc) {
        const it = fc.items[fc.items.length - 1];
        if (this.type === "flow-error-end") {
          let top;
          do {
            yield* this.pop();
            top = this.peek(1);
          } while (top && top.type === "flow-collection");
        } else if (fc.end.length === 0) {
          switch (this.type) {
            case "comma":
            case "explicit-key-ind":
              if (!it || it.sep)
                fc.items.push({ start: [this.sourceToken] });
              else
                it.start.push(this.sourceToken);
              return;
            case "map-value-ind":
              if (!it || it.value)
                fc.items.push({ start: [], key: null, sep: [this.sourceToken] });
              else if (it.sep)
                it.sep.push(this.sourceToken);
              else
                Object.assign(it, { key: null, sep: [this.sourceToken] });
              return;
            case "space":
            case "comment":
            case "newline":
            case "anchor":
            case "tag":
              if (!it || it.value)
                fc.items.push({ start: [this.sourceToken] });
              else if (it.sep)
                it.sep.push(this.sourceToken);
              else
                it.start.push(this.sourceToken);
              return;
            case "alias":
            case "scalar":
            case "single-quoted-scalar":
            case "double-quoted-scalar": {
              const fs = this.flowScalar(this.type);
              if (!it || it.value)
                fc.items.push({ start: [], key: fs, sep: [] });
              else if (it.sep)
                this.stack.push(fs);
              else
                Object.assign(it, { key: fs, sep: [] });
              return;
            }
            case "flow-map-end":
            case "flow-seq-end":
              fc.end.push(this.sourceToken);
              return;
          }
          const bv = this.startBlockValue(fc);
          if (bv)
            this.stack.push(bv);
          else {
            yield* this.pop();
            yield* this.step();
          }
        } else {
          const parent = this.peek(2);
          if (parent.type === "block-map" && (this.type === "map-value-ind" && parent.indent === fc.indent || this.type === "newline" && !parent.items[parent.items.length - 1].sep)) {
            yield* this.pop();
            yield* this.step();
          } else if (this.type === "map-value-ind" && parent.type !== "flow-collection") {
            const prev = getPrevProps(parent);
            const start = getFirstKeyStartProps(prev);
            fixFlowSeqItems(fc);
            const sep = fc.end.splice(1, fc.end.length);
            sep.push(this.sourceToken);
            const map = {
              type: "block-map",
              offset: fc.offset,
              indent: fc.indent,
              items: [{ start, key: fc, sep }]
            };
            this.onKeyLine = true;
            this.stack[this.stack.length - 1] = map;
          } else {
            yield* this.lineEnd(fc);
          }
        }
      }
      flowScalar(type) {
        if (this.onNewLine) {
          let nl = this.source.indexOf("\n") + 1;
          while (nl !== 0) {
            this.onNewLine(this.offset + nl);
            nl = this.source.indexOf("\n", nl) + 1;
          }
        }
        return {
          type,
          offset: this.offset,
          indent: this.indent,
          source: this.source
        };
      }
      startBlockValue(parent) {
        switch (this.type) {
          case "alias":
          case "scalar":
          case "single-quoted-scalar":
          case "double-quoted-scalar":
            return this.flowScalar(this.type);
          case "block-scalar-header":
            return {
              type: "block-scalar",
              offset: this.offset,
              indent: this.indent,
              props: [this.sourceToken],
              source: ""
            };
          case "flow-map-start":
          case "flow-seq-start":
            return {
              type: "flow-collection",
              offset: this.offset,
              indent: this.indent,
              start: this.sourceToken,
              items: [],
              end: []
            };
          case "seq-item-ind":
            return {
              type: "block-seq",
              offset: this.offset,
              indent: this.indent,
              items: [{ start: [this.sourceToken] }]
            };
          case "explicit-key-ind": {
            this.onKeyLine = true;
            const prev = getPrevProps(parent);
            const start = getFirstKeyStartProps(prev);
            start.push(this.sourceToken);
            return {
              type: "block-map",
              offset: this.offset,
              indent: this.indent,
              items: [{ start, explicitKey: true }]
            };
          }
          case "map-value-ind": {
            this.onKeyLine = true;
            const prev = getPrevProps(parent);
            const start = getFirstKeyStartProps(prev);
            return {
              type: "block-map",
              offset: this.offset,
              indent: this.indent,
              items: [{ start, key: null, sep: [this.sourceToken] }]
            };
          }
        }
        return null;
      }
      atIndentedComment(start, indent) {
        if (this.type !== "comment")
          return false;
        if (this.indent <= indent)
          return false;
        return start.every((st) => st.type === "newline" || st.type === "space");
      }
      *documentEnd(docEnd) {
        if (this.type !== "doc-mode") {
          if (docEnd.end)
            docEnd.end.push(this.sourceToken);
          else
            docEnd.end = [this.sourceToken];
          if (this.type === "newline")
            yield* this.pop();
        }
      }
      *lineEnd(token) {
        switch (this.type) {
          case "comma":
          case "doc-start":
          case "doc-end":
          case "flow-seq-end":
          case "flow-map-end":
          case "map-value-ind":
            yield* this.pop();
            yield* this.step();
            break;
          case "newline":
            this.onKeyLine = false;
          // fallthrough
          case "space":
          case "comment":
          default:
            if (token.end)
              token.end.push(this.sourceToken);
            else
              token.end = [this.sourceToken];
            if (this.type === "newline")
              yield* this.pop();
        }
      }
    };
    exports2.Parser = Parser;
  }
});

// node_modules/yaml/dist/public-api.js
var require_public_api = __commonJS({
  "node_modules/yaml/dist/public-api.js"(exports2) {
    "use strict";
    var composer = require_composer();
    var Document = require_Document();
    var errors = require_errors();
    var log = require_log();
    var identity = require_identity();
    var lineCounter = require_line_counter();
    var parser = require_parser();
    function parseOptions(options) {
      const prettyErrors = options.prettyErrors !== false;
      const lineCounter$1 = options.lineCounter || prettyErrors && new lineCounter.LineCounter() || null;
      return { lineCounter: lineCounter$1, prettyErrors };
    }
    function parseAllDocuments(source, options = {}) {
      const { lineCounter: lineCounter2, prettyErrors } = parseOptions(options);
      const parser$1 = new parser.Parser(lineCounter2?.addNewLine);
      const composer$1 = new composer.Composer(options);
      const docs = Array.from(composer$1.compose(parser$1.parse(source)));
      if (prettyErrors && lineCounter2)
        for (const doc of docs) {
          doc.errors.forEach(errors.prettifyError(source, lineCounter2));
          doc.warnings.forEach(errors.prettifyError(source, lineCounter2));
        }
      if (docs.length > 0)
        return docs;
      return Object.assign([], { empty: true }, composer$1.streamInfo());
    }
    function parseDocument(source, options = {}) {
      const { lineCounter: lineCounter2, prettyErrors } = parseOptions(options);
      const parser$1 = new parser.Parser(lineCounter2?.addNewLine);
      const composer$1 = new composer.Composer(options);
      let doc = null;
      for (const _doc of composer$1.compose(parser$1.parse(source), true, source.length)) {
        if (!doc)
          doc = _doc;
        else if (doc.options.logLevel !== "silent") {
          doc.errors.push(new errors.YAMLParseError(_doc.range.slice(0, 2), "MULTIPLE_DOCS", "Source contains multiple documents; please use YAML.parseAllDocuments()"));
          break;
        }
      }
      if (prettyErrors && lineCounter2) {
        doc.errors.forEach(errors.prettifyError(source, lineCounter2));
        doc.warnings.forEach(errors.prettifyError(source, lineCounter2));
      }
      return doc;
    }
    function parse3(src, reviver, options) {
      let _reviver = void 0;
      if (typeof reviver === "function") {
        _reviver = reviver;
      } else if (options === void 0 && reviver && typeof reviver === "object") {
        options = reviver;
      }
      const doc = parseDocument(src, options);
      if (!doc)
        return null;
      doc.warnings.forEach((warning) => log.warn(doc.options.logLevel, warning));
      if (doc.errors.length > 0) {
        if (doc.options.logLevel !== "silent")
          throw doc.errors[0];
        else
          doc.errors = [];
      }
      return doc.toJS(Object.assign({ reviver: _reviver }, options));
    }
    function stringify(value, replacer, options) {
      let _replacer = null;
      if (typeof replacer === "function" || Array.isArray(replacer)) {
        _replacer = replacer;
      } else if (options === void 0 && replacer) {
        options = replacer;
      }
      if (typeof options === "string")
        options = options.length;
      if (typeof options === "number") {
        const indent = Math.round(options);
        options = indent < 1 ? void 0 : indent > 8 ? { indent: 8 } : { indent };
      }
      if (value === void 0) {
        const { keepUndefined } = options ?? replacer ?? {};
        if (!keepUndefined)
          return void 0;
      }
      if (identity.isDocument(value) && !_replacer)
        return value.toString(options);
      return new Document.Document(value, _replacer, options).toString(options);
    }
    exports2.parse = parse3;
    exports2.parseAllDocuments = parseAllDocuments;
    exports2.parseDocument = parseDocument;
    exports2.stringify = stringify;
  }
});

// node_modules/yaml/dist/index.js
var require_dist = __commonJS({
  "node_modules/yaml/dist/index.js"(exports2) {
    "use strict";
    var composer = require_composer();
    var Document = require_Document();
    var Schema = require_Schema();
    var errors = require_errors();
    var Alias = require_Alias();
    var identity = require_identity();
    var Pair = require_Pair();
    var Scalar = require_Scalar();
    var YAMLMap = require_YAMLMap();
    var YAMLSeq = require_YAMLSeq();
    var cst = require_cst();
    var lexer = require_lexer();
    var lineCounter = require_line_counter();
    var parser = require_parser();
    var publicApi = require_public_api();
    var visit = require_visit();
    exports2.Composer = composer.Composer;
    exports2.Document = Document.Document;
    exports2.Schema = Schema.Schema;
    exports2.YAMLError = errors.YAMLError;
    exports2.YAMLParseError = errors.YAMLParseError;
    exports2.YAMLWarning = errors.YAMLWarning;
    exports2.Alias = Alias.Alias;
    exports2.isAlias = identity.isAlias;
    exports2.isCollection = identity.isCollection;
    exports2.isDocument = identity.isDocument;
    exports2.isMap = identity.isMap;
    exports2.isNode = identity.isNode;
    exports2.isPair = identity.isPair;
    exports2.isScalar = identity.isScalar;
    exports2.isSeq = identity.isSeq;
    exports2.Pair = Pair.Pair;
    exports2.Scalar = Scalar.Scalar;
    exports2.YAMLMap = YAMLMap.YAMLMap;
    exports2.YAMLSeq = YAMLSeq.YAMLSeq;
    exports2.CST = cst;
    exports2.Lexer = lexer.Lexer;
    exports2.LineCounter = lineCounter.LineCounter;
    exports2.Parser = parser.Parser;
    exports2.parse = publicApi.parse;
    exports2.parseAllDocuments = publicApi.parseAllDocuments;
    exports2.parseDocument = publicApi.parseDocument;
    exports2.stringify = publicApi.stringify;
    exports2.visit = visit.visit;
    exports2.visitAsync = visit.visitAsync;
  }
});

// packages/core/src/negation.ts
var OPEN = { "(": ")", "[": "]", "{": "}", "\u27E8": "\u27E9", "\u2983": "\u2984" };
function squash(text) {
  return text.replace(/\s+/g, " ").trim();
}
function splitSignature(statement) {
  const text = squash(statement);
  const stack = [];
  const binders = [];
  let groupStart = -1;
  for (let index2 = 0; index2 < text.length; index2 += 1) {
    const char = text[index2];
    const closing = OPEN[char];
    if (closing) {
      if (stack.length === 0) groupStart = index2;
      stack.push(closing);
      continue;
    }
    if (stack.length > 0 && char === stack[stack.length - 1]) {
      stack.pop();
      if (stack.length === 0 && groupStart >= 0) binders.push(text.slice(groupStart + 1, index2));
      continue;
    }
    if (stack.length === 0 && char === ":" && text[index2 + 1] !== "=") {
      return { binders, conclusion: text.slice(index2 + 1).trim() };
    }
  }
  return { binders, conclusion: text };
}
function stripOuterParens(text) {
  let current = text.trim();
  while (current.startsWith("(") && current.endsWith(")")) {
    let depth = 0;
    let wraps = true;
    for (let index2 = 0; index2 < current.length; index2 += 1) {
      if (current[index2] === "(") depth += 1;
      else if (current[index2] === ")") depth -= 1;
      if (depth === 0 && index2 < current.length - 1) {
        wraps = false;
        break;
      }
    }
    if (!wraps) break;
    current = current.slice(1, -1).trim();
  }
  return current;
}
function binderType(group2) {
  const colon = group2.indexOf(":");
  if (colon === -1) return null;
  return squash(group2.slice(colon + 1));
}
function isNegationOf(before, after) {
  const old = splitSignature(before);
  const next2 = splitSignature(after);
  const negated = stripOuterParens(next2.conclusion);
  if (!negated.startsWith("\xAC")) return false;
  const body = stripOuterParens(negated.slice(1));
  const conclusion = stripOuterParens(old.conclusion);
  if (!conclusion || !body.endsWith(conclusion)) return false;
  if (squash(next2.binders.join(" ")) === squash(old.binders.join(" "))) return body === conclusion;
  if (next2.binders.length > 0) return false;
  let prefix = body.slice(0, body.length - conclusion.length);
  for (const group2 of old.binders) {
    const type = binderType(group2);
    if (type) {
      const at = prefix.indexOf(type);
      if (at === -1) return false;
      prefix = prefix.slice(0, at) + " " + prefix.slice(at + type.length);
    }
    const names2 = group2.includes(":") ? group2.slice(0, group2.indexOf(":")) : "";
    for (const name of names2.trim().split(/\s+/).filter(Boolean)) {
      prefix = prefix.replace(new RegExp(`(^|[\\s(\u2983{\\[])${name.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}(?=[\\s:)}\u2984\\]]|$)`), "$1 ");
    }
  }
  return /^[\s∀,→:(){}[\]⦃⦄]*$/.test(prefix);
}

// packages/core/src/diff.ts
function declarationIdentity(declaration) {
  return `${declaration.file}\0${declaration.fullName}`;
}
function byIdentity(snapshot) {
  return new Map(snapshot.declarations.map((declaration) => [declarationIdentity(declaration), declaration]));
}
function difference(next2, previous) {
  const prior = new Set(previous);
  return next2.filter((item) => !prior.has(item));
}
function plainName(key2) {
  return key2.replace(/@[^@]*\.lean$/, "");
}
function nodeKey(declaration) {
  return declaration.key ?? declaration.fullName;
}
function reverseGraph(declarations) {
  const graph = /* @__PURE__ */ new Map();
  for (const declaration of declarations) {
    for (const target of declaration.dependencies) {
      const dependents = graph.get(target) ?? [];
      dependents.push(nodeKey(declaration));
      graph.set(target, dependents);
    }
  }
  return graph;
}
function radiusWalk(base, head2, origins) {
  const headNames = new Set(head2.declarations.map(nodeKey));
  const headGraph = reverseGraph(head2.declarations);
  const baseGraph = reverseGraph(base.declarations);
  const dependents = (name) => (headNames.has(name) ? headGraph : baseGraph).get(name) ?? [];
  const originSet = new Set(origins);
  const distance = /* @__PURE__ */ new Map();
  const queue = [...originSet];
  for (const origin of originSet) distance.set(origin, 0);
  for (let index2 = 0; index2 < queue.length; index2 += 1) {
    const node = queue[index2];
    if (!node) continue;
    const current = distance.get(node) ?? 0;
    for (const neighbor of dependents(node)) {
      const nextDistance = current + 1;
      const previous = distance.get(neighbor);
      if (previous !== void 0 && previous <= nextDistance) continue;
      distance.set(neighbor, nextDistance);
      queue.push(neighbor);
    }
  }
  return { distance, originSet, dependents };
}
function blastRadius(base, head2, origins) {
  const { distance, originSet } = radiusWalk(base, head2, origins);
  const highConfidence = [];
  const indirect = [];
  for (const [key2, hops] of distance) {
    if (hops === 0 || originSet.has(key2)) continue;
    const name = plainName(key2);
    if (hops === 1) highConfidence.push(name);
    else indirect.push(name);
  }
  highConfidence.sort();
  indirect.sort();
  return { highConfidence, indirect };
}
function blastRadiusSeeds(diff) {
  return [
    ...diff.added.map(nodeKey),
    ...diff.removed.map(nodeKey),
    ...diff.changed.filter((change) => !isProofOnly(change) && !change.renameOnly).map((change) => nodeKey(change.after))
  ];
}
var PROOF_IRRELEVANT = /* @__PURE__ */ new Set(["theorem", "lemma", "example"]);
var DEFINITION_TYPES = /* @__PURE__ */ new Set(["definition", "structure", "class", "inductive"]);
function contentKey(declaration) {
  return `${declaration.type}\0${declaration.statementHash}\0${declaration.proofHash}`;
}
function detectMoves(removed, added) {
  const group2 = (items) => {
    const map = /* @__PURE__ */ new Map();
    for (const item of items) map.set(contentKey(item), [...map.get(contentKey(item)) ?? [], item]);
    return map;
  };
  const removedByKey = group2(removed);
  const addedByKey = group2(added);
  const moves = [];
  for (const [key2, from] of removedByKey) {
    const to = addedByKey.get(key2);
    if (from.length === 1 && to?.length === 1) moves.push({ from: from[0], to: to[0] });
  }
  return moves;
}
function names(token, fullName) {
  return token === fullName || fullName.endsWith(`.${token}`);
}
var IDENTIFIER = /[A-Za-z_\u00C0-\u024F\u0370-\u03FF\u1D00-\u1DBF\u2100-\u214F][\w'!?\u00C0-\u024F\u0370-\u03FF\u1D00-\u1DBF\u2080-\u209C\u2100-\u214F.]*/gu;
function maskRenamed(text, moves, side) {
  return text.replace(IDENTIFIER, (token) => {
    const index2 = moves.findIndex((move) => names(token, move[side].fullName));
    return index2 === -1 ? token : `\u27EA${index2}\u27EB`;
  });
}
var STORED_TEXT_LIMIT = 2e3;
function isRenameOnly(change, moves) {
  if (moves.length === 0 || change.typeChanged || change.sorryAdded || change.sorryRemoved) return false;
  if (change.axiomsAdded.length > 0 || change.axiomsRemoved.length > 0) return false;
  const texts = [change.before.statement, change.before.proof, change.after.statement, change.after.proof];
  if (texts.some((text) => text.length >= STORED_TEXT_LIMIT)) return false;
  const renamedFrom = new Set(moves.map((move) => move.from.fullName));
  const renamedTo = new Set(moves.map((move) => move.to.fullName));
  if (!change.dependenciesRemoved.every((name) => renamedFrom.has(name))) return false;
  if (!change.dependenciesAdded.every((name) => renamedTo.has(name))) return false;
  return maskRenamed(change.before.statement, moves, "from") === maskRenamed(change.after.statement, moves, "to") && maskRenamed(change.before.proof, moves, "from") === maskRenamed(change.after.proof, moves, "to");
}
function isProofOnly(change) {
  return PROOF_IRRELEVANT.has(change.after.type) && !change.typeChanged && !change.statementChanged && !change.sorryAdded && !change.sorryRemoved && change.axiomsAdded.length === 0 && change.axiomsRemoved.length === 0;
}
function globMatches(pattern, file) {
  const target = pattern.includes("/") ? file : file.split("/").at(-1) ?? file;
  const source = pattern.split("**").map((part) => part.split("*").map((piece) => piece.replace(/[.+?^${}()|[\]\\]/g, "\\$&")).join("[^/]*")).join(".*");
  return new RegExp(`^${source.replace(/\.\*\//g, "(?:.*/)?")}$`).test(target);
}
function isProtected(declaration, rule) {
  if (!rule) return false;
  if ((rule.paths ?? []).some((pattern) => pattern && globMatches(pattern.trim(), declaration.file))) return true;
  const name = declaration.fullName;
  if ((rule.names ?? []).some((pattern) => {
    const p = pattern.trim();
    if (!p) return false;
    if (p.endsWith(".*")) return name.startsWith(p.slice(0, -1));
    return name === p || name.endsWith(`.${p}`);
  })) {
    return true;
  }
  const normalize = (text) => text.replace(/\s+/g, " ").trim().toLowerCase();
  const attributes = (declaration.attributes ?? []).map(normalize);
  return (rule.attributes ?? []).some((pattern) => pattern.trim() && attributes.some((text) => text.includes(normalize(pattern))));
}
function isExpectedPlaceholder(declaration, rule) {
  if (!rule || !declaration.containsSorry) return false;
  const normalize = (text) => text.replace(/\s+/g, " ").trim().toLowerCase();
  const attributes = (declaration.attributes ?? []).map(normalize);
  if ((rule.attributes ?? []).some((pattern) => attributes.some((text) => text.includes(normalize(pattern))))) return true;
  if ((rule.nameSuffixes ?? []).some((suffix) => suffix && declaration.fullName.endsWith(suffix))) return true;
  return (rule.paths ?? []).some((pattern) => pattern && globMatches(pattern.trim(), declaration.file));
}
function diffSnapshots(base, head2, options = {}) {
  const baseDeclarations = byIdentity(base);
  const headDeclarations = byIdentity(head2);
  const added = [];
  const removed = [];
  const changed = [];
  let unchanged = 0;
  for (const declaration of head2.declarations) {
    const previous = baseDeclarations.get(declarationIdentity(declaration));
    if (!previous) {
      added.push(declaration);
      continue;
    }
    const dependenciesAdded = difference(declaration.dependencies.map(plainName), previous.dependencies.map(plainName));
    const dependenciesRemoved = difference(previous.dependencies.map(plainName), declaration.dependencies.map(plainName));
    const axiomsAdded = difference(declaration.axioms, previous.axioms);
    const axiomsRemoved = difference(previous.axioms, declaration.axioms);
    const statementChanged = previous.statementHash !== declaration.statementHash;
    const proofChanged = previous.proofHash !== declaration.proofHash;
    const typeChanged = previous.type !== declaration.type;
    const sorryAdded = declaration.containsSorry && !previous.containsSorry;
    const sorryRemoved = previous.containsSorry && !declaration.containsSorry;
    const didChange = statementChanged || proofChanged || typeChanged || sorryAdded || sorryRemoved || dependenciesAdded.length > 0 || dependenciesRemoved.length > 0 || axiomsAdded.length > 0 || axiomsRemoved.length > 0;
    if (!didChange) {
      unchanged += 1;
      continue;
    }
    changed.push({
      before: previous,
      after: declaration,
      statementChanged,
      proofChanged,
      typeChanged,
      dependenciesAdded,
      dependenciesRemoved,
      axiomsAdded,
      axiomsRemoved,
      sorryAdded,
      sorryRemoved
    });
  }
  for (const declaration of base.declarations) {
    if (!headDeclarations.has(declarationIdentity(declaration))) removed.push(declaration);
  }
  const moved = detectMoves(removed, added);
  const movedFrom = new Set(moved.map((move) => move.from));
  const movedTo = new Set(moved.map((move) => move.to));
  removed.splice(0, removed.length, ...removed.filter((declaration) => !movedFrom.has(declaration)));
  added.splice(0, added.length, ...added.filter((declaration) => !movedTo.has(declaration)));
  for (const change of changed) {
    if (change.statementChanged && isNegationOf(change.before.statement, change.after.statement)) change.negated = true;
    if (isRenameOnly(change, moved)) change.renameOnly = true;
  }
  const sortByName = (left, right) => left.fullName.localeCompare(right.fullName);
  added.sort(sortByName);
  removed.sort(sortByName);
  moved.sort((left, right) => left.to.fullName.localeCompare(right.to.fullName));
  changed.sort((left, right) => left.after.fullName.localeCompare(right.after.fullName));
  const newAxioms = added.filter((declaration) => declaration.type === "axiom").map((declaration) => declaration.fullName);
  const removedAxioms = removed.filter((declaration) => declaration.type === "axiom").map((declaration) => declaration.fullName);
  const expectedPlaceholders = added.filter((declaration) => isExpectedPlaceholder(declaration, options.placeholders)).map((declaration) => declaration.fullName).sort();
  const expected = new Set(expectedPlaceholders);
  const newSorry = [
    ...added.filter((declaration) => declaration.containsSorry && !expected.has(declaration.fullName)).map((declaration) => declaration.fullName),
    ...changed.filter((change) => change.sorryAdded).map((change) => change.after.fullName)
  ].sort();
  const removedSorry = [
    ...removed.filter((declaration) => declaration.containsSorry).map((declaration) => declaration.fullName),
    ...changed.filter((change) => change.sorryRemoved).map((change) => change.before.fullName)
  ].sort();
  const origins = blastRadiusSeeds({ added, removed, changed });
  const radius = blastRadius(base, head2, origins);
  let protectedChanges;
  const rule = options.protect;
  if (rule && (rule.paths?.length ?? 0) + (rule.names?.length ?? 0) + (rule.attributes?.length ?? 0) > 0) {
    protectedChanges = [];
    const at = (declaration, reason) => protectedChanges.push({ name: declaration.fullName, file: declaration.file, line: declaration.line, reason });
    for (const change of changed) {
      if (change.renameOnly || !(isProtected(change.before, rule) || isProtected(change.after, rule))) continue;
      if (change.negated) at(change.after, "negated");
      else if (change.statementChanged) at(change.after, DEFINITION_TYPES.has(change.after.type) ? "definition changed" : "statement changed");
      else if (DEFINITION_TYPES.has(change.after.type) && change.proofChanged) at(change.after, "definition changed");
      if (change.sorryAdded) at(change.after, "new sorry");
      if (change.axiomsAdded.length) at(change.after, "new axiom");
    }
    for (const declaration of removed) if (isProtected(declaration, rule)) at(declaration, "removed");
  }
  return {
    unchanged,
    added,
    removed,
    moved,
    changed,
    trust: { newAxioms, removedAxioms, newSorry, removedSorry, expectedPlaceholders },
    blastRadius: {
      total: radius.highConfidence.length + radius.indirect.length,
      highConfidence: radius.highConfidence,
      indirect: radius.indirect
    },
    ...protectedChanges ? { protectedChanges } : {}
  };
}

// packages/core/src/normalize.ts
var STATUS_RANK = {
  NOT_RUN: 0,
  RUNNING: 1,
  PASS: 2,
  WARNING: 3,
  FAIL: 4
};
function canonicalProvider(name) {
  const normalized = name.toLowerCase().replace(/[_]+/g, " ").trim();
  if (normalized.includes("nanoda")) return "nanoda";
  if (normalized.includes("comparator")) return "Comparator";
  if (normalized.includes("axle")) return "AXLE";
  if (normalized.includes("lean-action") || normalized.includes("lean action") || normalized.includes("lake")) {
    return "lean-action";
  }
  if (normalized.includes("kernel") || normalized === "lean") return "Lean Kernel";
  return name.trim();
}
function normalizeConclusion(status, conclusion) {
  if (status === "queued" || status === "in_progress" || status === "pending" || status === "waiting" || status === "requested") {
    return "RUNNING";
  }
  if (status !== "completed") return "NOT_RUN";
  switch (conclusion) {
    case "success":
      return "PASS";
    case "failure":
    case "timed_out":
    case "startup_failure":
      return "FAIL";
    case "action_required":
    case "stale":
      return "WARNING";
    default:
      return "NOT_RUN";
  }
}
var PROVIDER_ORDER = ["Lean Kernel", "lean-action", "AXLE", "nanoda", "Comparator"];
function isVerifier(provider) {
  return PROVIDER_ORDER.includes(provider);
}
function aggregateChecks(checks) {
  const byProvider = /* @__PURE__ */ new Map();
  for (const check of checks) {
    const provider = canonicalProvider(check.name);
    if (!isVerifier(provider)) continue;
    const status = normalizeConclusion(check.status, check.conclusion);
    const current = byProvider.get(provider);
    if (!current || STATUS_RANK[status] > STATUS_RANK[current]) byProvider.set(provider, status);
  }
  return [...byProvider.entries()].map(([provider, status]) => ({ provider, status })).sort((left, right) => {
    const leftIndex = PROVIDER_ORDER.indexOf(left.provider);
    const rightIndex = PROVIDER_ORDER.indexOf(right.provider);
    if (leftIndex === -1 && rightIndex === -1) return left.provider.localeCompare(right.provider);
    if (leftIndex === -1) return 1;
    if (rightIndex === -1) return -1;
    return leftIndex - rightIndex;
  });
}

// packages/core/src/recommend.ts
function recommend(diff, providers) {
  const reasons = [];
  const guarded = diff.protectedChanges ?? [];
  if (guarded.length === 1) reasons.push(`protected declaration ${guarded[0].reason}: ${guarded[0].name}`);
  else if (guarded.length > 1) reasons.push(`${guarded.length} changes to protected declarations`);
  const failed = providers.filter((provider) => provider.status === "FAIL");
  for (const provider of failed) reasons.push(`verification failed: ${provider.provider}`);
  if (diff.trust.newSorry.length > 0) reasons.push("new sorry usage");
  if (diff.trust.newAxioms.length > 0) reasons.push("new axiom introduced");
  const real = diff.changed.filter((change) => !change.renameOnly);
  const negations = real.filter((change) => change.statementChanged && change.negated);
  if (negations.length === 1) {
    reasons.push(`statement negated (disproof): ${negations[0]?.after.fullName}`);
  } else if (negations.length > 1) {
    reasons.push(`${negations.length} statements negated (disproofs)`);
  }
  const statementChanges = real.filter(
    (change) => change.statementChanged && !change.negated && !DEFINITION_TYPES.has(change.after.type)
  );
  if (statementChanges.length === 1) {
    reasons.push(`theorem statement changed: ${statementChanges[0]?.after.fullName}`);
  } else if (statementChanges.length > 1) {
    reasons.push(`${statementChanges.length} theorem statements changed`);
  }
  const definitionChanges = real.filter(
    (change) => DEFINITION_TYPES.has(change.after.type) && (change.statementChanged || change.proofChanged)
  );
  if (definitionChanges.length === 1) {
    reasons.push(`definition changed: ${definitionChanges[0]?.after.fullName}`);
  } else if (definitionChanges.length > 1) {
    reasons.push(`${definitionChanges.length} definitions changed`);
  }
  if (diff.removed.length === 1) reasons.push(`declaration removed: ${diff.removed[0]?.fullName}`);
  else if (diff.removed.length > 1) reasons.push(`${diff.removed.length} declarations removed`);
  for (const provider of providers) {
    if (provider.status === "WARNING") reasons.push(`verification warning: ${provider.provider}`);
  }
  if (failed.length > 0) return { status: "FAILED", reasons };
  if (reasons.length > 0) return { status: "REVIEW_REQUIRED", reasons };
  const running = providers.filter((provider) => provider.status === "RUNNING");
  if (running.length === 0 && providers.some((provider) => provider.status === "PASS")) {
    return { status: "VERIFIED", reasons: [] };
  }
  if (running.length > 0) {
    return { status: "NO_CHECKS", reasons: running.map((provider) => `${provider.provider} is running`) };
  }
  return { status: "NO_CHECKS", reasons: [] };
}

// packages/core/src/digest.ts
var import_node_crypto = require("node:crypto");
function sha256(text) {
  return (0, import_node_crypto.createHash)("sha256").update(text).digest("hex");
}

// packages/core/src/hash.ts
function normalizeWhitespace(text) {
  return text.replace(/\s+/g, " ").trim();
}
function shortHash(hash2) {
  return hash2.slice(0, 7);
}

// packages/core/src/report.ts
var REPORT_MARKER = "<!-- lemryn -->";
var STATUS_LABEL = {
  PASS: "\u2713",
  FAIL: "\u2717",
  WARNING: "\u26A0",
  RUNNING: "running",
  NOT_RUN: "Not Run"
};
var LIST_LIMIT = 50;
function capped(items) {
  return items.slice(0, LIST_LIMIT);
}
function overflow(items) {
  return items.length > LIST_LIMIT ? [`- \u2026and ${items.length - LIST_LIMIT} more`] : [];
}
function countDeclarations(count2) {
  return `${count2} ${count2 === 1 ? "declaration" : "declarations"}`;
}
function variablesShown(change) {
  const before = change.before.variables ?? [];
  const after = change.after.variables ?? [];
  if (before.length === after.length && before.every((binder, index2) => binder === after[index2])) return { before: "", after: "" };
  const prefix = (variables) => variables.length > 0 ? `variable ${variables.join(" ")} in ` : "";
  return { before: prefix(before), after: prefix(after) };
}
function declarationLines(change) {
  const lines = [`#### \`${change.after.fullName}\``, ""];
  if (change.renameOnly) {
    lines.push("References renamed only: it now names moved declarations by their new names.", "");
  }
  const statement = !change.statementChanged ? "UNCHANGED" : change.negated ? "NEGATED (disproof)" : "CHANGED";
  lines.push(`Statement: ${statement}`);
  if (change.statementChanged) {
    const shown = variablesShown(change);
    lines.push("", "```lean", `-- before`, shown.before + change.before.statement, `-- after`, shown.after + change.after.statement, "```", "");
  }
  const body = DEFINITION_TYPES.has(change.after.type) ? "Definition body" : "Proof";
  lines.push(`${body}: ${change.proofChanged ? "CHANGED" : "UNCHANGED"}`);
  if (change.dependenciesAdded.length || change.dependenciesRemoved.length) {
    lines.push("", "Dependencies:");
    for (const name of change.dependenciesAdded) lines.push(`+ ${name}`);
    for (const name of change.dependenciesRemoved) lines.push(`- ${name}`);
  } else {
    lines.push("Dependencies: UNCHANGED");
  }
  if (change.axiomsAdded.length || change.axiomsRemoved.length) {
    lines.push("", "Axioms:");
    for (const name of change.axiomsAdded) lines.push(`+ ${name}`);
    for (const name of change.axiomsRemoved) lines.push(`- ${name}`);
  } else {
    lines.push("Axioms: UNCHANGED");
  }
  lines.push(`New sorry usage: ${change.sorryAdded ? "YES" : "NONE"}`);
  lines.push(
    `Statement SHA: ${shortHash(change.after.statementHash)}\u2026`,
    `Proof SHA: ${shortHash(change.after.proofHash)}\u2026`,
    ""
  );
  return lines;
}
var MAX_FLAGGED = 10;
var MAX_STATEMENT_DIFFS = 3;
var STATEMENT_PREVIEW = 100;
function flagsFor(diff) {
  const flags = [];
  for (const change of diff.changed) {
    if (change.renameOnly) continue;
    const at = { name: change.after.fullName, file: change.after.file, line: change.after.line };
    const definition = DEFINITION_TYPES.has(change.after.type);
    if (change.negated) flags.push({ label: "Negated (disproof)", ...at, change });
    else if (definition && (change.statementChanged || change.proofChanged)) flags.push({ label: "Definition changed", ...at, change });
    else if (change.statementChanged) flags.push({ label: "Statement changed", ...at, change });
    if (change.sorryAdded) flags.push({ label: "New `sorry`", ...at });
    if (change.axiomsAdded.length) flags.push({ label: `Now uses axiom ${change.axiomsAdded.map((name) => `\`${name}\``).join(", ")}`, ...at });
  }
  for (const declaration of diff.added) {
    const at = { name: declaration.fullName, file: declaration.file, line: declaration.line };
    if (declaration.type === "axiom") flags.push({ label: "New axiom", ...at });
    else if (diff.trust.newSorry.includes(declaration.fullName)) flags.push({ label: "New `sorry`", ...at });
  }
  for (const declaration of diff.removed) flags.push({ label: "Removed", name: declaration.fullName, file: null, line: null });
  const rank = (label) => ["Negated", "Definition", "Statement", "New axiom", "Now uses axiom", "New `sorry`", "Removed"].findIndex(
    (prefix) => label.startsWith(prefix)
  );
  return flags.map((flag, index2) => ({ flag, index: index2 })).sort((a, b) => rank(a.flag.label) - rank(b.flag.label) || a.index - b.index).map(({ flag }) => flag);
}
var CONTEXT = 24;
function flatten(text) {
  return text.replace(/\s+/g, " ").trim();
}
var TOKEN = /«[^»]*»|[\p{L}_][\p{L}\p{N}_']*[!?]?(?:\.(?:[\p{L}_][\p{L}\p{N}_']*[!?]?|\d+))*|\d+(?:\.\d+)?|[-!#$%&*+/<=>@\\^|~:;.?]+|\s+|./gsu;
function tokenize(text) {
  return text.match(TOKEN) ?? [];
}
var MAX_LCS_CELLS = 4e6;
function words(text) {
  const out = [];
  let lead = "";
  for (const token of tokenize(text)) {
    if (/^\s+$/.test(token)) lead += token;
    else {
      out.push({ lead, text: token });
      lead = "";
    }
  }
  return out;
}
function editScript(a, b) {
  const ops = [];
  const push = (equal, left, right) => {
    const last = ops.at(-1);
    if (last && last.equal === equal) {
      last.a.push(...left);
      last.b.push(...right);
    } else ops.push({ equal, a: [...left], b: [...right] });
  };
  let prefix = 0;
  while (prefix < a.length && prefix < b.length && a[prefix].text === b[prefix].text) prefix += 1;
  let suffix = 0;
  while (suffix < a.length - prefix && suffix < b.length - prefix && a[a.length - 1 - suffix].text === b[b.length - 1 - suffix].text) {
    suffix += 1;
  }
  push(true, a.slice(0, prefix), b.slice(0, prefix));
  const midA = a.slice(prefix, a.length - suffix);
  const midB = b.slice(prefix, b.length - suffix);
  const n = midA.length;
  const m = midB.length;
  if (n * m > MAX_LCS_CELLS) push(false, midA, midB);
  else {
    const width = m + 1;
    const lengths = new Uint32Array((n + 1) * width);
    for (let i2 = n - 1; i2 >= 0; i2 -= 1) {
      for (let j2 = m - 1; j2 >= 0; j2 -= 1) {
        lengths[i2 * width + j2] = midA[i2].text === midB[j2].text ? lengths[(i2 + 1) * width + j2 + 1] + 1 : Math.max(lengths[(i2 + 1) * width + j2], lengths[i2 * width + j2 + 1]);
      }
    }
    let i = 0;
    let j = 0;
    while (i < n && j < m) {
      if (midA[i].text === midB[j].text) push(true, [midA[i++]], [midB[j++]]);
      else if (lengths[(i + 1) * width + j] >= lengths[i * width + j + 1]) push(false, [midA[i++]], []);
      else push(false, [], [midB[j++]]);
    }
    push(false, midA.slice(i), midB.slice(j));
  }
  push(true, a.slice(a.length - suffix), b.slice(b.length - suffix));
  const script = ops.filter((op) => op.a.length || op.b.length);
  const merged = [];
  script.forEach((op, index2) => {
    const between = index2 > 0 && index2 < script.length - 1;
    const symbol = op.equal && op.a.length === 1 && /^[()[\]{}⟨⟩⦃⦄:,]$/u.test(op.a[0].text);
    const last = merged.at(-1);
    if (last && !last.equal && (!op.equal || between && symbol)) {
      last.a.push(...op.a);
      last.b.push(...op.b);
    } else merged.push({ equal: op.equal, a: [...op.a], b: [...op.b] });
  });
  return merged;
}
function sideSegments(ops, side) {
  const out = [];
  const add = (text, changed) => {
    const last = out.at(-1);
    if (last && last.changed === changed && (text || !changed)) last.text += text;
    else out.push({ text, changed });
  };
  for (const op of ops) {
    const tokens = op[side];
    if (!tokens.length) {
      if (!op.equal) add("", true);
      continue;
    }
    if (op.equal) add(tokens.map((token) => token.lead + token.text).join(""), false);
    else {
      add(tokens[0].lead, false);
      add(tokens.map((token, index2) => (index2 ? token.lead : "") + token.text).join(""), true);
    }
  }
  return out.filter((part, index2) => part.text || part.changed && out[index2 - 1]?.changed !== true);
}
function tail(text, size) {
  if (text.length <= size) return text;
  const space = text.lastIndexOf(" ", text.length - size);
  return space === -1 ? text : text.slice(space + 1);
}
function head(text, size) {
  if (text.length <= size) return text;
  const space = text.indexOf(" ", size);
  return space === -1 ? text : text.slice(0, space);
}
function trim(parts) {
  const out = [];
  const anyChange = parts.some((part) => part.changed);
  parts.forEach((part, index2) => {
    if (part.changed || !anyChange) {
      out.push({ ...part });
      return;
    }
    const first = index2 === 0;
    const last = index2 === parts.length - 1;
    let text = part.text;
    if (first) {
      const kept = tail(text, CONTEXT);
      text = kept.length < text.length ? `\u2026 ${kept}` : text;
    } else if (last) {
      const kept = head(text, CONTEXT);
      text = kept.length < text.length ? `${kept} \u2026` : text;
    } else if (text.length > 2 * CONTEXT + 3) {
      const left = head(text, CONTEXT);
      const right = tail(text, CONTEXT);
      if (left.length + right.length + 3 < text.length) text = [left, "\u2026", right].filter(Boolean).join(" ");
    }
    out.push({ text, changed: false });
  });
  let room = STATEMENT_PREVIEW;
  const capped2 = [];
  for (const part of out) {
    if (part.text.length <= room) {
      capped2.push(part);
      room -= part.text.length;
      continue;
    }
    capped2.push({ text: `${Array.from(part.text).slice(0, room).join("")}\u2026`, changed: part.changed });
    break;
  }
  return capped2.filter((part) => part.text.length > 0);
}
function focusStatement(change) {
  const shown = variablesShown(change);
  return focusChange(
    `${shown.before}${change.before.name} ${change.before.statement}`,
    `${shown.after}${change.after.name} ${change.after.statement}`
  );
}
function focusChange(before, after) {
  const ops = editScript(words(flatten(before)), words(flatten(after)));
  const beforeParts = trim(sideSegments(ops, "a"));
  const afterParts = trim(sideSegments(ops, "b"));
  const plain = (parts) => parts.map((part) => part.text).join("");
  return { before: plain(beforeParts), after: plain(afterParts), beforeParts, afterParts };
}
function escapeHtml(text) {
  return text.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;");
}
function excerptHtml(parts, removed) {
  return parts.map((part) => {
    const text = escapeHtml(part.text);
    if (!part.changed) return text;
    return removed ? `<del><mark>${text}</mark></del>` : `<mark>${text}</mark>`;
  }).join("");
}
function count(n, one, many) {
  return `${n.toLocaleString("en-US")} ${n === 1 ? one : many}`;
}
function location(flag, repository, sha) {
  if (!flag.file || !flag.line) return "";
  const short = `${flag.file.split("/").at(-1)}:${flag.line}`;
  if (!repository || !sha) return ` \xB7 \`${short}\``;
  return ` \xB7 [${short}](https://github.com/${repository}/blob/${sha}/${flag.file}#L${flag.line})`;
}
function renderReport(input) {
  const { diff, providers, recommendation } = input;
  const passed = providers.filter((provider) => provider.status === "PASS").length;
  const running = providers.filter((provider) => provider.status === "RUNNING");
  const failed = providers.filter((provider) => provider.status === "FAIL");
  const waitingOnCi = recommendation.status === "NO_CHECKS" && running.length > 0;
  const statusLabel = input.staticOnly && recommendation.status === "NO_CHECKS" ? "NO FLAGS" : recommendation.status.replaceAll("_", " ");
  const statusText = waitingOnCi ? "CI RUNNING" : statusLabel;
  const icon = waitingOnCi ? "\u23F3" : recommendation.status === "VERIFIED" ? "\u2705" : recommendation.status === "FAILED" ? "\u274C" : recommendation.status === "NO_CHECKS" ? input.staticOnly ? "\u2705" : "\u26AA" : "\u26A0\uFE0F";
  const real = diff.changed.filter((change) => !change.renameOnly);
  const negated = real.filter((change) => change.negated).length;
  const definitions = real.filter(
    (change) => DEFINITION_TYPES.has(change.after.type) && (change.statementChanged || change.proofChanged)
  ).length;
  const statements = real.filter(
    (change) => change.statementChanged && !change.negated && !DEFINITION_TYPES.has(change.after.type)
  ).length;
  const proofOnly = diff.changed.filter(isProofOnly).length;
  const bold = [
    negated ? count(negated, "statement negated", "statements negated") : "",
    statements ? count(statements, "statement changed", "statements changed") : "",
    definitions ? count(definitions, "definition changed", "definitions changed") : "",
    diff.trust.newSorry.length ? count(diff.trust.newSorry.length, "new `sorry`", "new `sorry`") : "",
    diff.trust.newAxioms.length ? count(diff.trust.newAxioms.length, "new axiom", "new axioms") : "",
    diff.removed.length ? count(diff.removed.length, "removed", "removed") : ""
  ].filter(Boolean);
  const plain = [
    proofOnly ? count(proofOnly, "proof rewritten", "proofs rewritten") : "",
    diff.added.length - (diff.trust.expectedPlaceholders?.length ?? 0) > 0 ? count(diff.added.length - (diff.trust.expectedPlaceholders?.length ?? 0), "added", "added") : "",
    diff.trust.expectedPlaceholders?.length ? count(diff.trust.expectedPlaceholders.length, "new statement with its expected `sorry`", "new statements with their expected `sorry`") : "",
    diff.moved?.length ? count(diff.moved.length, "moved", "moved") : "",
    // With part of the repository read, "unchanged" would undercount, so it moves to Details.
    !input.coverage || input.coverage.mode === "full" ? count(diff.unchanged, "unchanged", "unchanged") : "",
    diff.trust.newSorry.length || diff.trust.newAxioms.length ? "" : "\u2713 no new `sorry` or axioms"
  ].filter(Boolean);
  const checks = input.staticOnly ? "" : providers.length ? `checks: ${providers.map((provider) => `${provider.provider} ${STATUS_LABEL[provider.status]}`).join(", ")}` : "";
  const counts = [...bold.map((part) => `**${part}**`), ...plain, checks].filter(Boolean).join(" \xB7 ");
  const head2 = input.headSha ? [`<!-- lemryn-head: ${input.headSha} -->`] : [];
  const guarded = diff.protectedChanges ?? [];
  const lines = guarded.length ? [
    REPORT_MARKER,
    ...head2,
    "## \u{1F6D1} Lemryn \xB7 PROTECTED STATEMENT CHANGED",
    "",
    `This pull request changes ${guarded.length === 1 ? "a declaration" : `${guarded.length} declarations`} the repository protects:`,
    "",
    ...guarded.map(
      (change) => `- **${change.reason[0].toUpperCase()}${change.reason.slice(1)}** \xB7 \`${change.name}\`${location({ file: change.file, line: change.line }, input.repository, input.headSha)}`
    ),
    "",
    counts,
    ""
  ] : [REPORT_MARKER, ...head2, `## ${icon} Lemryn \xB7 ${statusText}`, "", counts, ""];
  const flags = flagsFor(diff);
  if (flags.length === 0) {
    lines.push("No statement, definition, `sorry` or axiom changes. Nothing here needs a closer look.", "");
  } else {
    let diffs = 0;
    for (const flag of flags.slice(0, MAX_FLAGGED)) {
      lines.push(`- **${flag.label}** \xB7 \`${flag.name}\`${location(flag, input.repository, input.headSha)}`);
      const change = flag.change;
      const bodyOnly = change && !change.statementChanged && change.proofChanged && DEFINITION_TYPES.has(change.after.type);
      if (change && (change.statementChanged || bodyOnly) && diffs < MAX_STATEMENT_DIFFS) {
        diffs += 1;
        const focus = bodyOnly ? focusChange(`${change.before.name} := ${change.before.proof}`, `${change.after.name} := ${change.after.proof}`) : focusStatement(change);
        lines.push(`  <pre>- ${excerptHtml(focus.beforeParts, true)}`, `  + ${excerptHtml(focus.afterParts, false)}</pre>`);
      }
    }
    if (flags.length > MAX_FLAGGED) lines.push(`- \u2026and ${flags.length - MAX_FLAGGED} more under Details`);
    lines.push("");
  }
  if (failed.length > 0) lines.push(`\u274C ${failed.map((provider) => provider.provider).join(", ")} failed.`, "");
  const headSha = input.headSha ? ` @ \`${input.headSha.slice(0, 7)}\`` : "";
  lines.push(
    "<details>",
    "<summary>Details: checks, blast radius, every declaration</summary>",
    "",
    `Comparing \`${input.baseRef}\` \u2192 \`${input.headRef}\`${headSha}.`,
    "",
    "**Semantic changes**",
    "",
    `\u2713 ${diff.unchanged} declarations unchanged${input.coverage && input.coverage.mode !== "full" ? " in the files read" : ""}`,
    "",
    ...coverageNote(input.coverage),
    // A real list: lines starting with "+" or "-" would otherwise become stray bullets on GitHub.
    `- ${countDeclarations(diff.added.length)} added`,
    `- ${countDeclarations(diff.changed.length)} changed`,
    `- ${countDeclarations(diff.removed.length)} removed`,
    "",
    "**Trust**",
    ""
  );
  if (diff.trust.newAxioms.length === 0 && diff.trust.newSorry.length === 0 && diff.trust.removedAxioms.length === 0) {
    lines.push("\u2713 no new axioms", "\u2713 no new sorry");
  } else {
    if (diff.trust.newAxioms.length > 0) {
      const label = diff.trust.newAxioms.length === 1 ? "1 new axiom" : `${diff.trust.newAxioms.length} new axioms`;
      lines.push(`\u26A0 ${label}`);
      for (const axiom of diff.trust.newAxioms) lines.push(`- \`${axiom}\``);
    } else {
      lines.push("\u2713 no new axioms");
    }
    if (diff.trust.newSorry.length > 0) {
      lines.push(`\u26A0 new sorry usage: ${diff.trust.newSorry.length}`);
      for (const name of diff.trust.newSorry) lines.push(`- \`${name}\``);
    } else {
      lines.push("\u2713 no new sorry");
    }
  }
  lines.push("", "**Verification**", "");
  if (input.staticOnly) {
    lines.push("_Lemryn reads the Lean source only. Build and kernel results are in this pull request's CI checks._");
  } else if (providers.length === 0) {
    lines.push("_No verification results ingested yet._");
  } else {
    for (const provider of providers) {
      lines.push(`- ${provider.provider}: ${STATUS_LABEL[provider.status]}`);
    }
    if (failed.length > 0) {
      lines.push(
        "",
        `Overall: ${failed.map((provider) => provider.provider).join(", ")} failed${passed > 0 ? `; ${passed} other checker${passed === 1 ? "" : "s"} passed` : ""}.`
      );
    } else if (running.length > 0 && passed === 0) {
      lines.push("", `${running.map((provider) => provider.provider).join(", ")} ${running.length === 1 ? "is" : "are"} still running.`);
    } else {
      lines.push("", `Overall: verified by ${passed} checker${passed === 1 ? "" : "s"}.`);
    }
  }
  lines.push(
    "",
    "**Blast radius**",
    "",
    `${diff.blastRadius.total} downstream declarations (high confidence: ${diff.blastRadius.highConfidence.length}, indirect: ${diff.blastRadius.indirect.length})`,
    "",
    ...diff.changed.some(isProofOnly) ? ["_Proof-only changes to theorems are not counted: dependents rely on the statement, not the proof._", ""] : [],
    "_Reachability follows declaration references in source. It is not a kernel dependency graph._",
    "",
    "**Merge recommendation**",
    "",
    `${statusLabel}`
  );
  if (recommendation.reasons.length === 0) lines.push("", "No trust regression detected.");
  else {
    lines.push("");
    for (const reason of recommendation.reasons) lines.push(`- ${reason}`);
  }
  lines.push("");
  if (diff.added.length) {
    lines.push("**Added**", "");
    for (const declaration of capped(diff.added)) {
      lines.push(`- \`${declaration.fullName}\` (${declaration.type}) \`${declaration.file}:${declaration.line}\``);
    }
    lines.push(...overflow(diff.added));
    lines.push("");
  }
  if (diff.removed.length) {
    lines.push("**Removed**", "");
    for (const declaration of capped(diff.removed)) lines.push(`- \`${declaration.fullName}\` (${declaration.type})`);
    lines.push(...overflow(diff.removed));
    lines.push("");
  }
  if (diff.moved?.length) {
    lines.push("**Moved or renamed** (unchanged content)", "");
    for (const move of diff.moved) {
      lines.push(`- \`${move.from.fullName}\` \u2192 \`${move.to.fullName}\` (\`${move.to.file}:${move.to.line}\`)`);
    }
    lines.push("");
  }
  const ordered = [...diff.changed].sort((left, right) => Number(isProofOnly(left)) - Number(isProofOnly(right)));
  for (const change of capped(ordered)) lines.push(...declarationLines(change));
  if (ordered.length > LIST_LIMIT) lines.push(`\u2026and ${ordered.length - LIST_LIMIT} more changed declarations.`, "");
  if (diff.blastRadius.highConfidence.length || diff.blastRadius.indirect.length) {
    lines.push("**Downstream**", "");
    const downstream = [
      ...diff.blastRadius.highConfidence.map((name) => `${name} (direct)`),
      ...diff.blastRadius.indirect.map((name) => `${name} (indirect)`)
    ];
    for (const entry of capped(downstream)) lines.push(`- ${entry}`);
    lines.push(...overflow(downstream));
    lines.push("");
  }
  lines.push("</details>", "");
  const footer = [];
  if (input.feedbackUrl) {
    const join4 = input.feedbackUrl.includes("?") ? "&" : "?";
    footer.push(`**Was this right?** [\u{1F44D} Yes](${input.feedbackUrl}${join4}v=up) \xB7 [\u{1F44E} No](${input.feedbackUrl}${join4}v=down)`);
  }
  if (input.reportUrl) footer.push(`[Full report \u2192](${input.reportUrl})`);
  if (footer.length) lines.push(footer.join(" \xB7 "), "");
  if (input.staticOnly) {
    lines.push("<sub>Posted by the Lemryn GitHub Action. Reads Lean source, not the kernel; build results stay in CI.</sub>", "");
  }
  return lines.join("\n");
}
function coverageNote(coverage) {
  if (!coverage || coverage.mode === "full") return [];
  const total = coverage.filesTotal.toLocaleString("en-US");
  if (coverage.mode === "affected") {
    return [
      `Read ${coverage.filesRead.toLocaleString("en-US")} of ${total} Lean files: ${coverage.changedFiles === 1 ? "the file this pull request changed and every file that imports it" : `the ${coverage.changedFiles.toLocaleString("en-US")} files this pull request changed and every file that imports them`}. The others cannot use anything that changed.`,
      ""
    ];
  }
  return [
    `Read only the ${coverage.changedFiles === 1 ? "changed file" : `${coverage.changedFiles.toLocaleString("en-US")} changed files`} of ${total}: the files importing them were too large to read in one run, so what depends on the change is not counted.`,
    ""
  ];
}

// packages/core/src/canonical.ts
var OPEN2 = { "(": ")", "[": "]", "{": "}", "\u27E8": "\u27E9", "\u2983": "\u2984" };
var CLOSE = new Set(Object.values(OPEN2));
var BLOCKERS = /(?:^|\s)(?:≤|<|=|≠|≥|>|∈|∉|⊆|⊂|∣|≡|=>|>>|<\||\$)(?:\s|$)|[,¬∀∃λ↦∑∏⋃⋂∫⨆⨅]|\bfun\b/;
var FLIP = { "\u2265": "\u2264", ">": "<" };
function parse(text, start, close) {
  const parts = [];
  let buffer = "";
  let index2 = start;
  while (index2 < text.length) {
    const char = text[index2];
    if (close !== null && char === close) {
      if (buffer) parts.push({ text: buffer });
      return { parts, end: index2 };
    }
    if (CLOSE.has(char)) {
      buffer += text.slice(index2);
      index2 = text.length;
      break;
    }
    const closing = OPEN2[char];
    if (closing) {
      if (buffer) parts.push({ text: buffer });
      buffer = "";
      const inner = parse(text, index2 + 1, closing);
      if (inner.end >= text.length) {
        parts.push({ text: text.slice(index2) });
        return { parts, end: text.length };
      }
      parts.push({ text: "", group: { open: char, close: closing, parts: inner.parts } });
      index2 = inner.end + 1;
      continue;
    }
    buffer += char;
    index2 += 1;
  }
  if (buffer) parts.push({ text: buffer });
  return { parts, end: index2 };
}
function segments(parts) {
  const out = [];
  let items = [];
  const pattern = /\s(∧|∨|→|↔|<->|->)(?=\s)|(:)/;
  for (const part of parts) {
    if (part.group) {
      items.push(part);
      continue;
    }
    let rest = part.text;
    while (rest) {
      const match = pattern.exec(rest);
      if (!match) {
        items.push({ text: rest });
        break;
      }
      const before = rest.slice(0, match.index);
      if (before) items.push({ text: before });
      out.push({ items, separator: match[1] ?? match[2] });
      items = [];
      rest = rest.slice(match.index + match[0].length);
    }
  }
  out.push({ items, separator: "" });
  return out;
}
function render(parts) {
  return parts.map((part) => part.group ? `${part.group.open}${canonicalLevel(part.group.parts)}${part.group.close}` : part.text).join("");
}
function flipSegment(items) {
  const rendered = render(items);
  const level = items.map((part) => part.group ? " _ " : part.text).join("");
  const relations = level.match(/\s(?:≥|>)\s/g) ?? [];
  if (relations.length !== 1) return rendered;
  const at = items.findIndex((part) => !part.group && /\s(?:≥|>)\s/.test(part.text));
  const pivot = items[at];
  const found = /\s(≥|>)\s/.exec(pivot.text);
  const rest = level.replace(/\s(?:≥|>)\s/, "  ");
  if (BLOCKERS.test(rest)) return rendered;
  const left = render(items.slice(0, at)) + pivot.text.slice(0, found.index);
  const right = pivot.text.slice(found.index + found[0].length) + render(items.slice(at + 1));
  if (!left.trim() || !right.trim()) return rendered;
  return ` ${right.trim()} ${FLIP[found[1]]} ${left.trim()} `;
}
function canonicalLevel(parts) {
  return segments(parts).map(({ items, separator }) => `${flipSegment(items)}${separator ? ` ${separator} ` : ""}`).join("");
}
function balanced(text) {
  const stack = [];
  for (const char of text) {
    const closing = OPEN2[char];
    if (closing) stack.push(closing);
    else if (CLOSE.has(char) && stack.pop() !== char) return false;
  }
  return stack.length === 0;
}
function canonicalStatement(statement) {
  if (!balanced(statement)) return statement.replace(/\s+/g, " ").trim();
  const { parts } = parse(statement, 0, null);
  return canonicalLevel(parts).replace(/\s+/g, " ").replace(/([([{⟨⦃]) /g, "$1").replace(/ ([)\]}⟩⦄])/g, "$1").trim();
}
var IDENT_START = "\\p{L}_";
var IDENT_REST = "\\p{L}\\p{N}_'!?\\u2080-\\u209C\\u1D62-\\u1D6A";
var SEGMENT = `[${IDENT_START}][${IDENT_REST}]*`;
var DOTTED = new RegExp(`(?<![${IDENT_REST}.])(${SEGMENT}(?:\\.${SEGMENT})+)`, "gu");
var SINGLE = new RegExp(`(?<![${IDENT_REST}.])${SEGMENT}`, "gu");
function stripOpenPrefixes(text, prefixes) {
  const strip = [...new Set([...prefixes].filter(Boolean))].sort((a, b) => b.length - a.length);
  if (!strip.length) return text;
  return text.replace(DOTTED, (name) => {
    const bare = name.startsWith("_root_.") ? name.slice("_root_.".length) : name;
    for (const prefix of strip) {
      if (bare.startsWith(`${prefix}.`) && bare.length > prefix.length + 1) return bare.slice(prefix.length + 1);
    }
    return bare;
  });
}
function resolvablePrefixes(namespace, opens) {
  const parts = namespace ? namespace.split(".") : [];
  const enclosing2 = parts.map((_, index2) => parts.slice(0, index2 + 1).join("."));
  const out = new Set(enclosing2);
  for (const open of opens) {
    out.add(open);
    for (const base of [...enclosing2, ...opens]) if (base !== open) out.add(`${base}.${open}`);
  }
  return [...out];
}
function alphaRenameBinders(text, names2) {
  const index2 = /* @__PURE__ */ new Map();
  for (const name of names2) if (name !== "_" && !index2.has(name)) index2.set(name, index2.size);
  if (!index2.size) return text;
  return text.replace(SINGLE, (name, offset) => {
    const position = index2.get(name);
    if (position === void 0) return name;
    if (/^\s*:=/.test(text.slice(offset + name.length, offset + name.length + 4)) && /\(\s*$/.test(text.slice(Math.max(0, offset - 3), offset))) return name;
    return `\u25CA${position}\u25CA`;
  });
}
var ARG_OPEN = { "(": ")", "{": "}", "[": "]", "\u27E8": "\u27E9", "\u2983": "\u2984" };
var STOP_WORDS = /* @__PURE__ */ new Set(["then", "else", "with", "do", "at", "in", "fun", "from", "by", "if", "match", "let", "have", "show", "using", "deriving", "where"]);
var ATOM = new RegExp(`^(?:\\.?[${IDENT_START}\\p{N}\u25CA][${IDENT_REST}.\u25CA]*)`, "u");
var NAMED = new RegExp(`^\\(\\s*(${SEGMENT})\\s*:=([\\s\\S]*)\\)$`, "u");
var CALLEE = new RegExp(`(?<![${IDENT_REST}.\u25CA])${SEGMENT}(?:\\.${SEGMENT})*(?![${IDENT_REST}.])`, "gu");
function group(text, start) {
  const open = text[start];
  const close = ARG_OPEN[open];
  let depth = 0;
  for (let i = start; i < text.length; i += 1) {
    if (text[i] === open) depth += 1;
    else if (text[i] === close) {
      depth -= 1;
      if (depth === 0) return i + 1;
    }
  }
  return null;
}
function positional(value) {
  const trimmed = value.trim();
  if (ATOM.test(trimmed) && ATOM.exec(trimmed)[0] === trimmed) return trimmed;
  const first = trimmed[0] ?? "";
  if (ARG_OPEN[first] && group(trimmed, 0) === trimmed.length) return trimmed;
  return `(${trimmed})`;
}
function positionalArguments(text, paramsOf) {
  if (!/\(\s*[^\s():]+\s*:=/u.test(text)) return text;
  let out = "";
  let last = 0;
  for (const match of text.matchAll(CALLEE)) {
    const start = match.index;
    if (start < last) continue;
    const params = paramsOf(match[0]);
    if (!params) continue;
    const args = [];
    let cursor = start + match[0].length;
    let end = cursor;
    while (cursor < text.length) {
      let next2 = cursor;
      while (next2 < text.length && /\s/.test(text[next2])) next2 += 1;
      const char = text[next2] ?? "";
      let stop = null;
      if (ARG_OPEN[char]) stop = group(text, next2);
      else {
        const atom = ATOM.exec(text.slice(next2))?.[0];
        if (atom && !STOP_WORDS.has(atom)) stop = next2 + atom.length;
      }
      if (stop === null) break;
      const raw = text.slice(next2, stop);
      const named = char === "(" ? NAMED.exec(raw) : null;
      args.push(named ? { text: named[2], name: named[1] } : { text: raw });
      cursor = stop;
      end = stop;
    }
    const namedArgs = new Map(args.filter((arg) => arg.name).map((arg) => [arg.name, arg.text]));
    if (namedArgs.size === 0 || [...namedArgs.keys()].some((name) => !params.includes(name))) continue;
    const queue = args.filter((arg) => !arg.name).map((arg) => arg.text);
    const filled = [];
    let gap = false;
    for (const param of params) {
      const value = namedArgs.get(param) ?? queue.shift();
      if (value === void 0) {
        gap = [...namedArgs.keys()].some((name) => params.indexOf(name) > params.indexOf(param));
        break;
      }
      filled.push(namedArgs.has(param) ? positional(value) : value);
    }
    if (gap) continue;
    filled.push(...queue);
    out += `${text.slice(last, start)}${match[0]} ${filled.join(" ")}`;
    last = end;
  }
  return out + text.slice(last);
}

// packages/core/src/modules.ts
function moduleIndex(paths2) {
  const index2 = /* @__PURE__ */ new Map();
  for (const path of paths2) {
    const parts = leanModuleName(path).split(".");
    index2.set(parts.join("."), path);
    for (let start = 1; start < parts.length && /^[a-z]/.test(parts[start - 1]); start += 1) {
      const name = parts.slice(start).join(".");
      if (!index2.has(name)) index2.set(name, path);
    }
  }
  return index2;
}
function leanModuleName(path) {
  return path.replace(/\.lean$/, "").split("/").join(".");
}
var IMPORT_LINE = /^\s*(?:(?:public|private|meta)\s+)*import\s+(.*)$/;
function importsOnLine(line) {
  const match = IMPORT_LINE.exec(line);
  if (!match) return [];
  return match[1].replace(/--.*$/, "").split(/\s+/).filter((name) => name && name !== "all" && /^[\p{L}_«][\p{L}\p{N}_'.«»!?]*$/u.test(name));
}

// packages/core/src/mask.ts
function maskNonCode(source) {
  const out = source.split("");
  let i = 0;
  const n = source.length;
  while (i < n) {
    if (source[i] === "-" && source[i + 1] === "-") {
      out[i] = " ";
      out[i + 1] = " ";
      i += 2;
      while (i < n && source[i] !== "\n") {
        out[i] = " ";
        i += 1;
      }
      continue;
    }
    if (source[i] === "/" && source[i + 1] === "-") {
      let depth = 1;
      out[i] = " ";
      out[i + 1] = " ";
      i += 2;
      while (i < n && depth > 0) {
        if (source[i] === "/" && source[i + 1] === "-") {
          depth += 1;
          out[i] = " ";
          out[i + 1] = " ";
          i += 2;
          continue;
        }
        if (source[i] === "-" && source[i + 1] === "/") {
          depth -= 1;
          out[i] = " ";
          out[i + 1] = " ";
          i += 2;
          continue;
        }
        if (source[i] !== "\n") out[i] = " ";
        i += 1;
      }
      continue;
    }
    if (source[i] === '"') {
      out[i] = " ";
      i += 1;
      while (i < n) {
        if (source[i] === "\\") {
          out[i] = " ";
          if (i + 1 < n) {
            if (source[i + 1] !== "\n") out[i + 1] = " ";
            i += 2;
            continue;
          }
          i += 1;
          continue;
        }
        if (source[i] === '"') {
          out[i] = " ";
          i += 1;
          break;
        }
        if (source[i] !== "\n") out[i] = " ";
        i += 1;
      }
      continue;
    }
    i += 1;
  }
  return out.join("");
}

// packages/core/src/parse.ts
var NAMED_ARGUMENT = /\(\s*[^\s():]+\s*:=/u;
var DECL_KEYWORDS = Object.assign(/* @__PURE__ */ Object.create(null), {
  theorem: "theorem",
  lemma: "lemma",
  def: "definition",
  definition: "definition",
  abbrev: "definition",
  opaque: "definition",
  axiom: "axiom",
  instance: "instance",
  example: "example",
  inductive: "inductive",
  structure: "structure",
  class: "class"
});
var MODIFIERS = /* @__PURE__ */ new Set([
  "private",
  "protected",
  "public",
  "noncomputable",
  "unsafe",
  "partial",
  "scoped",
  "local"
]);
var BOUNDARY_WORDS = /* @__PURE__ */ new Set([
  "import",
  "open",
  "export",
  "variable",
  "universe",
  "set_option",
  "include",
  "omit",
  "mutual",
  "add_decl_doc",
  // Commands that are not declarations but still end the one before them.
  "attribute",
  "deriving",
  "alias",
  "notation",
  "infix",
  "infixl",
  "infixr",
  "prefix",
  "postfix",
  "macro",
  "macro_rules",
  "syntax",
  "elab",
  "elab_rules",
  "initialize",
  "declare_syntax_cat",
  "library_note",
  "assert_not_exists",
  "compile_inductive",
  "suppress_compilation",
  "run_cmd"
]);
var IDENTIFIER2 = new RegExp("(?:_|\\p{L})(?:_|\\p{L}|\\p{N}|'|!|\\?)*(?:\\.(?:_|\\p{L})(?:_|\\p{L}|\\p{N}|'|!|\\?)*)*", "gu");
function isIdentStart(char) {
  return Boolean(char && new RegExp("^(?:_|\\p{L})$", "u").test(char));
}
function isIdentContinue(char) {
  return Boolean(char && new RegExp("^(?:_|\\p{L}|\\p{N}|'|!|\\?)$", "u").test(char));
}
function charAt(text, index2) {
  const point = text.codePointAt(index2);
  return point === void 0 ? void 0 : String.fromCodePoint(point);
}
function readWord(text, index2) {
  const first = charAt(text, index2);
  if (!first || !isIdentStart(first)) return null;
  let end = index2 + first.length;
  for (let next2 = charAt(text, end); next2 && isIdentContinue(next2); next2 = charAt(text, end)) end += next2.length;
  return { word: text.slice(index2, end), end };
}
function readQualified(text, index2) {
  const first = readWord(text, index2);
  if (!first) return null;
  let name = first.word;
  let end = first.end;
  while (text[end] === ".") {
    const next2 = readWord(text, end + 1);
    if (!next2) break;
    name += `.${next2.word}`;
    end = next2.end;
  }
  return { name, end };
}
function skipBalanced(text, openIndex) {
  const open = text[openIndex];
  const close = open === "[" ? "]" : open === "(" ? ")" : open === "{" ? "}" : null;
  if (!close) return openIndex + 1;
  let depth = 0;
  for (let i = openIndex; i < text.length; i += 1) {
    if (text[i] === open) depth += 1;
    else if (text[i] === close) {
      depth -= 1;
      if (depth === 0) return i + 1;
    }
  }
  return text.length;
}
function skipAttributes(text, index2) {
  let cursor = index2;
  while (cursor < text.length) {
    let look = cursor;
    while (text[look] === " " || text[look] === "	") look += 1;
    if (text[look] === "@" && text[look + 1] === "[") {
      cursor = skipBalanced(text, look + 1);
      continue;
    }
    return cursor;
  }
  return cursor;
}
function skipInlineSpace(text, index2) {
  let cursor = index2;
  while (text[cursor] === " " || text[cursor] === "	") cursor += 1;
  return cursor;
}
function tryParseCommand(text, index2) {
  let cursor = skipInlineSpace(text, skipAttributes(text, index2));
  const modifiers = [];
  while (true) {
    const word2 = readWord(text, cursor);
    if (!word2 || !MODIFIERS.has(word2.word)) break;
    modifiers.push(word2.word);
    cursor = skipInlineSpace(text, word2.end);
  }
  if (text[cursor] === "#") return { kind: "boundary" };
  const word = readWord(text, cursor);
  if (!word) return modifiers.length > 0 ? { kind: "boundary" } : null;
  if (word.word === "namespace") {
    const name = readQualified(text, skipInlineSpace(text, word.end));
    if (!name) return { kind: "boundary" };
    return { kind: "namespace", name: name.name };
  }
  if (word.word === "section") {
    const name = readQualified(text, skipInlineSpace(text, word.end));
    return { kind: "section", name: name?.name ?? null };
  }
  if (word.word === "end") {
    const name = readQualified(text, skipInlineSpace(text, word.end));
    return { kind: "end", name: name?.name ?? null };
  }
  if (word.word === "open") return { kind: "open", names: readOpenNames(text, word.end) };
  if (word.word === "variable") return { kind: "variable" };
  if (word.word === "include" || word.word === "omit") return { kind: word.word };
  if (BOUNDARY_WORDS.has(word.word)) return { kind: "boundary" };
  const declType = DECL_KEYWORDS[word.word];
  if (!declType) return null;
  const afterKeyword = skipInlineSpace(text, word.end);
  const qualified = readQualified(text, afterKeyword);
  const nameIsKeyword = qualified ? qualified.name in DECL_KEYWORDS || BOUNDARY_WORDS.has(qualified.name) : false;
  const hasName = Boolean(qualified) && !nameIsKeyword && !text.slice(word.end, afterKeyword).includes("\n");
  return {
    kind: "declaration",
    declType,
    name: hasName && qualified ? qualified.name : null,
    nameEnd: hasName && qualified ? qualified.end : word.end,
    modifiers
  };
}
var OPEN_SYNTAX = /* @__PURE__ */ new Set(["scoped", "in", "hiding", "renaming", "private"]);
function readOpenNames(text, index2) {
  const names2 = [];
  let cursor = skipInlineSpace(text, index2);
  while (cursor < text.length && text[cursor] !== "\n") {
    if (text[cursor] === "(" || text[cursor] === "[") break;
    const name = readQualified(text, cursor);
    if (!name) break;
    if (name.name === "hiding" || name.name === "renaming" || name.name === "in") break;
    if (!OPEN_SYNTAX.has(name.name)) names2.push(name.name);
    cursor = skipInlineSpace(text, name.end);
  }
  return names2;
}
var CLOSERS = { "(": ")", "{": "}", "[": "]", "\u2983": "\u2984" };
function leadingBinders(text) {
  const binders = [];
  let cursor = 0;
  while (cursor < text.length) {
    while (cursor < text.length && /\s/.test(text[cursor] ?? "")) cursor += 1;
    const open = text[cursor] ?? "";
    const close = CLOSERS[open];
    if (!close) break;
    let depth = 0;
    let end = cursor;
    for (; end < text.length; end += 1) {
      if (text[end] === open) depth += 1;
      else if (text[end] === close) {
        depth -= 1;
        if (depth === 0) break;
      }
    }
    const inner = text.slice(cursor + 1, end);
    const raw = text.slice(cursor, end + 1).replace(/\s+/g, " ").trim();
    let colon = -1;
    let level = 0;
    for (let i = 0; i < inner.length; i += 1) {
      const char = inner[i];
      if (char === "(" || char === "{" || char === "[" || char === "\u2983") level += 1;
      else if (char === ")" || char === "}" || char === "]" || char === "\u2984") level -= 1;
      else if (level === 0 && char === ":" && inner[i + 1] !== "=") {
        colon = i;
        break;
      }
    }
    const instance = open === "[";
    const names2 = colon === -1 ? instance ? [] : inner.trim().split(/\s+/).filter(Boolean) : inner.slice(0, colon).trim().split(/\s+/).filter(Boolean);
    if (!instance && colon !== -1 && names2.length > 1) {
      const type = inner.slice(colon + 1).replace(/\s+/g, " ").trim();
      for (const name of names2) binders.push({ text: `${open}${name} : ${type}${close}`, names: [name], instance });
    } else {
      binders.push({ text: raw, names: names2, instance });
    }
    cursor = end + 1;
  }
  return { binders, end: cursor };
}
function identifiersOf(text) {
  const found = /* @__PURE__ */ new Set();
  for (const match of text.matchAll(IDENTIFIER2)) {
    found.add(match[0]);
    found.add(match[0].split(".")[0] ?? match[0]);
  }
  return found;
}
function effectiveSignature(statement, variables, options = {}) {
  const own = leadingBinders(statement);
  const rest = statement.slice(own.end).trim();
  return [...sectionBinders(statement, variables, options), ...own.binders.map((binder) => binder.text), rest].join(" ").trim();
}
function sectionBinders(statement, variables, options = {}) {
  if (variables.length === 0) return [];
  const own = leadingBinders(statement);
  const rest = statement.slice(own.end).trim();
  const ownNames = new Set(own.binders.flatMap((binder) => binder.names));
  const mentioned = identifiersOf([...own.binders.map((binder) => binder.text), rest].join(" "));
  for (const name of options.include ?? []) mentioned.add(name);
  if (options.bodyMentions) for (const name of identifiersOf(options.bodyMentions)) mentioned.add(name);
  const omitted = new Set([...options.omit ?? []].map((entry) => entry.replace(/\s+/g, " ").trim()));
  const candidates = variables.filter(
    (binder) => (!binder.names.some((name) => ownNames.has(name)) || binder.instance) && !omitted.has(binder.text) && !binder.names.some((name) => omitted.has(name))
  );
  const variableNames = new Set(candidates.flatMap((binder) => binder.names));
  const included = /* @__PURE__ */ new Set();
  let grew = true;
  while (grew) {
    grew = false;
    candidates.forEach((binder, index2) => {
      if (included.has(index2)) return;
      const named = binder.names.some((name) => mentioned.has(name));
      const about = [...identifiersOf(binder.text)].filter((name) => variableNames.has(name));
      const aboutIncluded = binder.instance && about.length > 0 && about.every((name) => mentioned.has(name));
      if (named || aboutIncluded) {
        included.add(index2);
        for (const name of identifiersOf(binder.text)) mentioned.add(name);
        grew = true;
      }
    });
  }
  const ownTexts = new Set(own.binders.map((binder) => binder.text));
  const seen = /* @__PURE__ */ new Set();
  return candidates.filter((_, index2) => included.has(index2)).map((binder) => binder.text).filter((text) => !ownTexts.has(text) && (seen.has(text) ? false : (seen.add(text), true)));
}
function attributesIn(text) {
  const found = [];
  let at = text.indexOf("@[");
  while (at !== -1) {
    const end = skipBalanced(text, at + 1);
    found.push(text.slice(at + 2, end - 1).replace(/\s+/g, " ").trim());
    at = text.indexOf("@[", end);
  }
  return found;
}
function isAttributeLine(text, index2) {
  let cursor = skipInlineSpace(text, index2);
  if (!(text[cursor] === "@" && text[cursor + 1] === "[")) return false;
  cursor = skipAttributes(text, index2);
  cursor = skipInlineSpace(text, cursor);
  return cursor >= text.length || text[cursor] === "\n";
}
function scanCommands(masked) {
  const hits = [];
  let line = 1;
  let depth = 0;
  let lineStart = true;
  let indent = 0;
  for (let i = 0; i < masked.length; i += 1) {
    const char = masked[i];
    if (char === "\n") {
      line += 1;
      lineStart = true;
      indent = 0;
      continue;
    }
    if (lineStart && (char === " " || char === "	")) {
      indent += 1;
      continue;
    }
    if (lineStart && depth === 0) {
      const header2 = tryParseCommand(masked, i);
      if (header2) hits.push({ index: i, line, indent, header: header2 });
      else if (isAttributeLine(masked, i)) {
        hits.push({ index: i, line, indent, header: { kind: "attribute" } });
      }
      lineStart = false;
    } else if (lineStart) {
      lineStart = false;
    }
    if (char === "(" || char === "[" || char === "{" || char === "\u27E8") depth += 1;
    else if (char === ")" || char === "]" || char === "}" || char === "\u27E9") depth = Math.max(0, depth - 1);
  }
  return hits;
}
function findAssign(masked, start, end) {
  let depth = 0;
  for (let i = start; i < end - 1; i += 1) {
    const char = masked[i];
    if (char === "(" || char === "[" || char === "{" || char === "\u27E8") depth += 1;
    else if (char === ")" || char === "]" || char === "}" || char === "\u27E9") depth = Math.max(0, depth - 1);
    else if (depth === 0 && char === ":" && masked[i + 1] === "=") return i;
    else if (depth === 0 && char === "w" && masked.startsWith("where", i) && /\s/.test(masked[i - 1] ?? " ") && /[\s]|$/.test(masked[i + 5] ?? " ")) return i;
  }
  return -1;
}
function findAlternatives(masked, start, end) {
  let depth = 0;
  for (let i = start; i < end; i += 1) {
    const char = masked[i];
    if (char === "(" || char === "[" || char === "{" || char === "\u27E8") depth += 1;
    else if (char === ")" || char === "]" || char === "}" || char === "\u27E9") depth = Math.max(0, depth - 1);
    else if (depth === 0 && char === "|" && /\n[ \t]*$/.test(masked.slice(Math.max(start, i - 200), i))) return i;
  }
  return -1;
}
function trimMaskedEnd(masked, start, end) {
  let cursor = end;
  while (cursor > start && /\s/.test(masked[cursor - 1] ?? "")) cursor -= 1;
  return cursor;
}
function referencesIn(maskedSlice) {
  const found = /* @__PURE__ */ new Set();
  for (const match of maskedSlice.matchAll(IDENTIFIER2)) {
    if (match[0]) found.add(match[0]);
  }
  return [...found].sort();
}
function currentNamespace(stack) {
  const parts = [];
  for (const frame of stack) {
    if (frame.kind === "namespace" && frame.name) parts.push(...frame.name.split("."));
  }
  return parts.join(".");
}
function parseLeanSource(source, file) {
  const masked = maskNonCode(source);
  const commands = scanCommands(masked);
  const stack = [];
  const fileIncluded = [];
  let nextOnlyInclude = [];
  let nextOnlyOmit = [];
  const fileOpens = [];
  const fileVariables = [];
  let nextOnlyVariables = [];
  const declarations = [];
  const anonymous = /* @__PURE__ */ new Map();
  let pendingAttributes = [];
  for (let index2 = 0; index2 < commands.length; index2 += 1) {
    const command = commands[index2];
    if (!command) continue;
    const header2 = command.header;
    if (header2.kind === "namespace") {
      stack.push({ kind: "namespace", name: header2.name, opens: [], variables: [], included: [] });
      continue;
    }
    if (header2.kind === "section") {
      stack.push({ kind: "section", name: header2.name, opens: [], variables: [], included: [] });
      continue;
    }
    if (header2.kind === "end") {
      if (command.indent === 0) {
        let remaining = header2.name ? header2.name.split(".").length : 1;
        while (remaining > 0 && stack.length > 0) {
          const top = stack.at(-1);
          const parts = top.kind === "namespace" && top.name ? top.name.split(".") : [top.name ?? ""];
          if (parts.length > remaining) {
            top.name = parts.slice(0, parts.length - remaining).join(".");
            break;
          }
          stack.pop();
          remaining -= parts.length;
        }
      }
      continue;
    }
    if (header2.kind === "open") {
      (stack.at(-1)?.opens ?? fileOpens).push(...header2.names);
      continue;
    }
    if (header2.kind === "variable") {
      const next3 = commands[index2 + 1];
      const body = masked.slice(command.index, next3 ? next3.index : masked.length).replace(/^\s*variable/, "");
      const scoped = /\sin\s*$/.test(body);
      const binders = leadingBinders(body).binders;
      if (scoped) nextOnlyVariables = binders;
      else (stack.at(-1)?.variables ?? fileVariables).push(...binders);
      continue;
    }
    if (header2.kind === "include" || header2.kind === "omit") {
      const next3 = commands[index2 + 1];
      const body = masked.slice(command.index, next3 ? next3.index : masked.length).replace(/^\s*(include|omit)/, "");
      const scoped = /\sin\s*$/.test(body);
      const words2 = body.replace(/\sin\s*$/, "");
      const entries = [
        ...leadingBinders(words2.replace(/^[^[]*/, "")).binders.map((binder) => binder.text),
        ...words2.replace(/\[[^\]]*\]/g, " ").split(/\s+/).filter((word) => /^[^\s()[\]{}]+$/.test(word))
      ];
      if (header2.kind === "include") {
        if (scoped) nextOnlyInclude = entries;
        else (stack.at(-1)?.included ?? fileIncluded).push(...entries);
      } else if (scoped) nextOnlyOmit = entries;
      continue;
    }
    if (header2.kind === "attribute") {
      const next3 = commands[index2 + 1];
      pendingAttributes.push(...attributesIn(masked.slice(command.index, next3 ? next3.index : masked.length)));
      continue;
    }
    if (header2.kind !== "declaration") {
      pendingAttributes = [];
      nextOnlyVariables = [];
      nextOnlyInclude = [];
      nextOnlyOmit = [];
    }
    if (header2.kind === "boundary") continue;
    if (header2.kind !== "declaration") continue;
    const next2 = commands[index2 + 1];
    const rawEnd = next2 ? next2.index : masked.length;
    const bodyEnd = trimMaskedEnd(masked, header2.nameEnd, rawEnd);
    const equals = findAssign(masked, header2.nameEnd, bodyEnd);
    const assign = equals === -1 ? findAlternatives(masked, header2.nameEnd, bodyEnd) : equals;
    const statementEnd = assign === -1 ? bodyEnd : assign;
    const proofStart = assign === -1 ? bodyEnd : equals === -1 ? assign : assign + (masked.startsWith("where", assign) ? 5 : 2);
    const statementMasked = masked.slice(header2.nameEnd, statementEnd);
    const proofMasked = masked.slice(proofStart, bodyEnd);
    const namespaceName = currentNamespace(stack);
    const inScope = [...fileVariables, ...stack.flatMap((frame) => frame.variables), ...nextOnlyVariables];
    const include = [...fileIncluded, ...stack.flatMap((frame) => frame.included), ...nextOnlyInclude];
    const omit = nextOnlyOmit;
    nextOnlyVariables = [];
    nextOnlyInclude = [];
    nextOnlyOmit = [];
    const scope = {
      include,
      omit,
      bodyMentions: header2.declType === "theorem" || header2.declType === "lemma" || header2.declType === "example" ? void 0 : proofMasked
    };
    const signature = normalizeWhitespace(effectiveSignature(statementMasked, inScope, scope));
    const variables = sectionBinders(statementMasked, inScope, scope).map(normalizeWhitespace);
    const opens = [.../* @__PURE__ */ new Set([...fileOpens, ...stack.flatMap((frame) => frame.opens)])];
    const prefixes = resolvablePrefixes(namespaceName, opens);
    const signatureBinders = leadingBinders(signature).binders;
    const binderNames = signatureBinders.flatMap((binder) => binder.names);
    const explicitParams = signatureBinders.filter((binder) => binder.text.startsWith("(")).flatMap((binder) => binder.names);
    const equivalent = (text) => alphaRenameBinders(stripOpenPrefixes(text, prefixes), binderNames);
    const hashText = eraseUniverses(equivalent(signature));
    const statementHash = sha256(canonicalStatement(hashText));
    let shortName = header2.name;
    if (!shortName) {
      const base = `${header2.declType}@${file}:${statementHash.slice(0, 8)}`;
      const seen = anonymous.get(base) ?? 0;
      anonymous.set(base, seen + 1);
      shortName = seen === 0 ? base : `${base}#${seen + 1}`;
    }
    const rooted = shortName.startsWith("_root_.");
    if (rooted) shortName = shortName.slice("_root_.".length);
    const fullName = namespaceName && !rooted ? `${namespaceName}.${shortName}` : shortName;
    const attributesHere = pendingAttributes;
    pendingAttributes = [];
    declarations.push({
      name: shortName,
      namespace: rooted ? "" : namespaceName,
      fullName,
      type: header2.declType,
      file,
      line: command.line,
      statement: normalizeWhitespace(source.slice(header2.nameEnd, statementEnd)).slice(0, 2e3),
      proof: normalizeWhitespace(source.slice(proofStart, bodyEnd)).slice(0, 2e3),
      statementHash,
      proofHash: sha256(
        equivalent(
          normalizeWhitespace(
            eraseUniverses(header2.declType in PROOF_KINDS ? proofMasked : maskEmbeddedProofs(proofMasked, proofStart - masked.lastIndexOf("\n", proofStart - 1) - 1))
          )
        )
      ),
      containsSorry: /(?<![\p{L}\p{N}_'])(?:sorry|admit|sorryAx)(?![\p{L}\p{N}_'])/u.test(`${statementMasked}
${proofMasked}`),
      unsafe: header2.modifiers.includes("unsafe"),
      references: referencesIn(`${statementMasked}
${proofMasked}`),
      attributes: [...attributesHere, ...attributesIn(masked.slice(command.index, header2.nameEnd))],
      opens,
      ...variables.length > 0 ? { variables } : {},
      ...explicitParams.length > 0 ? { explicitParams } : {},
      ...NAMED_ARGUMENT.test(hashText) ? { namedArgsText: hashText } : {}
    });
  }
  return declarations;
}
var PROOF_KINDS = { theorem: true, lemma: true, example: true };
var BINDER = /[∀∃ΣΠ∑∏⋃⋂⨆⨅]/u;
var LIST_TACTIC = /^[ \t]*(?:[·.][ \t]*)?(?:use!?|exists|existsi|match|generalize)\s/u;
function eraseUniverses(text) {
  return text.replace(/(?<=[\p{L}\p{N}_'!?»])\.\{[^{}]*\}/gu, "").replace(/\b(Type|Sort)(?:\s*\*|\s+_|\s+[\p{L}_][\p{L}\p{N}_']*(?:\s*\+\s*\d+)?|\s*\((?:max|imax|[\p{L}_][\p{L}\p{N}_']*\s*\+)[^()]*\))/gu, "$1 _");
}
function maskEmbeddedProofs(body, column = 0) {
  if (/^\s*by\b/.test(body)) return body;
  const tail2 = /\swhere\s+finally\b|\sdecreasing_by\b/.exec(body);
  if (tail2) {
    const head2 = maskEmbeddedProofs(body.slice(0, tail2.index), column);
    return /decreasing_by/.test(tail2[0]) ? head2 : `${head2} ${tail2[0].trim().replace(/\s+/g, " ")} _`;
  }
  let out = "";
  let i = 0;
  const columnOf = (at) => {
    const start = body.lastIndexOf("\n", at - 1) + 1;
    return at - start + (start === 0 ? column : 0);
  };
  let outer = 0;
  while (i < body.length) {
    const isBy = body.startsWith("by", i) && !/[\p{L}\p{N}_'.]/u.test(body[i - 1] ?? " ") && /[\s]/.test(body[i + 2] ?? "");
    if (!isBy) {
      const char = body[i];
      if ("([{\u27E8".includes(char)) outer += 1;
      else if (")]}\u27E9".includes(char)) outer = Math.max(0, outer - 1);
      out += char;
      i += 1;
      continue;
    }
    const space = /\s*/y;
    space.lastIndex = i + 2;
    space.exec(body);
    const indent = (space.lastIndex < body.length ? columnOf(space.lastIndex) : columnOf(i) + 2) - 1;
    let depth = 0;
    let binders = 0;
    const listAhead = (at) => LIST_TACTIC.test(body.slice(at, at + 40));
    let lineList = listAhead(i + 2);
    let j = i + 2;
    for (; j < body.length; j += 1) {
      const char = body[j];
      if ("([{\u27E8".includes(char)) depth += 1;
      else if (")]}\u27E9".includes(char)) {
        if (depth === 0) break;
        depth -= 1;
      } else if (depth === 0 && BINDER.test(char) && !/[\p{L}\p{N}_'.]/u.test(body[j - 1] ?? " ")) binders += 1;
      else if (char === "," && depth === 0) {
        if (binders > 0) binders -= 1;
        else if (outer > 0 && !lineList) break;
      } else if (char === ";" && depth === 0) lineList = listAhead(j + 1);
      else if (char === "\n" && depth === 0) {
        lineList = listAhead(j + 1);
        const blank = /[ \t]*/y;
        blank.lastIndex = j + 1;
        blank.exec(body);
        const next2 = blank.lastIndex - j - 1;
        if (blank.lastIndex < body.length && body[blank.lastIndex] !== "\n" && next2 <= indent) break;
      }
    }
    out += "by _";
    i = j;
  }
  return out;
}

// packages/core/src/snapshot.ts
var KNOWN_AXIOMS = /* @__PURE__ */ new Set([
  "Classical.choice",
  "propext",
  "Quot.sound",
  "Classical.epsilon",
  "sorryAx"
]);
function indexNames(declarations) {
  const full = /* @__PURE__ */ new Map();
  const suffix = /* @__PURE__ */ new Map();
  const add = (map, key2, position) => {
    const list = map.get(key2);
    if (!list) map.set(key2, [position]);
    else if (list[list.length - 1] !== position) list.push(position);
  };
  declarations.forEach((declaration, position) => {
    add(full, declaration.fullName, position);
    const parts = declaration.fullName.split(".");
    for (let start = 1; start < parts.length - 1; start += 1) add(suffix, parts.slice(start).join("."), position);
  });
  return { full, suffix };
}
function fileVisibility(files) {
  const modulePath = moduleIndex(files.map((file) => file.path));
  const imports = /* @__PURE__ */ new Map();
  let edges = 0;
  for (const { path, source } of files) {
    const targets = [];
    for (const line of source.match(/^[ \t]*(?:(?:public|private|meta)[ \t]+)*import[ \t].*$/gm) ?? []) {
      for (const module2 of importsOnLine(line)) {
        const target = modulePath.get(module2);
        if (target && target !== path) targets.push(target);
      }
    }
    edges += targets.length;
    imports.set(path, targets);
  }
  if (edges === 0) return null;
  const closure = /* @__PURE__ */ new Map();
  const visit = (path, active) => {
    const known = closure.get(path);
    if (known) return known;
    const seen = /* @__PURE__ */ new Set([path]);
    active.add(path);
    for (const target of imports.get(path) ?? []) {
      if (active.has(target)) continue;
      for (const visible of visit(target, active)) seen.add(visible);
    }
    active.delete(path);
    closure.set(path, seen);
    return seen;
  };
  return (from, to) => from === to || visit(from, /* @__PURE__ */ new Set()).has(to);
}
function enclosing(namespace) {
  const parts = namespace ? namespace.split(".") : [];
  const scopes = [];
  for (let end = parts.length; end >= 0; end -= 1) scopes.push(parts.slice(0, end).join("."));
  return scopes;
}
function resolveReference(reference, declaration, index2, visible) {
  const first = (positions) => positions?.find(visible);
  const scopes = enclosing(declaration.namespace);
  for (const scope of scopes) {
    const hit = first(index2.full.get(scope ? `${scope}.${reference}` : reference));
    if (hit !== void 0) return hit;
  }
  for (const opened of declaration.opens) {
    for (const scope of scopes) {
      const prefix = scope ? `${scope}.${opened}` : opened;
      const hit = first(index2.full.get(`${prefix}.${reference}`));
      if (hit !== void 0) return hit;
    }
  }
  if (!reference.includes(".")) return void 0;
  const candidates = (index2.suffix.get(reference) ?? []).filter(visible);
  return candidates.length === 1 ? candidates[0] : void 0;
}
function rehashNamedArguments(parsed) {
  const withNamed = parsed.filter((declaration) => declaration.namedArgsText);
  if (!withNamed.length) return;
  const byLast = /* @__PURE__ */ new Map();
  for (const declaration of parsed) {
    const last = declaration.fullName.slice(declaration.fullName.lastIndexOf(".") + 1);
    const list = byLast.get(last);
    if (list) list.push(declaration);
    else byLast.set(last, [declaration]);
  }
  const paramsOf = (callee) => {
    const last = callee.slice(callee.lastIndexOf(".") + 1);
    const matches = (byLast.get(last) ?? []).filter((d) => d.fullName === callee || d.fullName.endsWith(`.${callee}`));
    if (!matches.length) return void 0;
    const params = matches[0].explicitParams ?? [];
    return matches.every((d) => (d.explicitParams ?? []).join(" ") === params.join(" ")) && params.length ? params : void 0;
  };
  for (const declaration of withNamed) {
    const rewritten = positionalArguments(declaration.namedArgsText, paramsOf);
    if (rewritten !== declaration.namedArgsText) declaration.statementHash = sha256(canonicalStatement(rewritten));
  }
}
function snapshotFromFiles(files) {
  const parsed = files.flatMap((file) => parseLeanSource(file.source, file.path));
  rehashNamedArguments(parsed);
  const names2 = indexNames(parsed);
  const sees = fileVisibility(files);
  const namedIn = /* @__PURE__ */ new Map();
  for (const declaration of parsed) namedIn.set(declaration.fullName, (namedIn.get(declaration.fullName) ?? /* @__PURE__ */ new Set()).add(declaration.file));
  const keyOf = (declaration) => (namedIn.get(declaration.fullName)?.size ?? 0) > 1 ? `${declaration.fullName}@${declaration.file}` : declaration.fullName;
  const declarations = parsed.map((declaration, self) => {
    const dependencies = /* @__PURE__ */ new Set();
    const axioms = /* @__PURE__ */ new Set();
    const unsafeDependencies = /* @__PURE__ */ new Set();
    for (const reference of declaration.references) {
      if (reference === declaration.name || reference === declaration.fullName) continue;
      if (KNOWN_AXIOMS.has(reference)) axioms.add(reference);
      const position = resolveReference(
        reference,
        declaration,
        names2,
        (candidate) => sees ? sees(declaration.file, parsed[candidate].file) : true
      );
      const resolved = position === void 0 ? void 0 : parsed[position];
      if (!resolved || position === self) continue;
      dependencies.add(keyOf(resolved));
      if (resolved.type === "axiom") axioms.add(resolved.fullName);
      if (resolved.unsafe) unsafeDependencies.add(resolved.fullName);
    }
    return {
      name: declaration.name,
      namespace: declaration.namespace,
      fullName: declaration.fullName,
      ...keyOf(declaration) !== declaration.fullName ? { key: keyOf(declaration) } : {},
      type: declaration.type,
      file: declaration.file,
      line: declaration.line,
      statement: declaration.statement,
      ...declaration.variables ? { variables: declaration.variables } : {},
      proof: declaration.proof,
      statementHash: declaration.statementHash,
      proofHash: declaration.proofHash,
      containsSorry: declaration.containsSorry,
      unsafe: declaration.unsafe,
      attributes: declaration.attributes,
      axioms: [...axioms].sort(),
      dependencies: [...dependencies].sort(),
      unsafeDependencies: [...unsafeDependencies].sort()
    };
  });
  declarations.sort((left, right) => left.fullName.localeCompare(right.fullName));
  return { declarations };
}

// packages/core/src/analyze.ts
function analyzeRepository(baseFiles, headFiles, options = {}) {
  const base = snapshotFromFiles(baseFiles);
  const head2 = snapshotFromFiles(headFiles);
  const diff = diffSnapshots(base, head2, { placeholders: options.placeholders, protect: options.protect });
  const providers = aggregateChecks(options.checks ?? []);
  const recommendation = recommend(diff, providers);
  const baseRef = options.baseRef ?? "base";
  const headRef = options.headRef ?? "head";
  const analysis = {
    baseRef,
    headRef,
    diff,
    providers,
    recommendation,
    markdown: renderReport({
      baseRef,
      headRef,
      diff,
      providers,
      recommendation,
      reportUrl: options.reportUrl,
      headSha: options.headSha,
      staticOnly: options.staticOnly,
      feedbackUrl: options.feedbackUrl,
      repository: options.repository,
      coverage: options.coverage
    })
  };
  return { analysis, base, head: head2 };
}
function analyzeSources(baseFiles, headFiles, options = {}) {
  return analyzeRepository(baseFiles, headFiles, options).analysis;
}

// packages/core/src/files.ts
var import_node_child_process = require("node:child_process");
var import_node_fs = require("node:fs");
var import_node_path = require("node:path");
var SKIP_DIRECTORIES = /* @__PURE__ */ new Set([".git", ".lake", "lake-packages", "node_modules"]);
function readLeanDirectory(directory) {
  const files = [];
  function walk(current) {
    for (const entry of (0, import_node_fs.readdirSync)(current, { withFileTypes: true })) {
      if (SKIP_DIRECTORIES.has(entry.name)) continue;
      const fullPath = (0, import_node_path.join)(current, entry.name);
      if (entry.isDirectory()) {
        walk(fullPath);
        continue;
      }
      if (entry.isFile() && entry.name.endsWith(".lean")) {
        files.push({
          path: (0, import_node_path.relative)(directory, fullPath).split("\\").join("/"),
          source: (0, import_node_fs.readFileSync)(fullPath, "utf8")
        });
      }
    }
  }
  walk(directory);
  files.sort((left, right) => left.path.localeCompare(right.path));
  return files;
}
function leanEntries(repository, revision) {
  const listing = (0, import_node_child_process.execFileSync)("git", ["ls-tree", "-r", "-l", "-z", revision], {
    cwd: repository,
    encoding: "utf8",
    maxBuffer: 1024 * 1024 * 1024
  });
  const entries = [];
  for (const line of listing.split("\0")) {
    const tab = line.indexOf("	");
    if (tab < 0) continue;
    const [, type, sha, size] = line.slice(0, tab).split(/\s+/);
    const path = line.slice(tab + 1);
    if (type !== "blob" || !sha || !path.endsWith(".lean") || path.startsWith(".lake/") || path.startsWith("lake-packages/") || path.includes("/.lake/")) {
      continue;
    }
    entries.push({ path, sha, size: Number(size) || 0 });
  }
  return entries.sort((left, right) => left.path.localeCompare(right.path));
}
function readBlobs(repository, entries) {
  const files = [];
  const CHUNK_BYTES = 256 * 1024 * 1024;
  for (let start = 0; start < entries.length; ) {
    let end = start;
    let bytes = 0;
    while (end < entries.length && (end === start || bytes + entries[end].size < CHUNK_BYTES)) {
      bytes += entries[end].size + 64;
      end += 1;
    }
    const chunk = entries.slice(start, end);
    const output = (0, import_node_child_process.execFileSync)("git", ["cat-file", "--batch"], {
      cwd: repository,
      input: `${chunk.map((entry) => entry.sha).join("\n")}
`,
      maxBuffer: bytes + 16 * 1024 * 1024
    });
    let offset = 0;
    for (const entry of chunk) {
      const headerEnd = output.indexOf(10, offset);
      const size = Number(output.subarray(offset, headerEnd).toString("utf8").split(" ")[2]);
      const bodyStart = headerEnd + 1;
      files.push({ path: entry.path, source: output.subarray(bodyStart, bodyStart + size).toString("utf8") });
      offset = bodyStart + size + 1;
    }
    start = end;
  }
  return files;
}
function readLeanRevision(repository, revision) {
  return readBlobs(repository, leanEntries(repository, revision));
}
function importGraph(repository, revision) {
  const graph = /* @__PURE__ */ new Map();
  let output = "";
  try {
    output = (0, import_node_child_process.execFileSync)(
      "git",
      ["grep", "-I", "--no-color", "-E", "-e", "^[[:space:]]*((public|private|meta)[[:space:]]+)*import[[:space:]]", revision, "--", "*.lean"],
      { cwd: repository, encoding: "utf8", maxBuffer: 1024 * 1024 * 1024 }
    );
  } catch (error) {
    if (error.status !== 1) throw error;
  }
  const prefix = `${revision}:`;
  for (const line of output.split("\n")) {
    if (!line.startsWith(prefix)) continue;
    const rest = line.slice(prefix.length);
    const colon = rest.indexOf(":");
    if (colon < 0) continue;
    const path = rest.slice(0, colon);
    const modules = importsOnLine(rest.slice(colon + 1));
    if (modules.length) graph.set(path, [...graph.get(path) ?? [], ...modules]);
  }
  return graph;
}
function importsInSource(source) {
  return source.split("\n").flatMap(importsOnLine);
}
function readLeanRevisionPair(repository, baseRevision, headRevision, options = {}) {
  const resolve2 = (revision) => (0, import_node_child_process.execFileSync)("git", ["rev-parse", "--verify", `${revision}^{commit}`], { cwd: repository, encoding: "utf8" }).trim();
  const base = resolve2(baseRevision);
  const head2 = resolve2(headRevision);
  const baseEntries = leanEntries(repository, base);
  const headEntries = leanEntries(repository, head2);
  const total = new Set([...baseEntries, ...headEntries].map((entry) => entry.path)).size;
  const readAllBelow = options.readAllBelowFiles ?? 4e3;
  if (Math.max(baseEntries.length, headEntries.length) < readAllBelow) {
    return {
      base: readBlobs(repository, baseEntries),
      head: readBlobs(repository, headEntries),
      coverage: { mode: "full", filesRead: total, filesTotal: total, changedFiles: changedPaths(baseEntries, headEntries).size }
    };
  }
  const changed = changedPaths(baseEntries, headEntries);
  const baseByPath = new Map(baseEntries.map((entry) => [entry.path, entry]));
  const headByPath = new Map(headEntries.map((entry) => [entry.path, entry]));
  const changedBase = readBlobs(repository, baseEntries.filter((entry) => changed.has(entry.path)));
  const imports = importGraph(repository, head2);
  for (const file of changedBase) {
    imports.set(file.path, [...imports.get(file.path) ?? [], ...importsInSource(file.source)]);
  }
  const modulePath = moduleIndex(/* @__PURE__ */ new Set([...baseByPath.keys(), ...headByPath.keys()]));
  const importers = /* @__PURE__ */ new Map();
  for (const [path, modules] of imports) {
    for (const module2 of modules) {
      const target = modulePath.get(module2);
      if (!target || target === path) continue;
      importers.set(target, [...importers.get(target) ?? [], path]);
    }
  }
  const affected = new Set(changed);
  const queue = [...changed];
  while (queue.length) {
    for (const importer of importers.get(queue.pop()) ?? []) {
      if (affected.has(importer)) continue;
      affected.add(importer);
      queue.push(importer);
    }
  }
  const bytes = [...affected].reduce(
    (sum, path) => sum + (baseByPath.get(path)?.size ?? 0) + (headByPath.get(path)?.size ?? 0),
    0
  );
  const maxBytes = options.maxBytes ?? 300 * 1024 * 1024;
  const keep = bytes <= maxBytes ? affected : changed;
  const unreadBase = baseEntries.filter((entry) => keep.has(entry.path) && !changed.has(entry.path));
  return {
    base: [...changedBase, ...readBlobs(repository, unreadBase)].sort((left, right) => left.path.localeCompare(right.path)),
    head: readBlobs(repository, headEntries.filter((entry) => keep.has(entry.path))),
    coverage: {
      mode: keep === affected ? "affected" : "changed",
      filesRead: keep.size,
      filesTotal: total,
      changedFiles: changed.size
    }
  };
}
function changedPaths(baseEntries, headEntries) {
  const baseSha = new Map(baseEntries.map((entry) => [entry.path, entry.sha]));
  const changed = /* @__PURE__ */ new Set();
  for (const entry of headEntries) if (baseSha.get(entry.path) !== entry.sha) changed.add(entry.path);
  const headPaths = new Set(headEntries.map((entry) => entry.path));
  for (const entry of baseEntries) if (!headPaths.has(entry.path)) changed.add(entry.path);
  return changed;
}

// packages/core/src/workflows.ts
var import_yaml = __toESM(require_dist(), 1);

// packages/core/src/tasks.ts
var key = (d) => d.key ?? d.fullName;
var theorem = (d) => d.type === "theorem" || d.type === "lemma";
function describe(d) {
  return {
    name: key(d),
    file: d.file,
    line: d.line,
    type: d.type,
    variables: d.variables ?? [],
    statement: d.statement,
    statementHash: d.statementHash,
    containsSorry: d.containsSorry,
    ...DEFINITION_TYPES.has(d.type) || d.type === "instance" ? { body: d.proof, bodyHash: d.proofHash } : {}
  };
}
function proofTasks(snapshot, prefix = "") {
  const uses = /* @__PURE__ */ new Map();
  for (const d of snapshot.declarations) {
    for (const name of d.dependencies) uses.set(name, (uses.get(name) ?? 0) + 1);
  }
  return snapshot.declarations.filter((d) => theorem(d) && d.containsSorry && d.fullName.startsWith(prefix)).map((d) => ({ ...describe(d), directDependents: uses.get(key(d)) ?? 0 })).sort((a, b) => b.directDependents - a.directDependents || a.name.localeCompare(b.name));
}
function index(snapshot) {
  const byKey = /* @__PURE__ */ new Map();
  const ambiguous = /* @__PURE__ */ new Set();
  for (const d of snapshot.declarations) {
    if (byKey.has(key(d))) ambiguous.add(key(d));
    byKey.set(key(d), d);
  }
  return { byKey, ambiguous };
}
function reachable(root, nodes) {
  const parents = /* @__PURE__ */ new Map([[root, void 0]]);
  for (const name of parents.keys()) {
    for (const child of nodes.get(name)?.dependencies ?? []) {
      if (!parents.has(child)) parents.set(child, name);
    }
  }
  return parents;
}
function pathTo(parents, name) {
  const path = [];
  for (let current = name; current !== void 0; current = parents.get(current)) {
    path.push(current);
  }
  return path.reverse();
}
function reviewProof(base, worktree2, target) {
  const old = index(base);
  const now = index(worktree2);
  const original = old.byKey.get(target);
  if (!original || !theorem(original) || old.ambiguous.has(target)) {
    throw new Error(`Expected one baseline theorem or lemma named ${target}. Use the exact name from tasks, including any @file suffix.`);
  }
  const before = reachable(target, old.byKey);
  const after = reachable(target, now.byKey);
  const findings2 = [];
  const names2 = /* @__PURE__ */ new Set([...after.keys(), ...before.keys()]);
  for (const name of names2) {
    const a = old.byKey.get(name);
    const b = now.byKey.get(name);
    const reasons = [];
    if (old.ambiguous.has(name) || now.ambiguous.has(name)) reasons.push("ambiguous");
    if (!b) reasons.push("missing");
    if (a && b) {
      if (a.type !== b.type || a.statementHash !== b.statementHash) reasons.push("statement_changed");
      if ((DEFINITION_TYPES.has(a.type) || a.type === "instance") && a.proofHash !== b.proofHash) {
        reasons.push("definition_changed");
      }
    }
    if (b && after.has(name)) {
      if (b.containsSorry) reasons.push("placeholder");
      if (b.type === "axiom") reasons.push("axiom");
      if (b.unsafe) reasons.push("unsafe");
    }
    if (reasons.length) {
      const current = after.has(name);
      findings2.push({
        reasons,
        path: pathTo(current ? after : before, name),
        graph: current ? "worktree" : "base",
        before: a ? describe(a) : null,
        after: b ? describe(b) : null
      });
    }
  }
  const candidate = now.byKey.get(target);
  return {
    status: findings2.length ? "review_required" : "no_static_findings",
    before: describe(original),
    after: candidate ? describe(candidate) : null,
    declarationsCompared: names2.size,
    findings: findings2
  };
}

// packages/core/src/attempt.ts
var attemptStates = ["edit", "repair", "check", "blocked", "checked"];
var findings = ["missing", "ambiguous", "statement_changed", "definition_changed", "placeholder", "axiom", "unsafe"];
var standardAxioms = ["Classical.choice", "Quot.sound", "propext"];
var failures = ["unsupported_name", "lake_missing", "command_failed", "unknown_output", "unexpected_axioms"];
var hash = /^[a-f0-9]{64}$/;
function subset(value, allowed2) {
  return Array.isArray(value) && value.length <= allowed2.length && value.every((v) => allowed2.includes(v)) && new Set(value).size === value.length;
}
function parseAttempt(input) {
  if (!input || typeof input !== "object" || Array.isArray(input)) return null;
  const a = input;
  if (Object.keys(a).length !== 12 || a.version !== 1 || !attemptStates.includes(a.state)) return null;
  if (typeof a.id !== "string" || !/^[a-f0-9]{8}-[a-f0-9]{4}-4[a-f0-9]{3}-[89ab][a-f0-9]{3}-[a-f0-9]{12}$/.test(a.id)) return null;
  if (typeof a.base !== "string" || !/^(?:[a-f0-9]{40}|[a-f0-9]{64})$/.test(a.base)) return null;
  if (![a.target, a.claim, ...a.proof === null ? [] : [a.proof]].every((v) => typeof v === "string" && hash.test(v))) return null;
  if (a.name !== null && (typeof a.name !== "string" || !a.name || a.name.length > 256 || /[\x00-\x1f@/\\]/.test(a.name))) return null;
  if (!Number.isSafeInteger(a.count) || a.count < 0 || a.count > 2147483647 || !subset(a.reasons, findings) || !subset(a.axioms, standardAxioms)) return null;
  const hasFindings = a.state === "edit" || a.state === "repair";
  if (a.count > 0 !== hasFindings || a.reasons.length > 0 !== hasFindings) return null;
  if (a.state === "checked") {
    if (a.verification !== "checked" || !a.proof) return null;
  } else if (a.axioms.length || (a.state === "blocked" ? !failures.includes(a.verification) : a.verification !== "not_run")) return null;
  return a;
}

// packages/core/src/inspect.ts
var example = {
  target: "addZero",
  before: "theorem addZero (n : Nat) : n + 0 = n := by sorry",
  after: "lemma helper (n : Nat) : n + 0 = n := by sorry\ntheorem addZero (n : Nat) : n + 0 = n := helper n"
};
var attempts = {
  helper: example.after,
  claim: "theorem addZero (n : Nat) : True := by trivial",
  clean: "theorem addZero (n : Nat) : n + 0 = n := by rfl"
};
function inspectProof(input) {
  if (!input || typeof input !== "object" || !("target" in input && typeof input.target === "string" && input.target.trim()) || !("before" in input && typeof input.before === "string") || !("after" in input && typeof input.after === "string") || Object.keys(input).some((key2) => !["target", "before", "after"].includes(key2))) {
    throw new Error("Expected a JSON object with exactly three strings: target (exact theorem name), before and after (Lean source).");
  }
  const snapshot = (source) => snapshotFromFiles([{ path: "Snippet.lean", source }]);
  return {
    schemaVersion: 1,
    command: "inspect",
    verification: "not_run",
    ...reviewProof(snapshot(input.before), snapshot(input.after), input.target)
  };
}

// packages/cli/src/inspect.ts
var limit = 256 * 1024;
async function readInput() {
  if (process.stdin.isTTY) throw new Error("Pipe JSON to lemryn inspect. Run lemryn demo for examples.");
  const chunks = [];
  let bytes = 0;
  for await (const chunk of process.stdin) {
    bytes += chunk.length;
    if (bytes > limit) throw new Error("Input exceeds 256 KiB. Use agent in a Lean repository for larger inputs.");
    chunks.push(chunk);
  }
  try {
    return JSON.parse(new TextDecoder("utf-8", { fatal: true }).decode(Buffer.concat(chunks)));
  } catch {
    throw new Error("Expected one UTF-8 JSON object on stdin. Run lemryn demo for examples.");
  }
}
async function inspectMain(command, args) {
  try {
    if (args.length === 1 && args[0] === "--help") {
      console.log(JSON.stringify({
        schemaVersion: 1,
        command,
        example,
        limitBytes: limit,
        usage: "lemryn demo returns examples. Pipe one JSON object to lemryn inspect. No Git, Lean execution or import resolution.",
        exits: { "0": "demo or no static findings", "1": "invalid input", "2": "review required" }
      }));
      return;
    }
    if (args.length) throw new Error("Unexpected argument. See lemryn " + command + " --help.");
    if (command === "demo") {
      const cases = Object.entries(attempts).map(([name, after]) => {
        const input = { ...example, after };
        return { name, input, result: inspectProof(input) };
      });
      console.log(JSON.stringify({ schemaVersion: 1, command, cases }));
      return;
    }
    const report = inspectProof(await readInput());
    console.log(JSON.stringify(report));
    if (report.findings.length) process.exitCode = 2;
  } catch (error) {
    console.log(JSON.stringify({
      schemaVersion: 1,
      command,
      status: "error",
      verification: "not_run",
      message: error instanceof Error ? error.message : "Inspection failed"
    }));
    process.exitCode = 1;
  }
}

// packages/cli/src/cloud.ts
var import_node_child_process2 = require("node:child_process");
var import_node_crypto2 = require("node:crypto");
var import_node_fs2 = require("node:fs");
var import_node_os = require("node:os");
var import_node_path2 = require("node:path");
var import_promises = require("node:readline/promises");
var import_node_stream = require("node:stream");
var import_node_util = require("node:util");
var automation = process.env.LEMRYN_AGENT_TOKEN;
delete process.env.LEMRYN_AGENT_TOKEN;
var fingerprint = (text) => (0, import_node_crypto2.createHash)("sha256").update(text).digest("hex");
function server() {
  const url = new URL(process.env.LEMRYN_SERVER || "https://app.lemryn.com");
  const local = ["localhost", "127.0.0.1", "[::1]"].includes(url.hostname);
  if (url.protocol !== "https:" && !(local && url.protocol === "http:") || url.username || url.password || url.pathname !== "/" || url.search || url.hash) {
    throw new Error("LEMRYN_SERVER must be an HTTPS origin or loopback HTTP origin");
  }
  return url.origin;
}
function paths(repo) {
  const directory = (0, import_node_path2.join)((0, import_node_os.homedir)(), ".config", "lemryn", fingerprint(server()));
  return { directory, login: (0, import_node_path2.join)(directory, "pending"), binding: (0, import_node_path2.join)(directory, fingerprint(repo)) };
}
function tokenAt(path) {
  if (!(0, import_node_fs2.existsSync)(path)) throw new Error("Run lemryn login and lemryn init first, or supply LEMRYN_AGENT_TOKEN.");
  return (0, import_node_fs2.readFileSync)(path, "utf8").trim();
}
async function request(token, payload) {
  if (!/^lmr_[a-f0-9]{64}$/.test(token)) throw new Error("Expected a Lemryn agent key issued at /agents.");
  const response = await fetch(server() + "/api/agent/runs", {
    method: payload ? "POST" : "GET",
    headers: { authorization: "Bearer " + token, "content-type": "application/json" },
    body: payload ? JSON.stringify(payload) : void 0,
    redirect: "error",
    signal: AbortSignal.timeout(12e3)
  });
  if (!response.ok) throw new Error(response.status === 401 ? "Key missing, expired or revoked. Sign in again." : "Agent API returned " + response.status);
  const { project, agent } = await response.json();
  if (!project || !agent) throw new Error("Unexpected agent API response");
  return { project, agent, dashboard: server() + "/agents?project=" + encodeURIComponent(project) };
}
async function readSecret() {
  if (!process.stdin.isTTY) return (0, import_node_fs2.readFileSync)(0, "utf8").trim();
  process.stderr.write(`Sign in with GitHub at ${server()}/agents and create a key.
Paste the key (hidden): `);
  const muted = new import_node_stream.Writable({ write(_chunk, _encoding, done) {
    done();
  } });
  const reader = (0, import_promises.createInterface)({ input: process.stdin, output: muted, terminal: true });
  try {
    return (await reader.question("")).trim();
  } finally {
    reader.close();
    process.stderr.write("\n");
  }
}
async function cloudMain(command, args) {
  const { values } = (0, import_node_util.parseArgs)({ args, options: { repo: { type: "string" }, help: { type: "boolean", short: "h" } } });
  if (values.help) {
    console.log(JSON.stringify({ command, url: server() + "/agents", usage: "login (paste key or pipe stdin), init [--repo DIR], logout [--repo DIR]" }));
    return;
  }
  const repo = command === "login" ? "" : (0, import_node_fs2.realpathSync)((0, import_node_child_process2.execFileSync)("git", ["rev-parse", "--show-toplevel"], {
    cwd: values.repo || process.cwd(),
    encoding: "utf8",
    stdio: "pipe"
  }).trimEnd());
  const files = paths(repo);
  if (command === "logout") {
    for (const path of [files.binding, files.login]) if ((0, import_node_fs2.existsSync)(path)) (0, import_node_fs2.unlinkSync)(path);
    console.log(JSON.stringify({ command, local: "removed", next: "Revoke the key at " + server() + "/agents. Environment tokens are unaffected." }));
    return;
  }
  if (command === "login") {
    if (automation) throw new Error("LEMRYN_AGENT_TOKEN is already set. Use init directly or unset it to sign in manually.");
    const token = await readSecret();
    const identity2 = await request(token);
    (0, import_node_fs2.mkdirSync)(files.directory, { recursive: true, mode: 448 });
    const temporary = (0, import_node_path2.join)(files.directory, (0, import_node_crypto2.randomUUID)());
    (0, import_node_fs2.writeFileSync)(temporary, token, { mode: 384, flag: "wx" });
    (0, import_node_fs2.renameSync)(temporary, files.login);
    console.log(JSON.stringify({ command, ...identity2, next: "Run lemryn init in the intended Git checkout." }));
    return;
  }
  const pending = (0, import_node_fs2.existsSync)(files.login);
  const identity = await request(automation || tokenAt(pending ? files.login : files.binding));
  if (!automation && pending) (0, import_node_fs2.renameSync)(files.login, files.binding);
  console.log(JSON.stringify({ command, ...identity, credential: automation ? "environment" : "checkout", next: "Use agent --preview-sync, then agent --sync to share a summary." }));
}
async function share(repo, payload, preview) {
  if (!parseAttempt(payload)) throw new Error("Unsupported summary. Omit --share-name for nonstandard theorem names.");
  if (preview) return { status: "preview", server: server(), payload };
  const identity = await request(automation || tokenAt(paths(repo).binding), payload);
  return { status: "saved", id: payload.id, ...identity };
}

// packages/cli/src/telemetry.ts
async function reportOutcome(state, env = process.env, send = fetch) {
  if (env.LEMRYN_TELEMETRY !== "1" || env.DO_NOT_TRACK || env.DISABLE_TELEMETRY) return;
  if (![...attemptStates, "empty", "error"].includes(state)) return;
  try {
    await send("https://app.lemryn.com/api/agent/telemetry", {
      method: "POST",
      body: state,
      redirect: "error",
      credentials: "omit",
      signal: AbortSignal.timeout(800)
    });
  } catch {
  }
}

// packages/cli/src/agent.ts
var import_node_crypto3 = require("node:crypto");
var import_node_util3 = require("node:util");

// packages/cli/src/tasks.ts
var import_node_child_process3 = require("node:child_process");
var import_node_fs3 = require("node:fs");
var import_node_path3 = require("node:path");
var import_node_util2 = require("node:util");
function git(cwd, ...args) {
  return (0, import_node_child_process3.execFileSync)("git", args, { cwd, encoding: "utf8", stdio: "pipe", maxBuffer: 128 * 1024 * 1024 });
}
function worktree({ repo, files: original, snapshot }) {
  const paths2 = git(repo, "ls-files", "-z", "--cached", "--others", "--exclude-standard", "--", "*.lean");
  const files = [];
  for (const path of new Set(paths2.split("\0"))) {
    if (!path || /(^|\/)(\.lake|lake-packages|node_modules)\//.test(path)) continue;
    const file = (0, import_node_path3.join)(repo, path);
    if (!(0, import_node_fs3.lstatSync)(file, { throwIfNoEntry: false })?.isFile()) continue;
    if ((0, import_node_fs3.realpathSync)(file) !== file) throw new Error(`Unexpected symlink in ${path}`);
    files.push({ path, source: (0, import_node_fs3.readFileSync)(file, "utf8") });
  }
  if (files.length === original.length) {
    const sources = new Map(original.map((file) => [file.path, file.source]));
    if (files.every((file) => sources.get(file.path) === file.source)) return snapshot;
  }
  return snapshotFromFiles(files);
}
function baseline(directory = process.cwd(), ref = "HEAD") {
  const repo = (0, import_node_fs3.realpathSync)(git(directory, "rev-parse", "--show-toplevel").trimEnd());
  const base = git(repo, "rev-parse", "--verify", "--end-of-options", `${ref}^{commit}`).trim();
  const files = readLeanRevision(repo, base);
  return { repo, base, files, snapshot: snapshotFromFiles(files) };
}
var next = "Run the project\u2019s Lean checks and inspect #print axioms for the target before accepting the proof.";
function taskMain(command, args) {
  const { values, positionals } = (0, import_node_util2.parseArgs)({
    args,
    allowPositionals: true,
    options: {
      json: { type: "boolean" },
      repo: { type: "string" },
      base: { type: "string" },
      prefix: { type: "string" },
      limit: { type: "string" }
    }
  });
  if (command === "tasks" && positionals.length) throw new Error("Use tasks --prefix NAME to filter theorem names");
  if (command === "review" && (positionals.length !== 1 || values.prefix !== void 0 || values.limit !== void 0)) {
    throw new Error("Usage: review NAME [--base COMMIT] [--repo DIR] [--json]");
  }
  const initial = baseline(values.repo, values.base);
  const { base, snapshot } = initial;
  const meta = { schemaVersion: 1, command, base, verification: "not_run" };
  if (command === "tasks") {
    const limit2 = Number(values.limit ?? 20);
    if (!Number.isSafeInteger(limit2) || limit2 < 1) throw new Error("--limit must be a positive integer");
    const all = proofTasks(snapshot, values.prefix);
    const tasks = all.slice(0, limit2);
    if (values.json) console.log(JSON.stringify({ ...meta, total: all.length, tasks }));
    else {
      console.log(`Open proofs at ${base} \xB7 showing ${tasks.length} of ${all.length} \xB7 source only`);
      for (const task of tasks) {
        console.log(`
${task.name}  ${task.file}:${task.line}  (${task.directDependents} direct dependents)`);
        console.log([...task.variables, task.statement].join(" "));
      }
      if (tasks.length) console.log(`
After editing, run review NAME --base ${base}`);
    }
    return;
  }
  const report = reviewProof(snapshot, worktree(initial), positionals[0]);
  if (values.json) console.log(JSON.stringify({ ...meta, ...report, next }));
  else {
    console.log(`${report.status} \xB7 ${report.before.name} \xB7 ${base} \u2192 worktree \xB7 Lean not run`);
    for (const finding of report.findings) {
      const location2 = finding.after ?? finding.before;
      console.log(`
${finding.reasons.join(", ")}  ${location2.file}:${location2.line}`);
      console.log(`${finding.graph}: ${finding.path.join(" \u2192 ")}`);
      if (finding.reasons.includes("statement_changed") || finding.reasons.includes("definition_changed")) {
        for (const [sign, d] of [["-", finding.before], ["+", finding.after]]) {
          if (d) console.log([sign, d.type, ...d.variables, d.statement, ...d.body ? [" := ", d.body] : []].join(" "));
        }
      }
    }
    console.log(`
${next}`);
  }
  if (report.findings.length) process.exitCode = 2;
}

// packages/cli/src/check.ts
var import_node_child_process4 = require("node:child_process");
var allowed = /* @__PURE__ */ new Set(["propext", "Quot.sound", "Classical.choice"]);
var identifier = /^[\p{L}_][\p{L}\p{M}\p{N}_'₀-₉]*(?:\.[\p{L}_][\p{L}\p{M}\p{N}_'₀-₉]*)*$/u;
function checkProof(repo, module2, name) {
  if (!identifier.test(module2) || !identifier.test(name)) {
    return { status: "unsupported_name", module: module2, name };
  }
  const build = ["build", "+" + module2];
  const inspect = ["env", "lean", "--stdin"];
  for (const args of [build, inspect]) {
    const input = args === inspect ? `import ${module2}
#print axioms ${name}
` : "";
    const run = (0, import_node_child_process4.spawnSync)("lake", args, {
      cwd: repo,
      input,
      encoding: "utf8",
      timeout: 3e5,
      maxBuffer: 16 * 1024 * 1024
    });
    if (run.error || run.status !== 0) {
      return {
        status: run.error && "code" in run.error && run.error.code === "ENOENT" ? "lake_missing" : "command_failed",
        argv: ["lake", ...args],
        input,
        exitCode: run.status,
        diagnostics: [run.stdout, run.stderr, run.error?.message].filter(Boolean).join("\n").slice(-4e3)
      };
    }
    if (args === build) continue;
    const marker = `'${name}' `;
    const start = run.stdout.lastIndexOf(marker);
    const result = start < 0 ? void 0 : run.stdout.slice(start + marker.length).trim();
    const list = result?.match(/^depends on axioms: \[([^\]]*)\]$/);
    const axioms = result === "does not depend on any axioms" ? [] : list?.[1]?.split(",").map((s) => s.trim());
    if (!axioms) return { status: "unknown_output", diagnostics: run.stdout.slice(-2e3) };
    const unexpected = axioms.filter((a) => !allowed.has(a));
    return { status: unexpected.length ? "unexpected_axioms" : "checked", module: module2, name, axioms, unexpected };
  }
  throw new Error("Missing Lean inspection");
}

// packages/cli/src/agent.ts
var header = { schemaVersion: 1, command: "agent" };
var help = {
  usage: "agent [NAME] [--prefix PREFIX] [--base REF] [--repo DIR] [--check] [--module MODULE] [--sync | --preview-sync] [--share-name]",
  selection: "Defaults to the most directly referenced open proof at HEAD. Supply an exact baseline name to override.",
  resume: "Pass resume as separate CLI arguments after saving edits. It pins the original commit and theorem.",
  check: "Only in trusted projects. Runs lake build +MODULE and inspects #print axioms. Override the inferred module for custom source roots.",
  sync: "Summaries are client-reported. Resume carries sync choices. Remove sync flags to stay local. Exit 1 on upload failure preserves the review.",
  telemetry: "Off by default. LEMRYN_TELEMETRY=1 sends only the outcome word for daily counts. DO_NOT_TRACK=1 disables it. Preview stays offline.",
  exits: { 0: ["edit", "empty", "check", "checked", "help"], 1: ["error"], 2: ["repair", "blocked"] }
};
async function agentMain(args) {
  async function emit(state, data, code = 0) {
    console.log(JSON.stringify({ ...header, state, verification: { status: "not_run" }, ...data }));
    process.exitCode = code;
    if (!args.includes("--preview-sync")) await reportOutcome(state);
  }
  let stage = "arguments";
  try {
    const { values, positionals } = (0, import_node_util3.parseArgs)({
      args,
      allowPositionals: true,
      options: {
        sync: { type: "boolean" },
        "preview-sync": { type: "boolean" },
        "share-name": { type: "boolean" },
        help: { type: "boolean", short: "h" },
        check: { type: "boolean" },
        repo: { type: "string" },
        base: { type: "string" },
        prefix: { type: "string" },
        module: { type: "string" }
      }
    });
    if (values.help) return emit("help", help);
    if (positionals.length > 1 || positionals.length && values.prefix !== void 0) throw new Error(help.usage);
    const preview = !!values["preview-sync"];
    const named = !!values["share-name"];
    if (preview && values.sync || named && !preview && !values.sync) throw new Error(help.usage);
    stage = "baseline";
    const initial = baseline(values.repo, values.base);
    const { repo, base, snapshot } = initial;
    stage = "review";
    const current = worktree(initial);
    let selected = positionals[0];
    if (selected === void 0) {
      const tasks = proofTasks(snapshot, values.prefix);
      if (snapshot === current) selected = tasks[0]?.name;
      else {
        const pending = new Set(proofTasks(current, values.prefix).map((task) => task.name));
        selected = tasks.find((task) => pending.has(task.name))?.name;
      }
    }
    if (selected === void 0) return emit("empty", { base, next: "No matching placeholder shared by baseline and worktree. Stop or supply an exact baseline theorem name." });
    const report = reviewProof(snapshot, current, selected);
    const original = snapshot.declarations.find((d) => (d.key ?? d.fullName) === selected);
    const module2 = values.module ?? leanModuleName(report.after?.file ?? report.before.file);
    const resume = [
      "agent",
      selected,
      "--base",
      base,
      ...values.repo ? ["--repo", repo] : [],
      ...values.module ? ["--module", module2] : [],
      ...values.check ? ["--check"] : [],
      ...preview ? ["--preview-sync"] : values.sync ? ["--sync"] : [],
      ...named ? ["--share-name"] : []
    ];
    const context = {
      base,
      resume,
      target: report.before,
      location: report.after && { file: report.after.file, line: report.after.line },
      module: module2,
      findingCount: report.findings.length,
      findings: report.findings.slice(0, 10)
    };
    const finish = async (state, data, code = 0) => {
      if (!preview && !values.sync) return emit(state, data, code);
      const candidate = current.declarations.find((d) => (d.key ?? d.fullName) === selected);
      const payload = {
        version: 1,
        id: (0, import_node_crypto3.randomUUID)(),
        state,
        base,
        target: fingerprint(selected),
        name: named ? candidate?.fullName ?? original.fullName : null,
        claim: report.before.statementHash,
        proof: candidate?.proofHash ?? null,
        reasons: [...new Set(report.findings.flatMap((f) => f.reasons))].sort(),
        count: report.findings.length,
        verification: data.verification?.status ?? "not_run",
        axioms: state === "checked" ? data.verification?.axioms ?? [] : []
      };
      try {
        const sync = await share(repo, payload, preview);
        return emit(state, { ...data, sync }, code);
      } catch (error) {
        return emit(state, { ...data, sync: { status: "failed", message: error instanceof Error ? error.message : "Upload failed" } }, 1);
      }
    };
    if (report.findings.length) {
      const first = report.findings[0];
      const open = report.before.containsSorry && report.findings.length === 1 && first.path.length === 1 && first.reasons.length === 1 && first.reasons[0] === "placeholder";
      if (open) return finish("edit", {
        ...context,
        findings: [{ reasons: first.reasons, path: first.path }],
        next: "Read the file at location. Fill the proof, preserve the claim and definitions, save and rerun resume."
      });
      return finish("repair", {
        ...context,
        next: "Inspect the reported paths. Preserve existing work. Resolve findings within scope and rerun resume."
      }, 2);
    }
    if (!values.check) return finish("check", {
      ...context,
      check: [...resume, "--check"],
      next: "No static findings. In a trusted Lake project run check, or use an independent verifier."
    });
    stage = "lean";
    const name = original.fullName;
    const verification = checkProof(repo, module2, name);
    if (verification.status !== "checked") return finish("blocked", {
      ...context,
      verification,
      next: "Inspect verification. Fix the proof or toolchain, or supply --module for a custom source root. Retry resume."
    }, 2);
    return finish("checked", { ...context, verification, next: "Report the pinned claim, edits and Lean axiom evidence. Review the full diff before merging." });
  } catch (error) {
    return emit("error", { stage, message: error instanceof Error ? error.message : String(error), usage: help.usage }, 1);
  }
}

// packages/cli/src/cli.ts
var import_node_child_process6 = require("node:child_process");
var import_node_fs4 = require("node:fs");
var import_node_path4 = require("node:path");

// packages/cli/src/backfill.ts
var import_node_child_process5 = require("node:child_process");
function git2(repo, args) {
  return (0, import_node_child_process5.execFileSync)("git", args, { cwd: repo, encoding: "utf8", maxBuffer: 256 * 1024 * 1024 }).trim();
}
var THEOREM_TYPES = /* @__PURE__ */ new Set(["theorem", "lemma"]);
function backfill(options, progress) {
  const range = ["log", "--first-parent", "--format=%H%x09%cs%x09%s", "HEAD"];
  if (options.since) range.splice(2, 0, `--since=${options.since}`);
  if (options.last) range.splice(2, 0, `-n${options.last}`);
  const log = git2(options.repo, range);
  const commits = log ? log.split("\n").map((line) => line.split("	")) : [];
  const shallow = git2(options.repo, ["rev-parse", "--is-shallow-repository"]) === "true";
  const entries = [];
  commits.forEach(([sha, date, subject], index2) => {
    progress?.(index2, commits.length);
    const pr = /\(#(\d+)\)\s*$/.exec(subject)?.[1] ?? /Merge pull request #(\d+)/.exec(subject)?.[1] ?? "";
    const base = { sha, date, subject, pr, statements: [], negated: [], definitions: [], removedTheorems: [], newSorry: [], newAxioms: [], reach: 0 };
    try {
      git2(options.repo, ["cat-file", "-e", `${sha}^1^{commit}`]);
    } catch {
      if (shallow) entries.push({ ...base, error: "parent commit not in this clone (fetch more history)" });
      return;
    }
    if (!git2(options.repo, ["diff", "--name-only", `${sha}^1`, sha]).split("\n").some((path) => path.endsWith(".lean"))) return;
    try {
      const pair = readLeanRevisionPair(options.repo, `${sha}^1`, sha);
      const { diff } = analyzeSources(pair.base, pair.head, { coverage: pair.coverage, headSha: sha, staticOnly: true, repository: options.slug });
      const real = diff.changed.filter((change) => !change.renameOnly);
      entries.push({
        ...base,
        statements: real.filter((change) => change.statementChanged && !change.negated && !DEFINITION_TYPES.has(change.after.type)),
        negated: real.filter((change) => change.negated),
        definitions: real.filter((change) => DEFINITION_TYPES.has(change.after.type) && change.statementChanged),
        removedTheorems: diff.removed.filter((declaration) => THEOREM_TYPES.has(declaration.type)).map((declaration) => declaration.fullName),
        newSorry: diff.trust.newSorry.filter((name) => !(diff.trust.expectedPlaceholders ?? []).includes(name)),
        newAxioms: diff.trust.newAxioms,
        reach: diff.blastRadius.total
      });
    } catch (error) {
      entries.push({ ...base, error: error instanceof Error ? error.message.split("\n")[0] : String(error) });
    }
  });
  return entries;
}
function notable(entry) {
  return Boolean(entry.statements.length || entry.negated.length || entry.definitions.length || entry.removedTheorems.length || entry.newSorry.length || entry.newAxioms.length);
}
function plural(n, one, many = `${one}s`) {
  return `${n.toLocaleString("en-US")} ${n === 1 ? one : many}`;
}
function summary(entry) {
  return [
    entry.negated.length ? plural(entry.negated.length, "statement negated", "statements negated") : "",
    entry.statements.length ? plural(entry.statements.length, "statement changed", "statements changed") : "",
    entry.definitions.length ? plural(entry.definitions.length, "definition signature changed", "definition signatures changed") : "",
    entry.removedTheorems.length ? plural(entry.removedTheorems.length, "theorem removed", "theorems removed") : "",
    entry.newSorry.length ? plural(entry.newSorry.length, "new sorry", "new sorry") : "",
    entry.newAxioms.length ? plural(entry.newAxioms.length, "new axiom") : ""
  ].filter(Boolean).join(", ");
}
function where(entry, slug) {
  if (entry.pr) return slug ? `[#${entry.pr}](https://github.com/${slug}/pull/${entry.pr})` : `#${entry.pr}`;
  return slug ? `[${entry.sha.slice(0, 7)}](https://github.com/${slug}/commit/${entry.sha})` : entry.sha.slice(0, 7);
}
function excerpt(change) {
  const shown = variablesShown(change);
  const focus = focusChange(`${shown.before}${change.before.name} ${change.before.statement}`, `${shown.after}${change.after.name} ${change.after.statement}`);
  return ["```diff", `- ${focus.before}`, `+ ${focus.after}`, "```"];
}
function renderBackfill(entries, options, maxExcerpts = 12) {
  const read = entries.filter((entry) => !entry.error);
  const flagged = read.filter(notable);
  const failed = entries.filter((entry) => entry.error);
  const dates = entries.map((entry) => entry.date).sort();
  const span = dates.length ? `${dates[0]} to ${dates[dates.length - 1]}` : "no merges";
  const title = options.slug ?? "this repository";
  const lines = [
    `# Lemryn on ${title}: recent merges`,
    "",
    `${plural(read.length, "merge")} that touched Lean, ${span}. **${plural(flagged.length, "merge")}** would have been flagged for review: a changed theorem statement or definition signature, a removed theorem, or a new \`sorry\` or axiom. Edits that only touch proofs, and equivalent spellings of a statement, are not flagged.`,
    ""
  ];
  if (flagged.length) {
    lines.push("| Merge | Date | What changed | Depend on it |", "|---|---|---|---|");
    for (const entry of flagged) lines.push(`| ${where(entry, options.slug)} | ${entry.date} | ${summary(entry)} | ${entry.reach.toLocaleString("en-US")} |`);
    lines.push("");
    let shown = 0;
    for (const entry of flagged) {
      const changes = [...entry.negated, ...entry.statements, ...entry.definitions];
      if (!changes.length || shown >= maxExcerpts) continue;
      lines.push(`### ${where(entry, options.slug)} \xB7 ${entry.subject.replace(/\s*\(#\d+\)\s*$/, "")}`, "");
      for (const change of changes.slice(0, 3)) {
        if (shown >= maxExcerpts) break;
        shown += 1;
        lines.push(`\`${change.after.fullName}\`${change.negated ? " (negated)" : ""}`, "", ...excerpt(change), "");
      }
      if (changes.length > 3) lines.push(`\u2026and ${changes.length - 3} more in this merge.`, "");
    }
  }
  if (failed.length) lines.push(`_${plural(failed.length, "merge")} could not be read: ${failed[0].error}._`, "");
  lines.push(
    "<sub>Generated by [Lemryn](https://www.lemryn.com) from the Lean source of each merge and its parent; it reads source, not the kernel. Reproduce: `npx github:erangeles/lemryn-action backfill" + (options.since ? ` --since ${options.since}` : "") + (options.last ? ` --last ${options.last}` : "") + "`</sub>"
  );
  return `${lines.join("\n")}
`;
}
function printBackfill(entries) {
  const flagged = entries.filter((entry) => !entry.error && notable(entry));
  const lines = [`Merges read: ${entries.filter((entry) => !entry.error).length}`, `Flagged: ${flagged.length}`, ""];
  for (const entry of flagged) lines.push(`${entry.pr ? `#${entry.pr}` : entry.sha.slice(0, 7)}  ${entry.date}  ${summary(entry)}  (reach ${entry.reach})`);
  for (const entry of entries.filter((candidate) => candidate.error)) lines.push(`! ${entry.sha.slice(0, 7)}: ${entry.error}`);
  return `${lines.join("\n")}
`;
}

// packages/cli/src/cli.ts
function usage() {
  return `lemryn <base> <head>

Without a checkout (always JSON, no Lean execution):
  lemryn demo                  Run three sample proof reviews
  lemryn inspect               Read one JSON object {target, before, after} on stdin (256 KiB max)

Headless agent (always JSON):
  lemryn agent [NAME] [--prefix NAME] [--base COMMIT] [--repo DIR] [--check] [--module MODULE]
  lemryn agent --help
  Run agent without arguments to select an open task. Follow the returned resume argv.
  --check runs Lake in a trusted project after source findings are resolved.

Optional GitHub-linked history:
  lemryn login                 Paste a project key from the dashboard (or pipe stdin)
  lemryn init [--repo DIR]     Bind it to this checkout
  lemryn agent --preview-sync  Inspect the summary offline
  lemryn agent --sync          Save a summary, add --share-name to include theorem name
  lemryn logout [--repo DIR]   Forget local credentials

Local proof workflow (run inside a Lean git repository):
  lemryn tasks [--prefix NAME] [--limit 20] [--base HEAD] [--json] [--repo DIR]
  lemryn review NAME [--base COMMIT] [--json] [--repo DIR]
  List open theorems at a commit, then check one against your working tree.
  Source only. Exit 0 for a list or no findings, 2 for findings, 1 for errors.

Revision diff:
Compare Lean declarations between two directories or two git revisions.

Example, from a Lean repository:
  npx github:erangeles/lemryn-action main HEAD

Options:
  --json       Print the machine-readable analysis
  --markdown   Print the pull request report
  --repo DIR   Git repository to read revisions from (default: current directory)

Exit status:
  0  VERIFIED
  1  FAILED
  2  REVIEW REQUIRED
  3  NO CHECKS (CLI does not ingest CI checkers)
  4  PROTECTED: a declaration matched by --protect-* changed

Recent merges, as one shareable report:
  lemryn backfill [--last N | --since "30 days ago"] [--slug owner/repo] [--markdown | --json]
  Reads each first-parent commit of HEAD against its parent (default: the last 30).

Gate options (repeatable; comma-separated also works):
  --protect-path <glob>       e.g. "Challenge.lean" or "**/Targets/*.lean"
  --protect-name <name>       e.g. "RiemannHypothesis" or "Challenge.*"
  --protect-attribute <text>  e.g. "main_theorem"
`;
}
function parseArgs4(argv) {
  const positional2 = [];
  let json = false;
  let markdown = false;
  let repo = process.cwd();
  const protect = { paths: [], names: [], attributes: [] };
  const protectFlags = {
    "--protect-path": protect.paths,
    "--protect-name": protect.names,
    "--protect-attribute": protect.attributes
  };
  for (let index2 = 0; index2 < argv.length; index2 += 1) {
    const arg = argv[index2];
    if (arg === "--json") json = true;
    else if (arg === "--markdown") markdown = true;
    else if (arg && arg in protectFlags) {
      const value = argv[index2 + 1];
      if (!value) throw new Error(`${arg} requires a value`);
      protectFlags[arg].push(...value.split(",").map((part) => part.trim()).filter(Boolean));
      index2 += 1;
    } else if (arg === "--repo") {
      const value = argv[index2 + 1];
      if (!value) throw new Error("--repo requires a directory");
      repo = (0, import_node_path4.resolve)(value);
      index2 += 1;
    } else if (arg === "--help" || arg === "-h") {
      process.stdout.write(usage());
      process.exit(0);
    } else if (arg?.startsWith("-")) {
      throw new Error(`unknown option ${arg}`);
    } else if (arg) positional2.push(arg);
  }
  const [base, head2] = positional2;
  if (!base || !head2) throw new Error(usage());
  return { json, markdown, repo, base, head: head2, protect };
}
function isDirectory(path) {
  return (0, import_node_fs4.existsSync)(path) && (0, import_node_fs4.statSync)(path).isDirectory();
}
function load(spec, repo) {
  const resolved = (0, import_node_path4.resolve)(spec);
  if (isDirectory(resolved)) return readLeanDirectory(resolved);
  return readLeanRevision(repo, spec);
}
function printHuman(analysis) {
  const { diff, recommendation, providers } = analysis;
  const guarded = diff.protectedChanges ?? [];
  const lines = [
    ...guarded.length ? [
      `PROTECTED STATEMENT CHANGED (${guarded.length})`,
      ...guarded.map((change) => `! ${change.reason}: ${change.name} (${change.file}:${change.line})`),
      ""
    ] : [],
    `Status: ${recommendation.status}`,
    "",
    `Unchanged: ${diff.unchanged}`,
    `Added: ${diff.added.length}`,
    `Changed: ${diff.changed.length}`,
    `Removed: ${diff.removed.length}`,
    ""
  ];
  for (const declaration of diff.added) lines.push(`+ ${declaration.fullName} (${declaration.type})`);
  for (const declaration of diff.removed) lines.push(`- ${declaration.fullName} (${declaration.type})`);
  for (const change of diff.changed) {
    lines.push("", `THEOREM ${change.after.fullName}`, "");
    lines.push(`Statement:`, !change.statementChanged ? "UNCHANGED" : change.negated ? "NEGATED (disproof)" : "CHANGED", "");
    lines.push(`Proof:`, change.proofChanged ? "CHANGED" : "UNCHANGED", "");
    if (change.dependenciesAdded.length || change.dependenciesRemoved.length) {
      lines.push("Dependencies:");
      for (const name of change.dependenciesAdded) lines.push(`+ ${name}`);
      for (const name of change.dependenciesRemoved) lines.push(`- ${name}`);
    } else lines.push("Dependencies:", "UNCHANGED");
    lines.push("", "Axioms:");
    if (change.axiomsAdded.length === 0 && change.axiomsRemoved.length === 0) lines.push("UNCHANGED");
    for (const name of change.axiomsAdded) lines.push(`+ ${name}`);
    for (const name of change.axiomsRemoved) lines.push(`- ${name}`);
    lines.push("", `New sorry usage:`, change.sorryAdded ? "YES" : "NONE");
  }
  lines.push("", "Verification:");
  if (providers.length === 0) lines.push("NOT RUN");
  for (const provider of providers) lines.push(`${provider.provider}  ${provider.status}`);
  lines.push("", "Blast radius:", String(diff.blastRadius.total), "", "High confidence:", String(diff.blastRadius.highConfidence.length), "Indirect:", String(diff.blastRadius.indirect.length));
  if (recommendation.reasons.length) {
    lines.push("", "Reasons:");
    for (const reason of recommendation.reasons) lines.push(`- ${reason}`);
  }
  process.stdout.write(`${lines.join("\n")}
`);
}
function backfillMain(argv) {
  let since;
  let last;
  let slug;
  let repo = process.cwd();
  let format = "text";
  for (let index2 = 0; index2 < argv.length; index2 += 1) {
    const arg = argv[index2];
    const value = () => {
      const next2 = argv[index2 + 1];
      if (!next2) throw new Error(`${arg} requires a value`);
      index2 += 1;
      return next2;
    };
    if (arg === "--since") since = value();
    else if (arg === "--last") last = Number(value());
    else if (arg === "--slug") slug = value();
    else if (arg === "--repo") repo = (0, import_node_path4.resolve)(value());
    else if (arg === "--markdown") format = "markdown";
    else if (arg === "--json") format = "json";
    else if (arg === "--help" || arg === "-h") {
      process.stdout.write(usage());
      process.exit(0);
    } else throw new Error(`unknown option ${arg}`);
  }
  if (last !== void 0 && !(Number.isInteger(last) && last > 0)) throw new Error("--last takes a positive whole number");
  if (!since && !last) last = 30;
  if (!slug) {
    try {
      const origin = (0, import_node_child_process6.execFileSync)("git", ["remote", "get-url", "origin"], { cwd: repo, encoding: "utf8" }).trim();
      slug = /github\.com[:/]([^/]+\/[^/]+?)(?:\.git)?$/.exec(origin)?.[1];
    } catch {
      slug = void 0;
    }
  }
  const options = { repo, since, last, slug };
  const entries = backfill(options, (done, total) => {
    if (process.stderr.isTTY) process.stderr.write(`\rreading merge ${done + 1} of ${total}\u2026`);
  });
  if (process.stderr.isTTY) process.stderr.write("\r\x1B[K");
  if (format === "json") process.stdout.write(`${JSON.stringify(entries, null, 2)}
`);
  else if (format === "markdown") process.stdout.write(renderBackfill(entries, options));
  else process.stdout.write(printBackfill(entries));
}
async function main() {
  const command = process.argv[2];
  if (command === "login" || command === "init" || command === "logout") return cloudMain(command, process.argv.slice(3));
  if (command === "demo" || command === "inspect") return inspectMain(command, process.argv.slice(3));
  if (command === "agent") return agentMain(process.argv.slice(3));
  if ((command === "tasks" || command === "review") && !process.argv.slice(3).some((arg) => arg === "--help" || arg === "-h")) {
    return taskMain(command, process.argv.slice(3));
  }
  if (process.argv[2] === "backfill") return backfillMain(process.argv.slice(3));
  const flags = parseArgs4(process.argv.slice(2));
  const revisions = !isDirectory((0, import_node_path4.resolve)(flags.base)) && !isDirectory((0, import_node_path4.resolve)(flags.head));
  const pair = revisions ? readLeanRevisionPair(flags.repo, flags.base, flags.head) : null;
  const analysis = analyzeSources(pair?.base ?? load(flags.base, flags.repo), pair?.head ?? load(flags.head, flags.repo), {
    baseRef: flags.base,
    headRef: flags.head,
    coverage: pair?.coverage,
    protect: flags.protect
  });
  if (flags.json) process.stdout.write(`${JSON.stringify(analysis, null, 2)}
`);
  else if (flags.markdown) process.stdout.write(analysis.markdown);
  else printHuman(analysis);
  if ((analysis.diff.protectedChanges ?? []).length > 0) process.exitCode = 4;
  else if (analysis.recommendation.status === "FAILED") process.exitCode = 1;
  else if (analysis.recommendation.status === "REVIEW_REQUIRED") process.exitCode = 2;
  else if (analysis.recommendation.status === "NO_CHECKS") process.exitCode = 3;
}
main().catch((error) => {
  const message = error instanceof Error ? error.message : String(error);
  process.stderr.write(`${message}
`);
  process.exit(1);
});
