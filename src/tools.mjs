import { experiments } from './experiments.mjs'
// In each pair English comes first, followed by Simplified Chinese.
export const tools = [
  {
    id: 'MapDoctor', group: 1, image: 'workspace.png', zhImage: 'workspace.zh-CN.png', icon: 'mark.svg',
    topics: 'gamedev tilemap level-editor pathfinding',
    title: ['Tile map editor and solvability checker', '瓦片地图编辑与关卡可解性检测'],
    pitch: ['Find a key locked behind its own door, fix the level and replay the shortest path.', '找到被锁在门后的钥匙，修好关卡，回放最短路线。'],
    detail: ["Preview a one-wall repair and verify the route through locked doors. Try collecting every chest before reaching the exit.", "预览只改一格内墙的修复方案，验证带钥匙的通关路线。还可以试试拿齐宝箱再到终点。"],
    example: ['Can you escape with every chest?', '能带着全部宝箱逃出去吗？'],
    steps: [
      ['Open Twin Key Gallery in the level menu. Replay the 56-step route to the exit.', '从关卡菜单打开第二个示例，回放走到出口的 56 步路线。'],
      ['Enable “Collect every chest before exiting” below the report. The shortest route now takes 72 steps.', '在报告下方开启离开前收集全部宝箱的选项，最短路线会变成 72 步。'],
      ['Switch to Heatmap to see where the extra trips go. Scrub the replay to follow each pickup.', '切到热力图找到折返点，拖动进度条查看每次拾取。']
    ],
    followUp: { title: ["Backtrack in a playtest", "退回拾取钥匙前"], body: ["Collect a key in Playtest. Press Z or choose Step back to return to the previous tile. The matching door locks again. Only the last 256 moves are available.", "进入试玩，捡起钥匙后按 Z 或点「退一步」。角色回到上一格，同色门重新锁上。试玩可回退最近 256 个有效步，不影响地图编辑记录。"] },
    question: ['How do I fix a key trapped behind its own door?', '怎么修复钥匙被锁在自己门后的关卡？'],
    answer: ['In Sealed Vault, the gold door at (10, 8) blocks the key at (12, 9). Erase the key, place it at (9, 7) and replay the 32-step escape. Coordinates start at the top left.', '打开第三个示例「倒锁密室」。金门 (10, 8) 挡住了 (12, 9) 的钥匙。从左上角开始计数，擦去原钥匙，放到 (9, 7)，就能回放 32 步的通关路线。'],
    note: ['Export the map as JSON before changing devices. A diagnostic report cannot restore a level.', '换设备前请导出地图 JSON。诊断报告不能用来恢复关卡。']
  },
  {
    id: 'GameForge', group: 1, image: 'studio.png', zhImage: 'studio.zh-CN.png',
    topics: 'gamedev low-poly procedural-generation gltf',
    title: ['Procedural low-poly 3D asset generator', '低多边形 3D 游戏素材生成器'],
    pitch: ['Shape a cabin, pine or boulder from a seed and export a GLB model.', '用种子生成小屋、松树或岩石，调整轮廓并导出 GLB 模型。'],
    detail: ["Tune six procedural models, save recipes and move your collection between browsers with a JSON backup.", "调节六种程序化模型，收藏配方，用 JSON 备份在不同浏览器间迁移。"],
    example: ['Grow a village from one cottage', '从一间小屋开始建村庄'],
    steps: [
      ['Enter “blue cottage 6 m detailed seed 42” and press Enter. Drag to inspect the roof.', '输入「蓝色小屋 6 米 精细 种子 42」，按回车，拖动模型查看屋顶。'],
      ['Change just the seed. Compare the silhouette with the first cottage, then turn off Terrain base to isolate the building.', '只改种子，比较两栋房屋的轮廓。关闭地形底座，单独查看建筑。'],
      ['Save the JSON recipe to recreate the variation. Choose Export GLB to get a self-contained 3D file.', '保存 JSON 配方以便复现，点击导出 GLB 获得独立模型文件。']
    ],
    followUp: { title: ["Make an eight-way sprite sheet", "导出八方向精灵图"], body: ["Set the starting view by dragging the cabin. Beside Export GLB, choose 8-way sprite sheet. The transparent PNG contains two rows of four views, 256 × 256 pixels each.", "拖动小屋选好起始视角，在「导出 GLB」旁的菜单中选「八方向精灵图」。透明 PNG 分为两行四列，每帧 256 × 256 像素，相邻视角相差 45°。"] },
    question: ['Does it need an image model or an API key?', '需要图像模型或 API 密钥吗？'],
    answer: ['Geometry is generated locally from presets and parameters. The text field recognizes supported descriptions such as object, size, color and seed. It does not synthesize arbitrary objects.', '几何形状由本地预设和参数生成。文本框能识别物体、大小、颜色和种子等支持的描述，不能生成任意物体。'],
    note: ['Use a browser with WebGL 2 for the 3D view. The repository also includes a batch command.', '交互预览需要 WebGL 2。仓库还提供批量生成命令。']
  },
  {
    id: 'SprigFrames', former: 'PixelForge', group: 1, image: 'editor.png', zhImage: 'editor.zh-CN.png', icon: 'public/flame.svg',
    topics: 'pixel-art sprite-sheet animation gamedev',
    title: ['Pixel art editor and sprite sheet generator', '像素画编辑与精灵图集生成器'],
    pitch: ['Paint a six-frame loop and export a transparent sprite sheet with frame data.', '绘制六帧循环动画，导出透明精灵图和帧数据。'],
    detail: ["Wrap brush strokes across edges and preview repeating tiles in a 3 × 3 grid. Edit frames with a shared palette.", "让画笔和橡皮跨过边缘，在 3 × 3 拼接预览中检查接缝。用共享调色板逐帧编辑。"],
    example: ['Make a chest open and close', '让宝箱打开再合上'],
    steps: [
      ['Choose the chest preset and enter seed 1208. Generate the six starting frames.', '选择宝箱，输入种子 1208，生成最初的六帧。'],
      ['Open Timeline and try Ping-pong loop. Turn on onion skin to adjust a highlight in the return frames.', '打开时间轴，试试往返循环。开启洋葱皮，在返回帧上调整高光。'],
      ['Export Sprite sheet for the PNG strip and Frame data for the coordinates and timing.', '导出精灵图得到 PNG 横条，再导出帧数据得到坐标和时间。']
    ],
    followUp: { title: ["Draw with two mirror axes", "试试四向镜像"], body: ["Add a blank frame. Press X and Y to enable both mirror axes, then draw a dot away from the centre. A single undo removes all four dots.", "添加空白帧，按 X 和 Y 开启左右镜像和上下镜像。在画布一角点一笔，另外三角会同步落笔。一次撤销能清除这四个落点。"] },
    question: ['Which PNG sprite sheets can I edit?', '可以编辑哪种 PNG 精灵图？'],
    answer: ['Use a 48 × 48 PNG or a 48-pixel-high horizontal strip with up to 24 frames and no gaps. The strip can contain 24 opaque colors plus full transparency.', '支持 48 × 48 的单帧 PNG，或高度为 48 像素、最多 24 帧的无间隔横条。整张图片最多含 24 种不透明色和完全透明的像素。'],
    note: ['Save a .pixelforge project to keep your palette order and playback speed. A PNG alone has no frame timing.', '保存 .pixelforge 工程可保留调色板顺序和播放速度。PNG 本身不含帧时长。']
  },
  {
    id: 'BounceQuill', former: 'OpenMotion', group: 2, image: 'workbench.png', zhImage: 'workbench.zh-CN.png', icon: 'src/mark.svg',
    topics: 'animation spring-physics react vue',
    title: ['Spring animation playground for React, Vue and HTML', 'React、Vue 和 HTML 弹簧动效调试台'],
    pitch: ['Tune a spring by feel, then take the interaction home as HTML, React or Vue.', '拖动试手感，调好弹簧参数后导出 HTML、React 或 Vue 组件。'],
    detail: ["Try six interactive examples, including an expanding spring panel. Tune speed, bounce and damping with a live response curve.", "用键盘或指针试用六种交互，包括可展开的弹簧面板。调节速度、弹性和阻尼，实时对照响应曲线。"],
    example: ['Give a switch a softer landing', '让开关落得柔和一点'],
    steps: [
      ['Select Drag Switch. Drag past the midpoint and let go.', '选择拖动开关，拖过中点再松手。'],
      ['Raise the bounce, replay, then increase damping. Watch how quickly the curve settles.', '提高弹性并重播，再增加阻尼，观察曲线多久才能稳定。'],
      ['Choose HTML to save a standalone demo, or copy the React or Vue component into your project.', '选择 HTML 保存独立演示，也可以将 React 或 Vue 组件复制到项目中。']
    ],
    followUp: { title: ["Compare spring curves", "对照弹簧曲线"], body: ["Select Pin curve and adjust the bounce. The dashed line keeps the original response. Restore brings back the three spring settings, leaving your colour choice intact.", "点「固定当前曲线」，拖动弹性滑块。虚线保留原曲线，实线跟随调整。点「恢复参考值」找回原来的速度、弹性和阻尼，当前配色会保留。"] },
    question: ['How can I share the exact motion?', '如何分享完全相同的动效参数？'],
    answer: ['Open the menu next to Copy code and select Share preset. The fragment carries the component and motion settings. The recipient keeps their own language and system motion preferences.', '在复制代码旁的菜单中选择分享预设。短码包含组件和动效参数，接收者仍会使用自己的语言和系统动效偏好。'],
    note: ['Reduced motion may make changes appear instantly. Standalone HTML exports work offline.', '开启减少动态效果后，变化可能会立即完成。导出的独立 HTML 可以离线运行。']
  },
  {
    id: 'LaunchStudio', group: 2, image: 'studio.png', zhImage: 'studio-zh.png', icon:'public/mark.svg',
    topics: 'video-editor screenshots webcodecs product-demo',
    title: ['Screenshot to product video editor', '截图转产品演示视频'],
    pitch: ['Turn screenshots into a short product video with editable shots and transitions.', '把产品截图编排成短视频，逐镜头调整字幕和转场。'],
    detail: ["Arrange captions and transitions, export a silent video and save any frame as a full-resolution PNG cover.", "编排字幕与转场，导出无声视频，还能选中任意一帧保存为原分辨率 PNG 封面。"],
    example: ['Cut a seven-second product tour', '剪一段七秒的产品介绍'],
    steps: [
      ['Play the built-in Orbit project. Choose seven seconds and set your aspect ratio.', '播放内置的 Orbit 示例，选七秒时长，设置画面比例。'],
      ['Select a shot, replace the caption and try a different transition. Scrub to check the cut.', '选中一个镜头，替换字幕，尝试不同转场。拖动时间轴核对切换点。'],
      ['Use Export video and then Download. Save the project separately if you plan to edit it later.', '选择导出视频，完成后下载。如需以后继续编辑，另存一份工程文件。']
    ],
    followUp: { title: ["Share only the assets in use", "分享精简工程"], body: ["Open the project menu and choose Save project file. Turn on Export only used assets and check the excluded count. Review the remaining screenshots, logo and captions before sharing.", "打开项目菜单，选择「保存工程文件」，勾选「只导出已用素材」。核对排除数量，分享前还需检查保留的截图、标志和字幕。"] },
    question: ['Do my screenshots need to go to a server?', '需要把截图上传到服务器吗？'],
    answer: ['Screenshot editing and rendering happen in your browser. Optional website import requests the URL you supply. A .launchstudio project includes the screenshots you added, even unused ones.', '截图编辑和视频渲染都在浏览器里完成。主动导入网站时会请求你输入的网址。.launchstudio 工程会包含添加过的截图，包括未使用的图片。'],
    note: ['For video export, start with a recent desktop Chrome or Edge. Available encoders depend on the device.', '建议用新版桌面 Chrome 或 Edge 导出视频，可用的编码器取决于设备。']
  },
  {
    id: 'MediaInspector', group: 2, image: 'workbench.png', zhImage: 'workbench.zh-CN.png', icon:'public/mark.svg',
    topics: 'video metadata audio-analysis media-inspector',
    title: ['Local video frame, audio and metadata inspector', '本地视频逐帧、音频与元数据检查'],
    pitch: ['Step through a clip, inspect its tracks and save a contact sheet without uploading it.', '无需上传视频，逐帧检查画面和轨道，导出缩略图总览。'],
    detail: ["Jump to a frame or timecode, inspect variable frame timing and see when seeking is approximate. Check audio and images locally.", "按帧号或时间码跳转，检查可变帧率。只能近似定位时会明确提示。还可在本地检查音频和图片。"],
    example: ['Find the frame where the birds cross the sun', '找到飞鸟掠过落日的那一帧'],
    steps: [
      ['Open the Ember Lake video sample and use the left and right arrows to step through the flock.', '打开 Ember Lake 视频示例，用左右方向键逐帧查看鸟群。'],
      ['Save a frame as PNG, then choose Contact sheet to compare up to twelve frames with timestamps.', '将单帧保存为 PNG，再导出缩略图总览，对比最多十二张带时间戳的画面。'],
      ['Open JSON and review the report before downloading or sharing it.', '切换到 JSON，下载或分享前先核对报告中的字段。']
    ],
    followUp: { title: ["Make a contact sheet for one moment", "只导出一段帧总览图"], body: ["In Ember Lake, open Contact sheet and enter frames 145 to 151. Check the seven timestamps, starting at 6 seconds, before downloading the PNG. This requires a usable frame index and decoder.", "打开《余晖湖》的「帧总览图」，起始帧填 145，结束帧填 151。核对从第 6 秒开始的 7 个时间戳，再下载 PNG。需要可用的帧索引和解码器。"] },
    question: ['Why can a file show metadata but no picture?', '为什么有元数据却没有画面？'],
    answer: ['The browser can read some containers without being able to decode every track. Playback and contact sheets depend on compatible codecs and a usable video index.', '浏览器能读取某些封装格式，但未必能解码其中的每个轨道。播放和缩略图总览取决于设备支持的编码与可用的帧索引。'],
    note: ['Local files stay in the browser. The default report omits the source filename and embedded metadata.', '本地文件留在浏览器中，默认报告省略源文件名和内嵌元数据。']
  },
  {
    id: 'AntiSlop', group: 3, image: 'editor.png', icon:'public/mark.svg',
    topics: 'chinese writing-tools proofreading markdown',
    title: ['Chinese writing and redundancy checker', '中文写作与冗余表达检查器'],
    pitch: ['Spot clichés and repeated phrases in Chinese prose, with reasons to keep or cut them.', '找出中文里的套话和重复表达，读懂提示，再决定删改还是保留。'],
    detail: ["Review each suggestion and export a JSON report with rule explanations and positions, leaving out the original draft.", "逐条查看检查结果，导出只含位置和规则说明的 JSON 校对报告，保留原稿隐私。"],
    example: ['When should repetition stay?', '什么时候应该留下重复？'],
    steps: [
      ['Open the sample about a neighborhood bookshop and select an underlined phrase.', '打开《街角的旧书店》，点一处带波浪线的短语。'],
      ['Try “又再次” in a draft and compare it with “再次”. Then consider three sentences starting with “我记得”.', '在草稿里试试「又再次」，对照「再次」。然后再读三句连续以「我记得」开头的句子。'],
      ['Remove the redundant word, keep any intentional rhythm and download your draft.', '删去多余的词，保留刻意营造的节奏，下载文稿。']
    ],
    followUp: { title: ["Choose which edits to apply", "挑选要批量修改的位置"], body: ["Use 批量校对 to review direct replacements. Select individual occurrences, choose 应用所选 and reread the text. One undo restores the whole batch.", "在正文里写两句含「又再次」的话。点「批量校对」，只勾选想修改的位置，再点「应用所选」。一键撤销可以恢复这一批修改。"] },
    question: ['Does it detect AI-generated text?', '它会判断文章是不是 AI 写的吗？'],
    answer: ['No. The rules identify writing patterns, not the author or an AI probability. A suggestion is an invitation to reread a sentence.', '不会。规则只标记具体的语言现象，不判断作者身份，也不给出 AI 概率。每条提示都可以忽略。'],
    note: ['The editor is in Simplified Chinese. Checks run locally and browser draft storage can be turned off.', '界面为简体中文，检查在本地完成，可以关闭浏览器草稿保存。']
  },
  {
    id: 'Web2Context', group: 3, image: 'workspace.png', icon:'mark.svg',
    topics: 'html-to-markdown markdown article-extraction chinese',
    title: ['Saved HTML to Markdown converter', '中文网页正文提取与 HTML 转 Markdown'],
    pitch: ['Extract a Chinese article from saved HTML and compare the Markdown with a preview.', '从保存的网页提取中文正文，对照预览后复制 Markdown。'],
    detail: ["Keep headings, links and tables while removing common navigation and tracking parameters. Merged cells expand into a Markdown grid.", "保留标题、链接和表格，过滤常见导航与跟踪参数。把跨行、跨列的合并单元格展开为 Markdown 表格。"],
    example: ['Keep the story, leave the navigation', '留下游记，去掉导航'],
    steps: [
      ['Load the river travel journal and compare the original markup with the extracted article.', '载入新安江游记，对照源代码与提取后的正文。'],
      ['In 提取设置, turn image links off. Switch to Markdown and compare the result.', '在提取设置里关闭图片链接，切到 Markdown 对比输出。'],
      ['Check the surviving links and download the article as a UTF-8 .md file.', '检查保留下来的链接，下载 UTF-8 编码的 .md 文件。']
    ],
    followUp: { title: ["Check repeated footnotes", "核对多次引用的脚注"], body: ["Load 方志札记 and compare the three references with the two notes at the end. The first and third references point to the same definition. The Markdown uses numbered footnotes.", "载入「方志札记」，对照正文三处引用和文末两条脚注。第一处和第三处会共用同一个编号。切到 Markdown 查看对应的脚注定义。"] },
    question: ['Can it fetch a page from a URL?', '能输入网址直接抓取页面吗？'],
    answer: ['It reads saved HTML, not live sites. The optional URL resolves relative links locally. Imported scripts do not run, and preview links and images are inert.', '它只读取保存的 HTML。选填的网址用于在本地补全相对链接。导入的脚本不会执行，预览中的图片和链接不会自动加载。'],
    note: ['The interface is in Simplified Chinese. Review private query parameters and paths before sharing Markdown.', '界面为简体中文。分享 Markdown 前请检查链接参数和路径中是否有私人信息。']
  },
  {
    id: 'ProofKite', former: 'MathPlayground', group: 4, image: 'preview.png', zhImage: 'preview-zh.png', icon:'public/mark.svg',
    topics: 'mathematics geometry calculus linear-algebra',
    title: ['Interactive geometry, matrices and calculus lab', '几何、矩阵与微积分交互实验室'],
    pitch: ['Drag a vertex, transform a square or watch a secant approach a tangent.', '拖动顶点、变换正方形，或观察割线如何逼近切线。'],
    detail: ["Explore geometry, matrices and derivatives. Save a 2560 × 1440 PNG with the current parameters, theme and view.", "探索几何、矩阵和导数。按当前参数、主题和取景导出 2560 × 1440 的 PNG 图。"],
    example: ['Does an absolute value have a tangent at zero?', '绝对值函数在零点有切线吗？'],
    steps: [
      ['Open Calculus, choose y = |x| and set x to zero.', '打开微积分实验，选择 y = |x|，把 x 设成零。'],
      ['Bring the second point closer from the right, then from the left. Compare slopes 1 and −1.', '让第二个点先从右侧、再从左侧靠近。比较斜率 1 和 −1。'],
      ['Switch to y = x³/3 at zero. Both slopes now approach zero and the tangent is horizontal.', '切换到 y = x³/3，在零点两边的斜率都趋近于零，切线变成水平线。']
    ],
    followUp: { title: ["Compare two triangles", "对照两个三角形"], body: ["Start with sides 3 and 4. Select Pin reference and change the first side to 4. The square on the hypotenuse grows from 25 to 32. Choose Restore to return to the original triangle.", "从直角边长为 3 和 4 的三角形开始，点「固定参考」，把第一条边调到 4。对照表里斜边正方形面积从 25 增至 32。点「恢复」回到原图。"] },
    question: ['Can I send a classmate the same experiment?', '能把相同的实验发给同学吗？'],
    answer: ['Copy the experiment code beside Reset and paste it into the same menu on another device. It shares parameters without sharing practice answers.', '点击重置旁的图标复制实验短码，在另一台设备打开相同菜单粘贴即可。短码只包含实验参数，不含练习答案。'],
    note: ['Drag the handles or focus one with Tab and use the arrow keys. Hold Shift to take larger steps.', '拖动控制点，或按 Tab 选中控制点后用方向键微调。按住 Shift 可增大步长。']
  },
  ...experiments
]
