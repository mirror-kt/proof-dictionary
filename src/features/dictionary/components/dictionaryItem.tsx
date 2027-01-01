import { Icon } from "@iconify/react";
import Linkify from "linkify-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { gitHubOwner, githubDefaultBranch, githubRepo } from "@/const/github";
import { displayName } from "../utils/displayName";
import type { Dictionary } from "../utils/loadDictionaries";
import { CopyLinkButton } from "./copyLinkButton";

export type DictionaryItemProps = {
  dictionary: Dictionary;
};

function Code({ children }: { children: string }) {
  return (
    <code className="rounded bg-muted px-1.5 py-0.5 font-mono text-sm wrap-anywhere">
      {children}
    </code>
  );
}

function Arrow() {
  return (
    <Icon
      icon="ic:baseline-arrow-forward"
      className="size-4 shrink-0 text-muted-foreground"
      aria-label="から"
    />
  );
}

export function DictionaryItem({ dictionary }: DictionaryItemProps) {
  const { description, expected, patterns, allows, specs, tags } = dictionary;
  const name = displayName(dictionary);

  return (
    <article className="space-y-3 border-b py-6 first:pt-0 last:border-b-0">
      <div className="flex items-start justify-between gap-2">
        <div className="flex min-w-0 flex-wrap items-center gap-x-3 gap-y-1">
          <h2
            className="scroll-mt-28 text-xl font-semibold wrap-anywhere"
            id={dictionary.id}
          >
            {name}
          </h2>
          {tags?.map((tag) => (
            <Badge variant="secondary" key={tag}>
              {tag}
            </Badge>
          ))}
        </div>
        <div className="flex shrink-0 text-muted-foreground">
          <CopyLinkButton id={dictionary.id} name={name} />
          <Button variant="ghost" size="icon-sm" asChild>
            <a
              href={`https://github.com/search?q=repo%3A${gitHubOwner}%2F${githubRepo}+${dictionary.id}&type=code`}
              target="_blank"
              rel="noopener"
              aria-label={`${name}をGitHubで検索`}
              title="GitHubで検索"
            >
              <Icon icon="ic:baseline-search" className="size-5" />
            </a>
          </Button>
          <Button variant="ghost" size="icon-sm" asChild>
            <a
              href={`https://proofdict.github.io/editor/?owner=${gitHubOwner}&repo=${githubRepo}&branch=${githubDefaultBranch}&dictionaryContent=${encodeURI(JSON.stringify(dictionary))}`}
              target="_blank"
              rel="noopener"
              aria-label={`${name}を編集`}
              title="編集"
            >
              <Icon icon="ic:baseline-edit" className="size-5" />
            </a>
          </Button>
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
        <ul className="flex min-w-0 flex-wrap gap-2">
          {patterns.map((pattern) => (
            <li key={pattern}>
              <Code>{pattern}</Code>
            </li>
          ))}
        </ul>
        <Arrow />
        <strong className="font-semibold wrap-anywhere">{expected}</strong>
      </div>

      {description.trim() && (
        <p className="text-sm wrap-anywhere whitespace-pre-line">
          <Linkify
            options={{
              target: "_blank",
              rel: "noopener",
              className:
                "text-blue-700 underline underline-offset-2 dark:text-blue-400",
            }}
          >
            {description.trim()}
          </Linkify>
        </p>
      )}

      {!!allows?.length && (
        <div className="flex flex-wrap items-center gap-2 text-sm">
          <h3 className="text-muted-foreground">許可</h3>
          {allows.map((allow) => (
            <Code key={allow}>{allow}</Code>
          ))}
        </div>
      )}

      {!!specs?.length && (
        <details className="text-sm">
          <summary className="w-fit cursor-pointer text-muted-foreground hover:text-foreground">
            例（{specs.length}件）
          </summary>
          <ul className="mt-2 space-y-2 border-l-2 pl-3">
            {specs.map((spec) => (
              <li
                key={spec.from}
                className="flex flex-wrap items-center gap-x-2 wrap-anywhere"
              >
                <span>{spec.from}</span>
                {spec.from === spec.to ? (
                  <span className="text-muted-foreground">（変更なし）</span>
                ) : (
                  <>
                    <Arrow />
                    <span>{spec.to}</span>
                  </>
                )}
              </li>
            ))}
          </ul>
        </details>
      )}
    </article>
  );
}
