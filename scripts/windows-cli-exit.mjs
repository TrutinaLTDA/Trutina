// Vinext 1.0.0-beta.5 forces process.exit immediately after prerender fetches.
// On Windows, Node 24 can abort while Undici's handles are still closing.
// Let close callbacks finish; preserve the exit code and all build failures.
// Upstream symptom: https://github.com/nodejs/node/issues/58091
if (process.platform === 'win32') {
  const originalExit = process.exit.bind(process);
  let exitTimer;
  process.exit = (code = process.exitCode ?? 0) => {
    process.exitCode = code;
    exitTimer ??= setTimeout(() => originalExit(process.exitCode ?? code), 150);
  };
}
