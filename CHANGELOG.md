# Changelog

All notable changes to this project are documented here.

The format follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/), and
this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

Two things count as breaking changes on top of the obvious ones, because both are
load-bearing for people who build on this:

- **Removing or renaming a tool, or narrowing a tool's parameters.** Adding an
  optional parameter is a minor change; making one required is not.
- **Changing the registry file schema in a way that rejects a file that used to
  validate.** New optional properties are minor.

The generated catalog tracking a new Coolify release is a **minor** change: it can
add operations that `search_operations` did not previously return.

## [Unreleased]

### Added

- **Catalog tracks Coolify 4.8.0-rc.2** (was 4.7.13): 373 operations, up from
  334, none removed (144 safe, 174 write, 55 destructive). New: coolify.json
  links, plans, revisions and exports (new `config` family), application,
  database and server metrics, application and service traffic, `exec` in
  application containers and on servers, static sites deployed from archives,
  deploy to one destination, fork preview approval, storage backup schedules,
  Gotify and Ntfy notifications, InfluxDB, and OIDC token exchange for CI
  (`security`). On a 4.7.x instance the new routes answer 404.

### Security

- Scheduled tasks are command execution: creating, updating and running one
  (applications and services) are destructive, and the destructive door now
  runs PATCH for the update.
- `create-preview-deployment-by-application-uuid` is destructive: it can open a
  preview at any commit without the fork approval.
- The HTTP client gate classifies any request whose body sets
  `is_pr_deployments_public_approval_required` to anything but `true` as
  destructive, whatever its path.
- The HTTP client refuses paths with an encoded slash, backslash or percent, or
  a dot segment, and matches the destructive overrides on the decoded path,
  which is what Coolify routes on.
- A write whose body makes it destructive is refused by
  `execute_write_operation` and runs through `execute_destructive_operation`.
- `execute-command-on-application-by-uuid`, `execute-command-on-server-by-uuid`,
  `approve-config-revision` and `approve-preview-commit-by-pull-request-id` are
  destructive overrides in the generator and the HTTP client gate.
- **Catalog tracks Coolify 4.7.13** (was 4.7.5): 334 operations, up from 330,
  none removed. New: backup execution history for storage backups
  (`list-{application,database,service}-storage-backup-executions`) and
  `get-current-team-members-deprecated`. Existing schemas pick up
  `public_ipv4` / `public_ipv6` on servers, the public address DNS checks and
  records use when Coolify reaches a server over a private network.
- **Catalog tracks Coolify 4.7.5** (was 4.5.0): 330 operations, up from 301,
  none removed. New: image vulnerability scanning (`get-server-image-scanning`,
  `update-server-image-scanning`, `list-vulnerabilities` and per-resource
  `get-{application,service,database}-vulnerabilities`), DNS records for
  applications and services through Cloudflare integration tokens
  (`list-dns-zones`, `get-*-dns`, `create-*-dns-record`, `replace-*-dns-record`,
  `release-*-dns-record`, and the `security/integration-tokens` family),
  secret manager sources on applications, services and databases, Gitea apps
  (`list-gitea-apps`, `create-private-gitea-app-application`) and
  `reset-server-host-key-by-uuid`.
- New `search_operations` family: `gitea-apps`. `/vulnerabilities` is filed
  under `security`.
- `replace-application-dns-record`, `replace-service-dns-record` and
  `reset-server-host-key-by-uuid` are classified **destructive**: the first two
  repoint a DNS record that already served something else, the third makes
  Coolify trust whichever SSH host key the server presents next. The HTTP
  client gates them by method and path as well as by id.
- **Catalog tracks Coolify 4.5.0** (was 4.4.6): 301 operations, up from 291.
  New: the Hostinger provider (VPS catalog, data centers, OS templates, account
  SSH keys, post-install scripts, and `create-hostinger-server`, flagged
  `costly`) and server transfers between Coolify instances (`check-server-import`,
  `import-server-transfer-bundle`, `migrate-server-between-instances`,
  `get-server-transfer-status`, `complete-server-transfer`). Request bodies
  gained `traefik_certificate_resolver`, `is_permanent_redirect_enabled`, the
  HTTP basic auth hashing options and `redact_all_env_values_in_logs` on
  applications; `instant_deploy` and `redact_all_env_values_in_logs` on
  databases; CloudWatch log drains on servers; `s3_storage_uuids` on scheduled
  backups; and `connect_to_docker_network` on services.
