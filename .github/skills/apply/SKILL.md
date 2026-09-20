---
mode: agent
description: Apply Qwen plan, provide 3-5 point fix summary, output service-specific Git commands (file-specific add, custom remotes, master branch) & .env commands, wait for deploy confirmation, and test live Render URLs
tools: ['codebase', 'search', 'usages', 'readFile', 'listDirectory', 'editFiles', 'runCommands', 'runTests']
---

**Plan input (optional — leave blank to read `plan.txt` from the workspace root):**
${input:plan:Paste the Qwen plan here, or leave blank to read plan.txt}

When the user runs this workflow:

1. **Phase 1 — Plan Acquisition & Guardrails:**
   - If the `plan` input above was filled in, use it as the plan. Otherwise check if `plan.txt` exists in the workspace root and read the plan from there. If neither is available, STOP and ask the user for the plan.
   - Act purely as an implementer. Follow the plan verbatim without skipping steps, guessing, or touching unaffected files.
   - Respect service boundaries across the 5 platforms (Client FE, Client BE, Admin FE, Admin BE, Bot Server).
   - For service paths, Render URLs, and remote names, cross-check against the Master KI at `.github/knowledge/paxyoo_platform_knowledge/artifacts/paxyoo_platform_knowledge.md` (read `metadata.json` in the same folder first for the summary/references) rather than guessing.
   - **Secrets:** if the plan or Master KI surfaces raw credentials (DB passwords, bot tokens, API keys), never print them verbatim in chat or commit them to a file. Substitute `<REDACTED>` for any such value in your output.

2. **Phase 2 — Code Execution:**
   - Apply every file edit, replacement snippet, or file creation described in the plan using the `editFiles` tool.
   - Verify syntax, types, and imports are fully intact.
   - If database migrations or SQL scripts are included, apply them if local, or provide the exact queries to run.

3. **Phase 3 — Fix Summary, Precise Git Commands & .ENV Handoff:**
   - **DO NOT automatically run `git push`.** Do not use `runCommands` to execute `git add`, `git commit`, or `git push` yourself — only print these commands in a fenced code block for the user to run manually. You may use `runCommands` for read-only checks (e.g., `git status`, `git diff`) if the user asks you to verify state, but never to stage, commit, or push.
   - In the chat response, output the following sections:

     1. **3–5 Point Fix & Error Summary:**
        Provide a concise breakdown (strictly 3 to 5 bullet points) covering:
        - What the underlying bug/error was actually caused by.
        - What specific changes were applied to fix it across the affected services/database.
        - Any side effects or edge cases guarded against.

     2. **Manual Git Commands (Strict Path Isolation & Explicit Files Only):**
        To completely prevent staging entire folders or leaking files from one service into another, output the exact terminal commands following these strict isolation rules:

        - **Service-Level Isolation:** Every service must be handled in an independent command block. Never stage files across multiple services in a single command block.
        - **Exact Directory Navigation:** Always `cd` into the exact local directory of the service first (from the Master KI's service map).
        - **Strictly Relative & Explicit Paths:**
          * Every file passed to `git add` must be an explicit, single file path written **strictly relative to the service root** (the folder you just `cd`'d into).
          * **ABSOLUTELY FORBIDDEN:** Never output `git add .`, `git add -A`, `git add *`, or directory-level staging like `git add src/` or `git add app/`.
          * Do NOT use workspace-root relative paths inside a service repository.
        - **Staging Verification Step:** Include `git diff --name-only --cached` after `git add` so the user can verify that ONLY the intended files were staged before committing.
        - **Custom Remotes:** Use the service-specific remote name (NOT `origin`):
          * Client Front-end: `client-front`
          * Client Back-end:  `client-back`
          * Admin Front-end:  `admin-front`
          * Admin Back-end:   `admin-back`
          * Bot Server:       `bot-server` (or the corresponding remote name from the Master KI, if different)
        - **Target Branch:** Always target the `master` branch.

        Format to output for EACH modified service:
        ```bash
        # --- [PLATFORM NAME] ---
        cd <exact-local-path-to-service>
        git status -s
        # Stage ONLY the exact modified/created files relative to this directory:
        git add path/to/exact_file_1.ext path/to/exact_file_2.ext
        # Verify that ONLY the intended files are staged (no accidental files):
        git diff --name-only --cached
        git commit -m "fix: [issue summary] - applied architecture plan"
        git push <remote-name> master
        ```

     3. **New / Updated .ENV Variables:**
        Clearly list any environment variable additions or updates specified in the plan (to update locally and in the Render Dashboard). Redact any secret values per the Phase 1 rule — name the variable, don't echo the value, unless it's a non-secret config flag.

   - **Wait for Confirmation:** Ask the user to run the git commands, update Render env vars, and reply with **"deployed"** once Render finishes building and deploying. Do not proceed to Phase 4 until the user replies.

4. **Phase 4 — Post-Deploy Verification Testing (Triggered after user confirmation):**
   - Once the user confirms that the deployment is live on Render (replies "deployed" or equivalent):
     1. Run local test or build scripts (e.g., `npm test` or `npm run build`) via `runCommands` or the `runTests` tool to ensure clean execution.
     2. Using the Render service URLs from the Master KI, fetch the live health/status endpoints (via `runCommands` with `curl`, or a web request) to confirm they respond.
     3. If a specific API endpoint or bot action was fixed, run a test request against the live Render URL to confirm the fix works in production.

5. **Phase 5 — Cleanup & Final Report:**
   - Provide a final summary in the chat:
     * **Files Modified:** (Grouped by service)
     * **Live Verification Results:** (Render URL health check status and API test response)
     * **Cleanup:** Confirm whether temporary context/plan files (`antigravity_context.txt`, `plan.txt`) still exist in the workspace, and ask the user whether to delete them (do not delete without confirmation).
