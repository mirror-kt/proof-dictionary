import { Icon } from "@iconify/react";
import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";

export type CopyLinkButtonProps = {
  id: string;
  name: string;
};

export function CopyLinkButton({ id, name }: CopyLinkButtonProps) {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!copied) return;
    const timer = setTimeout(() => setCopied(false), 2000);
    return () => clearTimeout(timer);
  }, [copied]);

  const copy = async () => {
    const url = new URL(location.pathname, location.origin);
    url.hash = id;
    try {
      await navigator.clipboard.writeText(url.href);
      setCopied(true);
    } catch {
      // コピーできない環境では、アドレスバーからリンクを取得できるようにする
      location.hash = id;
    }
  };

  return (
    <Button
      variant="ghost"
      size="icon-sm"
      onClick={copy}
      aria-label={
        copied ? "リンクをコピーしました" : `${name}へのリンクをコピー`
      }
      title={copied ? "コピーしました" : "リンクをコピー"}
    >
      <Icon
        icon={copied ? "ic:baseline-check" : "ic:baseline-link"}
        className="size-5"
      />
    </Button>
  );
}
