import { gitHubOwner, githubDefaultBranch, githubRepo } from "@/const/github";
import { mount } from "@/mount";

mount(
  <iframe
    title="Proofdict Editor"
    src={`https://proofdict.github.io/editor/?owner=${gitHubOwner}&repo=${githubRepo}&branch=${githubDefaultBranch}`}
    className="block h-[calc(100dvh-4rem-1px)] w-full external-iframe"
  />,
);