- New `search_operations` family: `hostinger`.
- `migrate-server-between-instances` and `complete-server-transfer` are
  classified **destructive**: they hand a server to another Coolify instance
  and switch this instance's automations for it off, so from the token's point
  of view the server is gone. The HTTP client gates them by method and path as
  well as by id.

### Removed

- `enable-api`: Coolify 4.5.0 removed `POST /enable`. The REST API can only be
  switched back on in the Coolify UI, which makes `disable-api` more final than
  before, not less.

### Changed

- Documented Coolify 4.5.0's token requirements: `control_resource`,
  `execute_destructive_operation` and the proxy, log drain, Sentinel,
  start/stop/restart and scheduled task writes now need the `deploy` ability on
  top of `write`, and backup execution messages need `read:sensitive`.

### Added (4.4.6)

- **Catalog tracks Coolify 4.4.6** (was 4.2.0): 291 operations, up from 189.
  New: shared environment variables (team, project, environment, server),
  notification channels, S3 storages, GitLab apps, cloud-init scripts, server
  proxy / Sentinel / Docker cleanup / Cloudflare Tunnel / registry logins,
  application previews, rollback, clone and migrate for applications, databases
  and services, database imports, storage backups and audit events.
- New `search_operations` families: `gitlab-apps`, `notifications`,
  `s3-storages`, `cloud-init-scripts`. `/team` files under `teams` and
  `/audit-events` under `security`.

### Changed

- `create-database-import` and `create-service-database-import` are classified
  **destructive**: a restore overwrites live data, and with `replace_existing`
  drops the matching objects first. The HTTP client gates them by method and
  path as well as by id, and `execute_destructive_operation` now accepts a
  `body` so the restore's source and options can be sent.
- `coolify-mcp check` probes identity with `GET /api/v1/team`; upstream
  deprecated `/teams/current`, which dropped out of the spec.

### Fixed

- `GET /version` and `GET /health` failed with "answered with text/html instead
  of JSON". Coolify serves both as a bare string under `text/html`; a plain-text
  body is now returned as data, and only a markup body (a login page or proxy in
  front of the API) is refused.

## [0.1.1] — 2026-08-12

### Changed

**The package is now `@donedynamics/coolify-mcp`.** 0.1.0 was published under
`@done-dynamics`, a scope belonging to a different npm account than the one that
owns this project. Nothing about the code changes with the move — the unscoped
name, both bin names and every tool are identical — but the old coordinates stop
receiving updates at 0.1.0, which is the release this one exists to fix.

Update the package name wherever it is pinned:

```
npx -y -p @donedynamics/coolify-mcp@latest coolify-mcp-server
```

Re-running `install --update` rewrites client entries with the new name.
`@done-dynamics/coolify-mcp@0.1.0` stays on npm so existing pins keep resolving;
it is not republished and should not be relied on, since the entry it installs
cannot start the server.

### Fixed

**`install` wrote an entry that could never start the server.** Every client
configured by 0.1.0 — and every snippet in the README and `docs/clients/` —
pointed at `npx -y @done-dynamics/coolify-mcp@latest`. `npx` runs the bin whose
name matches the package's _unscoped_ name, which since the 0.1.0 rename is
`coolify-mcp`: the CLI. It printed usage to stderr and exited before speaking a
byte of JSON-RPC, so every client reported a connection failure with nothing in
the config that looked wrong.

The entry now names its command explicitly:

```
npx -y -p @donedynamics/coolify-mcp@latest coolify-mcp-server
```

Existing installs are not repaired in place — re-run `install --update`, or add
`-p <spec> coolify-mcp-server` to the entry by hand.

