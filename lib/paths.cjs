'use strict';
// Where downloaded models live. Outside the package dir so global npm installs and upgrades don't touch them.
//   $GGUF_AUTOPILOT_MODELS  >  $GGUF_AUTOPILOT_HOME/models  >  ~/.local/share/gguf-autopilot/models
const os = require('os');
const path = require('path');

const modelsDir = () =>
  process.env.GGUF_AUTOPILOT_MODELS ||
  path.join(process.env.GGUF_AUTOPILOT_HOME || path.join(os.homedir(), '.local', 'share', 'gguf-autopilot'), 'models');

module.exports = { modelsDir };
