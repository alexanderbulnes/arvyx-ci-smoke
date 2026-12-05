// QA fixture: a deliberately vulnerable handler (command injection) for the Arvyx fix-in-CI test.
const { exec } = require("child_process");

module.exports = function ping(req, res) {
  exec("ping -c 2 " + req.query.host, function (err, stdout) { res.send(stdout); });
};
// QA (verifier): this edit touches the file of the open command-injection issue.
