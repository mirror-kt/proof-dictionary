import { gitHubOwner, githubDefaultBranch, githubRepo } from "@/const/github";
import { mount } from "@/mount";

mount(
  <iframe
    title="Proofdict Editor"
    src={`https://proofdict.github.io/editor/?owner=${gitHubOwner}&repo=${githubRepo}&branch=${githubDefaultBranch}`}
    className="w-screen h-screen external-iframe"
  />,
);
