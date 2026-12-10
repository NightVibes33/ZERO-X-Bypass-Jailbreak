/**
 * ZERO-X Bypass · Interface
 *
 * Layout: top navigation + target card grid + right-side drawer.
 * Components and colors use the Astryx dark theme. Functionality uses window.hs exposed by preload.
 */
import { useCallback, useEffect, useMemo, useState } from "react";

import "@astryxdesign/core/reset.css";
import "@astryxdesign/core/astryx.css";
import "@astryxdesign/theme-neutral/theme.css";
import { Theme } from "@astryxdesign/core/theme";
import { neutralTheme } from "@astryxdesign/theme-neutral/built";
import { Button } from "@astryxdesign/core/Button";
import { Badge } from "@astryxdesign/core/Badge";
import { TabList, Tab } from "@astryxdesign/core/TabList";
import { Drawer } from "@astryxdesign/core/Drawer";
import { StatusDot } from "@astryxdesign/core/StatusDot";

import {
  APP_NAME,
  APP_VERSION,
  TARGETS,
  DISCLAIMER_TEXT,
  DISCLAIMER_TITLE,
  TUTORIAL_TEXT,
  TUTORIAL_TITLE,
  QQ_GROUP,
  QQ_LINK,
  RELAY_LINK,
} from "./data/targets";
import {
  hs,
  type InstalledMap,
  type MemoryPrompt,
  type SkillItem,
  type SkillTargetState,
  type McpServer,
  type InjectMode,
  type PatchItem,
} from "./lib/hs";
import "./ui.css";
import logo from "./assets/logo.png";

type Section = "targets" | "memory" | "skills" | "mcp" | "about";
type Tone = "idle" | "busy" | "ok" | "err";

const STATUS_DOT: Record<Tone, "neutral" | "accent" | "success" | "error"> = {
  idle: "neutral",
  busy: "accent",
  ok: "success",
  err: "error",
};

const PATCH_LABEL: Record<string, string> = {
  applied: "Applied",
  pending: "Not applied",
  skipped: "Anchor mismatch",
  missing: "File not found",
};

