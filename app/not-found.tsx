import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";

export default function NotFound() {
  return (
    <div className="flex flex-col items-start gap-4">
      <h1 className="text-3xl font-semibold tracking-tight">页面不存在</h1>
      <p className="text-muted-foreground">这个地址没有对应的维护记录。</p>
      <Link href="/" className={buttonVariants()}>
        回到总览
      </Link>
    </div>
  );
}
