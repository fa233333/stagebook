import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { account, checkedAt, eligibility, stages } from "@/lib/status";

export default function HomePage() {
  const current = stages.find((stage) => stage.state === "current");

  return (
    <div className="flex flex-col gap-6">
      <section className="flex flex-col gap-3">
        <Badge variant="secondary">维护账号 {account.login}</Badge>
        <h1 className="text-3xl font-semibold tracking-tight">维护阶段台账</h1>
        <p className="max-w-2xl text-muted-foreground">
          Stagebook 记录开源维护的阶段、证据和交接说明。当前核对时间是 {checkedAt}。
        </p>
      </section>

      <div className="grid gap-4 md:grid-cols-3">
        <Card>
          <CardHeader>
            <CardTitle>公开主页</CardTitle>
            <CardDescription>未登录可打开</CardDescription>
          </CardHeader>
          <CardContent>
            <a className="underline" href={account.profileUrl}>
              {account.profileUrl}
            </a>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>公开仓库</CardTitle>
            <CardDescription>当前数量 {account.publicRepos}</CardDescription>
          </CardHeader>
          <CardContent>
            <a className="underline" href={account.repoUrl}>
              {account.repoUrl}
            </a>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>申请状态</CardTitle>
            <CardDescription>Codex for Open Source</CardDescription>
          </CardHeader>
          <CardContent>{eligibility.readyToApply ? "可以提交" : "暂不提交"}</CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>当前阶段</CardTitle>
          <CardDescription>{current?.title}</CardDescription>
        </CardHeader>
        <CardContent className="flex flex-col gap-4">
          <p>{current?.summary}</p>
          <div className="flex flex-wrap gap-3">
            <Link href="/stages" className={buttonVariants()}>
              查看全部阶段
            </Link>
            <Link href="/handoff" className={buttonVariants({ variant: "outline" })}>
              阅读交接说明
            </Link>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
