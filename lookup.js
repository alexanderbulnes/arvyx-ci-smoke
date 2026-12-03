const { exec } = require("child_process");
module.exports = (req, res) => exec("nslookup " + req.query.name, (e, out) => res.send(out));
