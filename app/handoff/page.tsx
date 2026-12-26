import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { stages } from "@/lib/status";

export default function HandoffPage() {
  return (
    <div className="flex flex-col gap-4">
      <h1 className="text-3xl font-semibold tracking-tight">交接</h1>
      <p className="max-w-2xl text-muted-foreground">
        先读 docs/handoff/HANDOFF.md，再读当前阶段文档。没有写进交接文档的对外动作，默认不做。
      </p>
      <Card>
        <CardHeader>
          <CardTitle>接手顺序</CardTitle>
        </CardHeader>
        <CardContent>
          <ol className="list-decimal space-y-2 pl-5">
            <li>确认维护账号仍是 fa233333，且主页保持公开。</li>
            <li>确认公开仓库是否已经创建。</li>
            <li>只继续当前阶段，不把未完成事项写成已完成。</li>
            <li>资格未满足前，不提交 Codex for Open Source 申请。</li>
          </ol>
        </CardContent>
      </Card>
      <Card>
        <CardHeader>
          <CardTitle>阶段文档</CardTitle>
        </CardHeader>
        <CardContent>
          <ul className="space-y-2">
            {stages.map((stage) => (
              <li key={stage.id}>
                阶段 {stage.id}：{stage.handoff}
              </li>
            ))}
          </ul>
        </CardContent>
      </Card>
    </div>
  );
}
