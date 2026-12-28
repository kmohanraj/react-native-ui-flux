# Release runbook

The unscoped name react-native-ui-flux is [public only on npm](https://docs.npmjs.com/about-scopes/). The private flag prevents accidental publication. Use the local tarball for internal installation. No publication is automated.

For a public release, first check name availability and obtain distribution and license approval. Replace the UNLICENSED identifier and LICENSE with the approved terms, remove the private flag, then rebuild and verify a new archive. For private npm distribution, select a scoped name instead and revise the release instructions.

1. Check version, changelog, public type compatibility and target registry. Increment the version for a new release. Do not reuse a published version.
2. Use npm ci followed by npm run check. Verify Android and iOS on target hardware before production rollout. Inspect the archive file list and readable output. The automated checks reject unexpected paths, application markers, common secret patterns and undeclared imports. They cannot establish legal ownership or detect every secret.
3. Confirm the registry, npm identity, publishing permissions, authentication requirements and package ownership. Do not put tokens in this repository. Consult the [npm publish reference](https://docs.npmjs.com/cli/v11/commands/npm-publish/) and [private package guide](https://docs.npmjs.com/creating-and-publishing-private-packages/).
4. Review the exact tarball from artifacts. The examples below assume 0.1.0.

```sh
npm config get registry
npm whoami
tar -tzf artifacts/react-native-ui-flux-0.1.0.tgz
npm publish ./artifacts/react-native-ui-flux-0.1.0.tgz --access public --dry-run
```

Only a release owner with approval should run this final command.

```sh
npm publish ./artifacts/react-native-ui-flux-0.1.0.tgz --access public --tag next
```

Verify the registry integrity against the pack output and smoke-test a clean consumer before promoting the version. Keep previous versions installable for rollback. If npm private hosting is unavailable, distribute the archive internally through an approved channel.
