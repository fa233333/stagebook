import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { eligibility } from "@/lib/status";

export default function EligibilityPage() {
  return (
    <div className="flex flex-col gap-4">
      <h1 className="text-3xl font-semibold tracking-tight">资格核对</h1>
      <p className="max-w-2xl text-muted-foreground">
        目标是 Codex for Open Source。入选后可能获得 6 个月 ChatGPT Pro。是否入选由 OpenAI 决定。
      </p>
      <Card>
        <CardHeader>
          <CardTitle>{eligibility.readyToApply ? "可以提交" : "现在不能提交"}</CardTitle>
        </CardHeader>
        <CardContent>
          <ul className="list-disc space-y-2 pl-5">
            {eligibility.reasons.map((reason) => (
              <li key={reason}>{reason}</li>
            ))}
          </ul>
        </CardContent>
      </Card>
    </div>
  );
}
