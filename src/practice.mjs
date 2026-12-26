// These bilingual exercises appear beside the screenshot and in each project guide.
export const practice = {
  MapDoctor: {
    title: ["Is that chest worth a detour?", "为宝箱绕路，要多走几步？"],
    body: [
      "Open Twin Key Gallery. Press V and choose (2, 2). The shortest escape grows from 56 steps to 66. Require every chest and both routes take 72 steps.",
      "打开「双钥回廊」，按 V 选中 (2, 2)。拿到这只宝箱要从 56 步走到 66 步。开启全收集，两条路线都是 72 步。"
    ],
    alt: ["Twin Key Gallery with a 66-step path through (2, 2) and the 56-step direct route", "双钥回廊途经 (2, 2) 的 66 步路线与原来的 56 步路线"]
  },
  GameForge: {
    title: ["Turn a cottage into game sprites", "把小屋转一圈，做成精灵图"],
    body: [
      "Rotate the cottage until you can see the door. In the export menu, choose Turntable sprite sheet, 16 views and 128 px. The PNG and JSON share the same 4 × 4 grid.",
      "把小屋转到能看见门的角度。在导出菜单打开「转台精灵图」，选 16 个方向、每格 128 像素。PNG 和 JSON 都按 4 × 4 排列，第一格就是当前视角。"
    ],
    alt: ["Sixteen angles of a blue cottage in a four-by-four sprite sheet, with the last frame enlarged", "蓝色小屋的 16 个角度按四行四列排列，右侧放大最后一帧"]
  },
  SprigFrames: {
    title: ["Move a whole loop by a few pixels", "让整段动画一起平移"],
    body: [
      "Generate a tile with seed 3360. Press M, select all frames and move four pixels right and up. Switch between wrapping and transparent edges to see which pixels would be lost.",
      "用种子 3360 生成地块。按 M 选择全部帧，向右、向上各移 4 像素。切换环绕和透明补边，对照边缘像素，再决定是否应用。"
    ],
    alt: ["A grass tile before and after shifting four pixels to the right and up, with a tiled preview", "草地向右、向上各移 4 像素前后的地块和拼接预览"]
  },
  BounceQuill: {
    title: ["Keep the spring that feels right", "保存刚调好的回弹手感"],
    body: [
      "Tune Drag Switch, save it by name in My presets, then try another component. Apply the saved preset to return to the switch. The share link leaves out your preset name.",
      "调好拖拽开关，在「我的预设」里给它起名。换个组件再应用这条预设，就能回到刚才的开关。分享链接会保留参数，省去私人命名。"
    ],
    alt: ["A named Drag Switch preset with speed, bounce, damping and color controls", "已保存的拖拽开关预设，包含速度、弹性、阻尼和颜色"]
  },
  LaunchStudio: {
    title: ["Split a shot without extending the film", "在播放头处拆开镜头"],
    body: [
      "In the 15-second Orbit demo, select the second scene, jump to its midpoint and press S. Edit the caption on the second half. Each half lasts 1.5 seconds, with the original transition at the end.",
      "在 15 秒的 Orbit 示例里选中第二个镜头，定位到中点后按 S。两段各长 1.5 秒，原转场留在后段。试试只改后半段的字幕。"
    ],
    alt: ["The second Orbit shot split at 4.50 seconds, with the new third scene selected", "Orbit 第二个镜头在 4.50 秒处拆为两段，后段已选中"]
  },
  MediaInspector: {
    title: ["Build a contact sheet by hand", "把选中的帧拼成一张图"],
    body: [
      "Open Ember Lake. Use M to bookmark frames 288, 1 and 145. Select a thumbnail to jump back, then export the PNG. The frames appear in time order with their original numbers.",
      "打开《余晖湖》，按 M 依次收藏第 288、1、145 帧。点缩略图回看，再导出选帧图。PNG 按时间排序，保留原始帧号和时间码。"
    ],
    alt: ["Ember Lake with a filmstrip of three bookmarked frames in time order", "《余晖湖》画面下方按时间顺序排列三张收藏帧"]
  },
  AntiSlop: {
    title: ["Review repeated phrasing in context", "逐条检查重复表达"],
    body: [
      "Open the Chinese bookstore sample and choose 冗余表达. F8 moves between lines 5 and 11. Ignore a suggestion, then undo to return to the same passage.",
      "打开《街角的旧书店》，筛选「冗余表达」。按 F8 在第 5、11 行间切换，Shift + F8 反向查找。忽略一条再撤销，正文会回到原处。"
    ],
    alt: ["The bookstore sample with a passage highlighted and two suggestions for redundant wording", "书店样稿中高亮的句子与筛选出的两条冗余表达建议"]
  },
  Web2Context: {
    title: ["Take only the sections you need", "合并小节，保留所需脚注"],
    body: [
      "Choose 水尺手记 and open 组合小节. Select 2.1, 1.1 and 1 in that order. The Markdown restores document order, includes each section once and keeps both footnotes.",
      "载入「水尺手记」，打开「组合小节」，依次勾选 2.1、1.1 和 1。Markdown 按原文排序，父节和子节的重合内容只保留一次，两条脚注都在。"
    ],
    alt: ["Three selected headings and a merged Markdown preview with overlapping sections included once", "勾选三个标题后，右边的 Markdown 预览已合并重叠内容"]
  },
  ProofKite: {
    title: ["Does a corner have a tangent?", "尖点两侧的斜率一样吗？"],
    body: [
      "In Calculus, open Slopes from both sides and choose |x| at x = 0. Switch sides with the arrow keys. The slopes stay at −1 and 1. Try x³/3 and watch both approach zero.",
      "在微积分里打开「双侧差商」，选 |x| 在 x = 0 的示例。用方向键比较两侧，斜率始终是 −1 和 1。换成 x³/3，观察两侧怎样一同趋近于零。"
    ],
    alt: ["The graph of absolute value at zero beside five pairs of slopes, all −1 on the left and 1 on the right", "绝对值函数在零点的图形与五组差商，左侧均为 −1，右侧均为 1"]
  },
  RidgePostmark: {
    title: ["Reopen two versions of a landscape", "把两版山景一起存下来"],
    body: [
      "Pin a reference card, change the light and save the project as JSON. Open it to preview both cards. Cancel to keep your work, or load the pair and try Undo.",
      "固定一张对照卡，换种光线，再保存 JSON 工程。打开文件时先看两张卡的预览。取消会保留当前画面，确认打开后也可以撤销。"
    ],
    alt: ["Project preview showing an aurora over the new mountain card and a sunset over the reference card", "工程预览并排显示极光山景和暮色对照卡"]
  },
  SeamLattice: {
    title: ["Put the seam under the cursor", "把接缝移到眼前"],
    body: [
      "Start with the valley and center the seams. Drag the image to compare both edges, then press Enter on the canvas to sample a pixel. Save the shifted PNG to keep the new alignment.",
      "用山谷样图把接缝移到中心。拖动画面对比边缘，聚焦画布后按回车取色。导出平移图 PNG，保留新的位置，辅助线不会写进图片。"
    ],
    alt: ["A valley image shifted left and down with the seam guides and a sampled pixel", "向左、向下平移后的山谷，标出接缝和取色位置"]
  },
  DitherHarbor: {
    title: ["Compare dots with diffused grain", "网点和颗粒，哪种更像晚霞？"],
    body: [
      "Choose Compare methods and slide the divider. Switch from Bayer to Floyd–Steinberg to swap sides. Set strength to 73% and download the full image using the method on the right.",
      "开启「对比两种算法」，拖动分界线看晚霞。切换 Bayer 和 Floyd–Steinberg 会交换两侧效果。把强度调到 73%，下载使用右侧算法的完整图片。"
    ],
    alt: ["One sunset split between a regular Bayer grid and Floyd–Steinberg error diffusion", "同一轮落日左右对照 Bayer 网点和 Floyd–Steinberg 误差扩散"]
  },
  IsoSprout: {
    title: ["Level a coral terrace", "在岛上铺一片珊瑚台地"],
    body: [
      "On the sample island, choose Select area and Top view. Select opposite corners of the top-left 3 × 3 square. Level it to height 2 with Coral. One Undo restores all nine tiles.",
      "在示例岛上打开「矩形选区」和俯视图。点左上角 3 × 3 区域的两个对角，选珊瑚并平整到第 2 层。一次撤销就能恢复这九格。"
    ],
    alt: ["Top view of an island with nine cells selected for a two-layer coral terrace", "俯视图中框选九格，准备平整成两层珊瑚台地"]
  },
  PlotForks: {
    title: ["Change the ending from a single choice", "从甲板回头，换个结局"],
    body: [
      "Play the ferry story through the deck to the storm. Go back to the deck in the route history and choose sunrise. Download that route, then restore the earlier one.",
      "试玩渡船故事，依次选上船、甲板、风暴。从试玩记录回到甲板，这次选日出。下载新路线后，可以恢复上一条风暴路线。"
    ],
    alt: ["The ferry route from the deck to sunrise, with a control for restoring the storm ending", "渡船故事从甲板走向日出，下方可以恢复风暴结局"]
  },
  TwigCompare: {
    title: ["Turn a comparison into a JSON Patch", "把差异转成 JSON 补丁"],
    body: [
      "Open the array example and preview the RFC 6902 patch. Filter for A1. The patch still contains all four operations. Swap the inputs to see how to undo the changes.",
      "载入按 ID 匹配的数组示例，点「预览补丁」。搜索 A1 后，RFC 6902 补丁仍包含完整四步。交换左右输入，可查看反向补丁。"
    ],
    alt: ["A four-operation JSON Patch for changes to a reordered cargo array", "货物数组重新排序后生成的四步 JSON 补丁"]
  },
  CueTrellis: {
    title: ["Can viewers finish the line in time?", "这句字幕来得及读完吗？"],
    body: [
      "Load the English example and set the minimum duration to 1,500 ms. Trim overlaps, then use F8 to jump from one warning to the next. Watch how the reading speed changes on cue 3.",
      "载入中文示例，在「阅读速度」里设为每秒 4 个字符、最短 1500 毫秒。勾选截短，再按 F8 逐条检查。第 3 条截短后约为每秒 5.1 个字符。"
    ],
    alt: ["The third ferry caption selected in the source with reading speed and duration warnings below", "原稿中选中第 3 条渡船字幕，下方统计超速和过短的字幕"]
  },
  TypeMarina: {
    title: ["Check what fits inside a square", "换成方形，还剩多少排版空间？"],
    body: [
      "Set the horizontal margin to 360 px, link the margins and switch to 1:1. The safe area becomes 1080 × 1080 px. Toggle the guides to inspect the poster before exporting.",
      "把水平边距设为 360 像素，开启联动，再切到 1:1。安全区会变为 1080 × 1080 像素。开关辅助线查看版面，下载的海报只保留成品。"
    ],
    alt: ["A red square poster with linked margins and a 1080-pixel square safe area", "红色方形海报的边距联动，正方形安全区边长 1080 像素"]
  },
  OrbitNib: {
    title: ["Draw a bloom over a knot", "在绳结上叠一朵花"],
    body: [
      "Pin Knot at 12.5% progress. Choose Bloom, set decay to zero and move to 37.5%. Hide the base to compare the shapes, then show it again and save the layered SVG.",
      "在 12.5% 处把绳结固定为底稿。选花簇，将衰减调到 0，进度拉到 37.5%。隐藏底稿看看差别，再显示它，导出合成 SVG。"
    ],
    alt: ["A turquoise curve drawn over a pinned pink knot, with both strokes visible", "青色曲线叠在固定的粉色绳结上，两笔同时可见"]
  },
  HourWeave: {
    title: ["Find a meeting that crosses midnight", "给跨午夜的夜班排会"],
    body: [
      "Try a night shift. A 90-minute call starts at 23:30 in Mumbai and ends the next day. Set Mumbai’s end time to midnight to find a 60-minute option at 17:30 UTC.",
      "点「试试夜班示例」。孟买当地 23:30 开始的 90 分钟会议会跨到次日。把孟买下班时间改成午夜，就能看到 17:30 UTC 开始的 60 分钟备选。"
    ],
    alt: ["A night shift in Mumbai with two meeting times shared by London and New York", "孟买夜班与纽约、伦敦重合的两个会议时段"]
  },
  FoldCarton: {
    title: ["Fit several boxes on one sheet", "在一张纸上排多个纸盒"],
    body: [
      "With the tea box on landscape A4, choose 50% scale and a 4 mm gap. Turn on Fill sheet to fit four nets. Increase the gap to 21.1 mm and see why only two fit.",
      "用横向 A4 和默认茶盒，比例选 50%，间隙留 4 毫米。勾选「排满一页」后可排四份。把间隙加到 21.1 毫米，再看为什么只能排下两份。"
    ],
    alt: ["Four tea-box nets centered on landscape A4 with a four-millimeter gap", "四份茶盒展开图在横向 A4 上居中排版，间隙为 4 毫米"]
  }
}
