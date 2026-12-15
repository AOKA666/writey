import { Link } from "react-router-dom";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { Seo } from "@/components/Seo";
import { HINDI_FAQ } from "@/content/faq";
import { hindiPageJsonLd } from "@/lib/schema";
import { LANDING_PAGES } from "../../shared/landing-pages.ts";

export function HindiPage() {
  return (
    <>
      <Seo path="/hindi" jsonLd={hindiPageJsonLd()} />
      <Header />
      <main id="main" className="page-wrap">
        <div className="hero-block">
          <h1 className="display-md">Hindi Text to Handwriting Converter</h1>
          <p className="lede">
            Type or paste Hindi text in Devanagari, turn it into a handwriting-style page, and export it as a PDF or
            image. This page explains how hindi handwriting works in Niblume; the same editor also handles English.
          </p>
          <div className="btn-row" style={{ marginTop: "1rem" }}>
            <Link className="btn btn-primary" to="/#editor?lang=hi">
              Open the editor in Hindi
            </Link>
          </div>
        </div>

        <section className="section copy-card-section">
          <div className="copy-stack-block">
            <h2>印地语手写转换（工具优先，可直接用）</h2>
            <p className="prose-muted">
              直接回答：印地语手写转换不需要安装任何软件。下面的按钮会把你带进站点自己的{" "}
              <Link to="/">text to handwriting converter</Link>
              编辑器，并自动切换到 Hindi（Devanagari）输入。粘贴或输入印地语文字，选一种天城文手写风格、纸张和墨色，看实时预览，确认后即可导出。这个
              hindi handwriting converter 与英文转换器是同一个工具，切换语言不会丢失已输入的文字，所以同一页也可以混排英文和印地文。
            </p>
            <div className="btn-row">
              <Link className="btn btn-primary" to="/#editor?lang=hi">
                转换印地语手写：打开编辑器
              </Link>
            </div>
            <p className="prose-muted">
              这类工具在搜索里有很多叫法：hindi handwriting、hindi text to handwriting、hindi handwriting
              converter。它们指的都是同一件事——把你输入的天城文文字排成一页像手写的、可以打印的 A4
              文档。无论从哪个词进来，上面的按钮都是最短的路径。
            </p>
          </div>
        </section>

        <section className="section copy-card-section">
          <div className="copy-stack-block">
            <h2>天城文字体与墨色选择</h2>
            <p className="prose-muted">
              天城文有 matras 和连写字，必须由专门的字形来排版，所以印地语文字只从覆盖 Devanagari
              的字体里选择：kalam（Kavya Devanagari）、dekko（Patra Devanagari）、tillana（Baithak
              Cursive，同时覆盖拉丁字母）和 amita（Mela
              Script）。只有拉丁字母的手写风格无法正确渲染 Devanagari，因此不会被用在印地语页面上。墨色提供
              blue、black、navy 三种预设，切换后预览即时更新。所有字体均为授权字体（SIL OFL
              1.1），完整目录见 <Link to="/handwriting-styles">handwriting styles</Link> 页。
            </p>
          </div>
        </section>

        <section className="section copy-card-section">
          <div className="copy-stack-block">
            <h2>横线与方格作业纸样式</h2>
            <p className="prose-muted">
              纸张固定为 A4（210 × 297 mm），提供横线（lined）、空白（blank）和方格（grid）三种作业纸样式。横线纸适合印地语作业、听写和笔记练习；方格纸适合清单、学习计划和图表式笔记；空白纸适合短句、留言和要张贴的内容。换纸张只换背景不换字；页边距、行距和字号都能在导出前调整，并即时反映在预览里。
            </p>
          </div>
        </section>

        <section className="section copy-card-section">
          <div className="copy-stack-block">
            <h2>真实示例：文字转换前后对比</h2>
            <p className="prose-muted">
              转换前，你粘贴进编辑器的是一行屏幕字体的天城文，例如：“मैं हिंदी में लिखना सीख रहा
              हूँ।”（我在学习用印地语书写。）转换后，同一句话以 kalam（Kavya Devanagari）手写风格写在横线作业纸上：蓝色墨色、左侧留出页边距、行距均匀，读起来像一页工整的印地语手写作业。matras、词序和分段与原文逐字一致——改变的是整页的呈现方式，不是任何一个字。你可以把自己的一段真实印地语笔记粘贴进编辑器，得到同样的对照结果。
            </p>
          </div>
        </section>

        <section className="section copy-card-section">
          <div className="copy-stack-block">
            <h2>下载 PDF 或 PNG 的步骤</h2>
            <p className="prose-muted">从文字到可下载的文件一共四步：</p>
            <ol className="list-plain">
              <li>打开编辑器并切换到 Hindi，粘贴或输入你的印地语（Devanagari）文字。</li>
              <li>选择一种天城文手写风格、作业纸样式（横线、空白或方格）和墨色。</li>
              <li>查看实时预览，按需调整字号、行距和页边距。</li>
              <li>选择 Download PDF 或 Download PNG，文件在浏览器里直接生成。</li>
            </ol>
            <p className="prose-muted">
              PDF 适合按 A4 尺寸打印或发送，PNG 适合插入文档、幻灯片或消息。导出前请阅读{" "}
              <Link to="/acceptable-use">Acceptable Use</Link>。
            </p>
          </div>
        </section>

        <section className="section copy-card-section">
          <h2>印地语使用常见问题</h2>
          <div className="home-faq-list">
            {HINDI_FAQ.map((item) => (
              <div className="copy-card copy-card--sheet copy-card--inset copy-card--pad-6 faq-item" key={item.id}>
                <h3 className="q">{item.question}</h3>
                <p className="muted">{item.answer}</p>
              </div>
            ))}
          </div>
          <div className="btn-row">
            <Link className="btn btn-primary" to="/#editor?lang=hi">
              Open the editor in Hindi
            </Link>
          </div>
        </section>
        <section className="section copy-card-section">
          <div className="copy-stack-block">
            <h2>同一转换器的其他搜索名称</h2>
            <p className="prose-muted">
              下面的指南各自解释一个常见搜索词，例如 handwriting generator、handwriting converter、text to
              handwriting generator。它们指的都是同一个工具：在首页编辑器里粘贴文字、预览手写风格页面并导出
              PDF/PNG，印地语（Devanagari）可直接在编辑器中切换。每篇指南都会链接回首页工具。
            </p>
            <ul className="list-plain">
              {LANDING_PAGES.map((page) => (
                <li key={page.slug}>
                  <Link to={page.canonicalPath}>{page.keyword}</Link>
                  {" — "}
                  {page.intentSummary}
                </li>
              ))}
            </ul>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
