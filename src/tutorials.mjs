// Hands-on examples for each project. Keep both languages in the search index.
export const tutorials = {
  MapDoctor: {
    title: ['Ask for one move', '卡住时只看下一步'],
    body: [
      'Enter Playtest and press H. The highlighted tile is the first move on a shortest route from your current position. The count includes that move. Walk to the tile yourself, or press H again to hide the hint.',
      '进入试玩后按 H。地图上会框出从当前位置走最短路线要踩的下一格，剩余步数包含这一步。你可以自己走过去，也可以再按 H 收起提示。'
    ]
  },
  GameForge: {
    title: ['Compare six seed variants', '挑一块轮廓合适的岩石'],
    body: [
      'Choose Mossy rocks and enter seed 42. Open Seed variants to compare 43 through 48 from the same angle. Choose Next set and apply 49. Undo once to return to 42.',
      '选「苔藓岩石」，输入种子 42。打开「种子变体」，从同一角度对比 43 到 48。切到下一组，应用 49，撤销一次就能回到 42。'
    ]
  },
  SprigFrames: {
    title: ['Replace a color across frames', '一口气替换多帧里的同一色号'],
    body: [
      'Generate the oak with seed 4820. On frame one, open Replace color index with C and try 10 → 21. Compare the 232 matching pixels in this frame with 1,372 across all six frames. Undo once to restore them all.',
      '用种子 4820 生成橡树。在第一帧按 C 打开「替换颜色索引」，试试 10 → 21。当前帧匹配 232 个像素，切到全部帧会匹配 1,372 个。替换后只需撤销一次就能全部还原。'
    ]
  },
  BounceQuill: {
    title: ['Measure the bounce', '量一量卡片弹过了多远'],
    body: [
      'In Swipe Stack, pin the default curve and lower damping from 19 to 12. Overshoot rises from 12.5% to 31.1%. The spring takes 639 ms to settle within 2% of its target, up from 339 ms.',
      '在「滑动卡片堆」固定默认曲线，把阻尼从 19 调到 12。最大超调从 12.5% 增至 31.1%，进入并保持在目标值 ±2% 范围内的时间从 339 毫秒增至 639 毫秒。'
    ]
  },
  LaunchStudio: {
    title: ['Loop a single scene', '反复看一个镜头的转场'],
    body: [
      'In Orbit Launch, select the second scene and turn on Loop scene. Watch the transition at the end of the highlighted range. Choose another scene to move the loop. Video export still renders the full timeline.',
      '在 Orbit Launch 示例里选中第二个镜头，开启「循环镜头」，观察高亮区间结尾处的转场。点另一个镜头即可切换循环范围。导出视频时仍会渲染整条时间轴。'
    ]
  },
  MediaInspector: {
    title: ['Compare two exact frames', '对照两帧，找出飞鸟的位置变化'],
    body: [
      'Press G and jump to frame 145 in Ember Lake. When Exact frame appears, select Compare A/B. Jump to 151 and drag the divider across the birds. The frames are six steps or 250 ms apart.',
      '在《余晖湖》按 G 跳到第 145 帧，等「精确帧」出现后打开「A/B 对照」。再跳到第 151 帧，拖动分隔线观察飞鸟。这两帧相差 6 帧，也就是 250 毫秒。'
    ]
  },
  AntiSlop: {
    title: ['Edit just one passage', '只改选中的一句'],
    body: [
      'Paste “甲又再次回家。乙又再次出门。” Select the second sentence and choose 选区批量校对. Check the suggested edit and apply it. The first sentence stays as written. Undo restores the original selection.',
      '输入「甲又再次回家。乙又再次出门。」只选第二句，点「选区批量校对」。勾选建议并应用，第一句会保持原样。撤销后还能找回刚才的选区。'
    ]
  },
  Web2Context: {
    title: ['Download one section with its footnotes', '从大纲里单独取一节'],
    body: [
      'Load 水尺手记 and open 正文大纲. Select 第一轮读数 and download that section. Its subheadings, table and cited footnote travel with it. The top download button still saves the full article.',
      '载入「水尺手记」，从「正文大纲」选择「第一轮读数」，下载这一节。小标题、表格和本节引用的脚注会一起保留。顶栏的「下载全文」仍会保存整篇文章。'
    ]
  },
  ProofKite: {
    title: ['Save both experiments on one slide', '把参考图和实验图放在同一张课件里'],
    body: [
      'Pin the 3–4–5 triangle, then make both legs 4. Open PNG and choose the comparison option. The 2560 × 1440 image shows the pinned triangle on the left and the new one on the right.',
      '固定边长为 3、4、5 的三角形，再把两条直角边都调成 4。打开 PNG，选择「导出对比图」。在 2560 × 1440 的图片中，左边是固定参考，右边是当前实验。'
    ]
  },
  RidgePostmark: {
    title: ['Swap the two postcards', '把对照卡换回来接着画'],
    body: [
      'Pin North Cascades, change the light and edit the name. Swap to make the pinned scene editable while the new one becomes your reference. Swap again to go back.',
      '给 North Cascades 留一张对照，改动光线和文字。点「交换两张」继续编辑原来的明信片，刚改好的版本会变成对照卡。再交换一次即可回去。'
    ]
  },
  SeamLattice: {
    title: ['Inspect a seam pixel by pixel', '放大接缝，核对两侧像素'],
    body: [
      'On the sample, choose Left / right and select the gap at Y = 466–470. The zoom view pairs pixel (799, 466) with (0, 466) on the next tile. Step through the rows to compare their colors.',
      '在示例里选择「左右边」，点差值列表里的 Y = 466–470。放大图会把 (799, 466) 和下一块的 (0, 466) 并排显示。逐行移动，查看两侧颜色的差别。'
    ]
  },
  DitherHarbor: {
    title: ['Mix your own four inks', '用色值调一组专属四色'],
    body: [
      'Enter #965CDD below a swatch and move the divider to inspect the violet dots. Try deleting the last digit. Export pauses until the color is complete. Press Esc in the field to restore the last valid ink.',
      '在一个色块下方输入 #965CDD，拖动分隔线看紫色网点。删掉最后一位试试，色值不完整时会暂停导出。在输入框按 Esc 即可恢复上一个有效颜色。'
    ]
  },
  IsoSprout: {
    title: ['Save an editable island', '下次从同一角度继续搭建'],
    body: [
      'Raise a coral block, rotate the island and choose Save project. Open the JSON in a fresh tab to recover all 81 columns and the viewing angle. Export SVG when you want the illustration.',
      '垒一块珊瑚，旋转岛屿后点「保存工程」。在新页面打开这个 JSON，81 格的高度、材质和小岛朝向都会恢复。需要插图时再导出 SVG。'
    ]
  },
  PlotForks: {
    title: ['Find a route to Secret cove', '让玩家走到隐秘海湾'],
    body: [
      'Select Deck on the map and append “, Secret cove” to its line. All four endings are now reachable. Choose Secret cove under Shortest route and press Next step three times to play through the new branch.',
      '点地图里的「甲板」，在这一行末尾补上「，隐秘海湾」。现在四个结局都能到达。选中「隐秘海湾」，沿最短路线连点三次「下一步」，走完新分支。'
    ]
  },
  TwigCompare: {
    title: ['Match array items by ID', '按 ID 跟踪换过位置的记录'],
    body: [
      'Choose Try matching by id. Two cargo items moved. Check the three changes, then filter by A1 to follow one item. The full report includes all changes, matched pairs and warnings, even with the filter on.',
      '打开按 id 匹配的示例。两件货物调换了位置，实际差异有三处。输入 A1 追踪其中一件。筛选只影响屏幕显示，完整报告始终包含全部差异、配对和警告。'
    ]
  },
  CueTrellis: {
    title: ['Correct gradual subtitle drift', '用双点校时修正逐渐累积的偏差'],
    body: [
      'Load the example and choose Two-point sync. Leave the first cue at 00:00:00,650 and move the fifth to 00:00:09,010. Before trimming, the third cue now runs from 00:00:04,500 to 00:00:06,799.',
      '载入示例并选「双点校时」。第一句保留在 00:00:00,650，把第五句移到 00:00:09,010。先不截短重叠，第三句的起止时间会变成 00:00:04,500 和 00:00:06,799。'
    ]
  },
  TypeMarina: {
    title: ['Adapt a poster for a phone', '把方形封面改成手机竖版'],
    body: [
      'Center the headline on a square, then switch to 9:16 and align it right. Check the measured type size below the preview. The tall PNG is 1800 × 3200 pixels and leaves out the grid.',
      '先选方形，让标题居中，再切到 9∶16 竖版并右对齐。对比预览下方的实际字号。竖版 PNG 为 1800 × 3200 像素，导出时会去掉网格。'
    ]
  },
  OrbitNib: {
    title: ['Keep just part of a curve', '只保存笔尖已经走过的线条'],
    body: [
      'Pause at 37.5% and save the current path as SVG. Export the full curve too. Open the files side by side to see where the line crosses itself later in the drawing.',
      '把绘制进度停在 37.5%，导出当前进度的 SVG，再导出完整曲线。把两个文件放在一起，观察后半程的线条在哪些地方又穿过了原来的轨迹。'
    ]
  },
  HourWeave: {
    title: ['Check a meeting across midnight', '核对跨日会议的结束日期'],
    body: [
      'Select Mumbai and set work hours to 00:00–24:00. Choose 18:00 UTC for 90 minutes. In Mumbai the meeting starts at 23:30 and ends at 01:00 the next day. Check both dates before saving the ICS.',
      '选择孟买，把工作时间设为 00:00–24:00。选 UTC 18:00 开始，时长 90 分钟。孟买当地从 23:30 开到次日 01:00。保存 ICS 前核对起止日期。'
    ]
  },
  FoldCarton: {
    title: ['Fit a tall carton on A4', '试试高纸盒怎样放进 A4 纸'],
    body: [
      'Try 45 × 50 × 150 mm on A4. Portrait fits at about 96.04%. Apply the suggested scale to shrink the box, or restore actual size and change the dimensions. The calibration line stays 20 mm.',
      '在 A4 上试试 45 × 50 × 150 毫米的纸盒。纵向最多可放到原尺寸的约 96.04%。点「应用等比例缩小」才会改变成品尺寸，也可以恢复原尺寸再调整。校准线始终是 20 毫米。'
    ]
  }
}
