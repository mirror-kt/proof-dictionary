import { Icon } from "@iconify/react";
import { ColorThemeToggle } from "@/components/theme/mode-toggle";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { gitHubOwner, githubRepo } from "@/const/github";

const linkClass = "underline-offset-4 hover:underline";

function NavLinks() {
  return (
    <>
      <a href="/" className={linkClass}>
        辞書
      </a>
      <a href="/editor" className={linkClass}>
        エディター
      </a>
      <a
        href={`https://github.com/${gitHubOwner}/${githubRepo}`}
        target="_blank"
        rel="noopener"
        className={linkClass}
      >
        <Icon mode="style" icon="octicon:mark-github-16" inline /> GitHub
      </a>
    </>
  );
}

export function Header() {
  return (
    <header className="border-b">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 md:px-8">
        <h1 className="text-xl font-semibold md:text-2xl">
          <a href="/">proof-dictionary</a>
        </h1>

        <div className="flex items-center gap-2">
          <nav className="mr-2 hidden items-center gap-6 md:flex">
            <NavLinks />
          </nav>
          <ColorThemeToggle />
          <Sheet>
            <SheetTrigger asChild>
              <Button
                variant="ghost"
                size="icon"
                className="md:hidden"
                aria-label="メニューを開く"
              >
                <Icon icon="ic:baseline-menu" className="size-5" />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" aria-describedby={undefined}>
              <SheetHeader>
                <SheetTitle>proof-dictionary</SheetTitle>
              </SheetHeader>
              <nav className="mx-4 flex flex-col gap-4">
                <NavLinks />
              </nav>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
