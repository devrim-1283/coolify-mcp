// GENERATED FILE — DO NOT EDIT, run npm run codegen
// Source: scripts/coolify-openapi.json (Coolify 4.8.0-rc.2)

/**
 * Dereferenced, pruned request-body schemas keyed by operation id.
 * Absent id means the operation takes no JSON body.
 */
export const SCHEMAS: Record<string, unknown> = {
  'create-preview-deployment-by-application-uuid': {
    required: ['pull_request_id'],
    properties: {
      pull_request_id: {
        type: 'integer',
        maximum: 2147483647,
        minimum: 1,
      },
      pull_request_html_url: {
        type: ['string', 'null'],
      },
      git_type: {
        description: 'Git provider that hosts the pull request. Sets the ref Coolify fetches (pull/{id}/head or merge-requests/{id}/head).',
        type: ['string', 'null'],
        enum: ['github', 'gitlab', 'gitea', 'bitbucket'],
      },
      commit: {
        description: 'Commit SHA to deploy. Required for a new Bitbucket preview. Needs the write permission.',
        type: ['string', 'null'],
      },
      docker_tag: {
        description: 'Docker image tag. Docker Image applications only.',
        type: ['string', 'null'],
      },
      force: {
        description: 'Rebuild without cache.',
        type: 'boolean',
        default: false,
      },
      instant_deploy: {
        description: 'Queue a deployment. Set to false to only create the preview, for example to set its domains first.',
        type: 'boolean',
        default: true,
      },
    },
    type: 'object',
  },
  'update-preview-domains-by-pull-request-id': {
    properties: {
      domains: {
        type: ['string', 'null'],
      },
      docker_compose_domains: {
        type: ['array', 'null'],
        items: {
          properties: {
            name: {
              type: 'string',
            },
            domain: {
              type: ['string', 'null'],
            },
            redirect: {
              type: ['string', 'null'],
              enum: ['www', 'non-www', 'both'],
            },
          },
          type: 'object',
        },
      },
      force_domain_override: {
        type: 'boolean',
        default: false,
      },
    },
    type: 'object',
  },
  'approve-preview-commit-by-pull-request-id': {
    required: ['commit'],
    properties: {
      commit: {
        description: 'Full SHA of the reviewed commit. It must match pending_approval_commit of the preview.',
        type: 'string',
        pattern: '^([0-9a-fA-F]{40}|[0-9a-fA-F]{64})$',
      },
    },
    type: 'object',
  },
  'create-public-application': {
    required: [
      'project_uuid',
      'server_uuid',
      'git_repository',
      'git_branch',
      'build_pack',
    ],
    properties: {
      project_uuid: {
        type: 'string',
        description: 'The project UUID.',
      },
      server_uuid: {
        type: 'string',
        description: 'The server UUID.',
      },
      environment_name: {
        type: 'string',
        description: 'The environment name. You need to provide at least one of environment_name or environment_uuid.',
      },
      environment_uuid: {
        type: 'string',
        description: 'The environment UUID. You need to provide at least one of environment_name or environment_uuid.',
      },
      git_repository: {
        type: 'string',
        description: 'The git repository URL.',
      },
      git_branch: {
        type: 'string',
        description: 'The git branch.',
      },
      git_https_username: {
        type: 'string',
        nullable: true,
        description: 'Username for HTTPS access to a private repository on a custom Git host (not github.com).',
      },
      git_https_password: {
        type: 'string',
        nullable: true,
        description: 'Password or access token for HTTPS access to a private repository on a custom Git host (not github.com). It is stored encrypted and never returned.',
      },
      build_pack: {
        type: 'string',
        enum: [
          'nixpacks',
          'railpack',
          'static',
          'dockerfile',
          'dockercompose',
        ],
        description: 'The build pack type.',
      },
      ports_exposes: {
        type: 'string',
        description: 'The ports to expose.',
      },
      destination_uuid: {
        type: 'string',
        description: 'The destination UUID.',
      },
      name: {
        type: 'string',
        description: 'The application name.',
      },
      description: {
        type: 'string',
        description: 'The application description.',
      },
      domains: {
        type: 'string',
        description: 'The application URLs in a comma-separated list.',
      },
      noindex_domains: {
        type: 'array',
        items: {
          type: 'string',
        },
      },
      git_commit_sha: {
        type: 'string',
        description: 'The git commit SHA.',
      },
      docker_registry_image_name: {
        type: 'string',
        description: 'The docker registry image name.',
      },
      docker_registry_image_tag: {
        type: 'string',
        description: 'The docker registry image tag.',
      },
      is_static: {
        type: 'boolean',
        description: 'The flag to indicate if the application is static.',
      },
      is_spa: {
        type: 'boolean',
        description: 'The flag to indicate if the application is a single-page application (SPA). Only relevant when is_static is true.',
      },
      is_auto_deploy_enabled: {
        type: 'boolean',
        description: 'The flag to indicate if auto-deploy is enabled on git push. Defaults to true.',
      },
      is_force_https_enabled: {
        type: 'boolean',
        description: 'The flag to indicate if HTTPS is forced. Defaults to true.',
      },
      is_preview_deployments_enabled: {
        type: 'boolean',
        description: 'Enable preview deployments for pull requests.',
      },
      static_image: {
        type: 'string',
        enum: ['nginx:alpine'],
        description: 'The static image.',
      },
      install_command: {
        type: 'string',
        description: 'The install command.',
      },
      build_command: {
        type: 'string',
        description: 'The build command.',
      },
      start_command: {
        type: 'string',
        description: 'The start command.',
      },
      ports_mappings: {
        type: 'string',
        description: 'The ports mappings.',
      },
      base_directory: {
        type: 'string',
        description: 'The base directory for all commands.',
      },
      publish_directory: {
        type: 'string',
        description: 'The publish directory.',
      },
      health_check_enabled: {
        type: 'boolean',
        description: 'Health check enabled.',
      },
      health_check_path: {
        type: 'string',
        description: 'Health check path.',
      },
      health_check_port: {
        type: 'string',
        nullable: true,
        description: 'Health check port.',
      },
      health_check_host: {
        type: 'string',
        nullable: true,
        description: 'Health check host.',
      },
      health_check_method: {
        type: 'string',
        description: 'Health check method.',
      },
      health_check_return_code: {
        type: 'integer',
        description: 'Health check return code.',
      },
      health_check_scheme: {
        type: 'string',
        description: 'Health check scheme.',
      },
      health_check_response_text: {
        type: 'string',
        nullable: true,
        description: 'Health check response text.',
      },
      health_check_interval: {
        type: 'integer',
        description: 'Health check interval in seconds.',
      },
      health_check_timeout: {
        type: 'integer',
        description: 'Health check timeout in seconds.',
      },
      health_check_retries: {
        type: 'integer',
        description: 'Health check retries count.',
      },
      health_check_start_period: {
        type: 'integer',
        description: 'Health check start period in seconds.',
      },
      limits_memory: {
        type: 'string',
        description: 'Memory limit.',
      },
      limits_memory_swap: {
        type: 'string',
        description: 'Memory swap limit.',
      },
      limits_memory_swappiness: {
        type: 'integer',
        description: 'Memory swappiness.',
      },
      limits_memory_reservation: {
        type: 'string',
        description: 'Memory reservation.',
      },
      limits_cpus: {
        type: 'string',
        description: 'CPU limit.',
      },
      limits_cpuset: {
        type: 'string',
        nullable: true,
        description: 'CPU set.',
      },
      limits_cpu_shares: {
        type: 'integer',
        description: 'CPU shares.',
      },
      custom_labels: {
        type: 'string',
        description: 'Custom labels.',
      },
      replicas: {
        type: 'integer',
        minimum: 1,
        maximum: 20,
        description: 'Number of containers on one server. Not used by the dockercompose build pack.',
      },
      load_balancer_strategy: {
        type: 'string',
        enum: ['round_robin', 'least_connections', 'least_time', 'client_ip'],
        description: 'How the proxy picks a replica for a request. Not used by the dockercompose build pack.',
      },
      is_sticky_session_enabled: {
        type: 'boolean',
        description: 'Keep a visitor on one replica with a cookie.',
      },
      sticky_session_cookie_name: {
        type: 'string',
        description: 'Name of the sticky session cookie. Lowercase letters, digits, - and _, starting with a letter.',
      },
      sticky_session_max_age: {
        type: 'integer',
        nullable: true,
        minimum: 60,
        maximum: 31536000,
        description: 'Seconds that the sticky session cookie lasts. Null lasts until the browser closes.',
      },
      custom_docker_run_options: {
        type: 'string',
        description: 'Custom docker run options.',
      },
      custom_docker_build_options: {
        type: 'string',
        nullable: true,
        description: 'Custom docker build options, for example --cache-from and --cache-to. Supports the {{COOLIFY_BRANCH}}, {{COOLIFY_RESOURCE_UUID}}, and {{SOURCE_COMMIT}} placeholders.',
      },
      post_deployment_command: {
        type: 'string',
        description: 'Post deployment command.',
      },
      post_deployment_command_container: {
        type: 'string',
        description: 'Post deployment command container.',
      },
      pre_deployment_command: {
        type: 'string',
        description: 'Pre deployment command.',
      },
      pre_deployment_command_container: {
        type: 'string',
        description: 'Pre deployment command container.',
      },
      manual_webhook_secret_github: {
        type: 'string',
        description: 'Manual webhook secret for Github. Needs the deploy ability.',
      },
      manual_webhook_secret_gitlab: {
        type: 'string',
        description: 'Manual webhook secret for Gitlab. Needs the deploy ability.',
      },
      manual_webhook_secret_bitbucket: {
        type: 'string',
        description: 'Manual webhook secret for Bitbucket. Needs the deploy ability.',
      },
      manual_webhook_secret_gitea: {
        type: 'string',
        description: 'Manual webhook secret for Gitea. Needs the deploy ability.',
      },
      redirect: {
        type: 'string',
        nullable: true,
        description: 'How to set redirect with Traefik / Caddy. www<->non-www.',
        enum: ['www', 'non-www', 'both'],
      },
      instant_deploy: {
        type: 'boolean',
        description: 'The flag to indicate if the application should be deployed instantly.',
      },
      dockerfile: {
        type: 'string',
        description: 'The Dockerfile content.',
      },
      dockerfile_location: {
        type: 'string',
        description: 'The Dockerfile location in the repository.',
      },
      dockerfile_target_build: {
        type: 'string',
        nullable: true,
        description: 'The Docker build target (stage) in the Dockerfile.',
      },
      docker_compose_location: {
        type: 'string',
        description: 'The Docker Compose location.',
      },
      docker_compose_custom_start_command: {
        type: 'string',
        description: 'The Docker Compose custom start command.',
      },
      docker_compose_custom_build_command: {
        type: 'string',
        description: 'The Docker Compose custom build command.',
      },
      docker_compose_domains: {
        type: 'array',
        description: 'Array of URLs to be applied to containers of a dockercompose application.',
        items: {
          properties: {
            name: {
              type: 'string',
              description: 'The service name as defined in docker-compose.',
            },
            domain: {
              type: 'string',
              description: 'Comma-separated list of URLs (e.g. "https://app.coolify.io,https://app2.coolify.io")',
            },
            redirect: {
              type: 'string',
              nullable: true,
              description: 'Per-service www/non-www redirect for this compose service.',
              enum: ['www', 'non-www', 'both'],
            },
          },
          type: 'object',
        },
      },
      watch_paths: {
        type: 'string',
        description: 'Watch path patterns, one per line (newline-separated). Commas do not separate patterns.',
      },
      use_build_server: {
        type: 'boolean',
        nullable: true,
        description: 'Use build server.',
      },
      use_build_secrets: {
        type: 'boolean',
        default: true,
        description: 'Use Docker Build Secrets for build-time environment variables.',
      },
      is_git_submodules_enabled: {
        type: 'boolean',
        description: 'Clone Git submodules.',
      },
      is_git_lfs_enabled: {
        type: 'boolean',
        description: 'Enable Git LFS.',
      },
      is_git_shallow_clone_enabled: {
        type: 'boolean',
        description: 'Use a shallow Git clone.',
      },
      is_auto_cancel_queued_deployments_enabled: {
        type: 'boolean',
        description: 'Cancel older queued webhook deployments when a newer push arrives. Default: true.',
      },
      is_auto_cancel_building_deployments_enabled: {
        type: 'boolean',
      },
      disable_build_cache: {
        type: 'boolean',
        description: 'Disable the build cache.',
      },
      inject_build_args_to_dockerfile: {
        type: 'boolean',
        description: 'Inject build arguments into the Dockerfile build.',
      },
      include_source_commit_in_build: {
        type: 'boolean',
        description: 'Include the source commit in the build.',
      },
      include_network_hosts_in_build: {
        type: 'boolean',
        description: 'Add the containers of the destination network as build hosts.',
      },
      is_env_sorting_enabled: {
        type: 'boolean',
        description: 'Sort environment variables.',
      },
      redact_all_env_values_in_logs: {
        type: 'boolean',
        description: 'Redact all environment variable values in logs. When false, only locked (shown once) values are redacted. Requires team admin permissions.',
      },
      include_coolify_default_variables: {
        type: 'boolean',
        default: true,
        description: 'Add the predefined COOLIFY_* variables (COOLIFY_URL, COOLIFY_FQDN, ...) to the environment. Requires team admin permissions. Redeploy to apply it.',
      },
      is_pr_deployments_public_enabled: {
        type: 'boolean',
        description: 'Make pull request deployments public.',
      },
      is_pr_deployments_public_approval_required: {
        type: 'boolean',
        default: true,
        description: 'With public pull request deployments, each commit of a pull request from a fork waits for an admin to approve it. Set to false to deploy fork pull requests without approval.',
      },
      use_production_values_in_previews: {
        type: 'boolean',
      },
      stop_grace_period: {
        type: 'integer',
        nullable: true,
        minimum: 1,
        maximum: 3600,
        description: 'Container stop grace period in seconds.',
      },
      rolling_update_drain_seconds: {
        type: 'integer',
        minimum: 0,
        maximum: 300,
        description: 'Seconds to wait after the new container is healthy before old containers stop during a rolling update. 0 turns the wait off. Default: 5.',
      },
      docker_images_to_keep: {
        type: 'integer',
        minimum: 0,
        maximum: 100,
        description: 'Number of Docker images to retain.',
      },
      is_gzip_enabled: {
        type: 'boolean',
        description: 'Enable gzip compression.',
      },
      is_stripprefix_enabled: {
        type: 'boolean',
        description: 'Enable path prefix stripping.',
      },
      is_permanent_redirect_enabled: {
        type: 'boolean',
        description: 'Use permanent redirects (301/308) instead of temporary (302/307) for the HTTP to HTTPS and www redirects. Defaults to false.',
      },
      traefik_certificate_resolver: {
        type: 'string',
        nullable: true,
        description: 'Traefik certificate resolver for this application. Null uses the server setting, "none" uses no resolver.',
      },
      is_container_label_readonly_enabled: {
        type: 'boolean',
        default: true,
      },
      is_raw_compose_deployment_enabled: {
        type: 'boolean',
        description: 'Deploy the raw Docker Compose definition.',
      },
      is_log_drain_enabled: {
        type: 'boolean',
        description: 'Enable log drain for the application.',
      },
      is_gpu_enabled: {
        type: 'boolean',
        description: 'Enable GPU support.',
      },
      gpu_driver: {
        type: 'string',
        description: 'GPU driver name.',
      },
      gpu_count: {
        type: 'string',
        nullable: true,
        description: 'Number of GPUs to allocate.',
      },
      gpu_device_ids: {
        type: 'string',
        nullable: true,
        description: 'Comma-separated GPU device IDs.',
      },
      gpu_options: {
        type: 'string',
        nullable: true,
        description: 'Additional GPU options.',
      },
      is_consistent_container_name_enabled: {
        type: 'boolean',
        description: 'Use a consistent container name across deployments.',
      },
      is_image_scan_enabled: {
        type: 'boolean',
        description: 'Scan the images of the application for vulnerabilities. Needs image scanning on the server. Default true.',
      },
      custom_internal_name: {
        type: 'string',
        nullable: true,
        description: 'Custom internal container name. Turns is_consistent_container_name_enabled on when that field is not sent; sending it as false together with a name returns 422.',
      },
      custom_container_name_prefix: {
        type: 'string',
        nullable: true,
        description: 'Prefix for generated container names (prefix-20260908T141530). Slugified and unique across the instance.',
      },
      preview_url_template: {
        type: 'string',
        description: 'Preview URL template.',
      },
      max_restart_count: {
        type: 'integer',
        minimum: 0,
        description: 'Maximum container restart count before stopping.',
      },
      is_http_basic_auth_enabled: {
        type: 'boolean',
        description: 'HTTP Basic Authentication enabled.',
      },
      http_basic_auth_username: {
        type: 'string',
        nullable: true,
        description: 'Username for HTTP Basic Authentication',
      },
      http_basic_auth_password: {
        type: 'string',
        nullable: true,
        description: 'Password for HTTP Basic Authentication',
      },
      http_basic_auth_hash_algorithm: {
        type: 'string',
        enum: ['bcrypt', 'argon2id'],
        default: 'bcrypt',
        description: 'Hash algorithm for the HTTP Basic Authentication password. Argon2id needs the Caddy proxy, version 2.11 or newer.',
      },
      http_basic_auth_bcrypt_cost: {
        type: 'integer',
        minimum: 4,
        maximum: 14,
        default: 10,
        description: 'Bcrypt cost for the HTTP Basic Authentication password.',
      },
      http_basic_auth_argon2id_memory_cost: {
        type: 'integer',
        minimum: 8192,
        maximum: 262144,
        default: 65536,
        description: 'Argon2id memory cost in KiB for the HTTP Basic Authentication password.',
      },
      http_basic_auth_argon2id_time_cost: {
        type: 'integer',
        minimum: 1,
        maximum: 12,
        default: 4,
        description: 'Argon2id time cost (iterations) for the HTTP Basic Authentication password.',
      },
      ip_allowlist: {
        type: 'string',
        nullable: true,
        description: 'Comma-separated IP addresses or CIDR ranges allowed to reach the application through the proxy. Empty allows everyone.',
      },
      connect_to_docker_network: {
        type: 'boolean',
        description: 'The flag to connect the service to the predefined Docker network.',
      },
      force_domain_override: {
        type: 'boolean',
        description: 'Force domain usage even if conflicts are detected. Default is false.',
      },
      autogenerate_domain: {
        type: 'boolean',
        default: true,
      },
      is_container_label_escape_enabled: {
        type: 'boolean',
        default: true,
      },
      tags: {
        type: 'array',
        items: {
          type: 'string',
        },
        description: 'Tags to assign to the application.',
      },
      is_preserve_repository_enabled: {
        type: 'boolean',
        default: false,
        description: 'Preserve repository during deployment.',
      },
    },
    type: 'object',
  },
  'create-private-github-app-application': {
    required: [
      'project_uuid',
      'server_uuid',
      'github_app_uuid',
      'git_repository',
      'git_branch',
      'build_pack',
    ],
    properties: {
      project_uuid: {
        type: 'string',
        description: 'The project UUID.',
      },
      server_uuid: {
        type: 'string',
        description: 'The server UUID.',
      },
      environment_name: {
        type: 'string',
        description: 'The environment name. You need to provide at least one of environment_name or environment_uuid.',
      },
      environment_uuid: {
        type: 'string',
        description: 'The environment UUID. You need to provide at least one of environment_name or environment_uuid.',
      },
      github_app_uuid: {
        type: 'string',
        description: 'The Github App UUID.',
      },
      git_repository: {
        type: 'string',
        description: 'The git repository URL.',
      },
      git_branch: {
        type: 'string',
        description: 'The git branch.',
      },
      ports_exposes: {
        type: 'string',
        description: 'The ports to expose.',
      },
      destination_uuid: {
        type: 'string',
        description: 'The destination UUID.',
      },
      build_pack: {
        type: 'string',
        enum: [
          'nixpacks',
          'railpack',
          'static',
          'dockerfile',
          'dockercompose',
        ],
        description: 'The build pack type.',
      },
      name: {
        type: 'string',
        description: 'The application name.',
      },
      description: {
        type: 'string',
        description: 'The application description.',
      },
      domains: {
        type: 'string',
        description: 'The application URLs in a comma-separated list.',
      },
      noindex_domains: {
        type: 'array',
        items: {
          type: 'string',
        },
      },
      git_commit_sha: {
        type: 'string',
        description: 'The git commit SHA.',
      },
      docker_registry_image_name: {
        type: 'string',
        description: 'The docker registry image name.',
      },
      docker_registry_image_tag: {
        type: 'string',
        description: 'The docker registry image tag.',
      },
      is_static: {
        type: 'boolean',
        description: 'The flag to indicate if the application is static.',
      },
      is_spa: {
        type: 'boolean',
        description: 'The flag to indicate if the application is a single-page application (SPA). Only relevant when is_static is true.',
      },
      is_auto_deploy_enabled: {
        type: 'boolean',
        description: 'The flag to indicate if auto-deploy is enabled on git push. Defaults to true.',
      },
      is_force_https_enabled: {
        type: 'boolean',
        description: 'The flag to indicate if HTTPS is forced. Defaults to true.',
      },
      is_preview_deployments_enabled: {
        type: 'boolean',
        description: 'Enable preview deployments for pull requests.',
      },
      static_image: {
        type: 'string',
        enum: ['nginx:alpine'],
        description: 'The static image.',
      },
      install_command: {
        type: 'string',
        description: 'The install command.',
      },
      build_command: {
        type: 'string',
        description: 'The build command.',
      },
      start_command: {
        type: 'string',
        description: 'The start command.',
      },
      ports_mappings: {
        type: 'string',
        description: 'The ports mappings.',
      },
      base_directory: {
        type: 'string',
        description: 'The base directory for all commands.',
      },
      publish_directory: {
        type: 'string',
        description: 'The publish directory.',
      },
      health_check_enabled: {
        type: 'boolean',
        description: 'Health check enabled.',
      },
      health_check_path: {
        type: 'string',
        description: 'Health check path.',
      },
      health_check_port: {
        type: 'string',
        nullable: true,
        description: 'Health check port.',
      },
      health_check_host: {
        type: 'string',
        nullable: true,
        description: 'Health check host.',
      },
      health_check_method: {
        type: 'string',
        description: 'Health check method.',
      },
      health_check_return_code: {
        type: 'integer',
        description: 'Health check return code.',
      },
      health_check_scheme: {
        type: 'string',
        description: 'Health check scheme.',
      },
      health_check_response_text: {
        type: 'string',
        nullable: true,
        description: 'Health check response text.',
      },
      health_check_interval: {
        type: 'integer',
        description: 'Health check interval in seconds.',
      },
      health_check_timeout: {
        type: 'integer',
        description: 'Health check timeout in seconds.',
      },
      health_check_retries: {
        type: 'integer',
        description: 'Health check retries count.',
      },
      health_check_start_period: {
        type: 'integer',
        description: 'Health check start period in seconds.',
      },
      limits_memory: {
        type: 'string',
        description: 'Memory limit.',
      },
      limits_memory_swap: {
        type: 'string',
        description: 'Memory swap limit.',
      },
      limits_memory_swappiness: {
        type: 'integer',
        description: 'Memory swappiness.',
      },
      limits_memory_reservation: {
        type: 'string',
        description: 'Memory reservation.',
      },
      limits_cpus: {
        type: 'string',
        description: 'CPU limit.',
      },
      limits_cpuset: {
        type: 'string',
        nullable: true,
        description: 'CPU set.',
      },
      limits_cpu_shares: {
        type: 'integer',
        description: 'CPU shares.',
      },
      custom_labels: {
        type: 'string',
        description: 'Custom labels.',
      },
      replicas: {
        type: 'integer',
        minimum: 1,
        maximum: 20,
        description: 'Number of containers on one server. Not used by the dockercompose build pack.',
      },
      load_balancer_strategy: {
        type: 'string',
        enum: ['round_robin', 'least_connections', 'least_time', 'client_ip'],
        description: 'How the proxy picks a replica for a request. Not used by the dockercompose build pack.',
      },
      is_sticky_session_enabled: {
        type: 'boolean',
        description: 'Keep a visitor on one replica with a cookie.',
      },
      sticky_session_cookie_name: {
        type: 'string',
        description: 'Name of the sticky session cookie. Lowercase letters, digits, - and _, starting with a letter.',
      },
      sticky_session_max_age: {
        type: 'integer',
        nullable: true,
        minimum: 60,
        maximum: 31536000,
        description: 'Seconds that the sticky session cookie lasts. Null lasts until the browser closes.',
      },
      custom_docker_run_options: {
        type: 'string',
        description: 'Custom docker run options.',
      },
      custom_docker_build_options: {
        type: 'string',
        nullable: true,
        description: 'Custom docker build options, for example --cache-from and --cache-to. Supports the {{COOLIFY_BRANCH}}, {{COOLIFY_RESOURCE_UUID}}, and {{SOURCE_COMMIT}} placeholders.',
      },
      post_deployment_command: {
        type: 'string',
        description: 'Post deployment command.',
      },
      post_deployment_command_container: {
        type: 'string',
        description: 'Post deployment command container.',
      },
      pre_deployment_command: {
        type: 'string',
        description: 'Pre deployment command.',
      },
      pre_deployment_command_container: {
        type: 'string',
        description: 'Pre deployment command container.',
      },
      manual_webhook_secret_github: {
        type: 'string',
        description: 'Manual webhook secret for Github. Needs the deploy ability.',
      },
      manual_webhook_secret_gitlab: {
        type: 'string',
        description: 'Manual webhook secret for Gitlab. Needs the deploy ability.',
      },
      manual_webhook_secret_bitbucket: {
        type: 'string',
        description: 'Manual webhook secret for Bitbucket. Needs the deploy ability.',
      },
      manual_webhook_secret_gitea: {
        type: 'string',
        description: 'Manual webhook secret for Gitea. Needs the deploy ability.',
      },
      redirect: {
        type: 'string',
        nullable: true,
        description: 'How to set redirect with Traefik / Caddy. www<->non-www.',
        enum: ['www', 'non-www', 'both'],
      },
      instant_deploy: {
        type: 'boolean',
        description: 'The flag to indicate if the application should be deployed instantly.',
      },
      dockerfile: {
        type: 'string',
        description: 'The Dockerfile content.',
      },
      dockerfile_location: {
        type: 'string',
        description: 'The Dockerfile location in the repository',
      },
      dockerfile_target_build: {
        type: 'string',
        nullable: true,
        description: 'The Docker build target (stage) in the Dockerfile.',
      },
      docker_compose_location: {
        type: 'string',
        description: 'The Docker Compose location.',
      },
      docker_compose_custom_start_command: {
        type: 'string',
        description: 'The Docker Compose custom start command.',
      },
      docker_compose_custom_build_command: {
        type: 'string',
        description: 'The Docker Compose custom build command.',
      },
      docker_compose_domains: {
        type: 'array',
        description: 'Array of URLs to be applied to containers of a dockercompose application.',
        items: {
          properties: {
            name: {
              type: 'string',
              description: 'The service name as defined in docker-compose.',
            },
            domain: {
              type: 'string',
              description: 'Comma-separated list of URLs (e.g. "https://app.coolify.io,https://app2.coolify.io")',
            },
            redirect: {
              type: 'string',
              nullable: true,
              description: 'Per-service www/non-www redirect for this compose service.',
              enum: ['www', 'non-www', 'both'],
            },
          },
          type: 'object',
        },
      },
      watch_paths: {
        type: 'string',
        description: 'Watch path patterns, one per line (newline-separated). Commas do not separate patterns.',
      },
      use_build_server: {
        type: 'boolean',
        nullable: true,
        description: 'Use build server.',
      },
      use_build_secrets: {
        type: 'boolean',
        default: true,
        description: 'Use Docker Build Secrets for build-time environment variables.',
      },
      is_git_submodules_enabled: {
        type: 'boolean',
        description: 'Clone Git submodules.',
      },
      is_git_lfs_enabled: {
        type: 'boolean',
        description: 'Enable Git LFS.',
      },
      is_git_shallow_clone_enabled: {
        type: 'boolean',
        description: 'Use a shallow Git clone.',
      },
      is_auto_cancel_queued_deployments_enabled: {
        type: 'boolean',
        description: 'Cancel older queued webhook deployments when a newer push arrives. Default: true.',
      },
      is_auto_cancel_building_deployments_enabled: {
        type: 'boolean',
      },
      disable_build_cache: {
        type: 'boolean',
        description: 'Disable the build cache.',
      },
      inject_build_args_to_dockerfile: {
        type: 'boolean',
        description: 'Inject build arguments into the Dockerfile build.',
      },
      include_source_commit_in_build: {
        type: 'boolean',
        description: 'Include the source commit in the build.',
      },
      include_network_hosts_in_build: {
        type: 'boolean',
        description: 'Add the containers of the destination network as build hosts.',
      },
      is_env_sorting_enabled: {
        type: 'boolean',
        description: 'Sort environment variables.',
      },
      redact_all_env_values_in_logs: {
        type: 'boolean',
        description: 'Redact all environment variable values in logs. When false, only locked (shown once) values are redacted. Requires team admin permissions.',
      },
      include_coolify_default_variables: {
        type: 'boolean',
        default: true,
        description: 'Add the predefined COOLIFY_* variables (COOLIFY_URL, COOLIFY_FQDN, ...) to the environment. Requires team admin permissions. Redeploy to apply it.',
      },
      is_pr_deployments_public_enabled: {
        type: 'boolean',
        description: 'Make pull request deployments public.',
      },
      is_pr_deployments_public_approval_required: {
        type: 'boolean',
        default: true,
        description: 'With public pull request deployments, each commit of a pull request from a fork waits for an admin to approve it. Set to false to deploy fork pull requests without approval.',
      },
      use_production_values_in_previews: {
        type: 'boolean',
      },
      stop_grace_period: {
        type: 'integer',
        nullable: true,
        minimum: 1,
        maximum: 3600,
        description: 'Container stop grace period in seconds.',
      },
      rolling_update_drain_seconds: {
        type: 'integer',
        minimum: 0,
        maximum: 300,
        description: 'Seconds to wait after the new container is healthy before old containers stop during a rolling update. 0 turns the wait off. Default: 5.',
      },
      docker_images_to_keep: {
        type: 'integer',
        minimum: 0,
        maximum: 100,
        description: 'Number of Docker images to retain.',
      },
      is_gzip_enabled: {
        type: 'boolean',
        description: 'Enable gzip compression.',
      },
      is_stripprefix_enabled: {
        type: 'boolean',
        description: 'Enable path prefix stripping.',
      },
      is_permanent_redirect_enabled: {
        type: 'boolean',
        description: 'Use permanent redirects (301/308) instead of temporary (302/307) for the HTTP to HTTPS and www redirects. Defaults to false.',
      },
      traefik_certificate_resolver: {
        type: 'string',
        nullable: true,
        description: 'Traefik certificate resolver for this application. Null uses the server setting, "none" uses no resolver.',
      },
      is_container_label_readonly_enabled: {
        type: 'boolean',
        default: true,
      },
      is_raw_compose_deployment_enabled: {
        type: 'boolean',
        description: 'Deploy the raw Docker Compose definition.',
      },
      is_log_drain_enabled: {
        type: 'boolean',
        description: 'Enable log drain for the application.',
      },
      is_gpu_enabled: {
        type: 'boolean',
        description: 'Enable GPU support.',
      },
      gpu_driver: {
        type: 'string',
        description: 'GPU driver name.',
      },
      gpu_count: {
        type: 'string',
        nullable: true,
        description: 'Number of GPUs to allocate.',
      },
      gpu_device_ids: {
        type: 'string',
        nullable: true,
        description: 'Comma-separated GPU device IDs.',
      },
      gpu_options: {
        type: 'string',
        nullable: true,
        description: 'Additional GPU options.',
      },
      is_consistent_container_name_enabled: {
        type: 'boolean',
        description: 'Use a consistent container name across deployments.',
      },
      is_image_scan_enabled: {
        type: 'boolean',
        description: 'Scan the images of the application for vulnerabilities. Needs image scanning on the server. Default true.',
      },
      custom_internal_name: {
        type: 'string',
        nullable: true,
        description: 'Custom internal container name. Turns is_consistent_container_name_enabled on when that field is not sent; sending it as false together with a name returns 422.',
      },
      custom_container_name_prefix: {
        type: 'string',
        nullable: true,
        description: 'Prefix for generated container names (prefix-20260908T141530). Slugified and unique across the instance.',
      },
      preview_url_template: {
        type: 'string',
        description: 'Preview URL template.',
      },
      max_restart_count: {
        type: 'integer',
        minimum: 0,
        description: 'Maximum container restart count before stopping.',
      },
      is_http_basic_auth_enabled: {
        type: 'boolean',
        description: 'HTTP Basic Authentication enabled.',
      },
      http_basic_auth_username: {
        type: 'string',
        nullable: true,
        description: 'Username for HTTP Basic Authentication',
      },
      http_basic_auth_password: {
        type: 'string',
        nullable: true,
        description: 'Password for HTTP Basic Authentication',
      },
      http_basic_auth_hash_algorithm: {
        type: 'string',
        enum: ['bcrypt', 'argon2id'],
        default: 'bcrypt',
        description: 'Hash algorithm for the HTTP Basic Authentication password. Argon2id needs the Caddy proxy, version 2.11 or newer.',
      },
      http_basic_auth_bcrypt_cost: {
        type: 'integer',
        minimum: 4,
        maximum: 14,
        default: 10,
        description: 'Bcrypt cost for the HTTP Basic Authentication password.',
      },
      http_basic_auth_argon2id_memory_cost: {
        type: 'integer',
        minimum: 8192,
        maximum: 262144,
        default: 65536,
        description: 'Argon2id memory cost in KiB for the HTTP Basic Authentication password.',
      },
      http_basic_auth_argon2id_time_cost: {
        type: 'integer',
        minimum: 1,
        maximum: 12,
        default: 4,
        description: 'Argon2id time cost (iterations) for the HTTP Basic Authentication password.',
      },
      ip_allowlist: {
        type: 'string',
        nullable: true,
        description: 'Comma-separated IP addresses or CIDR ranges allowed to reach the application through the proxy. Empty allows everyone.',
      },
      connect_to_docker_network: {
        type: 'boolean',
        description: 'The flag to connect the service to the predefined Docker network.',
      },
      force_domain_override: {
        type: 'boolean',
        description: 'Force domain usage even if conflicts are detected. Default is false.',
      },
      autogenerate_domain: {
        type: 'boolean',
        default: true,
      },
      is_container_label_escape_enabled: {
        type: 'boolean',
        default: true,
      },
      tags: {
        type: 'array',
        items: {
          type: 'string',
        },
        description: 'Tags to assign to the application.',
      },
      is_preserve_repository_enabled: {
        type: 'boolean',
        default: false,
        description: 'Preserve repository during deployment.',
      },
    },
    type: 'object',
  },
  'create-private-gitea-app-application': {
    required: [
      'project_uuid',
      'server_uuid',
      'gitea_app_uuid',
      'git_repository',
      'git_branch',
      'build_pack',
    ],
    properties: {
      project_uuid: {
        type: 'string',
        description: 'The project UUID.',
      },
      server_uuid: {
        type: 'string',
        description: 'The server UUID.',
      },
      environment_name: {
        type: 'string',
        description: 'The environment name. You need to provide at least one of environment_name or environment_uuid.',
      },
      environment_uuid: {
        type: 'string',
        description: 'The environment UUID. You need to provide at least one of environment_name or environment_uuid.',
      },
      gitea_app_uuid: {
        type: 'string',
        description: 'The Gitea App UUID. The source must be connected.',
      },
      git_repository: {
        type: 'string',
        description: 'The repository as owner/name, or its URL on the Gitea instance.',
      },
      git_branch: {
        type: 'string',
        description: 'The git branch.',
      },
      ports_exposes: {
        type: 'string',
        description: 'The ports to expose.',
      },
      destination_uuid: {
        type: 'string',
        description: 'The destination UUID.',
      },
      build_pack: {
        type: 'string',
        enum: [
          'nixpacks',
          'railpack',
          'static',
          'dockerfile',
          'dockercompose',
        ],
        description: 'The build pack type.',
      },
      name: {
        type: 'string',
        description: 'The application name.',
      },
      description: {
        type: 'string',
        description: 'The application description.',
      },
      domains: {
        type: 'string',
        description: 'The application URLs in a comma-separated list.',
      },
      noindex_domains: {
        type: 'array',
        items: {
          type: 'string',
        },
      },
      git_commit_sha: {
        type: 'string',
        description: 'The git commit SHA.',
      },
      docker_registry_image_name: {
        type: 'string',
        description: 'The docker registry image name.',
      },
      docker_registry_image_tag: {
        type: 'string',
        description: 'The docker registry image tag.',
      },
      is_static: {
        type: 'boolean',
        description: 'The flag to indicate if the application is static.',
      },
      is_spa: {
        type: 'boolean',
        description: 'The flag to indicate if the application is a single-page application (SPA). Only relevant when is_static is true.',
      },
      is_auto_deploy_enabled: {
        type: 'boolean',
        description: 'The flag to indicate if auto-deploy is enabled on git push. Defaults to true.',
      },
      is_force_https_enabled: {
        type: 'boolean',
        description: 'The flag to indicate if HTTPS is forced. Defaults to true.',
      },
      is_preview_deployments_enabled: {
        type: 'boolean',
        description: 'Enable preview deployments for pull requests.',
      },
      static_image: {
        type: 'string',
        enum: ['nginx:alpine'],
        description: 'The static image.',
      },
      install_command: {
        type: 'string',
        description: 'The install command.',
      },
      build_command: {
        type: 'string',
        description: 'The build command.',
      },
      start_command: {
        type: 'string',
        description: 'The start command.',
      },
      ports_mappings: {
        type: 'string',
        description: 'The ports mappings.',
      },
      base_directory: {
        type: 'string',
        description: 'The base directory for all commands.',
      },
      publish_directory: {
        type: 'string',
        description: 'The publish directory.',
      },
      health_check_enabled: {
        type: 'boolean',
        description: 'Health check enabled.',
      },
      health_check_path: {
        type: 'string',
        description: 'Health check path.',
      },
      health_check_port: {
        type: 'string',
        nullable: true,
        description: 'Health check port.',
      },
      health_check_host: {
        type: 'string',
        nullable: true,
        description: 'Health check host.',
      },
      health_check_method: {
        type: 'string',
        description: 'Health check method.',
      },
      health_check_return_code: {
        type: 'integer',
        description: 'Health check return code.',
      },
      health_check_scheme: {
        type: 'string',
        description: 'Health check scheme.',
      },
      health_check_response_text: {
        type: 'string',
        nullable: true,
        description: 'Health check response text.',
      },
      health_check_interval: {
        type: 'integer',
        description: 'Health check interval in seconds.',
      },
      health_check_timeout: {
        type: 'integer',
        description: 'Health check timeout in seconds.',
      },
      health_check_retries: {
        type: 'integer',
        description: 'Health check retries count.',
      },
      health_check_start_period: {
        type: 'integer',
        description: 'Health check start period in seconds.',
      },
      limits_memory: {
        type: 'string',
        description: 'Memory limit.',
      },
      limits_memory_swap: {
        type: 'string',
        description: 'Memory swap limit.',
      },
      limits_memory_swappiness: {
        type: 'integer',
        description: 'Memory swappiness.',
      },
      limits_memory_reservation: {
        type: 'string',
        description: 'Memory reservation.',
      },
      limits_cpus: {
        type: 'string',
        description: 'CPU limit.',
      },
      limits_cpuset: {
        type: 'string',
        nullable: true,
        description: 'CPU set.',
      },
      limits_cpu_shares: {
        type: 'integer',
        description: 'CPU shares.',
      },
      custom_labels: {
        type: 'string',
        description: 'Custom labels.',
      },
      replicas: {
        type: 'integer',
        minimum: 1,
        maximum: 20,
        description: 'Number of containers on one server. Not used by the dockercompose build pack.',
      },
      load_balancer_strategy: {
        type: 'string',
        enum: ['round_robin', 'least_connections', 'least_time', 'client_ip'],
        description: 'How the proxy picks a replica for a request. Not used by the dockercompose build pack.',
      },
      is_sticky_session_enabled: {
        type: 'boolean',
        description: 'Keep a visitor on one replica with a cookie.',
      },
      sticky_session_cookie_name: {
        type: 'string',
        description: 'Name of the sticky session cookie. Lowercase letters, digits, - and _, starting with a letter.',
      },
      sticky_session_max_age: {
        type: 'integer',
        nullable: true,
        minimum: 60,
        maximum: 31536000,
        description: 'Seconds that the sticky session cookie lasts. Null lasts until the browser closes.',
      },
      custom_docker_run_options: {
        type: 'string',
        description: 'Custom docker run options.',
      },
      custom_docker_build_options: {
        type: 'string',
        nullable: true,
        description: 'Custom docker build options, for example --cache-from and --cache-to. Supports the {{COOLIFY_BRANCH}}, {{COOLIFY_RESOURCE_UUID}}, and {{SOURCE_COMMIT}} placeholders.',
      },
      post_deployment_command: {
        type: 'string',
        description: 'Post deployment command.',
      },
      post_deployment_command_container: {
        type: 'string',
        description: 'Post deployment command container.',
      },
      pre_deployment_command: {
        type: 'string',
        description: 'Pre deployment command.',
      },
      pre_deployment_command_container: {
        type: 'string',
        description: 'Pre deployment command container.',
      },
      manual_webhook_secret_github: {
        type: 'string',
        description: 'Manual webhook secret for Github. Needs the deploy ability.',
      },
      manual_webhook_secret_gitlab: {
        type: 'string',
        description: 'Manual webhook secret for Gitlab. Needs the deploy ability.',
      },
      manual_webhook_secret_bitbucket: {
        type: 'string',
        description: 'Manual webhook secret for Bitbucket. Needs the deploy ability.',
      },
      manual_webhook_secret_gitea: {
        type: 'string',
        description: 'Manual webhook secret for Gitea. Needs the deploy ability.',
      },
      redirect: {
        type: 'string',
        nullable: true,
        description: 'How to set redirect with Traefik / Caddy. www<->non-www.',
        enum: ['www', 'non-www', 'both'],
      },
      instant_deploy: {
        type: 'boolean',
        description: 'The flag to indicate if the application should be deployed instantly.',
      },
      dockerfile: {
        type: 'string',
        description: 'The Dockerfile content.',
      },
      dockerfile_location: {
        type: 'string',
        description: 'The Dockerfile location in the repository',
      },
      dockerfile_target_build: {
        type: 'string',
        nullable: true,
        description: 'The Docker build target (stage) in the Dockerfile.',
      },
      docker_compose_location: {
        type: 'string',
        description: 'The Docker Compose location.',
      },
      docker_compose_custom_start_command: {
        type: 'string',
        description: 'The Docker Compose custom start command.',
      },
      docker_compose_custom_build_command: {
        type: 'string',
        description: 'The Docker Compose custom build command.',
      },
      docker_compose_domains: {
        type: 'array',
        description: 'Array of URLs to be applied to containers of a dockercompose application.',
        items: {
          properties: {
            name: {
              type: 'string',
              description: 'The service name as defined in docker-compose.',
            },
            domain: {
              type: 'string',
              description: 'Comma-separated list of URLs (e.g. "https://app.coolify.io,https://app2.coolify.io")',
            },
            redirect: {
              type: 'string',
              nullable: true,
              description: 'Per-service www/non-www redirect for this compose service.',
              enum: ['www', 'non-www', 'both'],
            },
          },
          type: 'object',
        },
      },
      watch_paths: {
        type: 'string',
        description: 'Watch path patterns, one per line (newline-separated). Commas do not separate patterns.',
      },
      use_build_server: {
        type: 'boolean',
        nullable: true,
        description: 'Use build server.',
      },
      use_build_secrets: {
        type: 'boolean',
        default: false,
        description: 'Use Docker Build Secrets for build-time environment variables.',
      },
      is_git_submodules_enabled: {
        type: 'boolean',
        description: 'Clone Git submodules.',
      },
      is_git_lfs_enabled: {
        type: 'boolean',
        description: 'Enable Git LFS.',
      },
      is_git_shallow_clone_enabled: {
        type: 'boolean',
        description: 'Use a shallow Git clone.',
      },
      is_auto_cancel_queued_deployments_enabled: {
        type: 'boolean',
        description: 'Cancel older queued webhook deployments when a newer push arrives. Default: true.',
      },
      is_auto_cancel_building_deployments_enabled: {
        type: 'boolean',
      },
      disable_build_cache: {
        type: 'boolean',
        description: 'Disable the build cache.',
      },
      inject_build_args_to_dockerfile: {
        type: 'boolean',
        description: 'Inject build arguments into the Dockerfile build.',
      },
      include_source_commit_in_build: {
        type: 'boolean',
        description: 'Include the source commit in the build.',
      },
      include_network_hosts_in_build: {
        type: 'boolean',
        description: 'Add the containers of the destination network as build hosts.',
      },
      is_env_sorting_enabled: {
        type: 'boolean',
        description: 'Sort environment variables.',
      },
      redact_all_env_values_in_logs: {
        type: 'boolean',
        description: 'Redact all environment variable values in logs. When false, only locked (shown once) values are redacted. Requires team admin permissions.',
      },
      include_coolify_default_variables: {
        type: 'boolean',
        default: true,
        description: 'Add the predefined COOLIFY_* variables (COOLIFY_URL, COOLIFY_FQDN, ...) to the environment. Requires team admin permissions. Redeploy to apply it.',
      },
      is_pr_deployments_public_enabled: {
        type: 'boolean',
        description: 'Make pull request deployments public.',
      },
      is_pr_deployments_public_approval_required: {
        type: 'boolean',
        default: true,
        description: 'With public pull request deployments, each commit of a pull request from a fork waits for an admin to approve it. Set to false to deploy fork pull requests without approval.',
      },
      stop_grace_period: {
        type: 'integer',
        nullable: true,
        minimum: 1,
        maximum: 3600,
        description: 'Container stop grace period in seconds.',
      },
      rolling_update_drain_seconds: {
        type: 'integer',
        minimum: 0,
        maximum: 300,
        description: 'Seconds to wait after the new container is healthy before old containers stop during a rolling update. 0 turns the wait off. Default: 5.',
      },
      docker_images_to_keep: {
        type: 'integer',
        minimum: 0,
        maximum: 100,
        description: 'Number of Docker images to retain.',
      },
      is_gzip_enabled: {
        type: 'boolean',
        description: 'Enable gzip compression.',
      },
      is_stripprefix_enabled: {
        type: 'boolean',
        description: 'Enable path prefix stripping.',
      },
      is_permanent_redirect_enabled: {
        type: 'boolean',
        description: 'Use permanent redirects (301/308) instead of temporary (302/307) for the HTTP to HTTPS and www redirects. Defaults to false.',
      },
      traefik_certificate_resolver: {
        type: 'string',
        nullable: true,
        description: 'Traefik certificate resolver for this application. Null uses the server setting, "none" uses no resolver.',
      },
      is_container_label_readonly_enabled: {
        type: 'boolean',
        default: true,
      },
      is_raw_compose_deployment_enabled: {
        type: 'boolean',
        description: 'Deploy the raw Docker Compose definition.',
      },
      is_log_drain_enabled: {
        type: 'boolean',
        description: 'Enable log drain for the application.',
      },
      is_gpu_enabled: {
        type: 'boolean',
        description: 'Enable GPU support.',
      },
      gpu_driver: {
        type: 'string',
        description: 'GPU driver name.',
      },
      gpu_count: {
        type: 'string',
        nullable: true,
        description: 'Number of GPUs to allocate.',
      },
      gpu_device_ids: {
        type: 'string',
        nullable: true,
        description: 'Comma-separated GPU device IDs.',
      },
      gpu_options: {
        type: 'string',
        nullable: true,
        description: 'Additional GPU options.',
      },
      is_consistent_container_name_enabled: {
        type: 'boolean',
        description: 'Use a consistent container name across deployments.',
      },
      is_image_scan_enabled: {
        type: 'boolean',
        description: 'Scan the images of the application for vulnerabilities. Needs image scanning on the server. Default true.',
      },
      custom_internal_name: {
        type: 'string',
        nullable: true,
        description: 'Custom internal container name. Turns is_consistent_container_name_enabled on when that field is not sent; sending it as false together with a name returns 422.',
      },
      custom_container_name_prefix: {
        type: 'string',
        nullable: true,
        description: 'Prefix for generated container names (prefix-20260908T141530). Slugified and unique across the instance.',
      },
      preview_url_template: {
        type: 'string',
        description: 'Preview URL template.',
      },
      max_restart_count: {
        type: 'integer',
        minimum: 0,
        description: 'Maximum container restart count before stopping.',
      },
      is_http_basic_auth_enabled: {
        type: 'boolean',
        description: 'HTTP Basic Authentication enabled.',
      },
      http_basic_auth_username: {
        type: 'string',
        nullable: true,
        description: 'Username for HTTP Basic Authentication',
      },
      http_basic_auth_password: {
        type: 'string',
        nullable: true,
        description: 'Password for HTTP Basic Authentication',
      },
      http_basic_auth_hash_algorithm: {
        type: 'string',
        enum: ['bcrypt', 'argon2id'],
        default: 'bcrypt',
        description: 'Hash algorithm for the HTTP Basic Authentication password. Argon2id needs the Caddy proxy, version 2.11 or newer.',
      },
      http_basic_auth_bcrypt_cost: {
        type: 'integer',
        minimum: 4,
        maximum: 14,
        default: 10,
        description: 'Bcrypt cost for the HTTP Basic Authentication password.',
      },
      http_basic_auth_argon2id_memory_cost: {
        type: 'integer',
        minimum: 8192,
        maximum: 262144,
        default: 65536,
        description: 'Argon2id memory cost in KiB for the HTTP Basic Authentication password.',
      },
      http_basic_auth_argon2id_time_cost: {
        type: 'integer',
        minimum: 1,
        maximum: 12,
        default: 4,
        description: 'Argon2id time cost (iterations) for the HTTP Basic Authentication password.',
      },
      ip_allowlist: {
        type: 'string',
        nullable: true,
        description: 'Comma-separated IP addresses or CIDR ranges allowed to reach the application through the proxy. Empty allows everyone.',
      },
      connect_to_docker_network: {
        type: 'boolean',
        description: 'The flag to connect the service to the predefined Docker network.',
      },
      force_domain_override: {
        type: 'boolean',
        description: 'Force domain usage even if conflicts are detected. Default is false.',
      },
      autogenerate_domain: {
        type: 'boolean',
        default: true,
      },
      is_container_label_escape_enabled: {
        type: 'boolean',
        default: true,
      },
      tags: {
        type: 'array',
        items: {
          type: 'string',
        },
        description: 'Tags to assign to the application.',
      },
      is_preserve_repository_enabled: {
        type: 'boolean',
        default: false,
        description: 'Preserve repository during deployment.',
      },
    },
    type: 'object',
  },
  'create-private-deploy-key-application': {
    required: [
      'project_uuid',
      'server_uuid',
      'private_key_uuid',
      'git_repository',
      'git_branch',
      'build_pack',
    ],
    properties: {
      project_uuid: {
        type: 'string',
        description: 'The project UUID.',
      },
      server_uuid: {
        type: 'string',
        description: 'The server UUID.',
      },
      environment_name: {
        type: 'string',
        description: 'The environment name. You need to provide at least one of environment_name or environment_uuid.',
      },
      environment_uuid: {
        type: 'string',
        description: 'The environment UUID. You need to provide at least one of environment_name or environment_uuid.',
      },
      private_key_uuid: {
        type: 'string',
        description: 'The private key UUID.',
      },
      git_repository: {
        type: 'string',
        description: 'The git repository URL.',
      },
      git_branch: {
        type: 'string',
        description: 'The git branch.',
      },
      ports_exposes: {
        type: 'string',
        description: 'The ports to expose.',
      },
      destination_uuid: {
        type: 'string',
        description: 'The destination UUID.',
      },
      build_pack: {
        type: 'string',
        enum: [
          'nixpacks',
          'railpack',
          'static',
          'dockerfile',
          'dockercompose',
        ],
        description: 'The build pack type.',
      },
      name: {
        type: 'string',
        description: 'The application name.',
      },
      description: {
        type: 'string',
        description: 'The application description.',
      },
      domains: {
        type: 'string',
        description: 'The application URLs in a comma-separated list.',
      },
      noindex_domains: {
        type: 'array',
        items: {
          type: 'string',
        },
      },
      git_commit_sha: {
        type: 'string',
        description: 'The git commit SHA.',
      },
      docker_registry_image_name: {
        type: 'string',
        description: 'The docker registry image name.',
      },
      docker_registry_image_tag: {
        type: 'string',
        description: 'The docker registry image tag.',
      },
      is_static: {
        type: 'boolean',
        description: 'The flag to indicate if the application is static.',
      },
      is_spa: {
        type: 'boolean',
        description: 'The flag to indicate if the application is a single-page application (SPA). Only relevant when is_static is true.',
      },
      is_auto_deploy_enabled: {
        type: 'boolean',
        description: 'The flag to indicate if auto-deploy is enabled on git push. Defaults to true.',
      },
      is_force_https_enabled: {
        type: 'boolean',
        description: 'The flag to indicate if HTTPS is forced. Defaults to true.',
      },
      is_preview_deployments_enabled: {
        type: 'boolean',
        description: 'Enable preview deployments for pull requests.',
      },
      static_image: {
        type: 'string',
        enum: ['nginx:alpine'],
        description: 'The static image.',
      },
      install_command: {
        type: 'string',
        description: 'The install command.',
      },
      build_command: {
        type: 'string',
        description: 'The build command.',
      },
      start_command: {
        type: 'string',
        description: 'The start command.',
      },
      ports_mappings: {
        type: 'string',
        description: 'The ports mappings.',
      },
      base_directory: {
        type: 'string',
        description: 'The base directory for all commands.',
      },
      publish_directory: {
        type: 'string',
        description: 'The publish directory.',
      },
      health_check_enabled: {
        type: 'boolean',
        description: 'Health check enabled.',
      },
      health_check_path: {
        type: 'string',
        description: 'Health check path.',
      },
      health_check_port: {
        type: 'string',
        nullable: true,
        description: 'Health check port.',
      },
      health_check_host: {
        type: 'string',
        nullable: true,
        description: 'Health check host.',
      },
      health_check_method: {
        type: 'string',
        description: 'Health check method.',
      },
      health_check_return_code: {
        type: 'integer',
        description: 'Health check return code.',
      },
      health_check_scheme: {
        type: 'string',
        description: 'Health check scheme.',
      },
      health_check_response_text: {
        type: 'string',
        nullable: true,
        description: 'Health check response text.',
      },
      health_check_interval: {
        type: 'integer',
        description: 'Health check interval in seconds.',
      },
      health_check_timeout: {
        type: 'integer',
        description: 'Health check timeout in seconds.',
      },
      health_check_retries: {
        type: 'integer',
        description: 'Health check retries count.',
      },
      health_check_start_period: {
        type: 'integer',
        description: 'Health check start period in seconds.',
      },
      limits_memory: {
        type: 'string',
        description: 'Memory limit.',
      },
      limits_memory_swap: {
        type: 'string',
        description: 'Memory swap limit.',
      },
      limits_memory_swappiness: {
        type: 'integer',
        description: 'Memory swappiness.',
      },
      limits_memory_reservation: {
        type: 'string',
        description: 'Memory reservation.',
      },
      limits_cpus: {
        type: 'string',
        description: 'CPU limit.',
      },
      limits_cpuset: {
        type: 'string',
        nullable: true,
        description: 'CPU set.',
      },
      limits_cpu_shares: {
        type: 'integer',
        description: 'CPU shares.',
      },
      custom_labels: {
        type: 'string',
        description: 'Custom labels.',
      },
      replicas: {
        type: 'integer',
        minimum: 1,
        maximum: 20,
        description: 'Number of containers on one server. Not used by the dockercompose build pack.',
      },
      load_balancer_strategy: {
        type: 'string',
        enum: ['round_robin', 'least_connections', 'least_time', 'client_ip'],
        description: 'How the proxy picks a replica for a request. Not used by the dockercompose build pack.',
      },
      is_sticky_session_enabled: {
        type: 'boolean',
        description: 'Keep a visitor on one replica with a cookie.',
      },
      sticky_session_cookie_name: {
        type: 'string',
        description: 'Name of the sticky session cookie. Lowercase letters, digits, - and _, starting with a letter.',
      },
      sticky_session_max_age: {
        type: 'integer',
        nullable: true,
        minimum: 60,
        maximum: 31536000,
        description: 'Seconds that the sticky session cookie lasts. Null lasts until the browser closes.',
      },
      custom_docker_run_options: {
        type: 'string',
        description: 'Custom docker run options.',
      },
      custom_docker_build_options: {
        type: 'string',
        nullable: true,
        description: 'Custom docker build options, for example --cache-from and --cache-to. Supports the {{COOLIFY_BRANCH}}, {{COOLIFY_RESOURCE_UUID}}, and {{SOURCE_COMMIT}} placeholders.',
      },
      post_deployment_command: {
        type: 'string',
        description: 'Post deployment command.',
      },
      post_deployment_command_container: {
        type: 'string',
        description: 'Post deployment command container.',
      },
      pre_deployment_command: {
        type: 'string',
        description: 'Pre deployment command.',
      },
      pre_deployment_command_container: {
        type: 'string',
        description: 'Pre deployment command container.',
      },
      manual_webhook_secret_github: {
        type: 'string',
        description: 'Manual webhook secret for Github. Needs the deploy ability.',
      },
      manual_webhook_secret_gitlab: {
        type: 'string',
        description: 'Manual webhook secret for Gitlab. Needs the deploy ability.',
      },
      manual_webhook_secret_bitbucket: {
        type: 'string',
        description: 'Manual webhook secret for Bitbucket. Needs the deploy ability.',
      },
      manual_webhook_secret_gitea: {
        type: 'string',
        description: 'Manual webhook secret for Gitea. Needs the deploy ability.',
      },
      redirect: {
        type: 'string',
        nullable: true,
        description: 'How to set redirect with Traefik / Caddy. www<->non-www.',
        enum: ['www', 'non-www', 'both'],
      },
      instant_deploy: {
        type: 'boolean',
        description: 'The flag to indicate if the application should be deployed instantly.',
      },
      dockerfile: {
        type: 'string',
        description: 'The Dockerfile content.',
      },
      dockerfile_location: {
        type: 'string',
        description: 'The Dockerfile location in the repository.',
      },
      dockerfile_target_build: {
        type: 'string',
        nullable: true,
        description: 'The Docker build target (stage) in the Dockerfile.',
      },
      docker_compose_location: {
        type: 'string',
        description: 'The Docker Compose location.',
      },
      docker_compose_custom_start_command: {
        type: 'string',
        description: 'The Docker Compose custom start command.',
      },
      docker_compose_custom_build_command: {
        type: 'string',
        description: 'The Docker Compose custom build command.',
      },
      docker_compose_domains: {
        type: 'array',
        description: 'Array of URLs to be applied to containers of a dockercompose application.',
        items: {
          properties: {
            name: {
              type: 'string',
              description: 'The service name as defined in docker-compose.',
            },
            domain: {
              type: 'string',
              description: 'Comma-separated list of URLs (e.g. "https://app.coolify.io,https://app2.coolify.io")',
            },
            redirect: {
              type: 'string',
              nullable: true,
              description: 'Per-service www/non-www redirect for this compose service.',
              enum: ['www', 'non-www', 'both'],
            },
          },
          type: 'object',
        },
      },
      watch_paths: {
        type: 'string',
        description: 'Watch path patterns, one per line (newline-separated). Commas do not separate patterns.',
      },
      use_build_server: {
        type: 'boolean',
        nullable: true,
        description: 'Use build server.',
      },
      use_build_secrets: {
        type: 'boolean',
        default: true,
        description: 'Use Docker Build Secrets for build-time environment variables.',
      },
      is_git_submodules_enabled: {
        type: 'boolean',
        description: 'Clone Git submodules.',
      },
      is_git_lfs_enabled: {
        type: 'boolean',
        description: 'Enable Git LFS.',
      },
      is_git_shallow_clone_enabled: {
        type: 'boolean',
        description: 'Use a shallow Git clone.',
      },
      is_auto_cancel_queued_deployments_enabled: {
        type: 'boolean',
        description: 'Cancel older queued webhook deployments when a newer push arrives. Default: true.',
      },
      is_auto_cancel_building_deployments_enabled: {
        type: 'boolean',
      },
      disable_build_cache: {
        type: 'boolean',
        description: 'Disable the build cache.',
      },
      inject_build_args_to_dockerfile: {
        type: 'boolean',
        description: 'Inject build arguments into the Dockerfile build.',
      },
      include_source_commit_in_build: {
        type: 'boolean',
        description: 'Include the source commit in the build.',
      },
      include_network_hosts_in_build: {
        type: 'boolean',
        description: 'Add the containers of the destination network as build hosts.',
      },
      is_env_sorting_enabled: {
        type: 'boolean',
        description: 'Sort environment variables.',
      },
      redact_all_env_values_in_logs: {
        type: 'boolean',
        description: 'Redact all environment variable values in logs. When false, only locked (shown once) values are redacted. Requires team admin permissions.',
      },
      include_coolify_default_variables: {
        type: 'boolean',
        default: true,
        description: 'Add the predefined COOLIFY_* variables (COOLIFY_URL, COOLIFY_FQDN, ...) to the environment. Requires team admin permissions. Redeploy to apply it.',
      },
      is_pr_deployments_public_enabled: {
        type: 'boolean',
        description: 'Make pull request deployments public.',
      },
      is_pr_deployments_public_approval_required: {
        type: 'boolean',
        default: true,
        description: 'With public pull request deployments, each commit of a pull request from a fork waits for an admin to approve it. Set to false to deploy fork pull requests without approval.',
      },
      use_production_values_in_previews: {
        type: 'boolean',
      },
      stop_grace_period: {
        type: 'integer',
        nullable: true,
        minimum: 1,
        maximum: 3600,
        description: 'Container stop grace period in seconds.',
      },
      rolling_update_drain_seconds: {
        type: 'integer',
        minimum: 0,
        maximum: 300,
        description: 'Seconds to wait after the new container is healthy before old containers stop during a rolling update. 0 turns the wait off. Default: 5.',
      },
      docker_images_to_keep: {
        type: 'integer',
        minimum: 0,
        maximum: 100,
        description: 'Number of Docker images to retain.',
      },
      is_gzip_enabled: {
        type: 'boolean',
        description: 'Enable gzip compression.',
      },
      is_stripprefix_enabled: {
        type: 'boolean',
        description: 'Enable path prefix stripping.',
      },
      is_permanent_redirect_enabled: {
        type: 'boolean',
        description: 'Use permanent redirects (301/308) instead of temporary (302/307) for the HTTP to HTTPS and www redirects. Defaults to false.',
      },
      traefik_certificate_resolver: {
        type: 'string',
        nullable: true,
        description: 'Traefik certificate resolver for this application. Null uses the server setting, "none" uses no resolver.',
      },
      is_container_label_readonly_enabled: {
        type: 'boolean',
        default: true,
      },
      is_raw_compose_deployment_enabled: {
        type: 'boolean',
        description: 'Deploy the raw Docker Compose definition.',
      },
      is_log_drain_enabled: {
        type: 'boolean',
        description: 'Enable log drain for the application.',
      },
      is_gpu_enabled: {
        type: 'boolean',
        description: 'Enable GPU support.',
      },
      gpu_driver: {
        type: 'string',
        description: 'GPU driver name.',
      },
      gpu_count: {
        type: 'string',
        nullable: true,
        description: 'Number of GPUs to allocate.',
      },
      gpu_device_ids: {
        type: 'string',
        nullable: true,
        description: 'Comma-separated GPU device IDs.',
      },
      gpu_options: {
        type: 'string',
        nullable: true,
        description: 'Additional GPU options.',
      },
      is_consistent_container_name_enabled: {
        type: 'boolean',
        description: 'Use a consistent container name across deployments.',
      },
      is_image_scan_enabled: {
        type: 'boolean',
        description: 'Scan the images of the application for vulnerabilities. Needs image scanning on the server. Default true.',
      },
      custom_internal_name: {
        type: 'string',
        nullable: true,
        description: 'Custom internal container name. Turns is_consistent_container_name_enabled on when that field is not sent; sending it as false together with a name returns 422.',
      },
      custom_container_name_prefix: {
        type: 'string',
        nullable: true,
        description: 'Prefix for generated container names (prefix-20260908T141530). Slugified and unique across the instance.',
      },
      preview_url_template: {
        type: 'string',
        description: 'Preview URL template.',
      },
      max_restart_count: {
        type: 'integer',
        minimum: 0,
        description: 'Maximum container restart count before stopping.',
      },
      is_http_basic_auth_enabled: {
        type: 'boolean',
        description: 'HTTP Basic Authentication enabled.',
      },
      http_basic_auth_username: {
        type: 'string',
        nullable: true,
        description: 'Username for HTTP Basic Authentication',
      },
      http_basic_auth_password: {
        type: 'string',
        nullable: true,
        description: 'Password for HTTP Basic Authentication',
      },
      http_basic_auth_hash_algorithm: {
        type: 'string',
        enum: ['bcrypt', 'argon2id'],
        default: 'bcrypt',
        description: 'Hash algorithm for the HTTP Basic Authentication password. Argon2id needs the Caddy proxy, version 2.11 or newer.',
      },
      http_basic_auth_bcrypt_cost: {
        type: 'integer',
        minimum: 4,
        maximum: 14,
        default: 10,
        description: 'Bcrypt cost for the HTTP Basic Authentication password.',
      },
      http_basic_auth_argon2id_memory_cost: {
        type: 'integer',
        minimum: 8192,
        maximum: 262144,
        default: 65536,
        description: 'Argon2id memory cost in KiB for the HTTP Basic Authentication password.',
      },
      http_basic_auth_argon2id_time_cost: {
        type: 'integer',
        minimum: 1,
        maximum: 12,
        default: 4,
        description: 'Argon2id time cost (iterations) for the HTTP Basic Authentication password.',
      },
      ip_allowlist: {
        type: 'string',
        nullable: true,
        description: 'Comma-separated IP addresses or CIDR ranges allowed to reach the application through the proxy. Empty allows everyone.',
      },
      connect_to_docker_network: {
        type: 'boolean',
        description: 'The flag to connect the service to the predefined Docker network.',
      },
      force_domain_override: {
        type: 'boolean',
        description: 'Force domain usage even if conflicts are detected. Default is false.',
      },
      autogenerate_domain: {
        type: 'boolean',
        default: true,
      },
      is_container_label_escape_enabled: {
        type: 'boolean',
        default: true,
      },
      tags: {
        type: 'array',
        items: {
          type: 'string',
        },
        description: 'Tags to assign to the application.',
      },
      is_preserve_repository_enabled: {
        type: 'boolean',
        default: false,
        description: 'Preserve repository during deployment.',
      },
    },
    type: 'object',
  },
  'create-dockerfile-application': {
    required: ['project_uuid', 'server_uuid', 'dockerfile'],
    properties: {
      project_uuid: {
        type: 'string',
        description: 'The project UUID.',
      },
      server_uuid: {
        type: 'string',
        description: 'The server UUID.',
      },
      environment_name: {
        type: 'string',
        description: 'The environment name. You need to provide at least one of environment_name or environment_uuid.',
      },
      environment_uuid: {
        type: 'string',
        description: 'The environment UUID. You need to provide at least one of environment_name or environment_uuid.',
      },
      dockerfile: {
        type: 'string',
        description: 'The Dockerfile content.',
      },
      build_pack: {
        type: 'string',
        enum: ['dockerfile'],
        description: 'The build pack type.',
      },
      ports_exposes: {
        type: 'string',
        description: 'The ports to expose.',
      },
      destination_uuid: {
        type: 'string',
        description: 'The destination UUID.',
      },
      name: {
        type: 'string',
        description: 'The application name.',
      },
      description: {
        type: 'string',
        description: 'The application description.',
      },
      domains: {
        type: 'string',
        description: 'The application URLs in a comma-separated list.',
      },
      noindex_domains: {
        type: 'array',
        items: {
          type: 'string',
        },
      },
      docker_registry_image_name: {
        type: 'string',
        description: 'The docker registry image name.',
      },
      docker_registry_image_tag: {
        type: 'string',
        description: 'The docker registry image tag.',
      },
      ports_mappings: {
        type: 'string',
        description: 'The ports mappings.',
      },
      base_directory: {
        type: 'string',
        description: 'The base directory for all commands.',
      },
      health_check_enabled: {
        type: 'boolean',
        description: 'Health check enabled.',
      },
      health_check_path: {
        type: 'string',
        description: 'Health check path.',
      },
      health_check_port: {
        type: 'string',
        nullable: true,
        description: 'Health check port.',
      },
      health_check_host: {
        type: 'string',
        nullable: true,
        description: 'Health check host.',
      },
      health_check_method: {
        type: 'string',
        description: 'Health check method.',
      },
      health_check_return_code: {
        type: 'integer',
        description: 'Health check return code.',
      },
      health_check_scheme: {
        type: 'string',
        description: 'Health check scheme.',
      },
      health_check_response_text: {
        type: 'string',
        nullable: true,
        description: 'Health check response text.',
      },
      health_check_interval: {
        type: 'integer',
        description: 'Health check interval in seconds.',
      },
      health_check_timeout: {
        type: 'integer',
        description: 'Health check timeout in seconds.',
      },
      health_check_retries: {
        type: 'integer',
        description: 'Health check retries count.',
      },
      health_check_start_period: {
        type: 'integer',
        description: 'Health check start period in seconds.',
      },
      limits_memory: {
        type: 'string',
        description: 'Memory limit.',
      },
      limits_memory_swap: {
        type: 'string',
        description: 'Memory swap limit.',
      },
      limits_memory_swappiness: {
        type: 'integer',
        description: 'Memory swappiness.',
      },
      limits_memory_reservation: {
        type: 'string',
        description: 'Memory reservation.',
      },
      limits_cpus: {
        type: 'string',
        description: 'CPU limit.',
      },
      limits_cpuset: {
        type: 'string',
        nullable: true,
        description: 'CPU set.',
      },
      limits_cpu_shares: {
        type: 'integer',
        description: 'CPU shares.',
      },
      custom_labels: {
        type: 'string',
        description: 'Custom labels.',
      },
      replicas: {
        type: 'integer',
        minimum: 1,
        maximum: 20,
        description: 'Number of containers on one server. Not used by the dockercompose build pack.',
      },
      load_balancer_strategy: {
        type: 'string',
        enum: ['round_robin', 'least_connections', 'least_time', 'client_ip'],
        description: 'How the proxy picks a replica for a request. Not used by the dockercompose build pack.',
      },
      is_sticky_session_enabled: {
        type: 'boolean',
        description: 'Keep a visitor on one replica with a cookie.',
      },
      sticky_session_cookie_name: {
        type: 'string',
        description: 'Name of the sticky session cookie. Lowercase letters, digits, - and _, starting with a letter.',
      },
      sticky_session_max_age: {
        type: 'integer',
        nullable: true,
        minimum: 60,
        maximum: 31536000,
        description: 'Seconds that the sticky session cookie lasts. Null lasts until the browser closes.',
      },
      custom_docker_run_options: {
        type: 'string',
        description: 'Custom docker run options.',
      },
      custom_docker_build_options: {
        type: 'string',
        nullable: true,
        description: 'Custom docker build options, for example --cache-from and --cache-to. Supports the {{COOLIFY_BRANCH}}, {{COOLIFY_RESOURCE_UUID}}, and {{SOURCE_COMMIT}} placeholders.',
      },
      post_deployment_command: {
        type: 'string',
        description: 'Post deployment command.',
      },
      post_deployment_command_container: {
        type: 'string',
        description: 'Post deployment command container.',
      },
      pre_deployment_command: {
        type: 'string',
        description: 'Pre deployment command.',
      },
      pre_deployment_command_container: {
        type: 'string',
        description: 'Pre deployment command container.',
      },
      manual_webhook_secret_github: {
        type: 'string',
        description: 'Manual webhook secret for Github. Needs the deploy ability.',
      },
      manual_webhook_secret_gitlab: {
        type: 'string',
        description: 'Manual webhook secret for Gitlab. Needs the deploy ability.',
      },
      manual_webhook_secret_bitbucket: {
        type: 'string',
        description: 'Manual webhook secret for Bitbucket. Needs the deploy ability.',
      },
      manual_webhook_secret_gitea: {
        type: 'string',
        description: 'Manual webhook secret for Gitea. Needs the deploy ability.',
      },
      redirect: {
        type: 'string',
        nullable: true,
        description: 'How to set redirect with Traefik / Caddy. www<->non-www.',
        enum: ['www', 'non-www', 'both'],
      },
      instant_deploy: {
        type: 'boolean',
        description: 'The flag to indicate if the application should be deployed instantly.',
      },
      is_force_https_enabled: {
        type: 'boolean',
        description: 'The flag to indicate if HTTPS is forced. Defaults to true.',
      },
      is_preview_deployments_enabled: {
        type: 'boolean',
        description: 'Enable preview deployments for pull requests.',
      },
      use_build_server: {
        type: 'boolean',
        nullable: true,
        description: 'Use build server.',
      },
      use_build_secrets: {
        type: 'boolean',
        default: true,
        description: 'Use Docker Build Secrets for build-time environment variables.',
      },
      is_git_submodules_enabled: {
        type: 'boolean',
        description: 'Clone Git submodules.',
      },
      is_git_lfs_enabled: {
        type: 'boolean',
        description: 'Enable Git LFS.',
      },
      is_git_shallow_clone_enabled: {
        type: 'boolean',
        description: 'Use a shallow Git clone.',
      },
      is_auto_cancel_queued_deployments_enabled: {
        type: 'boolean',
        description: 'Cancel older queued webhook deployments when a newer push arrives. Default: true.',
      },
      is_auto_cancel_building_deployments_enabled: {
        type: 'boolean',
      },
      disable_build_cache: {
        type: 'boolean',
        description: 'Disable the build cache.',
      },
      inject_build_args_to_dockerfile: {
        type: 'boolean',
        description: 'Inject build arguments into the Dockerfile build.',
      },
      include_source_commit_in_build: {
        type: 'boolean',
        description: 'Include the source commit in the build.',
      },
      include_network_hosts_in_build: {
        type: 'boolean',
        description: 'Add the containers of the destination network as build hosts.',
      },
      is_env_sorting_enabled: {
        type: 'boolean',
        description: 'Sort environment variables.',
      },
      redact_all_env_values_in_logs: {
        type: 'boolean',
        description: 'Redact all environment variable values in logs. When false, only locked (shown once) values are redacted. Requires team admin permissions.',
      },
      include_coolify_default_variables: {
        type: 'boolean',
        default: true,
        description: 'Add the predefined COOLIFY_* variables (COOLIFY_URL, COOLIFY_FQDN, ...) to the environment. Requires team admin permissions. Redeploy to apply it.',
      },
      is_pr_deployments_public_enabled: {
        type: 'boolean',
        description: 'Make pull request deployments public.',
      },
      is_pr_deployments_public_approval_required: {
        type: 'boolean',
        default: true,
        description: 'With public pull request deployments, each commit of a pull request from a fork waits for an admin to approve it. Set to false to deploy fork pull requests without approval.',
      },
      use_production_values_in_previews: {
        type: 'boolean',
      },
      stop_grace_period: {
        type: 'integer',
        nullable: true,
        minimum: 1,
        maximum: 3600,
        description: 'Container stop grace period in seconds.',
      },
      rolling_update_drain_seconds: {
        type: 'integer',
        minimum: 0,
        maximum: 300,
        description: 'Seconds to wait after the new container is healthy before old containers stop during a rolling update. 0 turns the wait off. Default: 5.',
      },
      docker_images_to_keep: {
        type: 'integer',
        minimum: 0,
        maximum: 100,
        description: 'Number of Docker images to retain.',
      },
      is_gzip_enabled: {
        type: 'boolean',
        description: 'Enable gzip compression.',
      },
      is_stripprefix_enabled: {
        type: 'boolean',
        description: 'Enable path prefix stripping.',
      },
      is_permanent_redirect_enabled: {
        type: 'boolean',
        description: 'Use permanent redirects (301/308) instead of temporary (302/307) for the HTTP to HTTPS and www redirects. Defaults to false.',
      },
      traefik_certificate_resolver: {
        type: 'string',
        nullable: true,
        description: 'Traefik certificate resolver for this application. Null uses the server setting, "none" uses no resolver.',
      },
      is_container_label_readonly_enabled: {
        type: 'boolean',
        default: true,
      },
      is_raw_compose_deployment_enabled: {
        type: 'boolean',
        description: 'Deploy the raw Docker Compose definition.',
      },
      is_log_drain_enabled: {
        type: 'boolean',
        description: 'Enable log drain for the application.',
      },
      is_gpu_enabled: {
        type: 'boolean',
        description: 'Enable GPU support.',
      },
      gpu_driver: {
        type: 'string',
        description: 'GPU driver name.',
      },
      gpu_count: {
        type: 'string',
        nullable: true,
        description: 'Number of GPUs to allocate.',
      },
      gpu_device_ids: {
        type: 'string',
        nullable: true,
        description: 'Comma-separated GPU device IDs.',
      },
      gpu_options: {
        type: 'string',
        nullable: true,
        description: 'Additional GPU options.',
      },
      is_consistent_container_name_enabled: {
        type: 'boolean',
        description: 'Use a consistent container name across deployments.',
      },
      is_image_scan_enabled: {
        type: 'boolean',
        description: 'Scan the images of the application for vulnerabilities. Needs image scanning on the server. Default true.',
      },
      custom_internal_name: {
        type: 'string',
        nullable: true,
        description: 'Custom internal container name. Turns is_consistent_container_name_enabled on when that field is not sent; sending it as false together with a name returns 422.',
      },
      custom_container_name_prefix: {
        type: 'string',
        nullable: true,
        description: 'Prefix for generated container names (prefix-20260908T141530). Slugified and unique across the instance.',
      },
      preview_url_template: {
        type: 'string',
        description: 'Preview URL template.',
      },
      max_restart_count: {
        type: 'integer',
        minimum: 0,
        description: 'Maximum container restart count before stopping.',
      },
      is_http_basic_auth_enabled: {
        type: 'boolean',
        description: 'HTTP Basic Authentication enabled.',
      },
      http_basic_auth_username: {
        type: 'string',
        nullable: true,
        description: 'Username for HTTP Basic Authentication',
      },
      http_basic_auth_password: {
        type: 'string',
        nullable: true,
        description: 'Password for HTTP Basic Authentication',
      },
      http_basic_auth_hash_algorithm: {
        type: 'string',
        enum: ['bcrypt', 'argon2id'],
        default: 'bcrypt',
        description: 'Hash algorithm for the HTTP Basic Authentication password. Argon2id needs the Caddy proxy, version 2.11 or newer.',
      },
      http_basic_auth_bcrypt_cost: {
        type: 'integer',
        minimum: 4,
        maximum: 14,
        default: 10,
        description: 'Bcrypt cost for the HTTP Basic Authentication password.',
      },
      http_basic_auth_argon2id_memory_cost: {
        type: 'integer',
        minimum: 8192,
        maximum: 262144,
        default: 65536,
        description: 'Argon2id memory cost in KiB for the HTTP Basic Authentication password.',
      },
      http_basic_auth_argon2id_time_cost: {
        type: 'integer',
        minimum: 1,
        maximum: 12,
        default: 4,
        description: 'Argon2id time cost (iterations) for the HTTP Basic Authentication password.',
      },
      ip_allowlist: {
        type: 'string',
        nullable: true,
        description: 'Comma-separated IP addresses or CIDR ranges allowed to reach the application through the proxy. Empty allows everyone.',
      },
      connect_to_docker_network: {
        type: 'boolean',
        description: 'The flag to connect the service to the predefined Docker network.',
      },
      force_domain_override: {
        type: 'boolean',
        description: 'Force domain usage even if conflicts are detected. Default is false.',
      },
      autogenerate_domain: {
        type: 'boolean',
        default: true,
      },
      is_container_label_escape_enabled: {
        type: 'boolean',
        default: true,
      },
      tags: {
        type: 'array',
        items: {
          type: 'string',
        },
        description: 'Tags to assign to the application.',
      },
    },
    type: 'object',
  },
  'create-dockerimage-application': {
    required: ['project_uuid', 'server_uuid', 'docker_registry_image_name'],
    properties: {
      project_uuid: {
        type: 'string',
        description: 'The project UUID.',
      },
      server_uuid: {
        type: 'string',
        description: 'The server UUID.',
      },
      environment_name: {
        type: 'string',
        description: 'The environment name. You need to provide at least one of environment_name or environment_uuid.',
      },
      environment_uuid: {
        type: 'string',
        description: 'The environment UUID. You need to provide at least one of environment_name or environment_uuid.',
      },
      docker_registry_image_name: {
        type: 'string',
        description: 'The docker registry image name.',
      },
      docker_registry_image_tag: {
        type: 'string',
        description: 'The docker registry image tag.',
      },
      ports_exposes: {
        type: 'string',
        description: 'The ports to expose.',
      },
      destination_uuid: {
        type: 'string',
        description: 'The destination UUID.',
      },
      name: {
        type: 'string',
        description: 'The application name.',
      },
      description: {
        type: 'string',
        description: 'The application description.',
      },
      domains: {
        type: 'string',
        description: 'The application URLs in a comma-separated list.',
      },
      noindex_domains: {
        type: 'array',
        items: {
          type: 'string',
        },
      },
      ports_mappings: {
        type: 'string',
        description: 'The ports mappings.',
      },
      health_check_enabled: {
        type: 'boolean',
        description: 'Health check enabled.',
      },
      health_check_path: {
        type: 'string',
        description: 'Health check path.',
      },
      health_check_port: {
        type: 'string',
        nullable: true,
        description: 'Health check port.',
      },
      health_check_host: {
        type: 'string',
        nullable: true,
        description: 'Health check host.',
      },
      health_check_method: {
        type: 'string',
        description: 'Health check method.',
      },
      health_check_return_code: {
        type: 'integer',
        description: 'Health check return code.',
      },
      health_check_scheme: {
        type: 'string',
        description: 'Health check scheme.',
      },
      health_check_response_text: {
        type: 'string',
        nullable: true,
        description: 'Health check response text.',
      },
      health_check_interval: {
        type: 'integer',
        description: 'Health check interval in seconds.',
      },
      health_check_timeout: {
        type: 'integer',
        description: 'Health check timeout in seconds.',
      },
      health_check_retries: {
        type: 'integer',
        description: 'Health check retries count.',
      },
      health_check_start_period: {
        type: 'integer',
        description: 'Health check start period in seconds.',
      },
      limits_memory: {
        type: 'string',
        description: 'Memory limit.',
      },
      limits_memory_swap: {
        type: 'string',
        description: 'Memory swap limit.',
      },
      limits_memory_swappiness: {
        type: 'integer',
        description: 'Memory swappiness.',
      },
      limits_memory_reservation: {
        type: 'string',
        description: 'Memory reservation.',
      },
      limits_cpus: {
        type: 'string',
        description: 'CPU limit.',
      },
      limits_cpuset: {
        type: 'string',
        nullable: true,
        description: 'CPU set.',
      },
      limits_cpu_shares: {
        type: 'integer',
        description: 'CPU shares.',
      },
      custom_labels: {
        type: 'string',
        description: 'Custom labels.',
      },
      replicas: {
        type: 'integer',
        minimum: 1,
        maximum: 20,
        description: 'Number of containers on one server. Not used by the dockercompose build pack.',
      },
      load_balancer_strategy: {
        type: 'string',
        enum: ['round_robin', 'least_connections', 'least_time', 'client_ip'],
        description: 'How the proxy picks a replica for a request. Not used by the dockercompose build pack.',
      },
      is_sticky_session_enabled: {
        type: 'boolean',
        description: 'Keep a visitor on one replica with a cookie.',
      },
      sticky_session_cookie_name: {
        type: 'string',
        description: 'Name of the sticky session cookie. Lowercase letters, digits, - and _, starting with a letter.',
      },
      sticky_session_max_age: {
        type: 'integer',
        nullable: true,
        minimum: 60,
        maximum: 31536000,
        description: 'Seconds that the sticky session cookie lasts. Null lasts until the browser closes.',
      },
      custom_docker_run_options: {
        type: 'string',
        description: 'Custom docker run options.',
      },
      custom_docker_build_options: {
        type: 'string',
        nullable: true,
        description: 'Custom docker build options, for example --cache-from and --cache-to. Supports the {{COOLIFY_BRANCH}}, {{COOLIFY_RESOURCE_UUID}}, and {{SOURCE_COMMIT}} placeholders.',
      },
      post_deployment_command: {
        type: 'string',
        description: 'Post deployment command.',
      },
      post_deployment_command_container: {
        type: 'string',
        description: 'Post deployment command container.',
      },
      pre_deployment_command: {
        type: 'string',
        description: 'Pre deployment command.',
      },
      pre_deployment_command_container: {
        type: 'string',
        description: 'Pre deployment command container.',
      },
      manual_webhook_secret_github: {
        type: 'string',
        description: 'Manual webhook secret for Github. Needs the deploy ability.',
      },
      manual_webhook_secret_gitlab: {
        type: 'string',
        description: 'Manual webhook secret for Gitlab. Needs the deploy ability.',
      },
      manual_webhook_secret_bitbucket: {
        type: 'string',
        description: 'Manual webhook secret for Bitbucket. Needs the deploy ability.',
      },
      manual_webhook_secret_gitea: {
        type: 'string',
        description: 'Manual webhook secret for Gitea. Needs the deploy ability.',
      },
      redirect: {
        type: 'string',
        nullable: true,
        description: 'How to set redirect with Traefik / Caddy. www<->non-www.',
        enum: ['www', 'non-www', 'both'],
      },
      instant_deploy: {
        type: 'boolean',
        description: 'The flag to indicate if the application should be deployed instantly.',
      },
      is_force_https_enabled: {
        type: 'boolean',
        description: 'The flag to indicate if HTTPS is forced. Defaults to true.',
      },
      is_preview_deployments_enabled: {
        type: 'boolean',
        description: 'Enable preview deployments for pull requests.',
      },
      use_build_server: {
        type: 'boolean',
        nullable: true,
        description: 'Use build server.',
      },
      use_build_secrets: {
        type: 'boolean',
        default: true,
        description: 'Use Docker Build Secrets for build-time environment variables.',
      },
      is_git_submodules_enabled: {
        type: 'boolean',
        description: 'Clone Git submodules.',
      },
      is_git_lfs_enabled: {
        type: 'boolean',
        description: 'Enable Git LFS.',
      },
      is_git_shallow_clone_enabled: {
        type: 'boolean',
        description: 'Use a shallow Git clone.',
      },
      is_auto_cancel_queued_deployments_enabled: {
        type: 'boolean',
        description: 'Cancel older queued webhook deployments when a newer push arrives. Default: true.',
      },
      is_auto_cancel_building_deployments_enabled: {
        type: 'boolean',
      },
      disable_build_cache: {
        type: 'boolean',
        description: 'Disable the build cache.',
      },
      inject_build_args_to_dockerfile: {
        type: 'boolean',
        description: 'Inject build arguments into the Dockerfile build.',
      },
      include_source_commit_in_build: {
        type: 'boolean',
        description: 'Include the source commit in the build.',
      },
      include_network_hosts_in_build: {
        type: 'boolean',
        description: 'Add the containers of the destination network as build hosts.',
      },
      is_env_sorting_enabled: {
        type: 'boolean',
        description: 'Sort environment variables.',
      },
      redact_all_env_values_in_logs: {
        type: 'boolean',
        description: 'Redact all environment variable values in logs. When false, only locked (shown once) values are redacted. Requires team admin permissions.',
      },
      include_coolify_default_variables: {
        type: 'boolean',
        default: true,
        description: 'Add the predefined COOLIFY_* variables (COOLIFY_URL, COOLIFY_FQDN, ...) to the environment. Requires team admin permissions. Redeploy to apply it.',
      },
      is_pr_deployments_public_enabled: {
        type: 'boolean',
        description: 'Make pull request deployments public.',
      },
      is_pr_deployments_public_approval_required: {
        type: 'boolean',
        default: true,
        description: 'With public pull request deployments, each commit of a pull request from a fork waits for an admin to approve it. Set to false to deploy fork pull requests without approval.',
      },
      use_production_values_in_previews: {
        type: 'boolean',
      },
      stop_grace_period: {
        type: 'integer',
        nullable: true,
        minimum: 1,
        maximum: 3600,
        description: 'Container stop grace period in seconds.',
      },
      rolling_update_drain_seconds: {
        type: 'integer',
        minimum: 0,
        maximum: 300,
        description: 'Seconds to wait after the new container is healthy before old containers stop during a rolling update. 0 turns the wait off. Default: 5.',
      },
      docker_images_to_keep: {
        type: 'integer',
        minimum: 0,
        maximum: 100,
        description: 'Number of Docker images to retain.',
      },
      is_gzip_enabled: {
        type: 'boolean',
        description: 'Enable gzip compression.',
      },
      is_stripprefix_enabled: {
        type: 'boolean',
        description: 'Enable path prefix stripping.',
      },
      is_permanent_redirect_enabled: {
        type: 'boolean',
        description: 'Use permanent redirects (301/308) instead of temporary (302/307) for the HTTP to HTTPS and www redirects. Defaults to false.',
      },
      traefik_certificate_resolver: {
        type: 'string',
        nullable: true,
        description: 'Traefik certificate resolver for this application. Null uses the server setting, "none" uses no resolver.',
      },
      is_container_label_readonly_enabled: {
        type: 'boolean',
        default: true,
      },
      is_raw_compose_deployment_enabled: {
        type: 'boolean',
        description: 'Deploy the raw Docker Compose definition.',
      },
      is_log_drain_enabled: {
        type: 'boolean',
        description: 'Enable log drain for the application.',
      },
      is_gpu_enabled: {
        type: 'boolean',
        description: 'Enable GPU support.',
      },
      gpu_driver: {
        type: 'string',
        description: 'GPU driver name.',
      },
      gpu_count: {
        type: 'string',
        nullable: true,
        description: 'Number of GPUs to allocate.',
      },
      gpu_device_ids: {
        type: 'string',
        nullable: true,
        description: 'Comma-separated GPU device IDs.',
      },
      gpu_options: {
        type: 'string',
        nullable: true,
        description: 'Additional GPU options.',
      },
      is_consistent_container_name_enabled: {
        type: 'boolean',
        description: 'Use a consistent container name across deployments.',
      },
      is_image_scan_enabled: {
        type: 'boolean',
        description: 'Scan the images of the application for vulnerabilities. Needs image scanning on the server. Default true.',
      },
      custom_internal_name: {
        type: 'string',
        nullable: true,
        description: 'Custom internal container name. Turns is_consistent_container_name_enabled on when that field is not sent; sending it as false together with a name returns 422.',
      },
      custom_container_name_prefix: {
        type: 'string',
        nullable: true,
        description: 'Prefix for generated container names (prefix-20260908T141530). Slugified and unique across the instance.',
      },
      preview_url_template: {
        type: 'string',
        description: 'Preview URL template.',
      },
      max_restart_count: {
        type: 'integer',
        minimum: 0,
        description: 'Maximum container restart count before stopping.',
      },
      is_http_basic_auth_enabled: {
        type: 'boolean',
        description: 'HTTP Basic Authentication enabled.',
      },
      http_basic_auth_username: {
        type: 'string',
        nullable: true,
        description: 'Username for HTTP Basic Authentication',
      },
      http_basic_auth_password: {
        type: 'string',
        nullable: true,
        description: 'Password for HTTP Basic Authentication',
      },
      http_basic_auth_hash_algorithm: {
        type: 'string',
        enum: ['bcrypt', 'argon2id'],
        default: 'bcrypt',
        description: 'Hash algorithm for the HTTP Basic Authentication password. Argon2id needs the Caddy proxy, version 2.11 or newer.',
      },
      http_basic_auth_bcrypt_cost: {
        type: 'integer',
        minimum: 4,
        maximum: 14,
        default: 10,
        description: 'Bcrypt cost for the HTTP Basic Authentication password.',
      },
      http_basic_auth_argon2id_memory_cost: {
        type: 'integer',
        minimum: 8192,
        maximum: 262144,
        default: 65536,
        description: 'Argon2id memory cost in KiB for the HTTP Basic Authentication password.',
      },
      http_basic_auth_argon2id_time_cost: {
        type: 'integer',
        minimum: 1,
        maximum: 12,
        default: 4,
        description: 'Argon2id time cost (iterations) for the HTTP Basic Authentication password.',
      },
      ip_allowlist: {
        type: 'string',
        nullable: true,
        description: 'Comma-separated IP addresses or CIDR ranges allowed to reach the application through the proxy. Empty allows everyone.',
      },
      connect_to_docker_network: {
        type: 'boolean',
        description: 'The flag to connect the service to the predefined Docker network.',
      },
      force_domain_override: {
        type: 'boolean',
        description: 'Force domain usage even if conflicts are detected. Default is false.',
      },
      autogenerate_domain: {
        type: 'boolean',
        default: true,
      },
      is_container_label_escape_enabled: {
        type: 'boolean',
        default: true,
      },
      tags: {
        type: 'array',
        items: {
          type: 'string',
        },
        description: 'Tags to assign to the application.',
      },
    },
    type: 'object',
  },
  'execute-command-on-application-by-uuid': {
    required: ['command'],
    properties: {
      command: {
        type: 'string',
        description: 'Shell command to execute in the application container.',
      },
      timeout: {
        type: 'integer',
        description: 'Command timeout in seconds. Maximum 10 seconds. Defaults to 10 seconds.',
      },
      container: {
        type: 'string',
        description: 'Optional container name when the application has multiple running containers.',
      },
      server_uuid: {
        type: 'string',
        description: 'Optional server UUID when the application runs on multiple servers.',
      },
      pull_request_id: {
        type: 'integer',
        description: 'Optional preview pull request identifier.',
      },
    },
    type: 'object',
  },
  'update-application-by-uuid': {
    properties: {
      github_app_uuid: {
        type: 'string',
        description: 'The Github App UUID.',
      },
      gitea_app_uuid: {
        type: 'string',
        description: 'The Gitea App UUID. The source must be connected. Do not send it together with github_app_uuid.',
      },
      git_repository: {
        type: 'string',
        description: 'The git repository URL.',
      },
      git_branch: {
        type: 'string',
        description: 'The git branch.',
      },
      git_https_username: {
        type: 'string',
        nullable: true,
        description: 'Username for HTTPS access to a private repository on a custom Git host. Send null to remove it.',
      },
      git_https_password: {
        type: 'string',
        nullable: true,
        description: 'Password or access token for HTTPS access to a private repository on a custom Git host. It is stored encrypted and never returned. Send null or an empty string to remove the credentials.',
      },
      ports_exposes: {
        type: 'string',
        description: 'The ports to expose.',
      },
      build_pack: {
        type: 'string',
        enum: [
          'nixpacks',
          'railpack',
          'static',
          'dockerfile',
          'dockercompose',
        ],
        description: 'The build pack type.',
      },
      name: {
        type: 'string',
        description: 'The application name.',
      },
      description: {
        type: 'string',
        description: 'The application description.',
      },
      domains: {
        type: 'string',
        description: 'The application URLs in a comma-separated list.',
      },
      noindex_domains: {
        type: 'array',
        items: {
          type: 'string',
        },
      },
      git_commit_sha: {
        type: 'string',
        description: 'The git commit SHA.',
      },
      docker_registry_image_name: {
        type: 'string',
        description: 'The docker registry image name.',
      },
      docker_registry_image_tag: {
        type: 'string',
        description: 'The docker registry image tag.',
      },
      is_static: {
        type: 'boolean',
        description: 'The flag to indicate if the application is static.',
      },
      is_spa: {
        type: 'boolean',
        description: 'The flag to indicate if the application is a single-page application (SPA). Only relevant when is_static is true.',
      },
      is_auto_deploy_enabled: {
        type: 'boolean',
        description: 'The flag to indicate if auto-deploy is enabled on git push. Defaults to true.',
      },
      is_force_https_enabled: {
        type: 'boolean',
        description: 'The flag to indicate if HTTPS is forced. Defaults to true.',
      },
      is_preview_deployments_enabled: {
        type: 'boolean',
        description: 'Enable preview deployments for pull requests.',
      },
      install_command: {
        type: 'string',
        description: 'The install command.',
      },
      build_command: {
        type: 'string',
        description: 'The build command.',
      },
      start_command: {
        type: 'string',
        description: 'The start command.',
      },
      ports_mappings: {
        type: 'string',
        description: 'The ports mappings.',
      },
      base_directory: {
        type: 'string',
        description: 'The base directory for all commands.',
      },
      publish_directory: {
        type: 'string',
        description: 'The publish directory.',
      },
      health_check_enabled: {
        type: 'boolean',
        description: 'Health check enabled.',
      },
      health_check_path: {
        type: 'string',
        description: 'Health check path.',
      },
      health_check_port: {
        type: 'string',
        nullable: true,
        description: 'Health check port.',
      },
      health_check_host: {
        type: 'string',
        nullable: true,
        description: 'Health check host.',
      },
      health_check_method: {
        type: 'string',
        description: 'Health check method.',
      },
      health_check_return_code: {
        type: 'integer',
        description: 'Health check return code.',
      },
      health_check_scheme: {
        type: 'string',
        description: 'Health check scheme.',
      },
      health_check_response_text: {
        type: 'string',
        nullable: true,
        description: 'Health check response text.',
      },
      health_check_interval: {
        type: 'integer',
        description: 'Health check interval in seconds.',
      },
      health_check_timeout: {
        type: 'integer',
        description: 'Health check timeout in seconds.',
      },
      health_check_retries: {
        type: 'integer',
        description: 'Health check retries count.',
      },
      health_check_start_period: {
        type: 'integer',
        description: 'Health check start period in seconds.',
      },
      limits_memory: {
        type: 'string',
        description: 'Memory limit.',
      },
      limits_memory_swap: {
        type: 'string',
        description: 'Memory swap limit.',
      },
      limits_memory_swappiness: {
        type: 'integer',
        description: 'Memory swappiness.',
      },
      limits_memory_reservation: {
        type: 'string',
        description: 'Memory reservation.',
      },
      limits_cpus: {
        type: 'string',
        description: 'CPU limit.',
      },
      limits_cpuset: {
        type: 'string',
        nullable: true,
        description: 'CPU set.',
      },
      limits_cpu_shares: {
        type: 'integer',
        description: 'CPU shares.',
      },
      custom_labels: {
        type: 'string',
        description: 'Custom labels.',
      },
      replicas: {
        type: 'integer',
        minimum: 1,
        maximum: 20,
        description: 'Number of containers on one server. Not used by the dockercompose build pack.',
      },
      load_balancer_strategy: {
        type: 'string',
        enum: ['round_robin', 'least_connections', 'least_time', 'client_ip'],
        description: 'How the proxy picks a replica for a request. Not used by the dockercompose build pack.',
      },
      is_sticky_session_enabled: {
        type: 'boolean',
        description: 'Keep a visitor on one replica with a cookie.',
      },
      sticky_session_cookie_name: {
        type: 'string',
        description: 'Name of the sticky session cookie. Lowercase letters, digits, - and _, starting with a letter.',
      },
      sticky_session_max_age: {
        type: 'integer',
        nullable: true,
        minimum: 60,
        maximum: 31536000,
        description: 'Seconds that the sticky session cookie lasts. Null lasts until the browser closes.',
      },
      custom_docker_run_options: {
        type: 'string',
        description: 'Custom docker run options.',
      },
      custom_docker_build_options: {
        type: 'string',
        nullable: true,
        description: 'Custom docker build options, for example --cache-from and --cache-to. Supports the {{COOLIFY_BRANCH}}, {{COOLIFY_RESOURCE_UUID}}, and {{SOURCE_COMMIT}} placeholders.',
      },
      post_deployment_command: {
        type: 'string',
        description: 'Post deployment command.',
      },
      post_deployment_command_container: {
        type: 'string',
        description: 'Post deployment command container.',
      },
      pre_deployment_command: {
        type: 'string',
        description: 'Pre deployment command.',
      },
      pre_deployment_command_container: {
        type: 'string',
        description: 'Pre deployment command container.',
      },
      manual_webhook_secret_github: {
        type: 'string',
        description: 'Manual webhook secret for Github. Needs the deploy ability.',
      },
      manual_webhook_secret_gitlab: {
        type: 'string',
        description: 'Manual webhook secret for Gitlab. Needs the deploy ability.',
      },
      manual_webhook_secret_bitbucket: {
        type: 'string',
        description: 'Manual webhook secret for Bitbucket. Needs the deploy ability.',
      },
      manual_webhook_secret_gitea: {
        type: 'string',
        description: 'Manual webhook secret for Gitea. Needs the deploy ability.',
      },
      redirect: {
        type: 'string',
        nullable: true,
        description: 'How to set redirect with Traefik / Caddy. www<->non-www.',
        enum: ['www', 'non-www', 'both'],
      },
      ip_allowlist: {
        type: 'string',
        nullable: true,
        description: 'Comma-separated IP addresses or CIDR ranges allowed to reach the application through the proxy. Empty allows everyone.',
      },
      instant_deploy: {
        type: 'boolean',
        description: 'The flag to indicate if the application should be deployed instantly.',
      },
      dockerfile: {
        type: 'string',
        description: 'The Dockerfile content.',
      },
      dockerfile_location: {
        type: 'string',
        description: 'The Dockerfile location in the repository.',
      },
      dockerfile_target_build: {
        type: 'string',
        nullable: true,
        description: 'The Docker build target (stage) in the Dockerfile.',
      },
      docker_compose_location: {
        type: 'string',
        description: 'The Docker Compose location.',
      },
      docker_compose_custom_start_command: {
        type: 'string',
        description: 'The Docker Compose custom start command.',
      },
      docker_compose_custom_build_command: {
        type: 'string',
        description: 'The Docker Compose custom build command.',
      },
      docker_compose_domains: {
        type: 'array',
        description: 'Array of URLs to be applied to containers of a dockercompose application.',
        items: {
          properties: {
            name: {
              type: 'string',
              description: 'The service name as defined in docker-compose.',
            },
            domain: {
              type: 'string',
              description: 'Comma-separated list of URLs (e.g. "https://app.coolify.io,https://app2.coolify.io")',
            },
            redirect: {
              type: 'string',
              nullable: true,
              description: 'Per-service www/non-www redirect for this compose service.',
              enum: ['www', 'non-www', 'both'],
            },
          },
          type: 'object',
        },
      },
      watch_paths: {
        type: 'string',
        description: 'Watch path patterns, one per line (newline-separated). Commas do not separate patterns.',
      },
      use_build_server: {
        type: 'boolean',
        nullable: true,
        description: 'Use build server.',
      },
      use_build_secrets: {
        type: 'boolean',
        description: 'Use Docker Build Secrets for build-time environment variables.',
      },
      http_basic_auth_hash_algorithm: {
        type: 'string',
        enum: ['bcrypt', 'argon2id'],
        description: 'Hash algorithm for the HTTP Basic Authentication password. Argon2id needs the Caddy proxy, version 2.11 or newer.',
      },
      http_basic_auth_bcrypt_cost: {
        type: 'integer',
        minimum: 4,
        maximum: 14,
        description: 'Bcrypt cost for the HTTP Basic Authentication password.',
      },
      http_basic_auth_argon2id_memory_cost: {
        type: 'integer',
        minimum: 8192,
        maximum: 262144,
        description: 'Argon2id memory cost in KiB for the HTTP Basic Authentication password.',
      },
      http_basic_auth_argon2id_time_cost: {
        type: 'integer',
        minimum: 1,
        maximum: 12,
        description: 'Argon2id time cost (iterations) for the HTTP Basic Authentication password.',
      },
      is_git_submodules_enabled: {
        type: 'boolean',
        description: 'Clone Git submodules.',
      },
      is_git_lfs_enabled: {
        type: 'boolean',
        description: 'Enable Git LFS.',
      },
      is_git_shallow_clone_enabled: {
        type: 'boolean',
        description: 'Use a shallow Git clone.',
      },
      is_auto_cancel_queued_deployments_enabled: {
        type: 'boolean',
        description: 'Cancel older queued webhook deployments when a newer push arrives. Default: true.',
      },
      is_auto_cancel_building_deployments_enabled: {
        type: 'boolean',
      },
      disable_build_cache: {
        type: 'boolean',
        description: 'Disable the build cache.',
      },
      inject_build_args_to_dockerfile: {
        type: 'boolean',
        description: 'Inject build arguments into the Dockerfile build.',
      },
      include_source_commit_in_build: {
        type: 'boolean',
        description: 'Include the source commit in the build.',
      },
      include_network_hosts_in_build: {
        type: 'boolean',
        description: 'Add the containers of the destination network as build hosts.',
      },
      is_env_sorting_enabled: {
        type: 'boolean',
        description: 'Sort environment variables.',
      },
      redact_all_env_values_in_logs: {
        type: 'boolean',
        description: 'Redact all environment variable values in logs. When false, only locked (shown once) values are redacted. Requires team admin permissions.',
      },
      include_coolify_default_variables: {
        type: 'boolean',
        default: true,
        description: 'Add the predefined COOLIFY_* variables (COOLIFY_URL, COOLIFY_FQDN, ...) to the environment. Requires team admin permissions. Redeploy to apply it.',
      },
      is_pr_deployments_public_enabled: {
        type: 'boolean',
        description: 'Make pull request deployments public.',
      },
      is_pr_deployments_public_approval_required: {
        type: 'boolean',
      },
      use_production_values_in_previews: {
        type: 'boolean',
      },
      stop_grace_period: {
        type: 'integer',
        nullable: true,
        minimum: 1,
        maximum: 3600,
        description: 'Container stop grace period in seconds.',
      },
      rolling_update_drain_seconds: {
        type: 'integer',
        minimum: 0,
        maximum: 300,
        description: 'Seconds to wait after the new container is healthy before old containers stop during a rolling update. 0 turns the wait off. Default: 5.',
      },
      docker_images_to_keep: {
        type: 'integer',
        minimum: 0,
        maximum: 100,
        description: 'Number of Docker images to retain.',
      },
      is_gzip_enabled: {
        type: 'boolean',
        description: 'Enable gzip compression.',
      },
      is_stripprefix_enabled: {
        type: 'boolean',
        description: 'Enable path prefix stripping.',
      },
      is_permanent_redirect_enabled: {
        type: 'boolean',
        description: 'Use permanent redirects (301/308) instead of temporary (302/307) for the HTTP to HTTPS and www redirects. Defaults to false.',
      },
      traefik_certificate_resolver: {
        type: 'string',
        nullable: true,
        description: 'Traefik certificate resolver for this application. Null uses the server setting, "none" uses no resolver.',
      },
      is_container_label_readonly_enabled: {
        type: 'boolean',
        default: true,
      },
      is_raw_compose_deployment_enabled: {
        type: 'boolean',
        description: 'Deploy the raw Docker Compose definition.',
      },
      is_log_drain_enabled: {
        type: 'boolean',
        description: 'Enable log drain for the application.',
      },
      is_gpu_enabled: {
        type: 'boolean',
        description: 'Enable GPU support.',
      },
      gpu_driver: {
        type: 'string',
        description: 'GPU driver name.',
      },
      gpu_count: {
        type: 'string',
        nullable: true,
        description: 'Number of GPUs to allocate.',
      },
      gpu_device_ids: {
        type: 'string',
        nullable: true,
        description: 'Comma-separated GPU device IDs.',
      },
      gpu_options: {
        type: 'string',
        nullable: true,
        description: 'Additional GPU options.',
      },
      is_consistent_container_name_enabled: {
        type: 'boolean',
        description: 'Use a consistent container name across deployments.',
      },
      is_image_scan_enabled: {
        type: 'boolean',
        description: 'Scan the images of the application for vulnerabilities. Needs image scanning on the server. Default true.',
      },
      custom_internal_name: {
        type: 'string',
        nullable: true,
        description: 'Custom internal container name. Turns is_consistent_container_name_enabled on when that field is not sent; sending it as false together with a name returns 422.',
      },
      custom_container_name_prefix: {
        type: 'string',
        nullable: true,
        description: 'Prefix for generated container names (prefix-20260908T141530). Slugified and unique across the instance.',
      },
      preview_url_template: {
        type: 'string',
        description: 'Preview URL template.',
      },
      max_restart_count: {
        type: 'integer',
        minimum: 0,
        description: 'Maximum container restart count before stopping.',
      },
      connect_to_docker_network: {
        type: 'boolean',
        description: 'The flag to connect the service to the predefined Docker network.',
      },
      force_domain_override: {
        type: 'boolean',
        description: 'Force domain usage even if conflicts are detected. Default is false.',
      },
      is_container_label_escape_enabled: {
        type: 'boolean',
        default: true,
      },
      is_preserve_repository_enabled: {
        type: 'boolean',
      },
    },
    type: 'object',
  },
  'create-env-by-application-uuid': {
    properties: {
      key: {
        type: 'string',
        description: 'The key of the environment variable.',
      },
      value: {
        type: 'string',
        description: 'The value of the environment variable.',
      },
      is_preview: {
        type: 'boolean',
        description: 'The flag to indicate if the environment variable is used in preview deployments.',
      },
      is_literal: {
        type: 'boolean',
        description: 'The flag to indicate if the environment variable is a literal, nothing espaced.',
      },
      is_multiline: {
        type: 'boolean',
        description: 'The flag to indicate if the environment variable is multiline.',
      },
      is_shown_once: {
        type: 'boolean',
      },
      copy_value_to_preview: {
        type: 'boolean',
      },
      compose_services: {
        type: 'array',
        items: {
          type: 'string',
        },
        nullable: true,
        description: 'Docker Compose services that get this variable. Null or an empty list means all services. Only for Docker Compose resources.',
      },
    },
    type: 'object',
  },
  'update-env-by-application-uuid': {
    required: ['key', 'value'],
    properties: {
      key: {
        type: 'string',
        description: 'The key of the environment variable.',
      },
      value: {
        type: 'string',
        description: 'The value of the environment variable.',
      },
      is_preview: {
        type: 'boolean',
        description: 'The flag to indicate if the environment variable is used in preview deployments.',
      },
      is_literal: {
        type: 'boolean',
        description: 'The flag to indicate if the environment variable is a literal, nothing espaced.',
      },
      is_multiline: {
        type: 'boolean',
        description: 'The flag to indicate if the environment variable is multiline.',
      },
      is_shown_once: {
        type: 'boolean',
      },
      compose_services: {
        type: 'array',
        items: {
          type: 'string',
        },
        nullable: true,
        description: 'Docker Compose services that get this variable. Null or an empty list means all services. Only for Docker Compose resources.',
      },
    },
    type: 'object',
  },
  'update-envs-by-application-uuid': {
    required: ['data'],
    properties: {
      data: {
        type: 'array',
        items: {
          properties: {
            key: {
              type: 'string',
              description: 'The key of the environment variable.',
            },
            value: {
              type: 'string',
              description: 'The value of the environment variable.',
            },
            is_preview: {
              type: 'boolean',
              description: 'The flag to indicate if the environment variable is used in preview deployments.',
            },
            is_literal: {
              type: 'boolean',
              description: 'The flag to indicate if the environment variable is a literal, nothing espaced.',
            },
            is_multiline: {
              type: 'boolean',
              description: 'The flag to indicate if the environment variable is multiline.',
            },
            is_shown_once: {
              type: 'boolean',
            },
            copy_value_to_preview: {
              type: 'boolean',
            },
            compose_services: {
              type: 'array',
              items: {
                type: 'string',
              },
              nullable: true,
              description: 'Docker Compose services that get this variable. Null or an empty list means all services. Only for Docker Compose resources.',
            },
          },
          type: 'object',
        },
      },
    },
    type: 'object',
  },
  'move-application-by-uuid': {
    required: ['environment_uuid'],
    properties: {
      environment_uuid: {
        type: 'string',
        description: 'UUID of the target environment.',
      },
    },
    type: 'object',
  },
  'migrate-application-by-uuid': {
    required: ['destination_uuid'],
    properties: {
      destination_uuid: {
        description: 'UUID of the target destination.',
        type: 'string',
      },
      migrate_volumes: {
        description: 'Whether to transfer persistent volume data when migrating across servers.',
        type: 'boolean',
        default: true,
      },
    },
    type: 'object',
  },
  'create-storage-by-application-uuid': {
    required: ['type', 'mount_path'],
    properties: {
      type: {
        type: 'string',
        enum: ['persistent', 'file'],
        description: 'The type of storage.',
      },
      name: {
        type: 'string',
        description: 'Volume name (persistent only, required for persistent).',
      },
      mount_path: {
        type: 'string',
        description: 'The container mount path.',
      },
      content: {
        type: 'string',
        nullable: true,
        description: 'File content (file only, optional). Needs the deploy ability when set.',
      },
      is_directory: {
        type: 'boolean',
        description: 'Whether this is a directory mount (file only, default false).',
      },
      fs_path: {
        type: 'string',
      },
    },
    type: 'object',
    additionalProperties: false,
  },
  'update-storage-by-application-uuid': {
    required: ['type'],
    properties: {
      uuid: {
        type: 'string',
        description: 'The UUID of the storage (preferred).',
      },
      id: {
        type: 'integer',
        description: 'The ID of the storage (deprecated, use uuid instead).',
      },
      type: {
        type: 'string',
        enum: ['persistent', 'file'],
        description: 'The type of storage: persistent or file.',
      },
      is_preview_suffix_enabled: {
        type: 'boolean',
        description: 'Whether to add -pr-N suffix for preview deployments.',
      },
      name: {
        type: 'string',
        description: 'The volume name (persistent only, not allowed for read-only storages).',
      },
      mount_path: {
        type: 'string',
        description: 'The container mount path (not allowed for read-only storages).',
      },
      content: {
        type: 'string',
        nullable: true,
        description: 'The file content (file only, not allowed for read-only storages). Changing the content needs the deploy permission.',
      },
    },
    type: 'object',
    additionalProperties: false,
  },
  'create-tag-by-application-uuid': {
    properties: {
      tag_name: {
        type: 'string',
        description: 'The tag name (min 2 characters). Required if tag_names is not provided.',
      },
      tag_names: {
        type: 'array',
        items: {
          type: 'string',
        },
        description: 'Array of tag names (each min 2 characters). Required if tag_name is not provided.',
      },
    },
    type: 'object',
  },
  'clone-application-by-uuid': {
    required: ['destination_uuid'],
    properties: {
      destination_uuid: {
        description: 'UUID of the destination to clone into.',
        type: 'string',
      },
      name: {
        description: 'Optional name for the cloned application.',
        type: ['string', 'null'],
      },
      clone_volumes: {
        description: 'Whether to clone volume data. Needs the deploy ability.',
        type: 'boolean',
        default: false,
      },
    },
    type: 'object',
  },
  'rollback-application-by-uuid': {
    required: ['commit'],
    properties: {
      commit: {
        description: 'Image tag / commit to roll back to. Must be a tag from the rollback images list or the commit of a successful production deployment.',
        type: 'string',
      },
    },
    type: 'object',
  },
  'add-application-destination': {
    required: ['destination_uuid'],
    properties: {
      destination_uuid: {
        type: 'string',
      },
    },
    type: 'object',
  },
  'create-cloud-init-script': {
    required: ['name', 'script'],
    properties: {
      name: {
        type: 'string',
      },
      script: {
        description: 'Bash script (#!) or cloud-config YAML.',
        type: 'string',
      },
    },
    type: 'object',
  },
  'update-cloud-init-script-by-uuid': {
    properties: {
      name: {
        type: 'string',
      },
      script: {
        type: 'string',
      },
    },
    type: 'object',
  },
  'create-cloud-token': {
    required: ['provider', 'token', 'name'],
    properties: {
      provider: {
        type: 'string',
        enum: ['hetzner', 'digitalocean', 'vultr', 'hostinger'],
        description: 'The cloud provider.',
      },
      token: {
        type: 'string',
        description: 'The API token for the cloud provider.',
      },
      name: {
        type: 'string',
        description: 'A friendly name for the token.',
      },
    },
    type: 'object',
  },
  'update-cloud-token-by-uuid': {
    properties: {
      name: {
        type: 'string',
        description: 'The friendly name for the token.',
      },
    },
    type: 'object',
  },
  'create-database-import': {
    type: 'object',
    oneOf: [
      {
        required: ['source', 'upload_id'],
        properties: {
          source: {
            type: 'string',
            enum: ['upload'],
          },
          upload_id: {
            type: 'string',
            format: 'uuid',
          },
          dump_all: {
            type: 'boolean',
            default: false,
          },
          replace_existing: {
            description: 'Drop matching PostgreSQL objects before restoring a single-database archive.',
            type: 'boolean',
            default: false,
          },
          keep_owners: {
            description: 'Restore object owners and privileges from a single-database PostgreSQL archive. By default they are skipped, because the roles of another server usually do not exist.',
            type: 'boolean',
            default: false,
          },
          restore_mysql_users: {
            type: 'boolean',
            default: false,
          },
          sqlite_database: {
            description: 'SQLite: the database file to restore into. Must be one of the database files. Defaults to the file named in the backup file name, else the first file.',
            type: 'string',
          },
        },
        type: 'object',
        additionalProperties: false,
      },
      {
        required: ['source', 's3_storage_uuid', 'path'],
        properties: {
          source: {
            type: 'string',
            enum: ['s3'],
          },
          s3_storage_uuid: {
            type: 'string',
          },
          path: {
            type: 'string',
          },
          dump_all: {
            type: 'boolean',
            default: false,
          },
          replace_existing: {
            description: 'Drop matching PostgreSQL objects before restoring a single-database archive.',
            type: 'boolean',
            default: false,
          },
          keep_owners: {
            description: 'Restore object owners and privileges from a single-database PostgreSQL archive. By default they are skipped, because the roles of another server usually do not exist.',
            type: 'boolean',
            default: false,
          },
          restore_mysql_users: {
            type: 'boolean',
            default: false,
          },
          sqlite_database: {
            description: 'SQLite: the database file to restore into. Must be one of the database files. Defaults to the file named in the backup file name, else the first file.',
            type: 'string',
          },
        },
        type: 'object',
        additionalProperties: false,
      },
      {
        required: ['source', 'path'],
        properties: {
          source: {
            type: 'string',
            enum: ['server'],
          },
          path: {
            type: 'string',
          },
          dump_all: {
            type: 'boolean',
            default: false,
          },
          replace_existing: {
            description: 'Drop matching PostgreSQL objects before restoring a single-database archive.',
            type: 'boolean',
            default: false,
          },
          keep_owners: {
            description: 'Restore object owners and privileges from a single-database PostgreSQL archive. By default they are skipped, because the roles of another server usually do not exist.',
            type: 'boolean',
            default: false,
          },
          restore_mysql_users: {
            type: 'boolean',
            default: false,
          },
          sqlite_database: {
            description: 'SQLite: the database file to restore into. Must be one of the database files. Defaults to the file named in the backup file name, else the first file.',
            type: 'string',
          },
        },
        type: 'object',
        additionalProperties: false,
      },
    ],
  },
  'create-database-backup': {
    required: ['frequency'],
    properties: {
      frequency: {
        type: 'string',
        description: 'Backup frequency (cron expression or: every_minute, hourly, daily, weekly, monthly, yearly)',
      },
      enabled: {
        type: 'boolean',
        description: 'Whether the backup is enabled',
        default: true,
      },
      save_s3: {
        type: 'boolean',
        description: 'Whether to save backups to S3',
        default: false,
      },
      disable_local_backup: {
        type: 'boolean',
        description: 'Delete the local backup file after the upload to S3. Only allowed when save_s3 is true.',
        default: false,
      },
      s3_storage_uuid: {
        type: 'string',
        description: 'Primary S3 storage UUID. Sent without s3_storage_uuids, it selects this storage as the only destination. Either field is required if save_s3 is true.',
      },
      s3_storage_uuids: {
        type: 'array',
        items: {
          type: 'string',
        },
      },
      databases_to_backup: {
        type: 'string',
        description: 'Comma separated list of databases to backup',
      },
      dump_all: {
        type: 'boolean',
        description: 'Whether to dump all databases',
        default: false,
      },
      backup_now: {
        type: 'boolean',
        description: 'Whether to trigger backup immediately after creation. Needs a token with the deploy permission.',
      },
      database_backup_retention_amount_locally: {
        type: 'integer',
        description: 'Number of backups to retain locally',
      },
      database_backup_retention_days_locally: {
        type: 'integer',
        description: 'Number of days to retain backups locally',
      },
      database_backup_retention_max_storage_locally: {
        type: 'number',
        description: 'Max storage (GB) for local backups',
      },
      database_backup_retention_amount_s3: {
        type: 'integer',
        description: 'Number of backups to retain in S3',
      },
      database_backup_retention_days_s3: {
        type: 'integer',
        description: 'Number of days to retain backups in S3',
      },
      database_backup_retention_max_storage_s3: {
        type: 'number',
        description: 'Max storage (GB) for S3 backups',
      },
      timeout: {
        type: 'integer',
        description: 'Backup job timeout in seconds (min: 60, max: 36000)',
        default: 3600,
      },
      missing_backup_notification_days: {
        type: 'integer',
        description: 'Alert after this many days without an execution; 0 disables alerts',
        minimum: 0,
        maximum: 365,
        default: 0,
      },
    },
    type: 'object',
  },
  'update-database-by-uuid': {
    properties: {
      name: {
        type: 'string',
        description: 'Name of the database',
      },
      description: {
        type: 'string',
        description: 'Description of the database',
      },
      image: {
        type: 'string',
        description: 'Docker Image of the database',
      },
      is_public: {
        type: 'boolean',
        description: 'Is the database public? Changing it starts or stops the database proxy, so it needs a token with the deploy permission.',
      },
      public_port: {
        type: 'integer',
        description: 'Public port of the database (1024-65535)',
      },
      public_port_timeout: {
        type: 'integer',
        description: 'Public port timeout in seconds (default: 3600)',
      },
      limits_memory: {
        type: 'string',
        description: 'Memory limit of the database',
      },
      limits_memory_swap: {
        type: 'string',
        description: 'Memory swap limit of the database',
      },
      limits_memory_swappiness: {
        type: 'integer',
        description: 'Memory swappiness of the database',
      },
      limits_memory_reservation: {
        type: 'string',
        description: 'Memory reservation of the database',
      },
      limits_cpus: {
        type: 'string',
        description: 'CPU limit of the database',
      },
      limits_cpuset: {
        type: 'string',
        description: 'CPU set of the database',
      },
      limits_cpu_shares: {
        type: 'integer',
        description: 'CPU shares of the database',
      },
      instant_deploy: {
        type: 'boolean',
        description: 'Restart the database after the update. Requires the deploy ability.',
      },
      postgres_user: {
        type: 'string',
        description: 'PostgreSQL user',
      },
      postgres_password: {
        type: 'string',
        description: 'PostgreSQL password',
      },
      postgres_db: {
        type: 'string',
        description: 'PostgreSQL database',
      },
      postgres_initdb_args: {
        type: 'string',
        description: 'PostgreSQL initdb args',
      },
      postgres_host_auth_method: {
        type: 'string',
        description: 'PostgreSQL host auth method',
      },
      postgres_conf: {
        type: 'string',
        description: 'PostgreSQL conf',
      },
      clickhouse_admin_user: {
        type: 'string',
        description: 'Clickhouse admin user',
      },
      clickhouse_admin_password: {
        type: 'string',
        description: 'Clickhouse admin password',
      },
      influxdb_admin_user: {
        type: 'string',
        description: 'InfluxDB admin user. Only before the first start.',
      },
      influxdb_admin_password: {
        type: 'string',
        description: 'InfluxDB admin password. Only before the first start.',
      },
      influxdb_admin_token: {
        type: 'string',
        description: 'InfluxDB admin API token. Only before the first start.',
      },
      influxdb_org: {
        type: 'string',
        description: 'InfluxDB initial organization. Only before the first start.',
      },
      influxdb_bucket: {
        type: 'string',
        description: 'InfluxDB initial bucket. Only before the first start.',
      },
      dragonfly_password: {
        type: 'string',
        description: 'DragonFly password',
      },
      redis_password: {
        type: 'string',
        description: 'Redis password',
      },
      redis_conf: {
        type: 'string',
        description: 'Redis conf',
      },
      keydb_password: {
        type: 'string',
        description: 'KeyDB password',
      },
      keydb_conf: {
        type: 'string',
        description: 'KeyDB conf',
      },
      mariadb_conf: {
        type: 'string',
        description: 'MariaDB conf',
      },
      mariadb_root_password: {
        type: 'string',
        description: 'MariaDB root password',
      },
      mariadb_user: {
        type: 'string',
        description: 'MariaDB user',
      },
      mariadb_password: {
        type: 'string',
        description: 'MariaDB password',
      },
      mariadb_database: {
        type: 'string',
        description: 'MariaDB database',
      },
      mongo_conf: {
        type: 'string',
        description: 'Mongo conf',
      },
      mongo_initdb_root_username: {
        type: 'string',
        description: 'Mongo initdb root username',
      },
      mongo_initdb_root_password: {
        type: 'string',
        description: 'Mongo initdb root password',
      },
      mongo_initdb_database: {
        type: 'string',
        description: 'Mongo initdb init database',
      },
      mysql_root_password: {
        type: 'string',
        description: 'MySQL root password',
      },
      mysql_password: {
        type: 'string',
        description: 'MySQL password',
      },
      mysql_user: {
        type: 'string',
        description: 'MySQL user',
      },
      mysql_database: {
        type: 'string',
        description: 'MySQL database',
      },
      mysql_conf: {
        type: 'string',
        description: 'MySQL conf',
      },
      sqlite_databases: {
        type: 'string',
        description: 'Comma-separated SQLite database file names',
      },
      health_check_enabled: {
        type: 'boolean',
        description: 'Enable the database healthcheck probe.',
        default: true,
      },
      health_check_interval: {
        type: 'integer',
        description: 'Healthcheck interval in seconds.',
        minimum: 1,
        default: 15,
      },
      health_check_timeout: {
        type: 'integer',
        description: 'Healthcheck timeout in seconds.',
        minimum: 1,
        default: 5,
      },
      health_check_retries: {
        type: 'integer',
        description: 'Healthcheck retries count.',
        minimum: 1,
        default: 5,
      },
      health_check_start_period: {
        type: 'integer',
        description: 'Healthcheck start period in seconds.',
        minimum: 0,
        default: 5,
      },
      redact_all_env_values_in_logs: {
        type: 'boolean',
        description: 'Redact all environment variable values in logs. When false, only locked (shown once) values, database passwords, and remote secrets are redacted. Requires team admin permissions.',
      },
      include_coolify_default_variables: {
        type: 'boolean',
        description: 'Add the predefined COOLIFY_* variables (COOLIFY_URL, COOLIFY_FQDN, ...) to the environment. Requires team admin permissions. Restart the database to apply it.',
      },
      is_log_drain_enabled: {
        type: 'boolean',
        description: 'Send the database logs to the log drain of the server. Log drain must be enabled on the server. Restart the database to apply it.',
      },
    },
    type: 'object',
  },
  'update-database-backup': {
    properties: {
      save_s3: {
        type: 'boolean',
        description: 'Whether data is saved in s3 or not',
      },
      disable_local_backup: {
        type: 'boolean',
        description: 'Delete the local backup file after the upload to S3. Only allowed when save_s3 is true. Turning save_s3 off also turns this off.',
      },
      s3_storage_uuid: {
        type: 'string',
      },
      s3_storage_uuids: {
        type: 'array',
        items: {
          type: 'string',
        },
      },
      backup_now: {
        type: 'boolean',
        description: 'Whether to take a backup now or not. Needs a token with the deploy permission.',
      },
      enabled: {
        type: 'boolean',
        description: 'Whether the backup is enabled or not',
      },
      databases_to_backup: {
        type: 'string',
        description: 'Comma separated list of databases to backup',
      },
      dump_all: {
        type: 'boolean',
        description: 'Whether all databases are dumped or not',
      },
      frequency: {
        type: 'string',
        description: 'Frequency of the backup',
      },
      database_backup_retention_amount_locally: {
        type: 'integer',
        description: 'Retention amount of the backup locally',
      },
      database_backup_retention_days_locally: {
        type: 'integer',
        description: 'Retention days of the backup locally',
      },
      database_backup_retention_max_storage_locally: {
        type: 'number',
        description: 'Max storage of the backup locally',
      },
      database_backup_retention_amount_s3: {
        type: 'integer',
        description: 'Retention amount of the backup in s3',
      },
      database_backup_retention_days_s3: {
        type: 'integer',
        description: 'Retention days of the backup in s3',
      },
      database_backup_retention_max_storage_s3: {
        type: 'number',
        description: 'Max storage of the backup in S3',
      },
      timeout: {
        type: 'integer',
        description: 'Backup job timeout in seconds (min: 60, max: 36000)',
        default: 3600,
      },
      missing_backup_notification_days: {
        type: 'integer',
        description: 'Alert after this many days without an execution; 0 disables alerts',
        minimum: 0,
        maximum: 365,
      },
    },
    type: 'object',
  },
  'create-database-postgresql': {
    required: ['server_uuid', 'project_uuid'],
    properties: {
      server_uuid: {
        type: 'string',
        description: 'UUID of the server',
      },
      project_uuid: {
        type: 'string',
        description: 'UUID of the project',
      },
      environment_name: {
        type: 'string',
        description: 'Name of the environment. You need to provide at least one of environment_name or environment_uuid.',
      },
      environment_uuid: {
        type: 'string',
        description: 'UUID of the environment. You need to provide at least one of environment_name or environment_uuid.',
      },
      postgres_user: {
        type: 'string',
        description: 'PostgreSQL user',
      },
      postgres_password: {
        type: 'string',
        description: 'PostgreSQL password',
      },
      postgres_db: {
        type: 'string',
        description: 'PostgreSQL database',
      },
      postgres_initdb_args: {
        type: 'string',
        description: 'PostgreSQL initdb args',
      },
      postgres_host_auth_method: {
        type: 'string',
        description: 'PostgreSQL host auth method',
      },
      postgres_conf: {
        type: 'string',
        description: 'PostgreSQL conf',
      },
      destination_uuid: {
        type: 'string',
        description: 'UUID of the destination if the server has multiple destinations',
      },
      name: {
        type: 'string',
        description: 'Name of the database',
      },
      description: {
        type: 'string',
        description: 'Description of the database',
      },
      image: {
        type: 'string',
        description: 'Docker Image of the database',
      },
      is_public: {
        type: 'boolean',
        description: 'Is the database public?',
      },
      public_port: {
        type: 'integer',
        description: 'Public port of the database',
      },
      public_port_timeout: {
        type: 'integer',
        description: 'Public port timeout in seconds (default: 3600)',
      },
      limits_memory: {
        type: 'string',
        description: 'Memory limit of the database',
      },
      limits_memory_swap: {
        type: 'string',
        description: 'Memory swap limit of the database',
      },
      limits_memory_swappiness: {
        type: 'integer',
        description: 'Memory swappiness of the database',
      },
      limits_memory_reservation: {
        type: 'string',
        description: 'Memory reservation of the database',
      },
      limits_cpus: {
        type: 'string',
        description: 'CPU limit of the database',
      },
      limits_cpuset: {
        type: 'string',
        description: 'CPU set of the database',
      },
      limits_cpu_shares: {
        type: 'integer',
        description: 'CPU shares of the database',
      },
      instant_deploy: {
        type: 'boolean',
        description: 'Instant deploy the database',
      },
      tags: {
        type: 'array',
        items: {
          type: 'string',
        },
        description: 'Tags to assign to the database.',
      },
    },
    type: 'object',
  },
  'create-database-clickhouse': {
    required: ['server_uuid', 'project_uuid'],
    properties: {
      server_uuid: {
        type: 'string',
        description: 'UUID of the server',
      },
      project_uuid: {
        type: 'string',
        description: 'UUID of the project',
      },
      environment_name: {
        type: 'string',
        description: 'Name of the environment. You need to provide at least one of environment_name or environment_uuid.',
      },
      environment_uuid: {
        type: 'string',
        description: 'UUID of the environment. You need to provide at least one of environment_name or environment_uuid.',
      },
      destination_uuid: {
        type: 'string',
        description: 'UUID of the destination if the server has multiple destinations',
      },
      clickhouse_admin_user: {
        type: 'string',
        description: 'Clickhouse admin user',
      },
      clickhouse_admin_password: {
        type: 'string',
        description: 'Clickhouse admin password',
      },
      name: {
        type: 'string',
        description: 'Name of the database',
      },
      description: {
        type: 'string',
        description: 'Description of the database',
      },
      image: {
        type: 'string',
        description: 'Docker Image of the database',
      },
      is_public: {
        type: 'boolean',
        description: 'Is the database public?',
      },
      public_port: {
        type: 'integer',
        description: 'Public port of the database',
      },
      public_port_timeout: {
        type: 'integer',
        description: 'Public port timeout in seconds (default: 3600)',
      },
      limits_memory: {
        type: 'string',
        description: 'Memory limit of the database',
      },
      limits_memory_swap: {
        type: 'string',
        description: 'Memory swap limit of the database',
      },
      limits_memory_swappiness: {
        type: 'integer',
        description: 'Memory swappiness of the database',
      },
      limits_memory_reservation: {
        type: 'string',
        description: 'Memory reservation of the database',
      },
      limits_cpus: {
        type: 'string',
        description: 'CPU limit of the database',
      },
      limits_cpuset: {
        type: 'string',
        description: 'CPU set of the database',
      },
      limits_cpu_shares: {
        type: 'integer',
        description: 'CPU shares of the database',
      },
      instant_deploy: {
        type: 'boolean',
        description: 'Instant deploy the database',
      },
      tags: {
        type: 'array',
        items: {
          type: 'string',
        },
        description: 'Tags to assign to the database.',
      },
    },
    type: 'object',
  },
  'create-database-influxdb': {
    required: ['server_uuid', 'project_uuid'],
    properties: {
      server_uuid: {
        type: 'string',
        description: 'UUID of the server',
      },
      project_uuid: {
        type: 'string',
        description: 'UUID of the project',
      },
      environment_name: {
        type: 'string',
        description: 'Name of the environment. You need to provide at least one of environment_name or environment_uuid.',
      },
      environment_uuid: {
        type: 'string',
        description: 'UUID of the environment. You need to provide at least one of environment_name or environment_uuid.',
      },
      destination_uuid: {
        type: 'string',
        description: 'UUID of the destination if the server has multiple destinations',
      },
      influxdb_admin_user: {
        type: 'string',
        description: 'InfluxDB admin user.',
      },
      influxdb_admin_password: {
        type: 'string',
        description: 'InfluxDB admin password.',
      },
      influxdb_admin_token: {
        type: 'string',
        description: 'InfluxDB admin API token.',
      },
      influxdb_org: {
        type: 'string',
        description: 'InfluxDB initial organization.',
      },
      influxdb_bucket: {
        type: 'string',
        description: 'InfluxDB initial bucket.',
      },
      name: {
        type: 'string',
        description: 'Name of the database',
      },
      description: {
        type: 'string',
        description: 'Description of the database',
      },
      image: {
        type: 'string',
        description: 'Docker Image of the database',
      },
      is_public: {
        type: 'boolean',
        description: 'Is the database public?',
      },
      public_port: {
        type: 'integer',
        description: 'Public port of the database',
      },
      public_port_timeout: {
        type: 'integer',
        description: 'Public port timeout in seconds (default: 3600)',
      },
      limits_memory: {
        type: 'string',
        description: 'Memory limit of the database',
      },
      limits_memory_swap: {
        type: 'string',
        description: 'Memory swap limit of the database',
      },
      limits_memory_swappiness: {
        type: 'integer',
        description: 'Memory swappiness of the database',
      },
      limits_memory_reservation: {
        type: 'string',
        description: 'Memory reservation of the database',
      },
      limits_cpus: {
        type: 'string',
        description: 'CPU limit of the database',
      },
      limits_cpuset: {
        type: 'string',
        description: 'CPU set of the database',
      },
      limits_cpu_shares: {
        type: 'integer',
        description: 'CPU shares of the database',
      },
      instant_deploy: {
        type: 'boolean',
        description: 'Instant deploy the database',
      },
      tags: {
        type: 'array',
        items: {
          type: 'string',
        },
        description: 'Tags to assign to the database.',
      },
    },
    type: 'object',
  },
  'create-database-dragonfly': {
    required: ['server_uuid', 'project_uuid'],
    properties: {
      server_uuid: {
        type: 'string',
        description: 'UUID of the server',
      },
      project_uuid: {
        type: 'string',
        description: 'UUID of the project',
      },
      environment_name: {
        type: 'string',
        description: 'Name of the environment. You need to provide at least one of environment_name or environment_uuid.',
      },
      environment_uuid: {
        type: 'string',
        description: 'UUID of the environment. You need to provide at least one of environment_name or environment_uuid.',
      },
      destination_uuid: {
        type: 'string',
        description: 'UUID of the destination if the server has multiple destinations',
      },
      dragonfly_password: {
        type: 'string',
        description: 'DragonFly password',
      },
      name: {
        type: 'string',
        description: 'Name of the database',
      },
      description: {
        type: 'string',
        description: 'Description of the database',
      },
      image: {
        type: 'string',
        description: 'Docker Image of the database',
      },
      is_public: {
        type: 'boolean',
        description: 'Is the database public?',
      },
      public_port: {
        type: 'integer',
        description: 'Public port of the database',
      },
      public_port_timeout: {
        type: 'integer',
        description: 'Public port timeout in seconds (default: 3600)',
      },
      limits_memory: {
        type: 'string',
        description: 'Memory limit of the database',
      },
      limits_memory_swap: {
        type: 'string',
        description: 'Memory swap limit of the database',
      },
      limits_memory_swappiness: {
        type: 'integer',
        description: 'Memory swappiness of the database',
      },
      limits_memory_reservation: {
        type: 'string',
        description: 'Memory reservation of the database',
      },
      limits_cpus: {
        type: 'string',
        description: 'CPU limit of the database',
      },
      limits_cpuset: {
        type: 'string',
        description: 'CPU set of the database',
      },
      limits_cpu_shares: {
        type: 'integer',
        description: 'CPU shares of the database',
      },
      instant_deploy: {
        type: 'boolean',
        description: 'Instant deploy the database',
      },
      tags: {
        type: 'array',
        items: {
          type: 'string',
        },
        description: 'Tags to assign to the database.',
      },
    },
    type: 'object',
  },
  'create-database-redis': {
    required: ['server_uuid', 'project_uuid'],
    properties: {
      server_uuid: {
        type: 'string',
        description: 'UUID of the server',
      },
      project_uuid: {
        type: 'string',
        description: 'UUID of the project',
      },
      environment_name: {
        type: 'string',
        description: 'Name of the environment. You need to provide at least one of environment_name or environment_uuid.',
      },
      environment_uuid: {
        type: 'string',
        description: 'UUID of the environment. You need to provide at least one of environment_name or environment_uuid.',
      },
      destination_uuid: {
        type: 'string',
        description: 'UUID of the destination if the server has multiple destinations',
      },
      redis_password: {
        type: 'string',
        description: 'Redis password',
      },
      redis_conf: {
        type: 'string',
        description: 'Redis conf',
      },
      name: {
        type: 'string',
        description: 'Name of the database',
      },
      description: {
        type: 'string',
        description: 'Description of the database',
      },
      image: {
        type: 'string',
        description: 'Docker image of the database. Default: valkey/valkey:9-alpine. For Redis, use a Redis image, for example redis:8.',
      },
      is_public: {
        type: 'boolean',
        description: 'Is the database public?',
      },
      public_port: {
        type: 'integer',
        description: 'Public port of the database',
      },
      public_port_timeout: {
        type: 'integer',
        description: 'Public port timeout in seconds (default: 3600)',
      },
      limits_memory: {
        type: 'string',
        description: 'Memory limit of the database',
      },
      limits_memory_swap: {
        type: 'string',
        description: 'Memory swap limit of the database',
      },
      limits_memory_swappiness: {
        type: 'integer',
        description: 'Memory swappiness of the database',
      },
      limits_memory_reservation: {
        type: 'string',
        description: 'Memory reservation of the database',
      },
      limits_cpus: {
        type: 'string',
        description: 'CPU limit of the database',
      },
      limits_cpuset: {
        type: 'string',
        description: 'CPU set of the database',
      },
      limits_cpu_shares: {
        type: 'integer',
        description: 'CPU shares of the database',
      },
      instant_deploy: {
        type: 'boolean',
        description: 'Instant deploy the database',
      },
      tags: {
        type: 'array',
        items: {
          type: 'string',
        },
        description: 'Tags to assign to the database.',
      },
    },
    type: 'object',
  },
  'create-database-keydb': {
    required: ['server_uuid', 'project_uuid'],
    properties: {
      server_uuid: {
        type: 'string',
        description: 'UUID of the server',
      },
      project_uuid: {
        type: 'string',
        description: 'UUID of the project',
      },
      environment_name: {
        type: 'string',
        description: 'Name of the environment. You need to provide at least one of environment_name or environment_uuid.',
      },
      environment_uuid: {
        type: 'string',
        description: 'UUID of the environment. You need to provide at least one of environment_name or environment_uuid.',
      },
      destination_uuid: {
        type: 'string',
        description: 'UUID of the destination if the server has multiple destinations',
      },
      keydb_password: {
        type: 'string',
        description: 'KeyDB password',
      },
      keydb_conf: {
        type: 'string',
        description: 'KeyDB conf',
      },
      name: {
        type: 'string',
        description: 'Name of the database',
      },
      description: {
        type: 'string',
        description: 'Description of the database',
      },
      image: {
        type: 'string',
        description: 'Docker Image of the database',
      },
      is_public: {
        type: 'boolean',
        description: 'Is the database public?',
      },
      public_port: {
        type: 'integer',
        description: 'Public port of the database',
      },
      public_port_timeout: {
        type: 'integer',
        description: 'Public port timeout in seconds (default: 3600)',
      },
      limits_memory: {
        type: 'string',
        description: 'Memory limit of the database',
      },
      limits_memory_swap: {
        type: 'string',
        description: 'Memory swap limit of the database',
      },
      limits_memory_swappiness: {
        type: 'integer',
        description: 'Memory swappiness of the database',
      },
      limits_memory_reservation: {
        type: 'string',
        description: 'Memory reservation of the database',
      },
      limits_cpus: {
        type: 'string',
        description: 'CPU limit of the database',
      },
      limits_cpuset: {
        type: 'string',
        description: 'CPU set of the database',
      },
      limits_cpu_shares: {
        type: 'integer',
        description: 'CPU shares of the database',
      },
      instant_deploy: {
        type: 'boolean',
        description: 'Instant deploy the database',
      },
      tags: {
        type: 'array',
        items: {
          type: 'string',
        },
        description: 'Tags to assign to the database.',
      },
    },
    type: 'object',
  },
  'create-database-mariadb': {
    required: ['server_uuid', 'project_uuid'],
    properties: {
      server_uuid: {
        type: 'string',
        description: 'UUID of the server',
      },
      project_uuid: {
        type: 'string',
        description: 'UUID of the project',
      },
      environment_name: {
        type: 'string',
        description: 'Name of the environment. You need to provide at least one of environment_name or environment_uuid.',
      },
      environment_uuid: {
        type: 'string',
        description: 'UUID of the environment. You need to provide at least one of environment_name or environment_uuid.',
      },
      destination_uuid: {
        type: 'string',
        description: 'UUID of the destination if the server has multiple destinations',
      },
      mariadb_conf: {
        type: 'string',
        description: 'MariaDB conf',
      },
      mariadb_root_password: {
        type: 'string',
        description: 'MariaDB root password',
      },
      mariadb_user: {
        type: 'string',
        description: 'MariaDB user',
      },
      mariadb_password: {
        type: 'string',
        description: 'MariaDB password',
      },
      mariadb_database: {
        type: 'string',
        description: 'MariaDB database',
      },
      name: {
        type: 'string',
        description: 'Name of the database',
      },
      description: {
        type: 'string',
        description: 'Description of the database',
      },
      image: {
        type: 'string',
        description: 'Docker Image of the database',
      },
      is_public: {
        type: 'boolean',
        description: 'Is the database public?',
      },
      public_port: {
        type: 'integer',
        description: 'Public port of the database',
      },
      public_port_timeout: {
        type: 'integer',
        description: 'Public port timeout in seconds (default: 3600)',
      },
      limits_memory: {
        type: 'string',
        description: 'Memory limit of the database',
      },
      limits_memory_swap: {
        type: 'string',
        description: 'Memory swap limit of the database',
      },
      limits_memory_swappiness: {
        type: 'integer',
        description: 'Memory swappiness of the database',
      },
      limits_memory_reservation: {
        type: 'string',
        description: 'Memory reservation of the database',
      },
      limits_cpus: {
        type: 'string',
        description: 'CPU limit of the database',
      },
      limits_cpuset: {
        type: 'string',
        description: 'CPU set of the database',
      },
      limits_cpu_shares: {
        type: 'integer',
        description: 'CPU shares of the database',
      },
      instant_deploy: {
        type: 'boolean',
        description: 'Instant deploy the database',
      },
      tags: {
        type: 'array',
        items: {
          type: 'string',
        },
        description: 'Tags to assign to the database.',
      },
    },
    type: 'object',
  },
  'create-database-mysql': {
    required: ['server_uuid', 'project_uuid'],
    properties: {
      server_uuid: {
        type: 'string',
        description: 'UUID of the server',
      },
      project_uuid: {
        type: 'string',
        description: 'UUID of the project',
      },
      environment_name: {
        type: 'string',
        description: 'Name of the environment. You need to provide at least one of environment_name or environment_uuid.',
      },
      environment_uuid: {
        type: 'string',
        description: 'UUID of the environment. You need to provide at least one of environment_name or environment_uuid.',
      },
      destination_uuid: {
        type: 'string',
        description: 'UUID of the destination if the server has multiple destinations',
      },
      mysql_root_password: {
        type: 'string',
        description: 'MySQL root password',
      },
      mysql_password: {
        type: 'string',
        description: 'MySQL password',
      },
      mysql_user: {
        type: 'string',
        description: 'MySQL user',
      },
      mysql_database: {
        type: 'string',
        description: 'MySQL database',
      },
      mysql_conf: {
        type: 'string',
        description: 'MySQL conf',
      },
      name: {
        type: 'string',
        description: 'Name of the database',
      },
      description: {
        type: 'string',
        description: 'Description of the database',
      },
      image: {
        type: 'string',
        description: 'Docker Image of the database',
      },
      is_public: {
        type: 'boolean',
        description: 'Is the database public?',
      },
      public_port: {
        type: 'integer',
        description: 'Public port of the database',
      },
      public_port_timeout: {
        type: 'integer',
        description: 'Public port timeout in seconds (default: 3600)',
      },
      limits_memory: {
        type: 'string',
        description: 'Memory limit of the database',
      },
      limits_memory_swap: {
        type: 'string',
        description: 'Memory swap limit of the database',
      },
      limits_memory_swappiness: {
        type: 'integer',
        description: 'Memory swappiness of the database',
      },
      limits_memory_reservation: {
        type: 'string',
        description: 'Memory reservation of the database',
      },
      limits_cpus: {
        type: 'string',
        description: 'CPU limit of the database',
      },
      limits_cpuset: {
        type: 'string',
        description: 'CPU set of the database',
      },
      limits_cpu_shares: {
        type: 'integer',
        description: 'CPU shares of the database',
      },
      instant_deploy: {
        type: 'boolean',
        description: 'Instant deploy the database',
      },
      tags: {
        type: 'array',
        items: {
          type: 'string',
        },
        description: 'Tags to assign to the database.',
      },
    },
    type: 'object',
  },
  'create-database-mongodb': {
    required: ['server_uuid', 'project_uuid'],
    properties: {
      server_uuid: {
        type: 'string',
        description: 'UUID of the server',
      },
      project_uuid: {
        type: 'string',
        description: 'UUID of the project',
      },
      environment_name: {
        type: 'string',
        description: 'Name of the environment. You need to provide at least one of environment_name or environment_uuid.',
      },
      environment_uuid: {
        type: 'string',
        description: 'UUID of the environment. You need to provide at least one of environment_name or environment_uuid.',
      },
      destination_uuid: {
        type: 'string',
        description: 'UUID of the destination if the server has multiple destinations',
      },
      mongo_conf: {
        type: 'string',
        description: 'MongoDB conf',
      },
      mongo_initdb_root_username: {
        type: 'string',
        description: 'MongoDB initdb root username',
      },
      name: {
        type: 'string',
        description: 'Name of the database',
      },
      description: {
        type: 'string',
        description: 'Description of the database',
      },
      image: {
        type: 'string',
        description: 'Docker Image of the database',
      },
      is_public: {
        type: 'boolean',
        description: 'Is the database public?',
      },
      public_port: {
        type: 'integer',
        description: 'Public port of the database',
      },
      public_port_timeout: {
        type: 'integer',
        description: 'Public port timeout in seconds (default: 3600)',
      },
      limits_memory: {
        type: 'string',
        description: 'Memory limit of the database',
      },
      limits_memory_swap: {
        type: 'string',
        description: 'Memory swap limit of the database',
      },
      limits_memory_swappiness: {
        type: 'integer',
        description: 'Memory swappiness of the database',
      },
      limits_memory_reservation: {
        type: 'string',
        description: 'Memory reservation of the database',
      },
      limits_cpus: {
        type: 'string',
        description: 'CPU limit of the database',
      },
      limits_cpuset: {
        type: 'string',
        description: 'CPU set of the database',
      },
      limits_cpu_shares: {
        type: 'integer',
        description: 'CPU shares of the database',
      },
      instant_deploy: {
        type: 'boolean',
        description: 'Instant deploy the database',
      },
      tags: {
        type: 'array',
        items: {
          type: 'string',
        },
        description: 'Tags to assign to the database.',
      },
    },
    type: 'object',
  },
  'create-database-sqlite': {
    required: ['server_uuid', 'project_uuid'],
    properties: {
      server_uuid: {
        type: 'string',
        description: 'UUID of the server',
      },
      project_uuid: {
        type: 'string',
        description: 'UUID of the project',
      },
      environment_name: {
        type: 'string',
        description: 'Name of the environment. You need to provide at least one of environment_name or environment_uuid.',
      },
      environment_uuid: {
        type: 'string',
        description: 'UUID of the environment. You need to provide at least one of environment_name or environment_uuid.',
      },
      destination_uuid: {
        type: 'string',
        description: 'UUID of the destination if the server has multiple destinations',
      },
      sqlite_databases: {
        type: 'string',
        description: 'Comma-separated SQLite database file names',
      },
      name: {
        type: 'string',
        description: 'Name of the database',
      },
      description: {
        type: 'string',
        description: 'Description of the database',
      },
      image: {
        type: 'string',
        description: 'Docker Image of the database',
      },
      limits_memory: {
        type: 'string',
        description: 'Memory limit of the database',
      },
      limits_memory_swap: {
        type: 'string',
        description: 'Memory swap limit of the database',
      },
      limits_memory_swappiness: {
        type: 'integer',
        description: 'Memory swappiness of the database',
      },
      limits_memory_reservation: {
        type: 'string',
        description: 'Memory reservation of the database',
      },
      limits_cpus: {
        type: 'string',
        description: 'CPU limit of the database',
      },
      limits_cpuset: {
        type: 'string',
        description: 'CPU set of the database',
      },
      limits_cpu_shares: {
        type: 'integer',
        description: 'CPU shares of the database',
      },
      instant_deploy: {
        type: 'boolean',
        description: 'Instant deploy the database',
      },
      tags: {
        type: 'array',
        items: {
          type: 'string',
        },
        description: 'Tags to assign to the database.',
      },
    },
    type: 'object',
  },
  'move-database-by-uuid': {
    required: ['environment_uuid'],
    properties: {
      environment_uuid: {
        type: 'string',
        description: 'UUID of the target environment.',
      },
    },
    type: 'object',
  },
  'migrate-database-by-uuid': {
    required: ['destination_uuid'],
    properties: {
      destination_uuid: {
        description: 'UUID of the target destination.',
        type: 'string',
      },
      migrate_volumes: {
        description: 'Whether to transfer persistent volume data when migrating across servers.',
        type: 'boolean',
        default: true,
      },
    },
    type: 'object',
  },
  'create-env-by-database-uuid': {
    properties: {
      key: {
        type: 'string',
        description: 'The key of the environment variable.',
      },
      value: {
        type: 'string',
        description: 'The value of the environment variable.',
      },
      is_literal: {
        type: 'boolean',
        description: 'The flag to indicate if the environment variable is a literal, nothing espaced.',
      },
      is_multiline: {
        type: 'boolean',
        description: 'The flag to indicate if the environment variable is multiline.',
      },
      is_shown_once: {
        type: 'boolean',
      },
    },
    type: 'object',
  },
  'update-env-by-database-uuid': {
    required: ['key', 'value'],
    properties: {
      key: {
        type: 'string',
        description: 'The key of the environment variable.',
      },
      value: {
        type: 'string',
        description: 'The value of the environment variable.',
      },
      is_literal: {
        type: 'boolean',
        description: 'The flag to indicate if the environment variable is a literal, nothing espaced.',
      },
      is_multiline: {
        type: 'boolean',
        description: 'The flag to indicate if the environment variable is multiline.',
      },
      is_shown_once: {
        type: 'boolean',
      },
    },
    type: 'object',
  },
  'update-envs-by-database-uuid': {
    required: ['data'],
    properties: {
      data: {
        type: 'array',
        items: {
          properties: {
            key: {
              type: 'string',
              description: 'The key of the environment variable.',
            },
            value: {
              type: 'string',
              description: 'The value of the environment variable.',
            },
            is_literal: {
              type: 'boolean',
              description: 'The flag to indicate if the environment variable is a literal, nothing espaced.',
            },
            is_multiline: {
              type: 'boolean',
              description: 'The flag to indicate if the environment variable is multiline.',
            },
            is_shown_once: {
              type: 'boolean',
            },
          },
          type: 'object',
        },
      },
    },
    type: 'object',
  },
  'create-storage-by-database-uuid': {
    required: ['type', 'mount_path'],
    properties: {
      type: {
        type: 'string',
        enum: ['persistent', 'file'],
        description: 'The type of storage.',
      },
      name: {
        type: 'string',
        description: 'Volume name (persistent only, required for persistent).',
      },
      mount_path: {
        type: 'string',
        description: 'The container mount path.',
      },
      content: {
        type: 'string',
        nullable: true,
        description: 'File content (file only, optional). Needs the deploy ability when set.',
      },
      is_directory: {
        type: 'boolean',
        description: 'Whether this is a directory mount (file only, default false).',
      },
      fs_path: {
        type: 'string',
      },
    },
    type: 'object',
    additionalProperties: false,
  },
  'update-storage-by-database-uuid': {
    required: ['type'],
    properties: {
      uuid: {
        type: 'string',
        description: 'The UUID of the storage (preferred).',
      },
      id: {
        type: 'integer',
        description: 'The ID of the storage (deprecated, use uuid instead).',
      },
      type: {
        type: 'string',
        enum: ['persistent', 'file'],
        description: 'The type of storage: persistent or file.',
      },
      is_preview_suffix_enabled: {
        type: 'boolean',
        description: 'Whether to add -pr-N suffix for preview deployments.',
      },
      name: {
        type: 'string',
        description: 'The volume name (persistent only, not allowed for read-only storages).',
      },
      mount_path: {
        type: 'string',
        description: 'The container mount path (not allowed for read-only storages).',
      },
      content: {
        type: 'string',
        nullable: true,
        description: 'The file content (file only, not allowed for read-only storages). Changing the content needs the deploy permission.',
      },
    },
    type: 'object',
    additionalProperties: false,
  },
  'create-tag-by-database-uuid': {
    properties: {
      tag_name: {
        type: 'string',
        description: 'The tag name (min 2 characters). Required if tag_names is not provided.',
      },
      tag_names: {
        type: 'array',
        items: {
          type: 'string',
        },
        description: 'Array of tag names (each min 2 characters). Required if tag_name is not provided.',
      },
    },
    type: 'object',
  },
  'clone-database-by-uuid': {
    required: ['destination_uuid'],
    properties: {
      destination_uuid: {
        type: 'string',
      },
      name: {
        type: ['string', 'null'],
      },
      clone_volumes: {
        description: 'Whether to clone volume data. Needs the deploy ability.',
        type: 'boolean',
        default: false,
      },
    },
    type: 'object',
  },
  'create-server-destination': {
    required: ['network'],
    properties: {
      name: {
        type: 'string',
        maxLength: 255,
      },
      network: {
        description: 'Name of a new Docker network. Must not be bridge, host, none, or a network that already exists on the server.',
        type: 'string',
        pattern: '^[a-zA-Z0-9][a-zA-Z0-9._-]*$',
        maxLength: 255,
      },
      type: {
        type: 'string',
        enum: ['standalone', 'swarm'],
      },
    },
    type: 'object',
  },
  'update-destination-by-uuid': {
    properties: {
      name: {
        type: 'string',
        maxLength: 255,
      },
    },
    type: 'object',
  },
  'create-application-dns-record': {
    required: ['hostname'],
    properties: {
      hostname: {
        description: 'A saved domain of the resource.',
        type: 'string',
      },
      integration_token_uuid: {
        description: 'DNS provider token to use. Required when several tokens manage the zone of the hostname.',
        type: 'string',
      },
      address: {
        description: 'A public address of the server. Default: default_address of the DNS status.',
        type: 'string',
      },
    },
    type: 'object',
  },
  'create-service-dns-record': {
    required: ['hostname'],
    properties: {
      hostname: {
        description: 'A saved domain of the resource.',
        type: 'string',
      },
      integration_token_uuid: {
        description: 'DNS provider token to use. Required when several tokens manage the zone of the hostname.',
        type: 'string',
      },
      address: {
        description: 'A public address of the server. Default: default_address of the DNS status.',
        type: 'string',
      },
    },
    type: 'object',
  },
  'replace-application-dns-record': {
    required: ['hostname', 'record_id', 'current'],
    properties: {
      hostname: {
        description: 'A saved domain of the resource.',
        type: 'string',
      },
      integration_token_uuid: {
        description: 'DNS provider token to use. Required when several tokens manage the zone of the hostname.',
        type: 'string',
      },
      record_id: {
        description: 'conflict.record_id from the 409 response of the create request.',
        type: 'string',
      },
      current: {
        description: 'conflict.current from the 409 response. The record is replaced only when it still has this value.',
        type: 'string',
      },
      address: {
        description: 'A public address of the server. Default: default_address of the DNS status.',
        type: 'string',
      },
    },
    type: 'object',
  },
  'replace-service-dns-record': {
    required: ['hostname', 'record_id', 'current'],
    properties: {
      hostname: {
        description: 'A saved domain of the resource.',
        type: 'string',
      },
      integration_token_uuid: {
        description: 'DNS provider token to use. Required when several tokens manage the zone of the hostname.',
        type: 'string',
      },
      record_id: {
        description: 'conflict.record_id from the 409 response of the create request.',
        type: 'string',
      },
      current: {
        description: 'conflict.current from the 409 response. The record is replaced only when it still has this value.',
        type: 'string',
      },
      address: {
        description: 'A public address of the server. Default: default_address of the DNS status.',
        type: 'string',
      },
    },
    type: 'object',
  },
  'create-github-app': {
    required: [
      'name',
      'html_url',
      'app_id',
      'installation_id',
      'client_id',
      'client_secret',
      'private_key_uuid',
    ],
    properties: {
      name: {
        type: 'string',
        description: 'Name of the GitHub app.',
      },
      organization: {
        type: 'string',
        nullable: true,
        description: 'Organization to associate the app with.',
      },
      api_url: {
        type: 'string',
        description: 'API URL for the GitHub app (e.g., https://api.github.com).',
      },
      html_url: {
        type: 'string',
        description: 'HTML URL for the GitHub app (e.g., https://github.com).',
      },
      custom_user: {
        type: 'string',
        description: 'Custom user for SSH access (default: git).',
      },
      custom_port: {
        type: 'integer',
        description: 'Custom port for SSH access (default: 22).',
      },
      app_id: {
        type: 'integer',
        description: 'GitHub App ID from GitHub.',
      },
      installation_id: {
        type: 'integer',
        description: 'GitHub Installation ID.',
      },
      client_id: {
        type: 'string',
        description: 'GitHub OAuth App Client ID.',
      },
      client_secret: {
        type: 'string',
        description: 'GitHub OAuth App Client Secret.',
      },
      webhook_secret: {
        type: 'string',
        description: 'Webhook secret for GitHub webhooks.',
      },
      private_key_uuid: {
        type: 'string',
        description: 'UUID of an existing private key for GitHub App authentication.',
      },
      is_system_wide: {
        type: 'boolean',
        description: 'Is this app system-wide (cloud only).',
      },
    },
    type: 'object',
  },
  updateGithubApp: {
    properties: {
      name: {
        type: 'string',
        description: 'GitHub App name',
      },
      organization: {
        type: 'string',
        nullable: true,
        description: 'GitHub organization',
      },
      api_url: {
        type: 'string',
        description: 'GitHub API URL',
      },
      html_url: {
        type: 'string',
        description: 'GitHub HTML URL',
      },
      custom_user: {
        type: 'string',
        description: 'Custom user for SSH',
      },
      custom_port: {
        type: 'integer',
        description: 'Custom port for SSH',
      },
      app_id: {
        type: 'integer',
        description: 'GitHub App ID',
      },
      installation_id: {
        type: 'integer',
        description: 'GitHub Installation ID',
      },
      client_id: {
        type: 'string',
        description: 'GitHub Client ID',
      },
      client_secret: {
        type: 'string',
        description: 'GitHub Client Secret',
      },
      webhook_secret: {
        type: 'string',
        description: 'GitHub Webhook Secret',
      },
      private_key_uuid: {
        type: 'string',
        description: 'Private key UUID',
      },
      is_system_wide: {
        type: 'boolean',
        description: 'Is system wide (non-cloud instances only)',
      },
    },
    type: 'object',
  },
  'create-gitlab-app': {
    required: ['name', 'html_url'],
    properties: {
      name: {
        type: 'string',
        description: 'Name of the GitLab app.',
      },
      html_url: {
        type: 'string',
        description: 'GitLab instance URL (e.g., https://gitlab.com).',
      },
      api_url: {
        type: 'string',
        description: 'GitLab API URL (defaults to {html_url}/api/v4).',
      },
      custom_user: {
        type: 'string',
        description: 'Custom user for SSH access (default: git).',
      },
      custom_port: {
        type: 'integer',
        description: 'Custom port for SSH access (default: 22).',
      },
      group_name: {
        type: 'string',
        nullable: true,
        description: 'Optional comma-separated group names to filter repositories.',
      },
      client_id: {
        type: 'string',
        nullable: true,
        description: 'GitLab OAuth Application ID.',
      },
      client_secret: {
        type: 'string',
        nullable: true,
        description: 'GitLab OAuth Application Secret.',
      },
      webhook_token: {
        type: 'string',
        nullable: true,
        description: 'Webhook secret token (auto-generated when omitted).',
      },
      redirect_uri: {
        type: 'string',
        nullable: true,
        description: 'OAuth redirect URI registered in GitLab.',
      },
      is_system_wide: {
        type: 'boolean',
        description: 'Is this app system-wide (non-cloud instances only).',
      },
    },
    type: 'object',
  },
  updateGitlabApp: {
    properties: {
      name: {
        type: 'string',
        description: 'GitLab App name',
      },
      html_url: {
        type: 'string',
        description: 'GitLab HTML URL',
      },
      api_url: {
        type: 'string',
        description: 'GitLab API URL',
      },
      custom_user: {
        type: 'string',
        description: 'Custom user for SSH',
      },
      custom_port: {
        type: 'integer',
        description: 'Custom port for SSH',
      },
      group_name: {
        type: 'string',
        nullable: true,
        description: 'Optional group filter',
      },
      client_id: {
        type: 'string',
        nullable: true,
        description: 'OAuth Application ID',
      },
      client_secret: {
        type: 'string',
        nullable: true,
        description: 'OAuth Application Secret',
      },
      webhook_token: {
        type: 'string',
        nullable: true,
        description: 'Webhook secret token',
      },
      redirect_uri: {
        type: 'string',
        nullable: true,
        description: 'OAuth redirect URI',
      },
      is_system_wide: {
        type: 'boolean',
        description: 'Is system wide (non-cloud instances only)',
      },
    },
    type: 'object',
  },
  'create-hetzner-server': {
    required: ['location', 'server_type', 'image', 'private_key_uuid'],
    properties: {
      cloud_provider_token_uuid: {
        type: 'string',
        description: 'Cloud provider token UUID. Required if cloud_provider_token_id is not provided.',
      },
      cloud_provider_token_id: {
        type: 'string',
        description: 'Deprecated: Use cloud_provider_token_uuid instead. Cloud provider token UUID.',
        deprecated: true,
      },
      location: {
        type: 'string',
        description: 'Hetzner location name',
      },
      server_type: {
        type: 'string',
        description: 'Hetzner server type name',
      },
      image: {
        type: 'integer',
        description: 'Hetzner image ID',
      },
      name: {
        type: 'string',
        description: 'Server name (auto-generated if not provided)',
      },
      private_key_uuid: {
        type: 'string',
        description: 'Private key UUID',
      },
      enable_ipv4: {
        type: 'boolean',
        description: 'Enable IPv4 (default: true)',
      },
      enable_ipv6: {
        type: 'boolean',
        description: 'Enable IPv6 (default: true)',
      },
      enable_backups: {
        type: 'boolean',
        description: 'Enable Hetzner server backups after creation (adds 20% to the monthly server fee)',
      },
      hetzner_ssh_key_ids: {
        type: 'array',
        items: {
          type: 'integer',
        },
        description: 'Additional Hetzner SSH key IDs. Needs a token with the deploy permission.',
      },
      hetzner_firewall_ids: {
        type: 'array',
        items: {
          type: 'integer',
        },
        description: 'Existing Hetzner firewall IDs to apply during server creation',
      },
      hetzner_network_ids: {
        type: 'array',
        items: {
          type: 'integer',
        },
        description: 'Existing Hetzner network IDs to attach during server creation',
      },
      cloud_init_script: {
        type: 'string',
        description: 'Cloud-init YAML script (optional). Needs a token with the deploy permission.',
      },
      instant_validate: {
        type: 'boolean',
        description: 'Validate the server and install Docker when it is running. Defaults to true for tokens with the deploy permission, and needs that permission.',
      },
    },
    type: 'object',
  },
  'create-secret-manager-integration-token': {
    required: ['provider', 'name', 'token'],
    properties: {
      provider: {
        type: 'string',
        enum: [
          'cloudflare',
          'hetzner',
          'digitalocean',
          'doppler',
          'infisical',
          'vault',
        ],
      },
      name: {
        type: 'string',
      },
      token: {
        type: 'string',
      },
      capabilities: {
        description: 'Cloudflare: dns, tunnel (tunnel needs dns). Other DNS providers: dns. Default: dns. Secret managers: secrets.',
        type: 'array',
        items: {
          type: 'string',
          enum: ['dns', 'tunnel', 'secrets'],
        },
      },
      automatic_dns: {
        description: 'DNS providers only. Create DNS records when a domain is added. Default: true.',
        type: 'boolean',
      },
      proxied_dns: {
        description: 'Cloudflare only. Create new records proxied (orange cloud). Default: false.',
        type: 'boolean',
      },
      metadata: {
        description: 'Secret managers only: base_url, client_id (Infisical), namespace (Vault), timeout.',
        type: 'object',
      },
    },
    type: 'object',
  },
  'update-integration-token-by-uuid': {
    properties: {
      name: {
        type: 'string',
      },
      token: {
        description: 'New secret. Required when base_url, client_id (Infisical), or namespace (Vault) changes.',
        type: 'string',
      },
      capabilities: {
        type: 'array',
        items: {
          type: 'string',
          enum: ['dns', 'tunnel', 'secrets'],
        },
      },
      automatic_dns: {
        description: 'DNS providers only.',
        type: 'boolean',
      },
      proxied_dns: {
        description: 'Cloudflare only.',
        type: 'boolean',
      },
      metadata: {
        description: 'Secret managers only. Fields to change: base_url, client_id, namespace, timeout. An empty value removes a field.',
        type: 'object',
      },
    },
    type: 'object',
  },
  'plan-environment-config': {
    required: ['file'],
    properties: {
      file: {
        description: 'The coolify.json file as text.',
        type: 'string',
      },
    },
    type: 'object',
  },
  'plan-environment-config-template': {
    required: ['repository', 'branch', 'source_type', 'server_uuid'],
    properties: {
      repository: {
        description: 'The repository: a URL, or owner/name for a git app.',
        type: 'string',
      },
      branch: {
        type: 'string',
      },
      file_path: {
        description: 'The default is coolify.json.',
        type: 'string',
      },
      source_type: {
        type: 'string',
        enum: [
          'public',
          'github_app',
          'gitlab_app',
          'gitea_app',
          'deploy_key',
        ],
      },
      source_uuid: {
        description: 'The UUID of the git app or the private key.',
        type: 'string',
      },
      server_uuid: {
        description: 'The server that reads the file. Resources that name no server run on it.',
        type: 'string',
      },
      destination_uuid: {
        description: 'Needed only when the server has more than one destination.',
        type: 'string',
      },
    },
    type: 'object',
  },
  'create-from-environment-config-template': {
    required: ['repository', 'branch', 'source_type', 'server_uuid'],
    properties: {
      repository: {
        type: 'string',
      },
      branch: {
        type: 'string',
      },
      file_path: {
        type: 'string',
      },
      source_type: {
        type: 'string',
        enum: [
          'public',
          'github_app',
          'gitlab_app',
          'gitea_app',
          'deploy_key',
        ],
      },
      source_uuid: {
        type: 'string',
      },
      server_uuid: {
        type: 'string',
      },
      destination_uuid: {
        type: 'string',
      },
      commit: {
        description: 'The commit of the plan. Coolify creates the resources from the file at this commit. Without it, the head of the branch.',
        type: 'string',
      },
    },
    type: 'object',
  },
  'create-config-link': {
    required: ['project', 'environment', 'mode'],
    properties: {
      project: {
        type: 'string',
      },
      environment: {
        type: 'string',
      },
      mode: {
        type: 'string',
        enum: ['api', 'git'],
      },
      auto_apply: {
        type: 'boolean',
      },
      server_uuid: {
        description: 'Required for git. Reads the file, and resources that name no server go to it.',
        type: 'string',
      },
      destination_uuid: {
        description: 'The destination on that server. Needed when the server has more than one.',
        type: 'string',
      },
    },
    type: 'object',
  },
  'update-config-link': {
    properties: {
      auto_apply: {
        type: 'boolean',
      },
      server_uuid: {
        description: 'Another server for the link. Plans the file again; resources that move wait for approval. Needs the deploy ability.',
        type: 'string',
      },
      destination_uuid: {
        description: 'The destination on that server. Needed when the server has more than one.',
        type: 'string',
      },
    },
    type: 'object',
  },
  'apply-config': {
    properties: {
      file: {
        type: 'string',
      },
    },
    type: 'object',
  },
  'approve-config-revision': {
    properties: {
      delete_data: {
        type: 'array',
        items: {
          type: 'string',
        },
      },
    },
    type: 'object',
  },
  'create-project': {
    properties: {
      name: {
        type: 'string',
        description: 'The name of the project.',
      },
      description: {
        type: 'string',
        description: 'The description of the project.',
      },
    },
    type: 'object',
  },
  'update-project-by-uuid': {
    properties: {
      name: {
        type: 'string',
        description: 'The name of the project.',
      },
      description: {
        type: 'string',
        description: 'The description of the project.',
      },
    },
    type: 'object',
  },
  'create-environment': {
    properties: {
      name: {
        type: 'string',
        description: 'The name of the environment.',
      },
    },
    type: 'object',
  },
  'update-environment': {
    properties: {
      name: {
        type: 'string',
        description: 'The name of the environment.',
      },
      description: {
        type: 'string',
        description: 'The description of the environment.',
      },
    },
    type: 'object',
  },
  'create-s3-storage': {
    required: ['name', 'endpoint', 'key'],
    properties: {
      type: {
        type: 'string',
        enum: ['s3', 'sftp', 'ftps', 'webdav'],
        default: 's3',
        description: 'The storage protocol. It cannot change later.',
      },
      name: {
        type: 'string',
        description: 'A friendly name for the storage.',
      },
      description: {
        type: 'string',
        nullable: true,
        description: 'Optional description.',
      },
      endpoint: {
        type: 'string',
      },
      bucket: {
        type: 'string',
        description: 'S3 bucket name. Required for S3, not allowed for the other types.',
      },
      region: {
        type: 'string',
        description: 'S3 region. Required for S3, not allowed for the other types.',
      },
      use_path_style_endpoint: {
        type: 'boolean',
      },
      skip_tls_verification: {
        type: 'boolean',
        description: 'S3 only. Do not check the TLS certificate of the endpoint. Use only for endpoints with a self-signed or private CA certificate. Default: false.',
      },
      key: {
        type: 'string',
        description: 'S3: the access key. Other types: the username.',
      },
      secret: {
        type: 'string',
        description: 'S3: the secret key. Other types: the password. SFTP: not needed with private_key_uuid.',
      },
      private_key_uuid: {
        type: 'string',
        nullable: true,
        description: 'SFTP only: the UUID of a private key of your team to log in with instead of a password.',
      },
      is_usable: {
        type: 'boolean',
        description: 'Whether the storage is marked usable.',
      },
    },
    type: 'object',
  },
  'update-s3-storage-by-uuid': {
    properties: {
      name: {
        type: 'string',
        description: 'A friendly name for the storage.',
      },
      description: {
        type: 'string',
        nullable: true,
        description: 'Optional description.',
      },
      endpoint: {
        type: 'string',
        description: 'The endpoint URL, in the format of the storage type (see Create S3 Storage).',
      },
      bucket: {
        type: 'string',
        description: 'S3 bucket name. Only for S3 storages.',
      },
      region: {
        type: 'string',
        description: 'S3 region. Only for S3 storages.',
      },
      use_path_style_endpoint: {
        type: 'boolean',
        description: 'Use path-style URLs (endpoint/bucket). Set to false for providers that only accept virtual-hosted-style URLs (bucket.endpoint), such as Alibaba Cloud OSS.',
      },
      skip_tls_verification: {
        type: 'boolean',
        description: 'S3 only. Do not check the TLS certificate of the endpoint. Use only for endpoints with a self-signed or private CA certificate. Default: false.',
      },
      key: {
        type: 'string',
        description: 'S3: the access key. Other types: the username.',
      },
      secret: {
        type: 'string',
        description: 'S3: the secret key. Other types: the password. SFTP: sending a password switches the login to the password.',
      },
      private_key_uuid: {
        type: 'string',
        nullable: true,
        description: 'SFTP only: the UUID of a private key of your team to log in with. Null switches the login to the saved password.',
      },
      is_usable: {
        type: 'boolean',
        description: 'Whether the storage is marked usable.',
      },
    },
    type: 'object',
  },
  'create-scheduled-task-by-application-uuid': {
    required: ['name', 'command', 'frequency'],
    properties: {
      name: {
        type: 'string',
        description: 'The name of the scheduled task.',
      },
      command: {
        type: 'string',
        description: 'The command to execute.',
      },
      frequency: {
        type: 'string',
        description: 'The frequency of the scheduled task.',
      },
      container: {
        type: 'string',
        nullable: true,
        description: 'The container where the command should be executed.',
      },
      timeout: {
        type: 'integer',
        description: 'The timeout of the scheduled task in seconds.',
        default: 300,
        maximum: 36000,
      },
      use_shell: {
        type: 'boolean',
        default: true,
      },
      enabled: {
        type: 'boolean',
        description: 'The flag to indicate if the scheduled task is enabled. An enabled task requires the deploy ability.',
        default: true,
      },
    },
    type: 'object',
  },
  'update-scheduled-task-by-application-uuid': {
    properties: {
      name: {
        type: 'string',
        description: 'The name of the scheduled task.',
      },
      command: {
        type: 'string',
        description: 'The command to execute.',
      },
      frequency: {
        type: 'string',
        description: 'The frequency of the scheduled task.',
      },
      container: {
        type: 'string',
        nullable: true,
        description: 'The container where the command should be executed.',
      },
      timeout: {
        type: 'integer',
        description: 'The timeout of the scheduled task in seconds.',
        default: 300,
        maximum: 36000,
      },
      use_shell: {
        type: 'boolean',
        default: true,
      },
      enabled: {
        type: 'boolean',
        description: 'The flag to indicate if the scheduled task is enabled. An enabled task requires the deploy ability.',
        default: true,
      },
    },
    type: 'object',
  },
  'create-scheduled-task-by-service-uuid': {
    required: ['name', 'command', 'frequency'],
    properties: {
      name: {
        type: 'string',
        description: 'The name of the scheduled task.',
      },
      command: {
        type: 'string',
        description: 'The command to execute.',
      },
      frequency: {
        type: 'string',
        description: 'The frequency of the scheduled task.',
      },
      container: {
        type: 'string',
        nullable: true,
        description: 'The container where the command should be executed.',
      },
      timeout: {
        type: 'integer',
        description: 'The timeout of the scheduled task in seconds.',
        default: 300,
        maximum: 36000,
      },
      use_shell: {
        type: 'boolean',
        default: true,
      },
      enabled: {
        type: 'boolean',
        description: 'The flag to indicate if the scheduled task is enabled. An enabled task requires the deploy ability.',
        default: true,
      },
    },
    type: 'object',
  },
  'update-scheduled-task-by-service-uuid': {
    properties: {
      name: {
        type: 'string',
        description: 'The name of the scheduled task.',
      },
      command: {
        type: 'string',
        description: 'The command to execute.',
      },
      frequency: {
        type: 'string',
        description: 'The frequency of the scheduled task.',
      },
      container: {
        type: 'string',
        nullable: true,
        description: 'The container where the command should be executed.',
      },
      timeout: {
        type: 'integer',
        description: 'The timeout of the scheduled task in seconds.',
        default: 300,
        maximum: 36000,
      },
      use_shell: {
        type: 'boolean',
        default: true,
      },
      enabled: {
        type: 'boolean',
        description: 'The flag to indicate if the scheduled task is enabled. An enabled task requires the deploy ability.',
        default: true,
      },
    },
    type: 'object',
  },
  'set-secret-manager-source': {
    required: ['integration_token_uuid'],
    properties: {
      name: {
        description: 'Source name: lowercase letters, digits, - and _. Variables reference a named source as {{vault.<name>.KEY}}.',
        type: 'string',
        default: 'default',
      },
      integration_token_uuid: {
        type: 'string',
      },
      settings: {
        description: 'Doppler service account: project, config. Infisical: project_id, environment, secret_path. Vault: mount, path.',
        type: 'object',
      },
    },
    type: 'object',
  },
  'configure-application-secret-manager': {
    required: ['integration_token_uuid'],
    properties: {
      name: {
        description: 'Source name: lowercase letters, digits, - and _. Variables reference a named source as {{vault.<name>.KEY}}.',
        type: 'string',
        default: 'default',
      },
      integration_token_uuid: {
        type: 'string',
      },
      settings: {
        type: 'object',
      },
    },
    type: 'object',
  },
  'add-secret-manager-reference': {
    required: ['key'],
    properties: {
      key: {
        type: 'string',
      },
      name: {
        description: 'Source name: lowercase letters, digits, - and _. Variables reference a named source as {{vault.<name>.KEY}}.',
        type: 'string',
        default: 'default',
      },
    },
    type: 'object',
  },
  'import-secret-manager-references': {
    properties: {
      name: {
        description: 'Source name: lowercase letters, digits, - and _. Variables reference a named source as {{vault.<name>.KEY}}.',
        type: 'string',
        default: 'default',
      },
    },
    type: 'object',
  },
  'create-private-key': {
    required: ['private_key'],
    properties: {
      name: {
        type: 'string',
      },
      description: {
        type: 'string',
      },
      private_key: {
        type: 'string',
      },
    },
    type: 'object',
    additionalProperties: false,
  },
  'update-private-key': {
    properties: {
      name: {
        type: 'string',
      },
      description: {
        type: 'string',
      },
      private_key: {
        type: 'string',
      },
    },
    type: 'object',
    additionalProperties: false,
  },
  'update-server-cloudflare-tunnel': {
    properties: {
      is_cloudflare_tunnel: {
        type: 'boolean',
      },
    },
    type: 'object',
  },
  'update-server-docker-cleanup': {
    properties: {
      docker_cleanup_frequency: {
        description: 'Cron / human frequency expression.',
        type: 'string',
      },
      docker_cleanup_threshold: {
        type: 'integer',
        maximum: 99,
        minimum: 1,
      },
      force_docker_cleanup: {
        type: 'boolean',
      },
      delete_unused_volumes: {
        type: 'boolean',
      },
      delete_unused_networks: {
        type: 'boolean',
      },
      disable_application_image_retention: {
        type: 'boolean',
      },
    },
    type: 'object',
  },
  'run-server-docker-cleanup': {
    properties: {
      delete_unused_volumes: {
        type: 'boolean',
      },
      delete_unused_networks: {
        type: 'boolean',
      },
    },
    type: 'object',
  },
  'login-server-registry': {
    required: ['registry', 'username', 'password'],
    properties: {
      registry: {
        description: 'Registry host, optionally with a port. Use docker.io for Docker Hub.',
        type: 'string',
      },
      username: {
        type: 'string',
      },
      password: {
        description: 'Password or access token. Never returned.',
        type: 'string',
      },
    },
    type: 'object',
  },
  'update-server-image-scanning': {
    properties: {
      is_image_scan_enabled: {
        type: 'boolean',
      },
      image_scan_memory_mb: {
        description: 'Memory limit of each scanner step, in MB. A value above the memory of the server is refused.',
        type: 'integer',
        enum: [1024, 2048, 4096, 8192],
      },
      image_scan_syft_timeout: {
        description: 'Time limit of one Syft run (package list of an image), in seconds.',
        type: 'integer',
        enum: [300, 600, 1200, 1800, 3600],
      },
      image_scan_grype_timeout: {
        description: 'Time limit of one Grype run (vulnerability match), in seconds.',
        type: 'integer',
        enum: [300, 600, 1200, 1800, 3600],
      },
      image_scan_cpus: {
        description: 'CPU limit of each scanner step. A value above the CPU count of the server is refused.',
        type: 'number',
        enum: [0.5, 1, 2, 4],
      },
      image_rescan_days: {
        description: 'Days between two rescans of the running images and the host packages. 0: no rescans, only scans at deployments and on request.',
        type: 'integer',
        enum: [1, 3, 7, 14, 30, 0],
      },
    },
    type: 'object',
  },
  'update-server-log-drains': {
    properties: {
      is_logdrain_newrelic_enabled: {
        type: 'boolean',
      },
      logdrain_newrelic_license_key: {
        type: 'string',
      },
      logdrain_newrelic_base_uri: {
        type: 'string',
      },
      is_logdrain_axiom_enabled: {
        type: 'boolean',
      },
      logdrain_axiom_dataset_name: {
        type: 'string',
      },
      logdrain_axiom_domain: {
        description: 'Base domain of the Axiom edge deployment. Default: us-east-1.aws.edge.axiom.co. Use eu-central-1.aws.edge.axiom.co for EU datasets.',
        type: 'string',
      },
      logdrain_axiom_api_key: {
        type: 'string',
      },
      is_logdrain_custom_enabled: {
        type: 'boolean',
      },
      logdrain_custom_config: {
        type: 'string',
      },
      logdrain_custom_config_parser: {
        type: 'string',
      },
      is_logdrain_cloudwatch_enabled: {
        type: 'boolean',
      },
      logdrain_cloudwatch_region: {
        type: ['string', 'null'],
      },
      logdrain_cloudwatch_group: {
        type: ['string', 'null'],
      },
      logdrain_cloudwatch_stream_prefix: {
        description: 'Prepended to the container name to form the log stream name.',
        type: ['string', 'null'],
      },
    },
    type: 'object',
  },
  'update-server-proxy': {
    properties: {
      redirect_enabled: {
        type: 'boolean',
      },
      redirect_url: {
        description: 'Public http(s) redirect URL, or null to clear.',
        type: ['string', 'null'],
      },
      unknown_host_status: {
        type: 'integer',
        enum: [404, 503],
      },
      proxy_error_page: {
        description: 'Custom HTML error page that the proxy shows for unknown hosts (when redirect_url is empty) and for resources in maintenance mode. Null restores the default page.',
        type: ['string', 'null'],
      },
      generate_exact_labels: {
        type: 'boolean',
      },
      traefik_certificate_resolver: {
        description: 'Traefik certificate resolver for generated HTTPS routers (letters, digits, _ and -). Null or empty to use your own certificates. Redeploy resources to apply.',
        type: ['string', 'null'],
      },
      proxy_type: {
        description: 'Proxy type (case-insensitive). Changing it starts the new proxy on the server and needs the deploy permission.',
        type: 'string',
        enum: ['traefik', 'caddy', 'nginx', 'none'],
      },
    },
    type: 'object',
  },
  'save-server-proxy-configuration': {
    required: ['configuration'],
    properties: {
      configuration: {
        description: 'Proxy docker-compose YAML. Prefer base64 encoding for multi-line content.',
        type: 'string',
      },
    },
    type: 'object',
  },
  'update-server-sentinel': {
    properties: {
      is_metrics_enabled: {
        type: 'boolean',
      },
      is_sentinel_debug_enabled: {
        type: 'boolean',
      },
      sentinel_token: {
        type: 'string',
      },
      sentinel_metrics_refresh_rate_seconds: {
        type: 'integer',
        minimum: 1,
      },
      sentinel_metrics_history_days: {
        type: 'integer',
        minimum: 1,
      },
      sentinel_push_interval_seconds: {
        type: 'integer',
        minimum: 10,
      },
      sentinel_custom_url: {
        type: ['string', 'null'],
      },
      is_sentinel_pull_enabled: {
        description: 'Coolify reads Sentinel reports over SSH. Use it when the server cannot reach Coolify. Restarts Sentinel.',
        type: 'boolean',
      },
      traffic_topn: {
        type: 'integer',
        maximum: 1000,
        minimum: 1,
      },
      traffic_sample_threshold: {
        type: 'integer',
        minimum: 0,
      },
      traffic_retention_1h_days: {
        type: 'integer',
        maximum: 365,
        minimum: 1,
      },
      traffic_retention_1d_days: {
        type: 'integer',
        maximum: 3650,
        minimum: 1,
      },
      is_geoip_enabled: {
        type: 'boolean',
      },
      geoip_refresh_days: {
        type: 'integer',
        minimum: 1,
      },
      geoip_maxmind_license_key: {
        type: ['string', 'null'],
      },
      traffic_ip_mode: {
        description: 'How Sentinel stores client IPs: full, anonymized (IPv4 /24, IPv6 /48), or off.',
        type: 'string',
        enum: ['full', 'anonymized', 'off'],
      },
      is_container_log_archive_enabled: {
        description: 'Keep the logs of Coolify-managed containers after the container is removed. The size and retention limits need Sentinel 1.1.8 or later.',
        type: 'boolean',
      },
      log_archive_max_file_mb: {
        description: 'Size in MB at which an archive file is rotated. One rotated file is kept.',
        type: 'integer',
        maximum: 1024,
        minimum: 1,
      },
      log_archive_max_total_mb: {
        description: 'Total archive size in MB. Sentinel deletes the oldest files above it.',
        type: 'integer',
        maximum: 102400,
        minimum: 1,
      },
      log_archive_retention_days: {
        description: 'Sentinel deletes archive files that were not written for this many days.',
        type: 'integer',
        maximum: 365,
        minimum: 1,
      },
    },
    type: 'object',
  },
  'migrate-server-between-instances': {
    required: ['target_url', 'target_token'],
    properties: {
      target_url: {
        type: 'string',
      },
      target_token: {
        description: 'API token on the target instance (root or write)',
        type: 'string',
      },
    },
    type: 'object',
  },
  'import-server-transfer-bundle': {
    properties: {
      bundle: {
        description: 'Transfer bundle',
        type: 'object',
      },
      dry_run: {
        type: 'boolean',
        default: false,
      },
      preserve_uuids: {
        type: 'boolean',
        default: true,
      },
      adopt_mode: {
        description: 'Import without forcing redeploy; keep statuses for adoption',
        type: 'boolean',
        default: true,
      },
    },
    type: 'object',
  },
  'complete-server-transfer': {
    properties: {
      export_id: {
        type: ['string', 'null'],
      },
      target_instance_url: {
        type: ['string', 'null'],
      },
    },
    type: 'object',
  },
  'create-server': {
    properties: {
      name: {
        type: 'string',
        description: 'The name of the server. Must not contain control characters such as new lines.',
      },
      description: {
        type: 'string',
        description: 'The description of the server.',
      },
      ip: {
        type: 'string',
        description: 'The IP of the server.',
      },
      port: {
        type: 'integer',
        description: 'The port of the server.',
      },
      user: {
        type: 'string',
        description: 'The user of the server.',
      },
      private_key_uuid: {
        type: 'string',
        description: 'The UUID of the private key.',
      },
      server_role: {
        type: 'string',
        enum: ['deployment', 'build', 'both'],
        description: 'Server role.',
      },
      is_build_server: {
        type: 'boolean',
        deprecated: true,
        description: 'Deprecated: use server_role instead. true sets server_role to build, false sets it to both. Must not conflict with server_role.',
      },
      instant_validate: {
        type: 'boolean',
        description: 'Instant validate.',
      },
      proxy_type: {
        type: 'string',
        enum: ['traefik', 'caddy', 'none'],
        description: 'The proxy type.',
      },
      ssh_host_key: {
        type: 'string',
      },
    },
    type: 'object',
  },
  'update-server-by-uuid': {
    properties: {
      name: {
        type: 'string',
        description: 'The name of the server. Must not contain control characters such as new lines.',
      },
      description: {
        type: 'string',
        description: 'The description of the server.',
      },
      ip: {
        type: 'string',
        description: 'The IP of the server.',
      },
      port: {
        type: 'integer',
        description: 'The port of the server.',
      },
      user: {
        type: 'string',
        description: 'The user of the server.',
      },
      private_key_uuid: {
        type: 'string',
        description: 'The UUID of the private key.',
      },
      server_role: {
        type: 'string',
        enum: ['deployment', 'build', 'both'],
        description: 'Server role.',
      },
      is_build_server: {
        type: 'boolean',
        deprecated: true,
        description: 'Deprecated: use server_role instead. true sets server_role to build, false changes a build server to both and leaves other roles unchanged. Must not conflict with server_role.',
      },
      instant_validate: {
        type: 'boolean',
        description: 'Instant validate.',
      },
      proxy_type: {
        type: 'string',
        enum: ['traefik', 'caddy', 'none'],
        description: 'The proxy type. Changing it starts the new proxy on the server and needs the deploy permission.',
      },
      concurrent_builds: {
        type: 'integer',
        description: 'Number of concurrent builds.',
      },
      dynamic_timeout: {
        type: 'integer',
        description: 'Deployment timeout in seconds.',
      },
      deployment_queue_limit: {
        type: 'integer',
        description: 'Maximum number of queued deployments.',
      },
      server_disk_usage_notification_threshold: {
        type: 'integer',
        description: 'Server disk usage notification threshold (%).',
      },
      server_disk_usage_check_frequency: {
        type: 'string',
        description: 'Cron expression for disk usage check frequency.',
      },
      server_disk_usage_notification_interval_hours: {
        type: 'integer',
        description: 'Minimum hours between high disk usage notifications (1-720). Default: 24.',
      },
      connection_timeout: {
        type: 'integer',
        description: 'SSH connection timeout in seconds (1-300). Default: 10.',
      },
      wildcard_domain: {
        type: 'string',
        nullable: true,
        description: 'Wildcard domain (URL) used to generate domains for new resources on this server. Null removes it.',
      },
      public_ipv4: {
        type: 'string',
        nullable: true,
        description: 'Public IPv4 that DNS checks and DNS records use instead of the server IP, for servers that Coolify reaches over a private network. Ignored for localhost. Null removes it.',
      },
      public_ipv6: {
        type: 'string',
        nullable: true,
        description: 'Public IPv6 that DNS checks and DNS records use instead of the server IP, for servers that Coolify reaches over a private network. Ignored for localhost. Null removes it.',
      },
      server_timezone: {
        type: 'string',
        description: 'Timezone of the server, for example Europe/Berlin. Scheduled tasks and backups use it.',
      },
      backup_compression_cpu_percentage: {
        type: 'integer',
        enum: [25, 50, 75, 100],
        description: 'Maximum CPU percentage that backup compression can use. Default: 25.',
      },
    },
    type: 'object',
  },
  'validate-server-by-uuid': {
    properties: {
      install: {
        description: 'Install missing prerequisites and Docker, then start the proxy. This can restart the Docker daemon. Needs the deploy permission.',
        type: 'boolean',
        default: false,
      },
    },
    type: 'object',
  },
  'reset-server-host-key-by-uuid': {
    properties: {
      ssh_host_key: {
        description: 'The SSH host key(s) to trust, as public key lines or known_hosts lines.',
        type: 'string',
      },
    },
    type: 'object',
  },
  'execute-command-on-server-by-uuid': {
    required: ['command'],
    properties: {
      command: {
        type: 'string',
        description: 'Shell command to execute on the server.',
      },
      timeout: {
        type: 'integer',
        description: 'Command timeout in seconds. Maximum 10 seconds. Defaults to 10 seconds.',
      },
    },
    type: 'object',
  },
  'patch-service-application-by-service-and-app-uuid': {
    properties: {
      url: {
        description: 'Comma-separated list of URLs (e.g. "http://app.example.com:8080,https://app2.example.com"). Stored as fqdn.',
        type: ['string', 'null'],
      },
      noindex_domains: {
        description: 'The subset of the service application domains served with an X-Robots-Tag: noindex, nofollow response header, keeping them out of search engines. Entries that are not among the domains are ignored.',
        type: ['array', 'null'],
        items: {
          type: 'string',
        },
      },
      human_name: {
        type: ['string', 'null'],
      },
      description: {
        type: ['string', 'null'],
      },
      image: {
        type: ['string', 'null'],
      },
      exclude_from_status: {
        type: ['boolean', 'null'],
      },
      is_log_drain_enabled: {
        type: ['boolean', 'null'],
      },
      is_gzip_enabled: {
        type: ['boolean', 'null'],
      },
      traefik_certificate_resolver: {
        description: 'Traefik certificate resolver for this service application. Null uses the server setting, "none" uses no resolver.',
        type: ['string', 'null'],
      },
      is_stripprefix_enabled: {
        type: ['boolean', 'null'],
      },
      is_force_https_enabled: {
        type: ['boolean', 'null'],
      },
      is_permanent_redirect_enabled: {
        description: 'Use permanent redirects (301/308) instead of temporary (302/307) for the HTTP to HTTPS and www redirects. Defaults to false.',
        type: ['boolean', 'null'],
      },
      redirect: {
        description: 'How to handle www and non-www domains. "www" redirects non-www to www, "non-www" redirects www to non-www. Both need a www and a non-www domain in url.',
        type: 'string',
        enum: ['both', 'www', 'non-www'],
      },
      max_restart_count: {
        description: 'Maximum Docker restart count before Coolify stops the container. Set to 0 to disable the limit.',
        type: ['integer', 'null'],
        minimum: 0,
      },
    },
    type: 'object',
  },
  'create-service-database-import': {
    type: 'object',
    oneOf: [
      {
        required: ['source', 'upload_id'],
        properties: {
          source: {
            type: 'string',
            enum: ['upload'],
          },
          upload_id: {
            type: 'string',
            format: 'uuid',
          },
          dump_all: {
            type: 'boolean',
            default: false,
          },
          replace_existing: {
            description: 'Drop matching PostgreSQL objects before restoring a single-database archive.',
            type: 'boolean',
            default: false,
          },
          keep_owners: {
            description: 'Restore object owners and privileges from a single-database PostgreSQL archive. By default they are skipped, because the roles of another server usually do not exist.',
            type: 'boolean',
            default: false,
          },
          restore_mysql_users: {
            type: 'boolean',
            default: false,
          },
          sqlite_database: {
            description: 'SQLite: the database file to restore into. Must be one of the database files. Defaults to the file named in the backup file name, else the first file.',
            type: 'string',
          },
        },
        type: 'object',
        additionalProperties: false,
      },
      {
        required: ['source', 's3_storage_uuid', 'path'],
        properties: {
          source: {
            type: 'string',
            enum: ['s3'],
          },
          s3_storage_uuid: {
            type: 'string',
          },
          path: {
            type: 'string',
          },
          dump_all: {
            type: 'boolean',
            default: false,
          },
          replace_existing: {
            description: 'Drop matching PostgreSQL objects before restoring a single-database archive.',
            type: 'boolean',
            default: false,
          },
          keep_owners: {
            description: 'Restore object owners and privileges from a single-database PostgreSQL archive. By default they are skipped, because the roles of another server usually do not exist.',
            type: 'boolean',
            default: false,
          },
          restore_mysql_users: {
            type: 'boolean',
            default: false,
          },
          sqlite_database: {
            description: 'SQLite: the database file to restore into. Must be one of the database files. Defaults to the file named in the backup file name, else the first file.',
            type: 'string',
          },
        },
        type: 'object',
        additionalProperties: false,
      },
      {
        required: ['source', 'path'],
        properties: {
          source: {
            type: 'string',
            enum: ['server'],
          },
          path: {
            type: 'string',
          },
          dump_all: {
            type: 'boolean',
            default: false,
          },
          replace_existing: {
            description: 'Drop matching PostgreSQL objects before restoring a single-database archive.',
            type: 'boolean',
            default: false,
          },
          keep_owners: {
            description: 'Restore object owners and privileges from a single-database PostgreSQL archive. By default they are skipped, because the roles of another server usually do not exist.',
            type: 'boolean',
            default: false,
          },
          restore_mysql_users: {
            type: 'boolean',
            default: false,
          },
          sqlite_database: {
            description: 'SQLite: the database file to restore into. Must be one of the database files. Defaults to the file named in the backup file name, else the first file.',
            type: 'string',
          },
        },
        type: 'object',
        additionalProperties: false,
      },
    ],
  },
  'patch-service-database-by-service-and-database-uuid': {
    properties: {
      human_name: {
        type: ['string', 'null'],
      },
      description: {
        type: ['string', 'null'],
      },
      image: {
        type: 'string',
      },
      exclude_from_status: {
        type: 'boolean',
      },
      is_log_drain_enabled: {
        type: 'boolean',
      },
      is_public: {
        description: 'Changing it starts or stops the database proxy, so it needs a token with the deploy permission.',
        type: 'boolean',
      },
      public_port: {
        type: ['integer', 'null'],
        maximum: 65535,
        minimum: 1,
      },
      public_port_timeout: {
        type: ['integer', 'null'],
        minimum: 1,
      },
    },
    type: 'object',
    additionalProperties: false,
  },
  'create-service': {
    required: ['server_uuid', 'project_uuid'],
    properties: {
      type: {
        description: 'The one-click service type (e.g. "actualbudget", "calibre-web", "gitea-with-mysql" ...)',
        type: 'string',
      },
      name: {
        type: 'string',
        maxLength: 255,
        description: 'Name of the service.',
      },
      description: {
        type: 'string',
        nullable: true,
        description: 'Description of the service.',
      },
      project_uuid: {
        type: 'string',
        description: 'Project UUID.',
      },
      environment_name: {
        type: 'string',
        description: 'Environment name. You need to provide at least one of environment_name or environment_uuid.',
      },
      environment_uuid: {
        type: 'string',
        description: 'Environment UUID. You need to provide at least one of environment_name or environment_uuid.',
      },
      server_uuid: {
        type: 'string',
        description: 'Server UUID.',
      },
      destination_uuid: {
        type: 'string',
        description: 'Destination UUID. Required if server has multiple destinations.',
      },
      instant_deploy: {
        type: 'boolean',
        default: false,
        description: 'Start the service immediately after creation.',
      },
      docker_compose_raw: {
        type: 'string',
        description: 'The base64 encoded Docker Compose content.',
      },
      connect_to_docker_network: {
        type: 'boolean',
        default: false,
        description: 'Connect the service to the predefined docker network.',
      },
      urls: {
        type: 'array',
        description: 'Array of URLs to be applied to containers of a service.',
        items: {
          properties: {
            name: {
              type: 'string',
              description: 'The service name as defined in docker-compose.',
            },
            url: {
              type: 'string',
              description: 'Comma-separated list of URLs (e.g. "https://app.coolify.io,https://app2.coolify.io").',
            },
          },
          type: 'object',
        },
      },
      force_domain_override: {
        type: 'boolean',
        default: false,
        description: 'Force domain override even if conflicts are detected.',
      },
      is_container_label_escape_enabled: {
        type: 'boolean',
        default: true,
        description: 'Escape special characters in labels. By default, $ (and other chars) is escaped. If you want to use env variables inside the labels, turn this off.',
      },
      redact_all_env_values_in_logs: {
        type: 'boolean',
        default: true,
        description: 'Redact all environment variable values in logs. When false, only locked (shown once) values are redacted. Requires team admin permissions.',
      },
      tags: {
        type: 'array',
        items: {
          type: 'string',
        },
        description: 'Tags to assign to the service.',
      },
    },
    type: 'object',
  },
  'update-service-by-uuid': {
    properties: {
      name: {
        type: 'string',
        description: 'The service name.',
      },
      description: {
        type: 'string',
        description: 'The service description.',
      },
      instant_deploy: {
        type: 'boolean',
        description: 'The flag to indicate if the service should be deployed instantly.',
      },
      connect_to_docker_network: {
        type: 'boolean',
        default: false,
        description: 'Connect the service to the predefined docker network.',
      },
      docker_compose_raw: {
        type: 'string',
        description: 'The base64 encoded Docker Compose content. New or changed inline content of a file mount (`content`) needs a token with the deploy permission.',
      },
      urls: {
        type: 'array',
        description: 'Array of URLs to be applied to containers of a service.',
        items: {
          properties: {
            name: {
              type: 'string',
              description: 'The service name as defined in docker-compose.',
            },
            url: {
              type: 'string',
              description: 'Comma-separated list of URLs (e.g. "https://app.coolify.io,https://app2.coolify.io").',
            },
          },
          type: 'object',
        },
      },
      force_domain_override: {
        type: 'boolean',
        default: false,
        description: 'Force domain override even if conflicts are detected.',
      },
      is_container_label_escape_enabled: {
        type: 'boolean',
        default: true,
        description: 'Escape special characters in labels. By default, $ (and other chars) is escaped. If you want to use env variables inside the labels, turn this off.',
      },
      redact_all_env_values_in_logs: {
        type: 'boolean',
        default: true,
        description: 'Redact all environment variable values in logs. When false, only locked (shown once) values are redacted. Requires team admin permissions.',
      },
      include_coolify_default_variables: {
        type: 'boolean',
        default: true,
        description: 'Add the predefined COOLIFY_* variables (COOLIFY_URL, COOLIFY_FQDN, ...) to the environment. Requires team admin permissions. Redeploy to apply it.',
      },
    },
    type: 'object',
  },
  'create-env-by-service-uuid': {
    properties: {
      key: {
        type: 'string',
        description: 'The key of the environment variable.',
      },
      value: {
        type: 'string',
        description: 'The value of the environment variable.',
      },
      is_literal: {
        type: 'boolean',
        description: 'The flag to indicate if the environment variable is a literal, nothing espaced.',
      },
      is_multiline: {
        type: 'boolean',
        description: 'The flag to indicate if the environment variable is multiline.',
      },
      is_shown_once: {
        type: 'boolean',
      },
      compose_services: {
        type: 'array',
        items: {
          type: 'string',
        },
        nullable: true,
        description: 'Docker Compose services that get this variable. Null or an empty list means all services. Only for Docker Compose resources.',
      },
    },
    type: 'object',
  },
  'update-env-by-service-uuid': {
    required: ['key', 'value'],
    properties: {
      key: {
        type: 'string',
        description: 'The key of the environment variable.',
      },
      value: {
        type: 'string',
        description: 'The value of the environment variable.',
      },
      is_literal: {
        type: 'boolean',
        description: 'The flag to indicate if the environment variable is a literal, nothing espaced.',
      },
      is_multiline: {
        type: 'boolean',
        description: 'The flag to indicate if the environment variable is multiline.',
      },
      is_shown_once: {
        type: 'boolean',
      },
      compose_services: {
        type: 'array',
        items: {
          type: 'string',
        },
        nullable: true,
        description: 'Docker Compose services that get this variable. Null or an empty list means all services. Only for Docker Compose resources.',
      },
    },
    type: 'object',
  },
  'update-envs-by-service-uuid': {
    required: ['data'],
    properties: {
      data: {
        type: 'array',
        items: {
          properties: {
            key: {
              type: 'string',
              description: 'The key of the environment variable.',
            },
            value: {
              type: 'string',
              description: 'The value of the environment variable.',
            },
            is_literal: {
              type: 'boolean',
              description: 'The flag to indicate if the environment variable is a literal, nothing espaced.',
            },
            is_multiline: {
              type: 'boolean',
              description: 'The flag to indicate if the environment variable is multiline.',
            },
            is_shown_once: {
              type: 'boolean',
            },
            compose_services: {
              type: 'array',
              items: {
                type: 'string',
              },
              nullable: true,
              description: 'Docker Compose services that get this variable. Null or an empty list means all services. Only for Docker Compose resources.',
            },
          },
          type: 'object',
        },
      },
    },
    type: 'object',
  },
  'move-service-by-uuid': {
    required: ['environment_uuid'],
    properties: {
      environment_uuid: {
        type: 'string',
        description: 'UUID of the target environment.',
      },
    },
    type: 'object',
  },
  'migrate-service-by-uuid': {
    required: ['destination_uuid'],
    properties: {
      destination_uuid: {
        description: 'UUID of the target destination.',
        type: 'string',
      },
      migrate_volumes: {
        description: 'Whether to transfer persistent volume data when migrating across servers.',
        type: 'boolean',
        default: true,
      },
    },
    type: 'object',
  },
  'create-storage-by-service-uuid': {
    required: ['type', 'mount_path', 'resource_uuid'],
    properties: {
      type: {
        type: 'string',
        enum: ['persistent', 'file'],
        description: 'The type of storage.',
      },
      resource_uuid: {
        type: 'string',
        description: 'UUID of the service application or database sub-resource.',
      },
      name: {
        type: 'string',
        description: 'Volume name (persistent only, required for persistent).',
      },
      mount_path: {
        type: 'string',
        description: 'The container mount path.',
      },
      content: {
        type: 'string',
        nullable: true,
        description: 'File content (file only, optional). Needs the deploy ability when set.',
      },
      is_directory: {
        type: 'boolean',
        description: 'Whether this is a directory mount (file only, default false).',
      },
      fs_path: {
        type: 'string',
      },
    },
    type: 'object',
    additionalProperties: false,
  },
  'update-storage-by-service-uuid': {
    required: ['type'],
    properties: {
      uuid: {
        type: 'string',
        description: 'The UUID of the storage (preferred).',
      },
      id: {
        type: 'integer',
        description: 'The ID of the storage (deprecated, use uuid instead).',
      },
      type: {
        type: 'string',
        enum: ['persistent', 'file'],
        description: 'The type of storage: persistent or file.',
      },
      is_preview_suffix_enabled: {
        type: 'boolean',
        description: 'Whether to add -pr-N suffix for preview deployments.',
      },
      name: {
        type: 'string',
        description: 'The volume name (persistent only, not allowed for read-only storages).',
      },
      mount_path: {
        type: 'string',
        description: 'The container mount path (not allowed for read-only storages).',
      },
      content: {
        type: 'string',
        nullable: true,
        description: 'The file content (file only, not allowed for read-only storages). Changing the content needs the deploy permission.',
      },
    },
    type: 'object',
    additionalProperties: false,
  },
  'create-tag-by-service-uuid': {
    properties: {
      tag_name: {
        type: 'string',
        description: 'The tag name (min 2 characters). Required if tag_names is not provided.',
      },
      tag_names: {
        type: 'array',
        items: {
          type: 'string',
        },
        description: 'Array of tag names (each min 2 characters). Required if tag_name is not provided.',
      },
    },
    type: 'object',
  },
  'clone-service-by-uuid': {
    required: ['destination_uuid'],
    properties: {
      destination_uuid: {
        type: 'string',
      },
      name: {
        type: ['string', 'null'],
      },
      clone_volumes: {
        description: 'Whether to clone volume data. Needs the deploy ability.',
        type: 'boolean',
        default: false,
      },
    },
    type: 'object',
  },
  'create-team-shared-env': {
    required: ['key'],
    properties: {
      key: {
        type: 'string',
      },
      value: {
        type: ['string', 'null'],
      },
      is_literal: {
        type: 'boolean',
      },
      is_multiline: {
        type: 'boolean',
      },
      is_shown_once: {
        type: 'boolean',
      },
      comment: {
        type: ['string', 'null'],
        maxLength: 256,
      },
    },
    type: 'object',
  },
  'update-team-shared-env': {
    description: 'Send at least one field.',
    properties: {
      key: {
        type: 'string',
      },
      value: {
        type: ['string', 'null'],
      },
      is_literal: {
        type: 'boolean',
      },
      is_multiline: {
        type: 'boolean',
      },
      is_shown_once: {
        type: 'boolean',
      },
      comment: {
        type: ['string', 'null'],
        maxLength: 256,
      },
    },
    type: 'object',
  },
  'create-project-shared-env': {
    required: ['key'],
    properties: {
      key: {
        type: 'string',
      },
      value: {
        type: ['string', 'null'],
      },
      is_literal: {
        type: 'boolean',
      },
      is_multiline: {
        type: 'boolean',
      },
      is_shown_once: {
        type: 'boolean',
      },
      comment: {
        type: ['string', 'null'],
        maxLength: 256,
      },
    },
    type: 'object',
  },
  'update-project-shared-env': {
    description: 'Send at least one field.',
    properties: {
      key: {
        type: 'string',
      },
      value: {
        type: ['string', 'null'],
      },
      is_literal: {
        type: 'boolean',
      },
      is_multiline: {
        type: 'boolean',
      },
      is_shown_once: {
        type: 'boolean',
      },
      comment: {
        type: ['string', 'null'],
        maxLength: 256,
      },
    },
    type: 'object',
  },
  'create-environment-shared-env': {
    required: ['key'],
    properties: {
      key: {
        type: 'string',
      },
      value: {
        type: ['string', 'null'],
      },
      is_literal: {
        type: 'boolean',
      },
      is_multiline: {
        type: 'boolean',
      },
      is_shown_once: {
        type: 'boolean',
      },
      comment: {
        type: ['string', 'null'],
        maxLength: 256,
      },
    },
    type: 'object',
  },
  'update-environment-shared-env': {
    description: 'Send at least one field.',
    properties: {
      key: {
        type: 'string',
      },
      value: {
        type: ['string', 'null'],
      },
      is_literal: {
        type: 'boolean',
      },
      is_multiline: {
        type: 'boolean',
      },
      is_shown_once: {
        type: 'boolean',
      },
      comment: {
        type: ['string', 'null'],
        maxLength: 256,
      },
    },
    type: 'object',
  },
  'create-server-shared-env': {
    required: ['key'],
    properties: {
      key: {
        type: 'string',
      },
      value: {
        type: ['string', 'null'],
      },
      is_literal: {
        type: 'boolean',
      },
      is_multiline: {
        type: 'boolean',
      },
      is_shown_once: {
        type: 'boolean',
      },
      comment: {
        type: ['string', 'null'],
        maxLength: 256,
      },
    },
    type: 'object',
  },
  'update-server-shared-env': {
    description: 'Send at least one field.',
    properties: {
      key: {
        type: 'string',
      },
      value: {
        type: ['string', 'null'],
      },
      is_literal: {
        type: 'boolean',
      },
      is_multiline: {
        type: 'boolean',
      },
      is_shown_once: {
        type: 'boolean',
      },
      comment: {
        type: ['string', 'null'],
        maxLength: 256,
      },
    },
    type: 'object',
  },
  'prepare-static-site-archive-s3-upload': {
    properties: {
      application_uuid: {
        type: 'string',
        description: 'The archive site that this upload is a new version of.',
      },
    },
    type: 'object',
  },
  'create-static-site-archive-application': {
    required: ['project_uuid', 'server_uuid'],
    properties: {
      project_uuid: {
        type: 'string',
        description: 'The project UUID.',
      },
      server_uuid: {
        type: 'string',
        description: 'The server UUID.',
      },
      environment_name: {
        type: 'string',
        description: 'The environment name. You need to provide at least one of environment_name or environment_uuid.',
      },
      environment_uuid: {
        type: 'string',
        description: 'The environment UUID. You need to provide at least one of environment_name or environment_uuid.',
      },
      destination_uuid: {
        type: 'string',
        description: 'The destination UUID. Required when the server has more than one destination.',
      },
      name: {
        type: 'string',
        description: 'The application name.',
      },
      description: {
        type: 'string',
        description: 'The application description.',
      },
      domains: {
        type: 'string',
        description: 'The application URLs in a comma-separated list.',
      },
      autogenerate_domain: {
        type: 'boolean',
        default: true,
        description: 'Generate a domain when domains is empty.',
      },
      force_domain_override: {
        type: 'boolean',
        default: false,
        description: 'Use the domains even when another resource uses them.',
      },
      is_spa: {
        type: 'boolean',
        default: false,
        description: 'Serve index.html for unknown paths (single-page application).',
      },
      upload_id: {
        type: 'string',
        format: 'uuid',
        description: 'A completed upload from POST /applications/archive/uploads.',
      },
    },
    type: 'object',
  },
  'deploy-static-site-archive': {
    required: ['upload_id'],
    properties: {
      upload_id: {
        type: 'string',
        format: 'uuid',
        description: 'A completed upload from POST /applications/archive/uploads.',
      },
    },
    type: 'object',
  },
  'create-tag': {
    required: ['name'],
    properties: {
      name: {
        type: 'string',
        maxLength: 255,
        minLength: 2,
      },
    },
    type: 'object',
  },
  'update-tag-by-uuid': {
    required: ['name'],
    properties: {
      name: {
        type: 'string',
        maxLength: 255,
        minLength: 2,
      },
    },
    type: 'object',
  },
  'update-token-team': {
    minProperties: 1,
    properties: {
      is_build_server_fallback_enabled: {
        type: 'boolean',
        description: 'Whether deployments can fall back to the deployment server when no usable dedicated build server is available.',
      },
      scan_images_on_new_servers: {
        type: 'boolean',
        description: 'Whether image scanning is turned on for servers added to the team from now on.',
      },
    },
    type: 'object',
  },
  'exchange-oidc-token': {
    required: ['token'],
    properties: {
      token: {
        description: 'The OIDC ID token (JWT) of the CI job.',
        type: 'string',
        maxLength: 16384,
      },
    },
    type: 'object',
  },
  'set-application-storage-backup-schedule': {
    required: ['frequency'],
    properties: {
      frequency: {
        type: 'string',
        maxLength: 255,
      },
      enabled: {
        type: 'boolean',
        default: true,
      },
      save_s3: {
        type: 'boolean',
        default: false,
      },
      disable_local_backup: {
        type: 'boolean',
        default: false,
      },
      stop_during_backup: {
        description: 'Stop the resource containers during the backup. Needs a token with the deploy permission.',
        type: 'boolean',
        default: false,
      },
      s3_storage_uuid: {
        description: 'Primary S3 storage UUID. Sent without s3_storage_uuids, it selects this storage as the only destination.',
        type: ['string', 'null'],
      },
      s3_storage_uuids: {
        type: 'array',
        items: {
          type: 'string',
        },
      },
      retention_amount_locally: {
        type: 'integer',
        default: 7,
        maximum: 10000,
        minimum: 0,
      },
      retention_days_locally: {
        type: 'integer',
        default: 0,
        maximum: 2147483647,
        minimum: 0,
      },
      retention_max_storage_locally: {
        type: 'number',
        format: 'float',
        default: 0,
        maximum: 9999999999,
        minimum: 0,
      },
      retention_amount_s3: {
        type: 'integer',
        default: 7,
        maximum: 10000,
        minimum: 0,
      },
      retention_days_s3: {
        type: 'integer',
        default: 0,
        maximum: 2147483647,
        minimum: 0,
      },
      retention_max_storage_s3: {
        type: 'number',
        format: 'float',
        default: 0,
        maximum: 9999999999,
        minimum: 0,
      },
      timeout: {
        type: 'integer',
        default: 36000,
        maximum: 36000,
        minimum: 60,
      },
      missing_backup_notification_days: {
        description: 'Alert after this many days without an execution; 0 disables alerts',
        type: 'integer',
        default: 0,
        maximum: 365,
        minimum: 0,
      },
    },
    type: 'object',
    additionalProperties: false,
  },
  'set-database-storage-backup-schedule': {
    required: ['frequency'],
    properties: {
      frequency: {
        type: 'string',
        maxLength: 255,
      },
      enabled: {
        type: 'boolean',
        default: true,
      },
      save_s3: {
        type: 'boolean',
        default: false,
      },
      disable_local_backup: {
        type: 'boolean',
        default: false,
      },
      stop_during_backup: {
        description: 'Stop the resource containers during the backup. Needs a token with the deploy permission.',
        type: 'boolean',
        default: false,
      },
      s3_storage_uuid: {
        description: 'Primary S3 storage UUID. Sent without s3_storage_uuids, it selects this storage as the only destination.',
        type: ['string', 'null'],
      },
      s3_storage_uuids: {
        type: 'array',
        items: {
          type: 'string',
        },
      },
      retention_amount_locally: {
        type: 'integer',
        default: 7,
        maximum: 10000,
        minimum: 0,
      },
      retention_days_locally: {
        type: 'integer',
        default: 0,
        maximum: 2147483647,
        minimum: 0,
      },
      retention_max_storage_locally: {
        type: 'number',
        format: 'float',
        default: 0,
        maximum: 9999999999,
        minimum: 0,
      },
      retention_amount_s3: {
        type: 'integer',
        default: 7,
        maximum: 10000,
        minimum: 0,
      },
      retention_days_s3: {
        type: 'integer',
        default: 0,
        maximum: 2147483647,
        minimum: 0,
      },
      retention_max_storage_s3: {
        type: 'number',
        format: 'float',
        default: 0,
        maximum: 9999999999,
        minimum: 0,
      },
      timeout: {
        type: 'integer',
        default: 36000,
        maximum: 36000,
        minimum: 60,
      },
      missing_backup_notification_days: {
        description: 'Alert after this many days without an execution; 0 disables alerts',
        type: 'integer',
        default: 0,
        maximum: 365,
        minimum: 0,
      },
    },
    type: 'object',
    additionalProperties: false,
  },
  'set-service-storage-backup-schedule': {
    required: ['frequency'],
    properties: {
      frequency: {
        type: 'string',
        maxLength: 255,
      },
      enabled: {
        type: 'boolean',
        default: true,
      },
      save_s3: {
        type: 'boolean',
        default: false,
      },
      disable_local_backup: {
        type: 'boolean',
        default: false,
      },
      stop_during_backup: {
        description: 'Stop the resource containers during the backup. Needs a token with the deploy permission.',
        type: 'boolean',
        default: false,
      },
      s3_storage_uuid: {
        description: 'Primary S3 storage UUID. Sent without s3_storage_uuids, it selects this storage as the only destination.',
        type: ['string', 'null'],
      },
      s3_storage_uuids: {
        type: 'array',
        items: {
          type: 'string',
        },
      },
      retention_amount_locally: {
        type: 'integer',
        default: 7,
        maximum: 10000,
        minimum: 0,
      },
      retention_days_locally: {
        type: 'integer',
        default: 0,
        maximum: 2147483647,
        minimum: 0,
      },
      retention_max_storage_locally: {
        type: 'number',
        format: 'float',
        default: 0,
        maximum: 9999999999,
        minimum: 0,
      },
      retention_amount_s3: {
        type: 'integer',
        default: 7,
        maximum: 10000,
        minimum: 0,
      },
      retention_days_s3: {
        type: 'integer',
        default: 0,
        maximum: 2147483647,
        minimum: 0,
      },
      retention_max_storage_s3: {
        type: 'number',
        format: 'float',
        default: 0,
        maximum: 9999999999,
        minimum: 0,
      },
      timeout: {
        type: 'integer',
        default: 36000,
        maximum: 36000,
        minimum: 60,
      },
      missing_backup_notification_days: {
        description: 'Alert after this many days without an execution; 0 disables alerts',
        type: 'integer',
        default: 0,
        maximum: 365,
        minimum: 0,
      },
    },
    type: 'object',
    additionalProperties: false,
  },
};
