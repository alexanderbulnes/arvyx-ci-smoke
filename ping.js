// QA fixture (fixed by the remediation e2e test): no shell, arguments passed as a list.
const { execFile } = require("child_process");

module.exports = function ping(req, res) {
  const host = String(req.query.host || "");
  if (!/^[A-Za-z0-9.-]{1,253}$/.test(host)) return res.status(400).send("bad host");
  execFile("ping", ["-c", "2", host], function (err, stdout) { res.send(stdout); });
};
