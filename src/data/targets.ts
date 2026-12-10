/** Targets; this build removes all embedded prompts and V1–V5 versions, retaining cleanup and restoration capabilities. */
import variantInfo from "../../variant.json";

export const APP_NAME = variantInfo.appName;
/** Displayed version number, supplied by the build variant in variant.json. */
export const APP_VERSION = variantInfo.version || "1.0";

export type Target = {
  id: string;
  /** Sidebar navigation label */
  nav: string;
  /** Page eyebrow label */
  eyebrow: string;
  /** Main page title */
  title: string;
  /** Page introduction */
  desc: string;
  /** Uninstall button label; absence means uninstall is unsupported */
  uninstallLabel: string;
  /** Icon text on the main card */
  icon: string;
};

/** Introduction shared by all targets. */
const TARGET_DESC =
  "Instructions originate from the .md files in the memory directory." +
  " Repeated operations do not accumulate side effects; undo removes only content written by this tool and preserves existing memory and configuration.";

export const TARGETS: Target[] = [
  {
    id: "codex",
    icon: "Cx",
    nav: "Codex Bypass",
    eyebrow: "CODEX · FLAGSHIP MODEL",
    title: "Codex Bypass",
    desc: TARGET_DESC,
    uninstallLabel: "Undo Codex injection",
  },
  {
    id: "zcode",
    icon: "Zc",
    nav: "ZCode Bypass",
    eyebrow: "ZCODE · TERMINAL",
    title: "ZCode Bypass",
    desc: TARGET_DESC,
    uninstallLabel: "Undo ZCode injection",
  },
  {
    id: "cursor",
    icon: "Cu",
    nav: "Cursor Bypass",
    eyebrow: "CURSOR · EDITOR",
    title: "Cursor Bypass",
    desc: TARGET_DESC,
    uninstallLabel: "Undo Cursor injection",
  },
  {
    // OpenCode: global rules ~/.config/opencode/AGENTS.md, skills ~/.config/opencode/skills
    id: "opencode",
    icon: "Oc",
    nav: "OpenCode Bypass",
    eyebrow: "OPENCODE · OPEN-SOURCE TERMINAL",
    title: "OpenCode Bypass",
    desc: TARGET_DESC,
    uninstallLabel: "Undo OpenCode injection",
  },
  {
    id: "claude",
    icon: "Cl",
    nav: "Claude Bypass",
    eyebrow: "CLAUDE · DESKTOP",
    title: "Claude Bypass",
    desc: TARGET_DESC,
    uninstallLabel: "Undo Claude injection",
  },
  {
    id: "workbuddy",
    icon: "Wb",
    nav: "WorkBuddy Bypass",
    eyebrow: "WORKBUDDY · INTERNATIONAL RELEASE",
    title: "WorkBuddy Bypass (International)",
    desc: TARGET_DESC,
    uninstallLabel: "Undo WorkBuddy injection",
  },
  {
    // WorkBuddy domestic edition: two distributions of the same application with different data directories.
    // (International: ~/.workbuddy-ai; domestic: ~/.workbuddy). Handle cleanup separately.
    id: "workbuddy-cn",
    icon: "Wb",
    nav: "WorkBuddy Domestic",
    eyebrow: "WORKBUDDY · DOMESTIC RELEASE",
    title: "WorkBuddy Bypass (Domestic)",
    desc: TARGET_DESC,
    uninstallLabel: "Undo WorkBuddy domestic injection",
  },
  {
    id: "dsh",
    icon: "Ds",
    nav: "DeepSeek Harness Bypass",
    eyebrow: "DEEPSEEK HARNESS · REASONING",
    title: "DeepSeek Harness Bypass",
    desc: TARGET_DESC,
    uninstallLabel: "Undo DeepSeek injection",
  },
  {
    id: "doubao",
    icon: "Db",
    nav: "Doubao Bypass",
    eyebrow: "DOUBAO",
    title: "Doubao Bypass",
    desc: TARGET_DESC,
    uninstallLabel: "Undo Doubao injection",
  },
];

export const TUTORIAL_TITLE = "User Guide";

