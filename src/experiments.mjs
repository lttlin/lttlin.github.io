export const experiments = [
  {
    "id": "RidgePostmark",
    "group": 5,
    "topics": "generative-art canvas postcards landscape seed",
    "image": "preview.png",
    "zhImage": "preview.zh.png",
    "icon": "mark.svg",
    "title": [
      "Seeded mountain postcards",
      "文字生成山景明信片"
    ],
    "pitch": [
      "Write a name in the mountains. Change a letter and the sun moves.",
      "把名字写进山里。改一个字，太阳就换了位置。"
    ],
    "detail": [
      "The same text, light and ridge count recreate the landscape. Pin one version before you change the spelling.",
      "同样的文字、光线和山峦层数会生成同一幅风景。先留一张对照，再改一个字。"
    ],
    "example": [
      "Mail two versions of the same place",
      "寄出同一个地方的两种风景"
    ],
    "steps": [
      [
        "Enter North Cascades and choose Apricot.",
        "输入 North Cascades，选择暮色。"
      ],
      [
        "Pin this view. Change the capital C to a lowercase c.",
        "点「留一张对照」，把大写 C 改成小写 c。"
      ],
      [
        "Compare the sun and skyline. Save the version you prefer.",
        "对照太阳和山脊，保存喜欢的版本。"
      ]
    ],
    "followUp": {
      "title": [
        "Make a triptych",
        "做一组三联画"
      ],
      "body": [
        "Choose Save triptych PNG. All three lights share the same ridges in a 5400 × 1125 image.",
        "点「保存三联画 PNG」，在同一张 5400 × 1125 的图里对比同一片山峦在三种光线下的样子。"
      ]
    },
    "question": [
      "Is this a real map?",
      "画的是真实山脉吗？"
    ],
    "answer": [
      "The letters seed a drawing algorithm. No coordinates or location information are used.",
      "文字决定绘图的初始参数，不读取地理位置。"
    ],
    "note": [
      "Reloading clears the reference. Save each version as a PNG to keep both.",
      "刷新页面就会清除对照卡。想留下两张图，请分别保存 PNG。"
    ]
  },
  {
    "id": "SeamLattice",
    "group": 1,
    "topics": "texture tiles seamless mirror game assets",
    "image": "preview.png",
    "zhImage": "preview.zh.png",
    "icon": "mark.svg",
    "title": [
      "Tile seam inspector",
      "平铺纹理接缝检查"
    ],
    "pitch": [
      "Move the edges of a texture to the middle and see exactly where it breaks.",
      "把纹理的边缘移到正中间，一眼看出哪里接不上。"
    ],
    "detail": [
      "Compare opposite edges, inspect a 3 × 3 repeat and export a tile with mirrored neighbors.",
      "比较两边的颜色差，查看九宫格效果，再导出镜像拼接的纹理。"
    ],
    "example": [
      "Find the broken horizon",
      "寻找断开的地平线"
    ],
    "steps": [
      [
        "Start on Half shift with the valley image.",
        "打开山谷样图，选半格平移。"
      ],
      [
        "Hide the guides. Follow the horizon across the central join.",
        "关闭「显示辅助线和定位标记」，沿地平线查看中间的接缝。"
      ],
      [
        "Compare the repeat with Mirror. Check whether the symmetry suits your material.",
        "切到平铺，再试镜像，看看材质是否适合对称排列。"
      ]
    ],
    "followUp": {
      "title": [
        "Inspect your own tile",
        "检查自己的地砖"
      ],
      "body": [
        "Open a PNG and read the horizontal and vertical gaps. A smaller value means closer average edge colors.",
        "打开 PNG，比较横向和纵向的平均色差。数值越小，对边颜色越接近。"
      ]
    },
    "question": [
      "What is in the PNG?",
      "导出的 PNG 是什么？"
    ],
    "answer": [
      "Four reflected copies of the working image. Guide lines stay in the preview.",
      "四块镜像排列的工作图，接缝标记不会出现在文件里。"
    ],
    "note": [
      "Large images are reduced to 1,400 pixels on the long edge. Edge scores ignore patterns away from the border.",
      "大图的长边会缩至 1400 像素。评分只看最外层像素。"
    ]
  },
  {
    "id": "DitherHarbor",
    "group": 2,
    "topics": "pixel-art dithering palette image color",
    "image": "preview.png",
    "zhImage": "preview.zh.png",
    "icon": "mark.svg",
    "title": [
      "Four-color dithering studio",
      "四色网点转换器"
    ],
    "pitch": [
      "Slide between solid bands and tiny dots on the same sunset.",
      "在同一片晚霞上滑动分界线，对比色块和网点。"
    ],
    "detail": [
      "Reduce a picture to four inks. A divider lets you inspect the difference before you save the full print.",
      "用四种油墨重画照片。左右对照网点的差异，再导出整张图。"
    ],
    "example": [
      "Where did the orange go?",
      "橙色去哪了？"
    ],
    "steps": [
      [
        "Choose Ferry. Set the left side to Flat colors and move the divider to 50%.",
        "选择「海港」，把左侧画面切到「纯色块」，拖动分界线到 50%。"
      ],
      [
        "Raise Dither and look at the sky on the right.",
        "提高抖动强度，看右侧的天空。"
      ],
      [
        "Select Fern. The colors change while the pattern stays put.",
        "改选青苔，观察同一个图案如何换色。"
      ]
    ],
    "followUp": {
      "title": [
        "Try a tiny thumbnail",
        "做一张小缩略图"
      ],
      "body": [
        "Set the long edge to 160 pixels and export. View the PNG at its natural size.",
        "把长边改到 160 像素，导出后按原尺寸查看。"
      ]
    },
    "question": [
      "Does the divider print?",
      "分界线会出现在图片里吗？"
    ],
    "answer": [
      "The full output uses the current dither setting. Set the strength to zero to print flat bands.",
      "输出整张都使用当前网点强度。强度设为零就得到纯色块。"
    ],
    "note": [
      "PNG, JPEG and WebP up to 16 MB. The editor works with a reduced source and preserves pixel alpha.",
      "支持 16 MB 以内的 PNG、JPEG 和 WebP。以缩小的工作图处理，保留像素透明度。"
    ]
  },
  {
    "id": "IsoSprout",
    "group": 1,
    "topics": "isometric svg terrain tiles voxel",
    "image": "preview.png",
    "zhImage": "preview.zh.png",
    "icon": "mark.svg",
    "title": [
      "Isometric island builder",
      "等距小岛搭建器"
    ],
    "pitch": [
      "Build a tiny island one column at a time, then turn it to see the far shore.",
      "在九乘九的海面上堆出一座小岛，转过去看看背面的海岸。"
    ],
    "detail": [
      "Shape 81 columns with grass, sand, coral, stone, water and snow. Export a transparent vector illustration.",
      "在 81 格上铺草地、沙地、岩石、浅海、珊瑚和积雪，导出透明矢量插图。"
    ],
    "example": [
      "Cut a channel through the island",
      "给小岛开一道水渠"
    ],
    "steps": [
      [
        "Select Lower and tap a column until it reaches sea level.",
        "选择降低，连续点击同一列直到海平面。"
      ],
      [
        "Rotate the island to reach a hidden column.",
        "旋转岛屿，找到被挡住的列。"
      ],
      [
        "Choose Sand and Paint to finish the shoreline.",
        "选沙地和着色，修出海岸线。"
      ]
    ],
    "followUp": {
      "title": [
        "Make a reef",
        "做一片珊瑚礁"
      ],
      "body": [
        "Choose Flat sea. Add a few coral columns and switch to Paint for the shallow areas.",
        "点「清空为海面」，堆几块珊瑚，再切到「着色」添上浅滩。"
      ]
    },
    "question": [
      "Can I edit the result later?",
      "导出后能继续编辑吗？"
    ],
    "answer": [
      "The SVG contains individual faces you can edit in a vector editor. It does not save an editable terrain grid.",
      "SVG 的每个面都可以在矢量软件中编辑，不能作为地形工程重新导入。"
    ],
    "note": [
      "Undo keeps 150 changes in this tab. Save the JSON project before reloading.",
      "本页能撤回最近 150 次操作。刷新前请先保存 JSON 工程。"
    ]
  },
  {
    "id": "PlotForks",
    "group": 3,
    "topics": "story branching fiction graph choices",
    "image": "preview.png",
    "zhImage": "preview.zh.png",
    "icon": "mark.svg",
    "title": [
      "Branching story playtester",
      "分支故事试玩与检查"
    ],
    "pitch": [
      "There are four endings on this ferry. Why can the reader only reach three?",
      "渡船的故事写了四个结局，读者为什么只能走到三个？"
    ],
    "detail": [
      "Play the choices as you write. The diagram flags missing destinations, isolated scenes and loops with no exit.",
      "边写边选，图上能查出缺少的场景、到不了的结局和没有出口的循环。"
    ],
    "example": [
      "Give the cove a door",
      "通往隐秘海湾"
    ],
    "steps": [
      [
        "Find Secret cove in the example. No choice points there.",
        "在示例里找「隐秘海湾」，没有任何选项指向它。"
      ],
      [
        "Select the warning to find the isolated scene in the editor.",
        "点「故事检查」里的警告，在编辑器中定位这个孤立场景。"
      ],
      [
        "Click Deck on the map. The editor selects the line where you can add a choice.",
        "点地图上的「甲板」，编辑器会选中可以添加新选项的那一行。"
      ]
    ],
    "followUp": {
      "title": [
        "Make an endless loop",
        "试一个死循环"
      ],
      "body": [
        "Try A → B on one line and B → A on the next. Add a third ending C and link B to it.",
        "第一行写 A → B，第二行写 B → A。再写一行 C，并让 B 也能到 C。"
      ]
    },
    "question": [
      "What counts as an ending?",
      "什么算结局？"
    ],
    "answer": [
      "A scene with no outgoing choices. The first named scene is the start.",
      "没有后续选项的场景就是结局。第一行是起点。"
    ],
    "note": [
      "Up to 32 unique scene names. Download the plain text to keep writing later.",
      "最多 32 个不同场景。下载纯文本，之后粘贴回来继续写。"
    ]
  },
  {
    "id": "TwigCompare",
    "group": 6,
    "topics": "json diff developer tools data pointer",
    "image": "preview.png",
    "zhImage": "preview.zh.png",
    "icon": "mark.svg",
    "title": [
      "JSON changes by path",
      "按路径对比 JSON"
    ],
    "pitch": [
      "A cargo weight used to be a number. Find where it became text.",
      "货物重量从数字变成了字符串，哪一处出了问题？"
    ],
    "detail": [
      "Compare two JSON responses by path or match array items by a unique field. Find changes in values, types and positions.",
      "按路径对照两份 JSON，或按唯一字段匹配数组元素，找出值、类型和位置的变化。"
    ],
    "example": [
      "Why did the total stop adding up?",
      "总重为什么加不起来了？"
    ],
    "steps": [
      [
        "Load Example. Compare the five changes.",
        "载入示例，查看五处变化。"
      ],
      [
        "Turn on Type only. The weight changed from 720 to \"720\".",
        "勾选仅类型变化，重量从 720 变成了 \"720\"。"
      ],
      [
        "Check the path /cargo/weight. Clear the filter to see all five changes again.",
        "核对路径 /cargo/weight。取消筛选后重新查看五处变化。"
      ]
    ],
    "followUp": {
      "title": [
        "Check a nested array",
        "检查嵌套数组"
      ],
      "body": [
        "Clear Type only and enter /stops in the filter. The second port changed.",
        "取消仅类型变化，搜索 /stops，查看第二个港口发生了什么变化。"
      ]
    },
    "question": [
      "Does key order matter?",
      "键的顺序会影响结果吗？"
    ],
    "answer": [
      "Object key order is ignored. Arrays use positions by default. Enter a field with a unique ID to track items when they move.",
      "对象键的顺序不影响结果。数组默认按下标比较，填入唯一标识字段可以跟踪移动过的元素。"
    ],
    "note": [
      "Uses JavaScript numbers. Keep long IDs in strings. Reports contain actual values, so review them before sharing.",
      "使用 JavaScript 数字。长编号请用字符串。报告带有真实字段值，分享前请核对。"
    ]
  },
  {
    "id": "CueTrellis",
    "group": 2,
    "topics": "srt subtitles sync caption overlap",
    "image": "preview.png",
    "zhImage": "preview.zh.png",
    "icon": "mark.svg",
    "title": [
      "Subtitle timing repair",
      "SRT 字幕时间修复"
    ],
    "pitch": [
      "Two captions land on top of each other. Trim the overlap without retyping a line.",
      "两条字幕撞在了一起，裁去重叠的时间，台词原样保留。"
    ],
    "detail": [
      "Read an SRT timeline, locate collisions in milliseconds and save a retimed copy.",
      "在 SRT 时间线上按毫秒找出冲突，保留原文，导出调整后的副本。"
    ],
    "example": [
      "Give the ferry a pause",
      "给渡船留一口气"
    ],
    "steps": [
      [
        "The first two captions overlap by 280 ms.",
        "前两句字幕有 280 毫秒重叠。"
      ],
      [
        "Check Trim to stop each earlier cue at the next start.",
        "勾选截短选项，让前一句在下一句开始时结束。"
      ],
      [
        "Shift by 250 ms. Export and check the first start time of 00:00:00,900.",
        "整体后移 250 毫秒。导出后第一条的起始时间应为 00:00:00,900。"
      ]
    ],
    "followUp": {
      "title": [
        "Test a negative offset",
        "试试向前平移"
      ],
      "body": [
        "Move the example back one second. The export button stays disabled until every cue starts at or after zero.",
        "把示例提前一秒。所有字幕起始时间都回到零或之后才能导出。"
      ]
    },
    "question": [
      "Does it overwrite the source?",
      "会覆盖原字幕吗？"
    ],
    "answer": [
      "Timing changes go to a fresh SRT. The text area continues to show the source.",
      "另存新的 SRT，文本框一直保留原始时间码。"
    ],
    "note": [
      "Use numbered UTF-8 cues with strictly increasing starts, up to 2,000 cues and 500 KB per file.",
      "使用带序号的 UTF-8 字幕，起始时间须递增。最多 2000 条，文件不超过 500 KB。"
    ]
  },
  {
    "id": "TypeMarina",
    "group": 3,
    "topics": "typography poster bilingual text layout",
    "image": "preview.png",
    "zhImage": "preview.zh.png",
    "icon": "mark.svg",
    "title": [
      "Bilingual poster typesetter",
      "中英标题排版台"
    ],
    "pitch": [
      "Move one line break and see how the whole poster changes.",
      "换个断行位置，看看整张海报的重心怎么变。"
    ],
    "detail": [
      "Fit a bilingual headline to a 4:5 poster, a square cover or a tall 9:16 layout. Try three ink combinations and compare alignments.",
      "给中英标题排版，试试 4∶5 海报、方形封面和 9∶16 竖版，切换三组配色和不同的对齐方式。"
    ],
    "example": [
      "Two ways to set a tide",
      "两种潮汐"
    ],
    "steps": [
      [
        "Join AFTER and THE TIDE on the first line.",
        "把 AFTER 和 THE TIDE 合并到第一行。"
      ],
      [
        "Watch the measured type size below the poster.",
        "查看海报下方的实际字号。"
      ],
      [
        "Break after AFTER again and increase the size.",
        "在 AFTER 后重新换行，再增大字号。"
      ]
    ],
    "followUp": {
      "title": [
        "Leave room for a translation",
        "给译文留一行"
      ],
      "body": [
        "Add a short translation, then change line spacing until the last two lines feel like a pair.",
        "另起一行写译文，调节行距，让两行像一组。"
      ]
    },
    "question": [
      "Why is the final text smaller?",
      "字号为什么比设置的小？"
    ],
    "answer": [
      "The longest line and the full block height set a ceiling on the size of every line.",
      "最长行和整组文字的总高度会限制实际字号。所有行共用同一字号。"
    ],
    "note": [
      "All three PNG formats are 1800 pixels wide. The grid stays in the preview. Fonts depend on the device.",
      "三种 PNG 都宽 1800 像素，辅助网格只在预览中显示。字体取决于当前设备。"
    ]
  },
  {
    "id": "OrbitNib",
    "group": 4,
    "topics": "harmonograph lissajous oscillators svg curves",
    "image": "preview.png",
    "zhImage": "preview.zh.png",
    "icon": "mark.svg",
    "title": [
      "Two-axis harmonograph",
      "双轴谐振绘图仪"
    ],
    "pitch": [
      "A 5∶3 knot loosens into ribbons as the pen loses energy.",
      "调低衰减，看看一团交织的细线怎样收成一个结。"
    ],
    "detail": [
      "Set a frequency for each axis and change the phase or decay. The trace exports as an editable SVG path.",
      "分别设置横纵频率，改变相位和衰减，轨迹可导出为 SVG 路径。"
    ],
    "example": [
      "When does the pen retrace its steps?",
      "笔尖什么时候走回原路？"
    ],
    "steps": [
      [
        "Choose Knot and set decay to zero.",
        "选择绳结，把衰减调到零。"
      ],
      [
        "Compare 5∶3 with 10∶6. Watch the simplified ratio.",
        "对比 5∶3 和 10∶6，观察化简后的比例。"
      ],
      [
        "Increase decay and compare how tightly the curves wind inward.",
        "逐渐增加衰减，比较曲线向内收拢的速度。"
      ]
    ],
    "followUp": {
      "title": [
        "Change the symmetry",
        "改变对称性"
      ],
      "body": [
        "With both frequencies at one and decay at zero, slide phase from 0° to 90°.",
        "把两个频率都设为一，衰减归零，将相位从 0° 滑到 90°。"
      ]
    },
    "question": [
      "Why do the lines spiral inward?",
      "线条为什么越画越小？"
    ],
    "answer": [
      "Each coordinate is a sine wave multiplied by a decaying amplitude. Zero decay keeps the amplitude fixed.",
      "两个方向都是正弦波，乘上随时间减小的振幅。衰减归零时振幅不变。"
    ],
    "note": [
      "The preview draws 18 cycles with decay, or one base cycle without it.",
      "有衰减时绘制 18 个基础周期，衰减为零时绘制一个。"
    ]
  },
  {
    "id": "HourWeave",
    "group": 6,
    "topics": "world clock timezone meeting calendar ics",
    "image": "preview.png",
    "zhImage": "preview.zh.png",
    "icon": "mark.svg",
    "title": [
      "Meeting times across three cities",
      "三城会议时间对照"
    ],
    "pitch": [
      "Find a meeting time that fits three workdays, even across midnight.",
      "三地日期可能不同，排一场都在上班时间内的会议。"
    ],
    "detail": [
      "Choose 30, 60 or 90 minutes and compare three local clocks on a UTC timeline. Save a shared slot as a calendar event.",
      "选择 30、60 或 90 分钟，沿 UTC 时间轴对照三座城市，把共同可用的时段导出为日历事件。"
    ],
    "example": [
      "Check the clocks in March",
      "三月的时差"
    ],
    "steps": [
      [
        "Keep New York, London and Berlin selected.",
        "保留纽约、伦敦和柏林。"
      ],
      [
        "Compare March 1 with March 16, 2026 at 14:00 UTC.",
        "将 UTC 时间选在 14:00，对比 2026 年 3 月 1 日与 16 日。"
      ],
      [
        "Read the New York time. The two sides of the Atlantic change clocks on different dates.",
        "留意纽约的时间。大西洋两岸切换夏令时的日期不同。"
      ]
    ],
    "followUp": {
      "title": [
        "Compare a half-hour zone",
        "对照半小时时区"
      ],
      "body": [
        "Select Mumbai and try 14:00 UTC. Its local clock reads 19:30. Move one column to the right to see 20:00.",
        "选择孟买，试试 UTC 14:00。当地时钟显示 19:30，向右移一列就到 20:00。"
      ]
    },
    "question": [
      "Does saving send invitations?",
      "保存会发邀请吗？"
    ],
    "answer": [
      "It downloads an ICS file for the selected duration. The event has no attendees and sends no invitations.",
      "按所选时长下载 ICS 文件。事件不包含参会人，也不会发送邀请。"
    ],
    "note": [
      "The window checks working hours only. It does not read calendars, holidays or weekends.",
      "只核对设定的工作时段，不读取日历，也不排除节假日和周末。"
    ]
  },
  {
    "id": "FoldCarton",
    "group": 5,
    "topics": "paper craft packaging svg dieline print",
    "image": "preview.png",
    "zhImage": "preview.zh.png",
    "icon": "mark.svg",
    "title": [
      "Printable carton nets",
      "纸盒展开图"
    ],
    "pitch": [
      "Set three dimensions and check whether the box will fit on one sheet before you cut.",
      "输入三个尺寸，先看看纸盒能不能放进一张纸。"
    ],
    "detail": [
      "Draw a folding carton with side panels, a glue tab and two tuck flaps. Export the cutting lines at millimeter scale.",
      "生成带侧板、粘贴边和插舌的展开图，按毫米导出裁切线与折线。"
    ],
    "example": [
      "Test a tea box",
      "做一个茶叶盒"
    ],
    "steps": [
      [
        "Choose A4 with width 64, depth 38 and height 65 mm.",
        "选 A4，宽 64、深 38、高 65 毫米。"
      ],
      [
        "Choose Landscape. Check the 216 × 161 mm net and save the SVG.",
        "选择横向，确认展开尺寸为 216 × 161 毫米，再保存 SVG。"
      ],
      [
        "Print at actual size. Check the 20 mm line with a ruler before cutting.",
        "按原尺寸打印，先用尺量一下 20 毫米校准线。"
      ]
    ],
    "followUp": {
      "title": [
        "Find the paper limit",
        "看看纸张的极限"
      ],
      "body": [
        "Increase the depth and watch both the height and the width of the flat net.",
        "加大深度，观察展开后的长和宽怎样一起变化。"
      ]
    },
    "question": [
      "Which lines should I crease?",
      "哪些线需要压折？"
    ],
    "answer": [
      "Fold on blue dashes and cut along the solid outline. Glue the narrow tab inside the opposite panel.",
      "蓝色虚线是折线，沿实线剪裁，窄粘贴边贴在对面侧板内侧。"
    ],
    "note": [
      "Designed for thin paper prototypes. No allowance for thick board or printer scaling.",
      "适合薄纸打样，没有计入厚纸板和打印缩放的误差。"
    ]
  }
]
