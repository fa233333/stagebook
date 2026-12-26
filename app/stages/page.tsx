import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { stages, type StageState } from "@/lib/status";

const labels: Record<StageState, string> = {
  done: "已完成",
  current: "进行中",
  blocked: "受阻",
  pending: "未开始",
};

export default function StagesPage() {
  return (
    <div className="flex flex-col gap-4">
      <h1 className="text-3xl font-semibold tracking-tight">阶段</h1>
      <p className="text-muted-foreground">每个阶段都有单独的交接文档，接手时从当前阶段读起。</p>
      {stages.map((stage) => (
        <Card key={stage.id}>
          <CardHeader>
            <div className="flex items-center justify-between gap-3">
              <CardTitle>
                阶段 {stage.id} · {stage.title}
              </CardTitle>
              <Badge variant="outline">{labels[stage.state]}</Badge>
            </div>
            <CardDescription>{stage.handoff}</CardDescription>
          </CardHeader>
          <CardContent>{stage.summary}</CardContent>
        </Card>
      ))}
    </div>
  );
}
