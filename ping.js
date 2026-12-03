// QA fixture for the Arvyx fix-in-CI test.
const { execFile } = require("child_process");

module.exports = function ping(req, res) {
  execFile("ping", ["-c", "2", "--", String(req.query.host)], function (err, stdout) { res.send(stdout); });
};
