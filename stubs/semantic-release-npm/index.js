// Stand-in for @semantic-release/npm, wired up through "overrides" in the root package.json.
//
// semantic-release always installs that plugin, and with it the whole npm CLI, whose bundled
// dependencies (tar, glob, minimatch, promzard) have known vulnerabilities that overrides can't
// reach. This project doesn't publish to npm and .releaserc.json doesn't list the plugin, so it is
// never loaded. Remove the stub if that changes.
throw new Error(
  "@semantic-release/npm is stubbed out in this repository. To use it, remove the stub from \"devDependencies\" and \"overrides\" in package.json."
);