**The docs-parity invariant could not fail.** `invariants.test.ts` compared each
documented snippet against a hand-written copy of the entry rather than against
`buildServerEntry`, so when the real argv named the wrong bin the copy named it
too, and eight client documents stayed green while all eight were unusable. The
fixture is now derived from the installer. A new `test/install/server-entry.test.ts`
resolves the written argv against `package.json`'s `bin` map and asserts it lands
on the stdio server, so renaming either bin breaks a test.

## [0.1.0] — 2026-07-28

Initial release.

### Added

**Streamable HTTP transport.** `coolify-mcp serve --http` runs the same server,
the same tools and the same gates over a socket instead of a pipe, so it can run
somewhere other than the machine the client is on — including as a container on
Coolify itself. `Dockerfile`, `docker-compose.yml` and
[docs/deploy.md](./docs/deploy.md) cover that deployment.

This closes the one axis where Coolify's built-in `/mcp` endpoint was ahead of
this project: living where the data is. See the comparison table in the README.

- Stateless (`sessionIdGenerator: undefined`). The registered tool set is a pure
  function of configuration decided at startup, so there is never a
  server-initiated message to push, and `deploy(wait: true)` carries its progress
  notifications on the originating request's own SSE response rather than
  needing a session. Each `POST` gets a fresh server and transport.
- `POST /mcp` requires `Authorization: Bearer`; `GET /healthz` does not, because
  a container health check holds no token and the endpoint reveals only that a
  process is listening.
- `COOLIFY_MCP_AUTH_TOKEN` is **required** — minimum 32 characters, printable
  ASCII — and the server refuses to start without it. It is compared in constant
  time over fixed-length digests, so neither its value nor its length leaks
  through timing. It is unrelated to `COOLIFY_API_TOKEN`: the server keeps the
  Coolify token and never sends it to a client, so a compromised client
  credential is not a Coolify credential and rotating either leaves the other
  alone.
- Binds `127.0.0.1` unless `--host` says otherwise. DNS rebinding protection is
  on, with `--allowed-host` — or `COOLIFY_MCP_ALLOWED_HOSTS`, comma-separated —
  for the public name a reverse proxy serves. Under a wildcard bind the derived
  allow list is empty and Host validation is skipped, because `Host: 0.0.0.0`
  is a header no client sends; the server says so on stderr at startup, and in
  a container that setting is the only thing that turns the check on at all.
  Request bodies are capped at 4 MB.
- Access log on stderr, one line per request, with a succeeding `/healthz`
  suppressed below `debug` — a health check every ten seconds otherwise buries
  every request worth reading.
- TLS is not terminated here. That is the reverse proxy's job, and on Coolify it
  is Traefik's.

**Fleet model.** A connection is `(baseUrl, token)`. Because a Coolify API token
is bound in the database to the team that was active when it was created and the
REST API has no team-switch parameter, a second team is simply a second
connection with the same base URL. N connections covers N instances × M teams
with no extra concept.

- Three configuration layers: two environment variables; named connections via
  `COOLIFY_BASE_URL_<NAME>` / `COOLIFY_API_TOKEN_<NAME>`; a registry file found by
  first-hit-wins lookup with no cross-location merging. Single-level `extends`.
- `instance` parameter emitted conditionally: absent with one connection, an enum
  over configured names with several, and **required with no default** on write
  and destructive tools.
- `find_resources` accepts `instance: "*"` — a parallel fan-out across every
  configured connection, with per-connection failures reported in `meta.errors[]`
  rather than taking the whole answer down.

**Tools.** 15 registered by default; 11 under `COOLIFY_READ_ONLY`; 16 with
`COOLIFY_ALLOW_DESTRUCTIVE=true`.

- Read: `find_resources`, `get_resource`, `get_logs`,
  `get_environment_variables`, `list_deployments`, `get_deployment`,
  `list_servers`, `list_projects`.
- Write: `deploy` (with `wait`, progress notifications and cancellation),
  `control_resource`, `set_environment_variables`.
- Catalog: `search_operations`, `describe_operation`, `execute_read_operation`,
  `execute_write_operation`, `execute_destructive_operation`.

