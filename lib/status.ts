export type StageState = "done" | "current" | "blocked" | "pending";

export type Stage = {
  id: string;
  title: string;
  state: StageState;
  summary: string;
  handoff: string;
};

export const checkedAt = "2026-12-26 17:16 北京时间";

export const account = {
  login: "fa233333",
  profileUrl: "https://github.com/fa233333",
  repoUrl: "https://github.com/fa233333/stagebook",
  profilePublic: true,
  createdAt: "2026-12-26 16:55 北京时间",
  publicRepos: 1,
};

export const stages: Stage[] = [
  {
    id: "0",
    title: "账号基线",
    state: "done",
    summary: "已确认维护账号为 fa233333，公开主页可访问。",
    handoff: "docs/handoff/STAGE-0-account.md",
  },
  {
    id: "1",
    title: "建立维护仓库",
    state: "done",
    summary: "公开仓库 https://github.com/fa233333/stagebook 已创建，默认分支为 main。",
    handoff: "docs/handoff/STAGE-1-repository.md",
  },
  {
    id: "2",
    title: "持续维护记录",
    state: "current",
    summary: "首次 CI 已成功。后续维护继续追加到阶段 2 文档。",
    handoff: "docs/handoff/STAGE-2-maintenance.md",
  },
  {
    id: "3",
    title: "资格核对",
    state: "blocked",
    summary: "公开仓库已存在，但还没有外部使用记录。现在不能提交申请。",
    handoff: "docs/handoff/STAGE-3-eligibility.md",
  },
];

export const eligibility = {
  readyToApply: false,
  reasons: [
    "公开个人资料已可访问。",
    "公开仓库 https://github.com/fa233333/stagebook 已可访问。",
    "项目今天才开始，没有可复核的外部使用量。",
    "入选由 OpenAI 决定，提交申请不等于获得资格。",
  ],
};
