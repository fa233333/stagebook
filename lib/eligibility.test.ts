import assert from "node:assert/strict";
import test from "node:test";
import { assessEligibility } from "./eligibility.ts";

test("a new account without a public repository is not ready to apply", () => {
  const result = assessEligibility({
    profilePublic: true,
    publicRepoUrl: null,
    ownerLogin: "fa233333",
    externalUsageEvidence: false,
  });

  assert.equal(result.readyToApply, false);
  assert.deepEqual(result.blockers, [
    "还没有公开仓库。",
    "没有可复核的外部使用记录。",
  ]);
});

test("application stays blocked until usage evidence exists", () => {
  const result = assessEligibility({
    profilePublic: true,
    publicRepoUrl: "https://github.com/fa233333/stagebook",
    ownerLogin: "fa233333",
    externalUsageEvidence: false,
  });

  assert.equal(result.readyToApply, false);
  assert.deepEqual(result.blockers, ["没有可复核的外部使用记录。"]);
});