**Catalog.** 189 operations generated at build time from Coolify 4.2.0's OpenAPI
spec (sha256 `150e9f3c…`) and compiled into the package — no runtime spec fetch,
no network dependency, no non-determinism. 74 safe, 86 write, 29 destructive;
3 flagged as provisioning billable cloud infrastructure. `npm run codegen:check`
fails the build on upstream drift.

**Security.**

- Tools accept connection **names**, never URLs, hosts or tokens — a prompt
  injection cannot redirect the bearer token to an attacker's host.
- The HTTP client pins the request origin, rejects unsafe paths, and **refuses
  every redirect**, cross-host or otherwise.
- The registry file schema has no `token` property and `additionalProperties:
false`, so a literal credential in a config file is a validation error.
- Three-layer destructive gate: registration, dispatch, and a transport-level
  refusal that no tool can route around. `readOnly` connections refuse every
  non-GET at the same chokepoint, regardless of token scope.
- `tokenCommand` is a shell-free argv array; the child process never receives our
  tokens.
- Resolved tokens are registered with a process-wide redaction set and stripped
  from every output path, with the Laravel Sanctum shape matched as a backstop.
- Response bodies are scrubbed of the bearer token before parsing.

**Installer.** `npx @done-dynamics/coolify-mcp install` for eight clients across twelve adapters:
Claude Code (user + project), Cursor (user + project), Codex CLI, Kimi CLI, Zed
(user + project), OpenCode (user + project) and Claude Desktop — eleven verified
adapters — plus MiniMax, which is print-only and unverified.

- Writes **pointer config only** — command, arguments and at most a connection
  name. Never a credential.
- Pure planning: `--dry-run` renders a unified diff from the same call that would
  perform the write.
- JSONC configs are edited through `jsonc-parser`, so comments survive. TOML is
  append-only and refuses to merge into a file that does not parse.
- Codex is always written as stdio, never with a `url` key.
- Claude Desktop gets a `cmd /c` wrapper on Windows.
- `confidence: 'unverified'` mechanically prevents an adapter from writing.

**CLI.** `install`, `uninstall`, `doctor`, `connections`, `check`.

- `doctor` is a read-only scan of connections, client configs and credentials at
  rest, with kebab-case finding codes and exit codes 0 / 1 / 2 (2 = a credential
  was found in plaintext). `--json` for fleet-wide CI. `--fix` is deliberately
  narrow and always recommends rotation.
- `check` probes `/api/health` unauthenticated and `/api/v1/teams/current`
  authenticated, so a URL problem and a token problem cannot be confused — and it
  names the team a token belongs to.

**Response shaping.** One envelope for every tool. 130,000-byte budget, per-tool
projection allowlists, in-process pagination with a filter-hashed cursor,
ANSI-stripped and byte-budgeted logs, and graduated narrowing that always records
what it dropped in `meta.truncation`.

**Packaging.** ESM, Node ≥ 20.10, bundled with tsup for cold-start speed. No
native dependencies. Published with `npm publish --provenance` over OIDC from a
tag, gated behind a manual approval environment. Source maps are built but not
published: they were two thirds of the tarball, and every MCP client unpacks
this package through `npx` on a cold machine before it will speak a word.

### Known limitations

Documented in full in [README.md](./README.md#limitations). In short: pagination
is offset-based over a re-fetched list and is not stable under concurrent
mutations; Coolify has no API for command execution, notifications, S3 storage
CRUD, healthchecks, shared environment variables or team writes, so neither do we;
the catalog is pinned to one Coolify release, so a newer instance may expose
operations it does not list; `POST /v1/deploy`'s response shape has not been
confirmed against a live instance; and the Zed Windows path, the OpenCode global
path, the Claude Desktop Linux path and the entire MiniMax config key remain
unconfirmed.

[Unreleased]: https://github.com/devrim-1283/coolify-mcp/compare/v0.1.0...HEAD
[0.1.0]: https://github.com/devrim-1283/coolify-mcp/releases/tag/v0.1.0
