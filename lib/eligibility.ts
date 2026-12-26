export type EligibilityInput = {
  profilePublic: boolean;
  publicRepoUrl: string | null;
  ownerLogin: string | null;
  externalUsageEvidence: boolean;
};

export function assessEligibility(input: EligibilityInput) {
  const blockers: string[] = [];

  if (!input.profilePublic) {
    blockers.push("个人资料尚未公开。");
  }
  if (!input.publicRepoUrl) {
    blockers.push("还没有公开仓库。");
  }
  if (input.ownerLogin !== "fa233333") {
    blockers.push("维护账号不是 fa233333。");
  }
  if (!input.externalUsageEvidence) {
    blockers.push("没有可复核的外部使用记录。");
  }

  return {
    readyToApply: blockers.length === 0,
    blockers,
  };
}
