// Arvyx CI smoke-test app: lodash 4.17.15 is deliberately vulnerable so the scan opens an issue to fix.
const _ = require("lodash");
console.log(_.merge({}, { ok: true }));
