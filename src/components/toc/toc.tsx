import { useEffect, useRef } from "react";
import tocbot from "tocbot";

/** 見出しは初期化時に読み取るため、一覧が変わるときは key を変えて作り直すこと */
function Toc() {
  const wrapperRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Tocbotの初期化
    tocbot.init({
      tocSelector: ".toc", // 目次の表示部分のクラス
      contentSelector: ".dict", // 目次を生成する対象のクラス
      headingSelector: "h2", // 目次に表示する見出しのタグ
      // 上部に固定した検索欄に見出しが隠れないようにする
      scrollSmoothOffset: -112,
      headingsOffset: 116,
      // 現在地が目次の表示範囲に入るように追従させる
      // @ts-expect-error 実際は要素を受け取るが、tocbotの型定義はnullのみになっている
      tocScrollingWrapper: wrapperRef.current,
      tocScrollOffset: 120,
    });

    // コンポーネントがアンマウントされたときにTocbotを破棄
    return () => tocbot.destroy();
  }, []);

  return (
    <div
      ref={wrapperRef}
      className="sticky top-28 max-h-[calc(100dvh-8rem)] overflow-y-auto"
    >
      <nav className="toc text-sm" aria-label="目次" />
    </div>
  );
}

export default Toc;
