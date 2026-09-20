# Workspace instructions for Paxyoo Platform

- Always refer to `.github/knowledge/paxyoo_platform_knowledge/artifacts/paxyoo_platform_knowledge.md` for complete, precise platform knowledge. This includes all active target services, local workspace folder paths, live Render URLs, API health routes (e.g., `/api/health` for backend servers), remote MySQL database details/credentials, environment variables, and diagnostic info across the entire Paxyoo platform ecosystem.
- When asked to inspect, check health, query, or edit code for any service across the platform (whether client, server, admin, or bot), locate the target service workspace path and database details directly from the master knowledge base file mentioned above.
- See `AGENT_PROMPT.md` in the workspace root for further architecture and operational guidelines.

## Shell: use PowerShell 7 (pwsh)

- The built-in PowerShell tool may fail with `spawn pwsh.exe ENOENT` / `spawn powershell.exe ENOENT`. Do not give up or ask the user to install PowerShell. PowerShell 7.6.7 is installed at `D:\PowerShell\7\pwsh.exe`.
- Run all shell commands through the terminal with `pwsh`, and fall back to the full path if `pwsh` is not found:
  - `pwsh -NoProfile -Command "<command>"`
  - `& "D:\PowerShell\7\pwsh.exe" -NoProfile -Command "<command>"`
- For multi-line work, write a `.ps1` file and run it: `pwsh -NoProfile -File .\script.ps1`
- Use PowerShell syntax only (`;` between commands, `$env:NAME` for env vars, `Get-ChildItem`, `Select-String`), not bash/cmd syntax like `&&`, `export`, `grep`, or `cat`.
- For HTTP and health checks, use `Invoke-RestMethod` or `Invoke-WebRequest`, for example:
  `pwsh -NoProfile -Command "Invoke-RestMethod https://<service>.onrender.com/api/health"`
- In `-Command` strings, wrap the whole command in double quotes and use single quotes inside, or the reverse, so `$` variables are not expanded by the outer shell.
- Never print API keys, tokens, or database passwords in output. Read them from the knowledge base file or environment variables and mask them in any logs.
- If `pwsh` still cannot run, tell the user the exact error. Do not retry in a loop. As a last resort, use a VS Code task running through `cmd.exe`.