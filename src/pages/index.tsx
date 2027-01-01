import dictionaries from "virtual:dictionaries";
import { useEffect } from "react";
import Toc from "@/components/toc/toc";
import { DictionaryItem } from "@/features/dictionary/components/dictionaryItem";
import { mount } from "@/mount";

function Home() {
  useEffect(() => {
    // 一覧はJSで描画されるため、ブラウザ標準のハッシュ移動が効かない
    document.getElementById(location.hash.slice(1))?.scrollIntoView();
  }, []);

  return (
    <div className="max-w-full m-10 flex justify-center">
      <div className="dict max-w-full">
        {dictionaries.map((d) => (
          <DictionaryItem dictionary={d} key={d.id} />
        ))}
      </div>
      <div className="hidden lg:inline-block">
        <Toc />
      </div>
    </div>
  );
}

mount(<Home />);
