/**
 * Note: When using the Node.JS APIs, the config file
 * doesn't apply. Instead, pass options directly to the APIs.
 *
 * All configuration options: https://remotion.dev/docs/config
 */

import { Config } from "@remotion/cli/config";

Config.setRspack(true);
Config.setVideoImageFormat("jpeg");
Config.setOverwriteOutput(true);
Config.setDefaultPremountInSeconds(2);
// Tema paper-cut-3d (WebGL): tanpa ini WebGL jatuh ke SwiftShader (software) yang sekitar 6x lebih lambat.
Config.setChromiumOpenGlRenderer("angle");