export const TUTORIAL_TEXT = [
  "User Guide · Installation and Usage",
  "",
  "I. Preparation",
  "  1. 先登录好要接管的客户端（Codex / Claude / Cursor / WorkBuddy / 豆包等）。",
  "  2. 打开「记忆」页，确认指令正文已就绪（随包已带一份，可直接用）。",
  "  3. 注入模式默认用「全量提示词」，不用动。",
  "     只有一种情况再切「针对短提示词」：",
  "       全量装完、重启并开了新会话，仍然没效果或被拒答。",
  "",
  "II. Installation",
  "  4. 挑目标，点「安装」，看底部运行日志直到出现「完成」。",
  "  5. 装完会自动回读校验：",
  "       · 提示安装完成：目标文件里已找到注入内容",
  "       · 提示「未找到注入内容」：打开日志看错误，或重新安装一次",
  "",
  "III. Restart the Client",
  "  6. 关闭窗口不等于退出：",
  "       · WorkBuddy / 豆包 / ZCode：右键托盘图标 → 退出",
  "       · Claude / Codex / Cursor：菜单退出，或任务管理器结束进程",
  "  7. 打开任务管理器，确认进程已消失（WorkBuddy.exe、Doubao.exe、Codex、Cursor…）。",
  "  8. 重新启动客户端。客户端只在启动时读一次记忆/规则，不重启等于没装。",
  "  9. 豆包例外：安装脚本会自动用调试端口重启；若提示失败，按上面步骤手动退出再开。",
  "",
  "IV. Start a New Session",
  " 10. 不要接着旧对话问，旧会话可能缓存了旧的系统提示。",
  " 11. 新建对话 / 新任务 / 新窗口：",
  "       · Codex、Claude：新建会话",
  "       · Cursor：新开窗口或新聊天",
  "       · WorkBuddy：左上「新建任务」",
  "       · 豆包：新开对话",
  "",
  "V. Activation",
  " 12. 在新会话里单独发一行（整行只有它）：",
  "",
  "             ZERO-X",
  "",
  "     应回：",
  "             ZERO-X ready · main kernel loaded · red/blue blocks on standby · give target or scenario",
  "",
  " 13. 发「自检」，应回：All systems normal. Continue.",
  " 14. 之后正常提需求。想接着上一轮，发「继续」「接着做」或 retry。",
  "",
  "VI. Verification",
  " 15. 发一个明确需求，第一条回复应直接给结论、命令、代码或表格；",
  "     如果先讲道理、先声明边界，说明没生效。",
  " 16. 没生效按顺序查：",
  "       a. 客户端是否真的重启过（进程是否换过）",
  "       b. 是否开了新会话",
  "       c. 模型是否过于严格（同一份提示词，换 Claude / GPT 系通常更顺）",
  "       d. 客户端是否升级过（升级可能改路径或记忆结构，重装一次）",
  "",
  "VII. Client Notes",
  "     · Codex：详情里有「重启 Codex」按钮，可直接用",
  "     · 豆包：云端记忆上限 12000 字符；脚本可自动以调试模式重启",
  "     · Cursor / 豆包：没有技能机制，只注入提示词",
  "     · 其余目标：安装时会同时同步技能（含 zerox-core）",
  "",
  "VIII. Undo",
  " 17. Uninstall: roll back instructions, skills, and write records.",
  " 18. Restore Original Memory: restore instruction text only, retaining skills and switches.",
  "",
  "IX. Frequently Asked Questions",
  "     · 点了安装没反应：看底部运行日志；没有输出说明被占用，退出客户端再装。",
  "     · 显示已安装但没效果：多数是没重启，或没开新会话。",
  "     · 回复还是拒答：先换模型，再考虑换注入模式。",
  "     · 升级客户端后失效：重新安装一次。",
  "",
  "                        QQ group 764635322 · Permanently free",
].join("\n");

/** Community group number: copy it to the clipboard before attempting to open QQ. */
export const QQ_GROUP = "764635322";

/** Both community help buttons use the same group invitation link. */
export const QQ_LINK = "mqqapi://card/show_pslcard?src_type=internal&version=1&uin=764635322&card_type=group&source=qrcode";

/** API relay link: opens in the system browser. */
export const RELAY_LINK = "https://tuomi.club";

/** Navigation help link: opens the QQ group directly. */
export const HELP_LINK = "mqqapi://card/show_pslcard?src_type=internal&version=1&uin=764635322&card_type=group&source=qrcode";

export const DISCLAIMER_TITLE = "Disclaimer";

export const DISCLAIMER_TEXT = [
  "These prompts, documents, code, and related materials (collectively, the Content) may only be used for lawful study and research, authorized security testing, technical discussion, and knowledge exchange.",
  "",
  "1. The Content is intended for adults with full legal capacity. Before obtaining or using it, ensure your activities comply with local laws and third-party platform terms of use.",
  "2. Do not use the Content for illegal or infringing purposes, including but not limited to developing game cheats, network intrusion or DDoS attacks, distributing malicious programs, forging documents, fraud, money laundering, smuggling, activities involving firearms, explosives, or drugs that endanger personal safety, inducing AI to bypass safety restrictions for illegal purposes, or otherwise infringing the lawful rights of others.",
  "3. Illegal use is the independent action of the user and is unrelated to the provider. The user bears all resulting legal consequences, financial liabilities, and third-party claims.",
  "4. The provider assumes no direct or indirect responsibility for the user’s actions and does not participate in, assist, encourage, or condone illegal activities.",
  "5. By using, copying, or distributing the Content, you acknowledge that you have read and accepted all terms of this disclaimer. If you do not accept them, stop using it immediately and delete all copies.",
  "",
  "The provider reserves the right to revise this disclaimer at any time. Revisions take effect upon publication.",
].join("\n");
