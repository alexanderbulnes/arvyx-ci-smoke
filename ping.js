// QA fixture: a deliberately vulnerable handler (command injection) for the Arvyx fix-in-CI and touched-issues tests.
const { exec } = require("child_process");

module.exports = function ping(req, res) {
  exec("ping -c 2 " + req.query.host, function (err, stdout) { res.send(stdout); });
};
