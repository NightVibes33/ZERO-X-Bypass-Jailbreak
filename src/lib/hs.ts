/** Type wrapper for the IPC interface exposed by preload. */

export type InstalledMap = Record<string, string | boolean>;

export type InstallResult = {
  ok: boolean;
  code: number;
  out: string;
  timedOut: boolean;
  installed: InstalledMap;
  error?: string;
  /** Read-back verification: true = injected content found in target file; false = not found; null = target cannot be verified. */
  verified?: boolean | null;
  verify?: { checked: boolean; found: boolean | null; files?: string[]; note?: string };
  /** Instruction file actually used for this injection (full or targeted). */
  promptName?: string;
  /** Whether the enhanced patch was restored during uninstallation (with details). */
  patchNote?: string;
  mode?: "full" | "targeted";
};

export type InjectMode = "full" | "targeted";

/** Restart Codex: out contains raw PowerShell output; error contains a readable failure reason. */
export type RestartResult = { ok: boolean; code?: number; out?: string; error?: string };

/** Active prompt file under memory/; null = the user has not supplied content. */
export type MemoryPrompt = { path: string; name: string; chars: number } | null;

/** Instruction text edited on the Memory page. exists=false means it has not been written to disk. */
export type MemoryFile = { name: string; path: string; text: string; exists: boolean };

/** Result of saving instruction text. */
export type MemorySaveResult = { ok: boolean; name?: string; chars?: number; error?: string };

/** A SKILL.md in the skill library. desc contains the first 240 characters of the header description. */
export type SkillItem = { id: string; name: string; desc: string; chars: number };

/** Synchronization status of a client's skills directory. */
export type SkillTargetState = { dir: string; count: number };

export type SkillList = {
  root: string;
  items: SkillItem[];
  targets: Record<string, SkillTargetState>;
};

export type SkillFile = { ok: boolean; id?: string; path?: string; text?: string; error?: string };
export type SkillSaveResult = { ok: boolean; id?: string; chars?: number; error?: string };
export type SkillCreateResult = { ok: boolean; id?: string; path?: string; error?: string };

/** An MCP registry entry. args/env are written to client configuration unchanged. */
export type McpServer = {
  id: string;
  name: string;
  command: string;
  args: string[];
  env: Record<string, string>;
  enabled: boolean;
};

export type McpList = {
  file: string;
  servers: McpServer[];
  targets: Record<string, string>;
};

export type McpApplyResult = {
  ok: boolean;
  target?: string;
  path?: string;
  count?: number;
  error?: string;
};

/** Deep patch entry: equal-length replacement in a client's packaged file. */
export type PatchState = "applied" | "pending" | "skipped" | "missing";

export type PatchItem = {
  id: string;
  client: string;
  label: string;
  detail: string;
  state: PatchState;
  file?: string | null;
  fromTotal?: number;
  toTotal?: number;
  backup?: boolean;
  /** Whether the client process is running (its asar cannot be written while running). */
  running?: boolean;
  error?: string;
  anchors: { from: string; to: string }[];
};

export type PatchActionResult = {
  ok: boolean;
  file?: string;
  changed?: number;
  backup?: string;
  restoredFrom?: string;
  size?: number;
  error?: string;
};

export type AppState = {
  installed: InstalledMap;
  version: string;
};

export type LogPayload = { label: string; text: string };
export type StatusPayload = { label: string; state: "running" | "idle" };
export type NotifyPayload = { level: "info" | "warn"; text: string };

export type HsApi = {
  state(): Promise<AppState>;
  memory(): Promise<MemoryPrompt>;
  readMemory(): Promise<MemoryFile>;
  writeMemory(name: string, text: string): Promise<MemorySaveResult>;
  skillsList(): Promise<SkillList>;
  skillsRead(id: string): Promise<SkillFile>;
  skillsWrite(id: string, text: string): Promise<SkillSaveResult>;
  skillsCreate(name: string, description: string): Promise<SkillCreateResult>;
  skillsDelete(id: string): Promise<{ ok: boolean; id?: string; error?: string }>;
  mcpList(): Promise<McpList>;
  mcpSave(server: Partial<McpServer>): Promise<{ ok: boolean; server?: McpServer; error?: string }>;
  mcpRemove(id: string): Promise<{ ok: boolean; id?: string; error?: string }>;
  mcpApply(targetId: string): Promise<McpApplyResult>;
  patchList(): Promise<PatchItem[]>;
  patchApply(id: string): Promise<PatchActionResult>;
  patchRevert(id: string): Promise<PatchActionResult>;
  install(targetId: string, mode?: InjectMode): Promise<InstallResult>;
  uninstall(targetId: string): Promise<InstallResult>;
  /** Restore original memory (WorkBuddy only): restore the pre-installation memory archive and retain the skill library. */
  restoreMemory(targetId: string): Promise<InstallResult>;
  restartCodex(): Promise<RestartResult>;
  openQQ(url: string): Promise<{ ok: boolean }>;
  copy(text: string): Promise<{ ok: boolean }>;
  quit(): Promise<{ ok: boolean }>;
  win(action: "minimize" | "maximize" | "close"): Promise<{ ok: boolean }>;
  onLog(cb: (p: LogPayload) => void): () => void;
  onStatus(cb: (p: StatusPayload) => void): () => void;
  onNotify(cb: (p: NotifyPayload) => void): () => void;
};

declare global {
  interface Window {
    hs: HsApi;
  }
}

export const hs: HsApi = window.hs;
