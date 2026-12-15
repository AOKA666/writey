/**
 * Home page long-form copy.
 *
 * Rendered by the home page component as an ordered list of sections; this
 * module holds text only and never any layout. It must not contain prices:
 * any money amount is injected by the component from the plan contract
 * (see `priceFrom` below), so copy and pricing cannot drift apart.
 */

export type HomeSectionCta = {
  label: string;
  href: string;
  /**
   * When set, the component renders the confirmed plan amount next to the
   * label straight from the pricing contract. Never hard-code the amount here.
   */
  priceFrom?: "proMonthly" | "proYearly";
};

export type HomeSection = {
  /** Stable key used for anchors and React keys. */
  id: string;
  title: string;
  paragraphs: string[];
  /** Short supporting list. Omitted when the section reads better as prose. */
  items?: string[];
  /** Shown where the free allowance runs out, next to the plan entry point. */
  upgradePrompt?: {
    text: string;
    cta: HomeSectionCta;
  };
  cta?: HomeSectionCta;
  secondaryCta?: HomeSectionCta;
};

export const HOME_SECTIONS: HomeSection[] = [
  {
    id: "text-to-handwriting-three-steps",
    title: "文字变手写：三步直接解答",
    paragraphs: [
      "直接回答：把文字变手写只需要三步。第一步，把你的英文或印地文文本粘贴到本页顶部的编辑器；第二步，选一种手写风格和纸张（横线、空白或方格）；第三步，查看实时预览，确认后导出水印免费的 PDF 或 PNG。全程在浏览器里免费在线完成，无需注册，不需要安装任何东西。",
      "这类需求在搜索里有很多叫法：text to handwriting converter、handwriting generator、text to handwriting generator，或者直接说 convert text to handwriting。它们指的都是同一件事——用打字输入的文字生成一份看起来像手写的、可以打印的整页文档。本页顶部的编辑器就是做这件事的工具，下面每一节的说明都对应编辑器里真实存在的设置。",
      "也要说清楚边界：这是一个排版工具，使用的是授权的手写风格字体（licensed handwriting-style fonts）。它不替你编写内容，不克隆任何人的真实笔迹，你粘贴了什么字，页面上就是什么字。",
    ],
    items: [
      "粘贴的句子、标点和分段原样保留，不会被打乱。",
      "英文（Latin）与印地文（Devanagari）都可输入并渲染，同一页可混排。",
      "预览不消耗导出额度，只有真正下载文件时才计数。",
    ],
  },
  {
    id: "before-after-real-example",
    title: "英文笔记示例：同一段文字转换前后对照",
    paragraphs: [
      "下面是同一段文字转换前后的对照。输入与输出逐字一致，差别只在排版。转换前，也就是你粘贴进编辑器的原文，是这样一段笔记：",
      "Revision notes — Chapter 4, Light and Shade: 1. Light travels in straight lines. 2. A shadow forms when an object blocks the light. 3. Shadows are longest at sunrise and sunset. 4. A pinhole camera shows an inverted image.",
      "转换后，也就是导出的 A4 页面：同一段文字以授权手写风格字体写在横线纸张上，蓝色墨色，左侧留出页边距，行距均匀；标题 Revision notes 仍独立在页首，四条知识点各占一行，分段与原文完全一致。PDF 版本适合按 A4 尺寸打印或发送，PNG 版本适合插入文档、幻灯片或消息。换句话说，handwriting generator 改变的是整页的呈现方式，而不是你写下的任何内容——你可以拿自己的一段真实笔记粘贴进编辑器，得到同样的对照结果。",
    ],
  },
  {
    id: "full-page-vs-fonts-generators",
    title: "整页转换与字体/生成器的区别",
    paragraphs: [
      "在文档软件里装一个手写字体，只能改变那几行字的形状；一个只输出单词图片的 text to handwriting generator，也给不了你能打印的一页。整页转换——也就是 convert text to handwriting 这句话真正要的结果——处理的是排版问题：纸张类型、页边距、行距、字号、墨色，以及文字超过一页时如何分页。",
      "本页编辑器把这些放在同一个界面里。换纸张只换背景不换字；边距和行距决定一页显得从容还是拥挤；字号可以按像素微调；页数估算在你输入时就更新。预览里看到的那一页，就是导出文件里的那一页。这是整页 text to handwriting converter 与单个字体文件、单行生成器之间的真正区别。",
    ],
  },
  {
    id: "languages-paper-export",
    title: "支持的语言、纸张与导出格式",
    paragraphs: [
      "语言：编辑器直接支持英文（Latin）与印地文（Hindi，Devanagari）。天城文需要专门的字形排版处理，所以印地文风格使用其专属的授权字体，与拉丁字体分开选择；同一页可以混排两种文字，顺序保持你粘贴的顺序。站点界面本身是英文。",
      "纸张：横线纸适合笔记、书信和日记；空白纸适合短句、留言和要张贴的内容；方格纸适合清单、学习计划和图表式笔记。纸张为 A4（210 × 297 mm），页边距、行距、字号和墨色都能在导出前调整，并即时反映在预览里。",
      "导出：PDF 与 PNG 两种格式在所有套餐下均无水印，由同一个月度页数额度扣减。PDF 适合需要固定尺寸打印或发送他人的场合，PNG 适合插入文档、幻灯片或消息。预览不消耗额度，只有生成文件时才计数。",
    ],
    items: [
      "英文 + 印地文混排，同一页保持一致的排版规则。",
      "横线、空白、方格三种 A4 纸张，可调边距、行距、字号和墨色。",
      "PDF 与 PNG 双格式导出，均无水印。",
    ],
  },
  {
    id: "faq-supplement-ai-and-guest-export",
    title: "补充说明：是否AI生成、能否无账号导出",
    paragraphs: [
      "是否 AI 生成？不是。这个 text to handwriting converter 使用的是授权手写风格字体和页面排版逻辑，不调用任何生成式 AI 模型，不替你撰写内容，也不克隆某人的真实笔迹。页面上的每一个字都来自你粘贴的文本，这也是它适合课堂示例、笔记和书信的原因。",
      "能否无账号导出？可以。你不需要注册或登录：粘贴文字、选择风格和纸张、查看实时预览，然后直接在浏览器里下载水印免费的 PDF 或 PNG。账号只在你想跨天保留月度额度，或需要更多风格与更高导出质量时才有必要。完整的常见问题解答在本页下方，可直接查阅。",
    ],
  },
  {
    id: "back-to-editor-live-preview",
    title: "回到编辑器：开一个实时预览",
    paragraphs: [
      "读完说明不如亲手转换一次。编辑器就在本页顶部，是页面真正被生成的地方：粘贴你的文字，选一种手写风格与纸张，看实时预览，然后导出 PDF 或 PNG。英文和印地文现在就可以试，无需先创建账号。",
      "如果你在另一个标签页里已经开着文档，复制过来粘贴即可。用一段你自己的真实笔记做第一次转换，比任何示例都更能说明 text to handwriting 的实际效果。",
    ],
    cta: {
      label: "回到编辑器，开始实时预览",
      href: "/#editor",
    },
  },
  {
    id: "what-is-text-to-handwriting-30s",
    title: "文字转手写是什么：30 秒直答",
    paragraphs: [
      "30 秒直答：文字转手写（convert text to handwriting）就是把你在电脑或手机上打好的字，变成一页看起来像手写的文档。在本站编辑器里粘贴英文或印地语文字，选一种手写风格和纸张（横线、空白或方格），浏览器里立刻显示整页预览，然后免注册导出无水印的 PDF 或 PNG。全程不安装软件、不上传文件，直接在浏览器里完成。",
      "它解决的是排版问题：纸张、页边距、行距、字号和墨色由你决定，文字内容原样保留——你粘贴了什么，页面上就是什么。这也是 text to handwriting converter 与单纯换一个字体的区别：它给你的是可以打印、可以发送的一整页，而不是几行变了形状的字。",
    ],
  },
  {
    id: "handwriting-generator-same-thing",
    title: "手写生成器与它是同一件事吗",
    paragraphs: [
      "是同一件事。手写生成器（handwriting generator）只是同一类工具的另一种叫法，和 text to handwriting converter 指向的结果一致：把打字的输入变成手写样式的整页输出。叫法不同，流程相同——粘贴文字、选手写风格与纸张、浏览器内预览、免注册导出无水印 PDF 或 PNG。",
      "需要区分的是另一些同名工具：有的 handwriting generator 只输出一行或一个单词的图片，给不了带纸张和分页的一页；有的则要求注册、加水印或限制导出格式。本站编辑器是整页版本：A4 纸张、可调边距与行距，英文与印地语（Devanagari）都可输入，预览与导出都在浏览器里完成，不需要先创建账号。",
    ],
  },
  {
    id: "diary-before-after-example",
    title: "真实示例：一段打字日记变成手写页",
    paragraphs: [
      "下面用一段真实的打字日记做前后对照。转换前，也就是粘贴进编辑器的原文，逐字如下：",
      "Sunday, 14 December. Woke up late and made tea. The balcony plants needed water, so I did that first. Read two chapters, then walked to the market for tomatoes and coriander. In the evening, called Amma and talked for an hour. Slept early.",
      "转换后，同一段文字以手写风格字体写在横线 A4 纸张上，蓝色墨色，页边距与行距保持默认预设；日期行仍独立在页首，每个句子单独成行，分段与原文一致。PDF 版本适合按 A4 打印或存档，PNG 版本适合插入文档或发送消息。两个版本都没有水印，文字与你的输入逐字相同——这就是 convert text to handwriting 的真实结果：变的只是排版，不是内容。",
    ],
  },
  {
    id: "redo-example-in-editor",
    title: "用下方编辑器复做这个示例（同预设）",
    paragraphs: [
      "你可以在本站编辑器里复做上面这段日记，使用同样的预设：纸张选横线 A4，墨色选蓝色，边距与行距保持默认，手写风格任选一款。四步走完，就能得到和示例同一版式的手写页：",
    ],
    items: [
      "第一步：把英文或印地语文字粘贴进编辑器，上面这段日记的原文可以直接复制使用。",
      "第二步：选手写风格与纸张（横线、空白或方格），需要时微调边距、行距、字号和墨色。",
      "第三步：在浏览器内查看实时预览，确认页面效果后再决定是否导出。",
      "第四步：免注册导出无水印的 PDF 或 PNG，无需创建账号即可完成下载。",
    ],
    cta: {
      label: "打开编辑器，复做这段日记",
      href: "/#editor",
    },
  },
];

/** Free plan export allowance, quoted by the component. Exported for the component. */
export const HOME_FREE_EXPORT_PAGES_PER_MONTH = 8;
