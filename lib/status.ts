export type StageState = "done" | "current" | "blocked" | "pending";

export type Stage = {
  id: string;
  title: string;
  state: StageState;
  summary: string;
  handoff: string;
};

export const checkedAt = "2026-12-26 17:05 北京时间";

export const account = {
  login: "fa233333",
  profileUrl: "https://github.com/fa233333",
  profilePublic: true,
  createdAt: "2026-12-26 16:55 北京时间",
  publicRepos: 0,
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
    state: "current",
    summary: "Stagebook 已在本地完成首个可维护版本。公开 GitHub 仓库尚未创建。",
    handoff: "docs/handoff/STAGE-1-repository.md",
  },
  {
    id: "2",
    title: "持续维护记录",
    state: "pending",
    summary: "仓库公开后，再记录发布、检查和问题处理。",
    handoff: "docs/handoff/STAGE-2-maintenance.md",
  },
  {
    id: "3",
    title: "资格核对",
    state: "blocked",
    summary: "尚无公开仓库，也没有外部使用记录。现在不能提交申请。",
    handoff: "docs/handoff/STAGE-3-eligibility.md",
  },
];

export const eligibility = {
  readyToApply: false,
  reasons: [
    "公开个人资料已可访问。",
    "账号下还没有公开仓库。",
    "项目今天才开始，没有可复核的外部使用量。",
    "入选由 OpenAI 决定，提交申请不等于获得资格。",
  ],
};