export function App() {
  const [section, setSection] = useState<Section>("targets");
  const [openTarget, setOpenTarget] = useState<string | null>(null);
  const [installed, setInstalled] = useState<InstalledMap>({});
  const [memory, setMemory] = useState<MemoryPrompt>(null);
  const [busy, setBusy] = useState(false);
  const [status, setStatus] = useState("Ready");
  const [level, setLevel] = useState<Tone>("idle");
  const [logText, setLogText] = useState("");
  const [logOpen, setLogOpen] = useState(false);
  const [toast, setToast] = useState<string | null>(null);
  const [tutorialOpen, setTutorialOpen] = useState(false);
  // Memory page: edit instruction text in the memory directory
  const [memName, setMemName] = useState("指令集.md");
  const [memText, setMemText] = useState("");
  const [memSaved, setMemSaved] = useState("");
  const [memBusy, setMemBusy] = useState(false);
  // 注入模式：full = memory 下完整提示词；targeted = memory/针对 下按目标的短提示词
  const [injectMode, setInjectMode] = useState<InjectMode>("full");
  // Skills page: browse and edit the bundled skill library
  const [skillItems, setSkillItems] = useState<SkillItem[]>([]);
  const [skillTargets, setSkillTargets] = useState<Record<string, SkillTargetState>>({});
  const [skillId, setSkillId] = useState("");
  const [skillText, setSkillText] = useState("");
  const [skillSaved, setSkillSaved] = useState("");
  const [skillBusy, setSkillBusy] = useState(false);
  const [newSkillName, setNewSkillName] = useState("");
  const [newSkillDesc, setNewSkillDesc] = useState("");
  // MCP page: registry and one-click writing to clients
  const [mcpServers, setMcpServers] = useState<McpServer[]>([]);
  const [mcpTargets, setMcpTargets] = useState<Record<string, string>>({});
  const [mcpFile, setMcpFile] = useState("");
  const [mcpId, setMcpId] = useState("");
  const [mcpName, setMcpName] = useState("");
  const [mcpCommand, setMcpCommand] = useState("");
  const [mcpArgs, setMcpArgs] = useState("");
  const [mcpEnv, setMcpEnv] = useState("");
  const [mcpBusy, setMcpBusy] = useState(false);
  // 「深度」页：客户端打包文件补丁（等长替换）
  const [patches, setPatches] = useState<PatchItem[]>([]);
  const [patchBusy, setPatchBusy] = useState(false);
  // 每个目标的「强化补丁破甲」开关，默认开启（未显式关闭即为 true）
  const [patchEnabled, setPatchEnabled] = useState<Record<string, boolean>>(() => {
    try {
      return JSON.parse(localStorage.getItem("zx.patchEnabled") || "{}");
    } catch {
      return {};
    }
  });

  useEffect(() => {
    document.title = APP_NAME;
  }, []);

  const refresh = useCallback(() => {
    void hs.state().then((s) => setInstalled(s.installed || {}));
    void hs.memory().then(setMemory);
  }, []);

  useEffect(refresh, [refresh]);

  const loadMemory = useCallback(async () => {
    const f = await hs.readMemory();
    setMemName(f.name);
    setMemText(f.text);
    setMemSaved(f.text);
  }, []);

  // Read from disk only when entering the memory page: automatic refresh must not overwrite active edits
  useEffect(() => {
    if (section === "memory") void loadMemory();
  }, [section, loadMemory]);

  const memDirty = memText !== memSaved;

  // Skills page: load the list upon entry and read the selected item on the left
  const loadSkillList = useCallback(async () => {
    const list = await hs.skillsList();
    setSkillItems(list.items);
    setSkillTargets(list.targets);
    const first = list.items[0];
    if (!first) return;
    const f = await hs.skillsRead(first.id);
    if (f.ok) {
      setSkillId(first.id);
      setSkillText(f.text || "");
      setSkillSaved(f.text || "");
    }
  }, []);

  const openSkill = useCallback(async (id: string) => {
    const f = await hs.skillsRead(id);
    if (!f.ok) {
      setToast("Read failed: " + (f.error || "File not found"));
      return;
    }
    setSkillId(id);
    setSkillText(f.text || "");
    setSkillSaved(f.text || "");
  }, []);

  useEffect(() => {
    if (section === "skills") void loadSkillList();
  }, [section, loadSkillList]);

  const skillDirty = skillText !== skillSaved;

  const saveSkill = async () => {
    setSkillBusy(true);
    try {
      const r = await hs.skillsWrite(skillId, skillText);
      if (r.ok) {
        setSkillSaved(skillText);
        setToast(`Saved ${skillId} (${r.chars} characters)`);
        const list = await hs.skillsList();
        setSkillItems(list.items);
        setSkillTargets(list.targets);
      } else {
        setToast("Save failed: " + (r.error || "Unable to write file"));
      }
    } finally {
      setSkillBusy(false);
    }
  };

  /** Create a skill using a name and short description, then open its editable template. */
  const createSkill = async () => {
    const name = newSkillName.trim();
    if (!name) {
      setToast("Enter a skill name first");
      return;
    }
    const r = await hs.skillsCreate(name, newSkillDesc.trim());
    if (!r.ok || !r.id) {
      setToast("Creation failed: " + (r.error || "Unknown error"));
      return;
    }
    setNewSkillName("");
    setNewSkillDesc("");
    await loadSkillList();
    await openSkill(r.id);
    setToast(`Created skill ${r.id}`);
  };

  const removeSkill = async () => {
    if (!skillId) return;
    if (!window.confirm(`Delete skill ${skillId}? The entire directory will be removed.`)) return;
    const r = await hs.skillsDelete(skillId);
    if (!r.ok) {
      setToast("Deletion failed: " + (r.error || "Unknown error"));
      return;
    }
    setSkillId("");
    setSkillText("");
    setSkillSaved("");
    await loadSkillList();
    setToast(`Deleted ${r.id}`);
  };

  // MCP page
  const loadMcp = useCallback(async () => {
    const j = await hs.mcpList();
    setMcpServers(j.servers);
    setMcpTargets(j.targets);
    setMcpFile(j.file);
  }, []);

  useEffect(() => {
    if (section === "mcp") void loadMcp();
  }, [section, loadMcp]);

  const editMcp = (s: McpServer) => {
    setMcpId(s.id);
    setMcpName(s.name);
    setMcpCommand(s.command);
    setMcpArgs((s.args || []).join(" "));
    setMcpEnv(
      Object.entries(s.env || {})
        .map(([k, v]) => `${k}=${v}`)
        .join("\n"),
    );
  };

  const resetMcpForm = () => {
    setMcpId("");
    setMcpName("");
    setMcpCommand("");
    setMcpArgs("");
    setMcpEnv("");
  };

  /** Enter environment variables as one KEY=VALUE per line; blank lines are ignored. */
  const parseEnv = (text: string) => {
    const env: Record<string, string> = {};
    for (const line of text.split(/\r?\n/)) {
      const i = line.indexOf("=");
      if (i <= 0) continue;
      const k = line.slice(0, i).trim();
      const v = line.slice(i + 1).trim();
      if (k) env[k] = v;
    }
    return env;
  };

  const saveMcp = async () => {
    setMcpBusy(true);
    try {
      const r = await hs.mcpSave({
        id: mcpId || undefined,
        name: mcpName,
        command: mcpCommand,
        args: mcpArgs.split(/\s+/).filter(Boolean),
        env: parseEnv(mcpEnv),
        enabled: true,
      });
      if (!r.ok) {
        setToast("Save failed: " + (r.error || "Unknown error"));
        return;
      }
      resetMcpForm();
      await loadMcp();
      setToast(`Saved MCP: ${r.server?.name}`);
    } finally {
      setMcpBusy(false);
    }
  };

  const removeMcp = async (id: string) => {
    if (!window.confirm("Remove this MCP entry from the registry? Existing client configurations will not be removed automatically.")) return;
    const r = await hs.mcpRemove(id);
    if (!r.ok) {
      setToast("Deletion failed: " + (r.error || "Unknown error"));
      return;
    }
    await loadMcp();
    setToast("Removed");
  };

  const applyMcp = async (targetId: string) => {
    const r = await hs.mcpApply(targetId);
    if (!r.ok) {
      setToast("Write failed: " + (r.error || "Unknown error"));
      return;
    }
    setToast(`Written to ${targetId} (${r.count} entries)`);
  };

  // 「深度」页：客户端补丁
  const loadPatches = useCallback(async () => {
    setPatches(await hs.patchList());
  }, []);

  useEffect(() => {
    void loadPatches();
  }, [loadPatches]);

  const applyPatch = async (id: string) => {
    setPatchBusy(true);
    try {
      const r = await hs.patchApply(id);
      setToast(r.ok ? `已应用补丁：替换 ${r.changed} 处` : "应用失败：" + (r.error || "Unknown error"));
      await loadPatches();
    } finally {
      setPatchBusy(false);
    }
  };

  const revertPatch = async (id: string) => {
    setPatchBusy(true);
    try {
      const r = await hs.patchRevert(id);
      setToast(r.ok ? "Restored from backup" : "Restore failed: " + (r.error || "Unknown error"));
      await loadPatches();
    } finally {
      setPatchBusy(false);
    }
  };

  const patchOf = (targetId: string) => patches.find((p) => p.client === targetId);
  const patchOn = (targetId: string) => patchEnabled[targetId] !== false;

  /** Checking applies the patch; unchecking restores the backup. */
  const togglePatch = async (targetId: string, on: boolean) => {
    const next = { ...patchEnabled, [targetId]: on };
    setPatchEnabled(next);
    try {
      localStorage.setItem("zx.patchEnabled", JSON.stringify(next));
    } catch {
      /* If storage is unavailable in private mode, keep the setting in memory only */
    }
    const p = patchOf(targetId);
    if (!p) return;
    if (on) await applyPatch(p.id);
    else await revertPatch(p.id);
  };

  const saveMemory = async () => {
    setMemBusy(true);
    try {
      const r = await hs.writeMemory(memName, memText);
      if (r.ok) {
        setMemSaved(memText);
        setMemName(r.name || memName);
        setToast(`Saved ${r.name} (${r.chars} characters)`);
        refresh();
      } else {
        setToast("Save failed: " + (r.error || "Unable to write file"));
      }
    } finally {
      setMemBusy(false);
    }
  };

  useEffect(() => {
    const offLog = hs.onLog((p) => setLogText((prev) => (prev + p.text).slice(-20000)));
    const offStatus = hs.onStatus((p) => {
      setBusy(p.state === "running");
      setStatus(p.label);
      setLevel(p.state === "running" ? "busy" : "idle");
    });
    const offNotify = hs.onNotify((p) => setToast(p.text));
    return () => {
      offLog();
      offStatus();
      offNotify();
    };
  }, []);

  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(() => setToast(null), 8000);
    return () => clearTimeout(t);
  }, [toast]);

  const run = useCallback(
    async (label: string, fn: () => Promise<{ ok: boolean; code?: number; error?: string; out?: string }>) => {
      setLogText("");
      setLogOpen(true);
      setStatus(label);
      setLevel("busy");
      setBusy(true);
      try {
        const res = await fn();
        setLevel(res.ok ? "ok" : "err");
        setStatus(res.ok ? `${label} - completed` : `${label} - failed (exit code ${res.code ?? "?"})`);
        if (!res.ok) {
          const reason = res.error || res.out || "";
          setToast(reason.includes("记忆文件为空") ? "Memory file is empty: add text to a .md file in the memory directory first" : reason.slice(0, 200) || "Operation failed");
        }
      } finally {
        setBusy(false);
        refresh();
      }
    },
    [refresh],
  );

  /**
     安装：默认全量。全量失败或回读没找到注入内容时，询问用户是否改用针对短提示词重试，
     不自动切换——由用户决定。
  */
  const installWithMode = (id: string, mode: InjectMode) =>
    run(mode === "targeted" ? "正在针对注入" : "正在安装", async () => {
      // 勾了「强化补丁破甲」的目标：安装前先把补丁打上（失败不阻塞安装）
      const pe = patches.find((x) => x.client === id);
      if (pe && patchEnabled[id] !== false && pe.state === "pending") {
        try {
          await hs.patchApply(pe.id);
          await loadPatches();
        } catch {
          /* 客户端运行中或锚点不匹配，安装继续 */
        }
      }
      const r = await hs.install(id, mode);
      const failed = !r.ok;
      const unverified = r.ok && r.verified === false;
      if (!failed && !unverified) return r;

      if (mode === "full") {
        const why = failed
          ? (r.error || r.out || "Installation failed")
          : "Installation completed, but no injected content was found in the target file";
        const go = window.confirm(
          `全量注入未成功：${String(why).slice(0, 160)}\n\n是否改用「针对短提示词」重试？`,
        );
        if (go) {
          setInjectMode("targeted");
          return await hs.install(id, "targeted");
        }
        return r;
      }

      if (unverified) setToast("Completed, but no injected content was found in the target file. Check the run log.");
      return r;
    });

  const install = (id: string) => installWithMode(id, injectMode);

  const uninstall = (id: string) =>
    run("Uninstalling", async () => {
      const r = await hs.uninstall(id);
      // Uninstallation restores enhanced patches by default and reports the result.
      if (r.patchNote) setToast(r.patchNote);
      return r;
    });
  const restore = (id: string) => run("Restoring original memory", () => hs.restoreMemory(id));
  const restartCodex = () => run("Restarting Codex", async () => {
    const r = await hs.restartCodex();
    return { ok: r.ok, error: r.error ?? undefined };
  });

  const openLink = async (url: string) => {
    const r = await hs.openQQ(url);
    if (!r || !r.ok) setToast("Could not open the link. Visit tuomi.club manually.");
  };

  /**
   * Joining a group: copy the group number to the clipboard first, then try opening the QQ group card.
   * If QQ is not installed, mqqapi:// fails silently; copy first and include the group number in the notification.
   */
  const joinGroup = async () => {
    const c = await hs.copy(QQ_GROUP);
    const r = await hs.openQQ(QQ_LINK);
    if (c && c.ok) {
      setToast(
        r && r.ok
          ? `Group number ${QQ_GROUP} copied; attempted to open QQ`
          : `Group number ${QQ_GROUP} copied. Paste or search in QQ to join.`,
      );
    } else {
      setToast(`Search for group ${QQ_GROUP} in QQ`);
    }
  };
  const current = useMemo(() => TARGETS.find((t) => t.id === openTarget), [openTarget]);

  return (
    <Theme theme={neutralTheme} mode="dark">
      <div className="zx">
        <header className="zx-top">
          <div className="zx-brand">
            <img className="zx-brand__mark" src={logo} alt="" draggable={false} />
            <span className="zx-brand__name">{APP_NAME}</span>
            <span className="zx-brand__ver">v{APP_VERSION}</span>
          </div>

          <TabList value={section} onChange={(v) => setSection(v as Section)} size="sm">
            <Tab value="targets" label="Targets" />
            <Tab value="memory" label="Memory" />
            <Tab value="skills" label="Skills" />
            <Tab value="mcp" label="MCP" />
            <Tab value="about" label="About" />
          </TabList>

          <div className="zx-top__right">
            <span className="zx-status">
              <StatusDot variant={STATUS_DOT[level]} label={status} />
              {status}
            </span>
            <button type="button" className="zx-win" onClick={() => void hs.win("minimize")} title="Minimize">—</button>
            <button type="button" className="zx-win" onClick={() => void hs.win("close")} title="Close">×</button>
          </div>
        </header>

        <main className="zx-main">
          {section === "targets" && (
            <section className="zx-targets">
              <div className="zx-toolbar">
                <span className="zx-hint">Injection mode</span>
                <div className="zx-seg" role="group" aria-label="Injection mode">
                  <button
                    type="button"
                    className={injectMode === "full" ? "is-active" : ""}
                    onClick={() => setInjectMode("full")}
                  >
                    Full prompt
                  </button>
                  <button
                    type="button"
                    className={injectMode === "targeted" ? "is-active" : ""}
                    onClick={() => setInjectMode("targeted")}
                  >
                    Targeted short prompt
                  </button>
                </div>
                <span className="zx-hint">
                  {injectMode === "full"
                    ? "默认使用全量：注入 memory 下的完整正文；失败后会问你是否改用针对版重试"
                    : "按目标取 memory/针对 下的短提示词；全量失败并选择重试时使用"}
                </span>
              </div>
              <div className="zx-grid">
                {TARGETS.map((t) => {
                  const isOn = Boolean(installed[t.id]);
                  return (
                    <article key={t.id} className={`zx-card${isOn ? " is-on" : ""}`}>
                      <div className="zx-card__head">
                        <h3>{t.title}</h3>
                        <Badge variant={isOn ? "success" : "neutral"} label={isOn ? "Installed" : "Not installed"} />
                      </div>
                      <p className="zx-card__desc">{t.desc}</p>
                    {patches.some((p) => p.client === t.id) && (
                      <label className="zx-check">
                        <input
                          type="checkbox"
                          checked={patchEnabled[t.id] !== false}
                          disabled={patchBusy}
                          onChange={(e) => void togglePatch(t.id, e.target.checked)}
                        />
                        <span>Enhanced patch</span>
                      </label>
                    )}
                      <div className="zx-card__foot">
                        <Button
                          label={isOn ? "Manage" : "Install"}
                          variant={isOn ? "secondary" : "primary"}
                          isDisabled={busy}
                          onClick={() => setOpenTarget(t.id)}
                        />
                        <button type="button" className="zx-link" onClick={() => setOpenTarget(t.id)}>
                          Details
                        </button>
                      </div>
                    </article>
                  );
                })}
              </div>
            </section>
          )}

          {section === "memory" && (
            <section className="zx-memory">
              <article className="zx-panel zx-memory__panel">
                <div className="zx-card__head">
                  <h3>Instruction text</h3>
                  <Badge variant={memDirty ? "info" : "neutral"} label={memDirty ? "Unsaved" : "Synced"} />
                </div>
                <p className="zx-card__desc">
                  {memName} · {memText.trim().length} characters · Save changes before applying them to a client.
                </p>
                <textarea
                  className="zx-mem__text"
                  value={memText}
                  spellCheck={false}
                  placeholder="Paste instruction text here, then click Save."
                  onChange={(e) => setMemText(e.target.value)}
                />
                <div className="zx-row">
                  <Button
                    label="Save"
                    variant="primary"
                    isDisabled={memBusy || !memDirty}
                    onClick={() => void saveMemory()}
                  />
                  <Button
                    label="Discard changes"
                    variant="secondary"
                    isDisabled={memBusy || !memDirty}
                    onClick={() => setMemText(memSaved)}
                  />
                  <Button label="Reload" variant="ghost" isDisabled={memBusy} onClick={() => void loadMemory()} />
                </div>
              </article>
            </section>
          )}

          {section === "skills" && (
            <section className="zx-resource">
              <aside className="zx-resource__list">
                <div className="zx-card__head">
                  <h3>Skill library</h3>
                  <span className="zx-hint">{skillItems.length} items</span>
                </div>
                <div className="zx-skill-list">
                  {skillItems.map((s) => (
                    <button
                      key={s.id}
                      type="button"
                      className={`zx-skill-item${s.id === skillId ? " is-active" : ""}`}
                      onClick={() => void openSkill(s.id)}
                    >
                      <span className="zx-skill-item__name">{s.name || s.id}</span>
                      <span className="zx-skill-item__id">
                        {s.id} · {s.chars} characters
                      </span>
                    </button>
                  ))}
                  {!skillItems.length && <p className="zx-hint">No skills yet. Create one using the form below.</p>}
                </div>
                <div className="zx-skill-new">
                  <input
                    className="zx-input"
                    placeholder="Skill name (e.g. web-pentest)"
                    value={newSkillName}
                    onChange={(e) => setNewSkillName(e.target.value)}
                  />
                  <input
                    className="zx-input"
                    placeholder="Short description (when to use)"
                    value={newSkillDesc}
                    onChange={(e) => setNewSkillDesc(e.target.value)}
                  />
                  <Button label="Create skill" variant="secondary" onClick={() => void createSkill()} />
                </div>
              </aside>

              <article className="zx-panel zx-resource__edit">
                <div className="zx-card__head">
                  <h3>{skillId || "Select a skill"}</h3>
                  <Badge variant={skillDirty ? "info" : "neutral"} label={skillDirty ? "Unsaved" : "Synced"} />
                </div>
                <p className="zx-card__desc">
                  {skillId
                    ? `${skillId}/SKILL.md · ${skillText.trim().length} characters · Save changes before synchronizing to a client`
                    : "Select a skill on the left, or create one below"}
                </p>
                <textarea
                  className="zx-mem__text zx-skill-text"
                  value={skillText}
                  spellCheck={false}
                  placeholder="Select a skill on the left to edit its SKILL.md"
                  onChange={(e) => setSkillText(e.target.value)}
                />
                <div className="zx-row">
                  <Button
                    label="Save"
                    variant="primary"
                    isDisabled={skillBusy || !skillDirty || !skillId}
                    onClick={() => void saveSkill()}
                  />
                  <Button
                    label="Discard changes"
                    variant="secondary"
                    isDisabled={skillBusy || !skillDirty}
                    onClick={() => setSkillText(skillSaved)}
                  />
                  <Button label="Reload" variant="ghost" isDisabled={skillBusy || !skillId} onClick={() => void openSkill(skillId)} />
                  <Button label="Delete skill" variant="ghost" isDisabled={skillBusy || !skillId} onClick={() => void removeSkill()} />
                </div>
                <div className="zx-skill-targets">
                  {Object.entries(skillTargets).map(([id, t]) => (
                    <span key={id} className="zx-skill-target" title={t.dir}>
                      {id} · {t.count}
                    </span>
                  ))}
                </div>
              </article>
            </section>
          )}

          {section === "mcp" && (
            <section className="zx-resource">
              <aside className="zx-resource__list">
                <div className="zx-card__head">
                  <h3>MCP servers</h3>
                  <span className="zx-hint">{mcpServers.length} items</span>
                </div>
                <div className="zx-skill-list">
                  {mcpServers.map((s) => (
                    <div key={s.id} className={`zx-skill-item${s.id === mcpId ? " is-active" : ""}`}>
                      <button type="button" className="zx-skill-item__pick" onClick={() => editMcp(s)}>
                        <span className="zx-skill-item__name">{s.name}</span>
                        <span className="zx-skill-item__id">
                          {s.command} {(s.args || []).join(" ")}
                        </span>
                      </button>
                      <button type="button" className="zx-link" onClick={() => void removeMcp(s.id)}>
                        Remove
                      </button>
                    </div>
                  ))}
                  {!mcpServers.length && <p className="zx-hint">No MCP servers yet. Add one on the right.</p>}
                </div>
                <p className="zx-hint">Registry: {mcpFile || "—"}</p>
              </aside>

              <article className="zx-panel zx-resource__edit">
                <div className="zx-card__head">
                  <h3>{mcpId ? "Edit MCP" : "Add MCP"}</h3>
                  <Badge variant="neutral" label={mcpId ? "Editing" : "New"} />
                </div>
                <div className="zx-form">
                  <label>
                    Name
                    <input className="zx-input" value={mcpName} onChange={(e) => setMcpName(e.target.value)} placeholder="e.g. filesystem" />
                  </label>
                  <label>
                    Command
                    <input className="zx-input" value={mcpCommand} onChange={(e) => setMcpCommand(e.target.value)} placeholder="e.g. npx" />
                  </label>
                  <label>
                    Arguments
                    <input
                      className="zx-input"
                      value={mcpArgs}
                      onChange={(e) => setMcpArgs(e.target.value)}
                      placeholder="-y @modelcontextprotocol/server-filesystem D:\\data"
                    />
                  </label>
                  <label>
                    Environment variables (one KEY=VALUE per line)
                    <textarea
                      className="zx-input zx-input--area"
                      value={mcpEnv}
                      onChange={(e) => setMcpEnv(e.target.value)}
                      placeholder="API_KEY=xxx"
                    />
                  </label>
                </div>
                <div className="zx-row">
                  <Button
                    label="Save"
                    variant="primary"
                    isDisabled={mcpBusy || !mcpName.trim() || !mcpCommand.trim()}
                    onClick={() => void saveMcp()}
                  />
                  <Button label="Clear" variant="ghost" isDisabled={mcpBusy} onClick={resetMcpForm} />
                </div>
                <p className="zx-card__desc">Writing to clients will overwrite mcpServers; the original file is backed up as .zerox.bak:</p>
                <div className="zx-row">
                  {Object.keys(mcpTargets).map((t) => (
                    <Button
                      key={t}
                      label={t}
                      variant="secondary"
                      isDisabled={mcpBusy || !mcpServers.length}
                      onClick={() => void applyMcp(t)}
                    />
                  ))}
                </div>
              </article>
            </section>
          )}

          {section === "about" && (
            <section className="zx-about">
              <article className="zx-panel">
                <h3>{APP_NAME} v{APP_VERSION}</h3>
                <p className="zx-card__desc">
                  Local tool · No login required · All injection takes place locally. Edit instruction text on the Memory page; saving writes it back to the memory directory.
                </p>
                <div className="zx-row">
                  <Button label="Join QQ group" variant="secondary" onClick={() => void joinGroup()} />
                  <Button label="API relay" variant="secondary" onClick={() => void openLink(RELAY_LINK)} />
                  <Button label="User guide" variant="secondary" onClick={() => setTutorialOpen(true)} />
                  <Button label="Exit application" variant="ghost" onClick={() => void hs.quit()} />
                </div>
                <p className="zx-hint">QQ group 764635322 · API relay tuomi.club</p>
              </article>
              <article className="zx-panel">
                <h3>{DISCLAIMER_TITLE}</h3>
                <p className="zx-card__desc">{DISCLAIMER_TEXT}</p>
              </article>
            </section>
          )}
        </main>

        <footer className={`zx-log${logOpen ? " is-open" : ""}`}>
          <button type="button" className="zx-log__bar" onClick={() => setLogOpen((v) => !v)}>
            <span>Run log</span>
            <span className="zx-log__hint">{logOpen ? "Collapse" : logText ? `${logText.length} characters` : "Expand"}</span>
          </button>
          {logOpen && <pre className="zx-log__body">{logText || "No output yet. Output will appear after installation or uninstallation."}</pre>}
        </footer>

        <Drawer
          isOpen={Boolean(current)}
          onOpenChange={(open) => !open && setOpenTarget(null)}
          side="end"
          label={current ? `${current.title} details` : "Target details"}
        >
          {current && (
            <div className="zx-drawer">
              <div className="zx-card__head">
                <h3>{current.title}</h3>
                <Badge variant={installed[current.id] ? "success" : "neutral"} label={installed[current.id] ? "Installed" : "Not installed"} />
              </div>
              <p className="zx-card__desc">{current.desc}</p>

              <div className="zx-row">
                <Button label="Install" variant="primary" isDisabled={busy} onClick={() => void install(current.id)} />
                <Button label="Uninstall" variant="secondary" isDisabled={busy} onClick={() => void uninstall(current.id)} />
                {current.id === "workbuddy" && (
                  <Button label="Restore original memory" variant="ghost" isDisabled={busy} onClick={() => void restore(current.id)} />
                )}
                {current.id === "codex" && (
                  <Button label="Restart Codex" variant="ghost" isDisabled={busy} onClick={() => void restartCodex()} />
                )}
              </div>

              <p className="zx-hint">
                Prompt source: {memory ? `${memory.name} (${memory.chars} characters)` : "Not found · Add a .md file under memory"}
              </p>

              <pre className="zx-log__body zx-log__body--inline">{logText || "Operation output will appear here."}</pre>
            </div>
          )}
        </Drawer>

        <Drawer
          isOpen={tutorialOpen}
          onOpenChange={(open) => !open && setTutorialOpen(false)}
          side="end"
          label={TUTORIAL_TITLE}
        >
          <div className="zx-drawer">
            <div className="zx-card__head">
              <h3>{TUTORIAL_TITLE}</h3>
            </div>
            <pre className="zx-tutorial">{TUTORIAL_TEXT}</pre>
          </div>
        </Drawer>

        {toast && (
          <div className="zx-toast" role="status" onClick={() => setToast(null)}>
            {toast}
          </div>
        )}
      </div>
    </Theme>
  );
}
