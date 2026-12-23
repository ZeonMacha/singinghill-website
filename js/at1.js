/*
  各作品正文修改处
  ================
  AT1（已发布）：
    at1DownloadUrl：网盘地址。
    at1Features：主页“补丁内容”列表。
    at1Updates：主页“最新更新”列表。
    at1Credits：Staff 页参与人员名单。
    at1Messages：Staff 页制作感言。
    at1Home / at1Download / at1Staff：三个页面的正文。

  其他作品（AT2 / AT3 / Ciel nosurge / Ar nosurge）：
    正文统一放在 SERIES_PAGES，结构与 AT1 三页完全相同，
    由 seriesHome / seriesDownload / seriesStaff 三个模板渲染。
    填好内容后，把 placeholderSeries(...) 换成写全字段的对象即可。
    downloadUrl 留空时，下载区的链接与提取码显示为占位且不可点击。
    group：制作人员页的「制作组名称」（原先的「参与人员」标题位置）。

  作品名与左侧副标题请在 js/content.js 修改。
  列表中每一项都要保留引号与逗号；HTML 标签只用于排版。
*/

const at1DownloadUrl = "https://pan.baidu.com/s/1Pj1ZFba0foAlAaJHZaocdw?pwd=0bms";

const at1Features = [
  "完全本地化菜单、剧情对话、技能动画、开头与结尾动画，并为剧情过场动画添加中文字幕。",
  "修复弥纱线事件绑定错误导致剧情无法推进的问题。",
  "修复安装启动事件条件错误导致功能无法解锁的问题。",
  "将原版未加入的缺号卡片添加到卡包。",
  "修复龙巢商店通行性设定错误导致的死机。",
  "修复道具「恢复核心」未绑定事件、使用无效的问题。",
  "修复红魔法用晶体暴击加成计算与异常状态施予判定。"
];

const at1Updates = [
  ["20250511.1", "修复红魔法用异常效果施予系晶体等级惩罚计算错误。"],
  ["20250506.1", "修复多处术语不一致；补丁器支持 The Best（SLPS-73249）版本，可能仍有 BUG。"],
  ["20241107.1", "修复红魔法用暴击提升系晶体无效，以及多处衍字、脱字。"],
  ["20241012.0", "修复第三女主潜入异常及多处笔误，建议更新。"]
];

const at1Credits = [
  ["主持", "巇岩"],
  ["翻译", "巇岩、星云nebulas、Lipsum、AkiraVoid、Lordvord、小狼、镜、明日启示、皮蛋粥、EREVitta、Kuroimomo、Twain_Z、黑二、盐巴、LunaLand、窖藏四千五、霸王、vittorio、清口之杏、叶子、Amlupta、北巷_hokukou、随风、抽风君"],
  ["游戏 ROM 逆向", "巇岩"],
  ["翻译协作工具", "寂听"],
  ["游戏文本导出", "Lipsum"],
  ["视频格式逆向", "星云nebulas"],
  ["图像裁切调整", "氷上の湖精"],
  ["世界观与语言学顾问", "AsforThisTime"],
  ["图像", "星云nebulas、巇岩"],
  ["视频", "星云nebulas"],
  ["一校", "巇岩、星云nebulas、Lipsum、窖藏四千五、弦音、盐巴、镜"],
  ["一测", "巇岩、星云nebulas、Twain_Z、灰椋鸟、ar-ciel"],
  ["二校（润色）", "巇岩、星云nebulas、小狼、AsforThisTime、Lipsum"],
  ["二测", "星云nebulas、巇岩"]
];

const at1Messages = [
  ["星云nebulas", "能陪我在汉化全系列的路上走到尽头么（？）"],
  ["Lipsum", "Was yea ra chs hymmnos mea, an yor."],
  ["寂听", "因为非常奇妙的缘分接触到了这个作品，只是做了点微小的工作"],
  ["氷上の湖精", "入坑的时候汉化都快搞完了，没帮上什么忙 (www"],
  ["AsforThisTime", "我最终所做的并不像我所承诺的那样多，抱歉。"],
  ["窖藏四千五", "我是马克西米利安·泰尔米多尔，也是企业连rank.1的奥次达尔瓦"],
  ["Twain_Z", "功成不在我。"],
  ["盐巴", "我是大一大二开始翻这个的，转眼都读研了。下一作（CnS或者AT3）真的翻得完吗？"],
  ["ar-ciel（伊茨特克）", "感谢在这个年代依旧能遇到如此热爱AT系列的各位，Was yea ra hymme mea ks maya gyen yeal."]
];

/* ── AT1 ─────────────────────────────────── */

function at1Home() {
  return `
    ${viewHead("Ar tonelico 本地化补丁")}
    <div class="home-intro">
      <p class="intro-motto">Was yea ra weel li wearequewie!</p>
      <p>十年……啊不，五年磨一剑。各位好，这里是《歌颂之丘计划》——魔塔大陆非官方本地化项目的发起人，巇岩。<br />历时五载，终于得以于今日将经组内三批人悉心雕琢的成品呈予各位——</p>
    </div>
    <p class="lead home-summary">AT1 非官方本地化补丁现已发布，覆盖菜单、剧情对话、技能动画与片头片尾动画。</p>

    <h2>补丁内容</h2>
    <ol class="feature-items">
      ${at1Features.map((x) => `<li>${x}</li>`).join("")}
    </ol>

    <h2>最新更新</h2>
    <dl class="updates">
      ${at1Updates.map(([date, text]) => `<div class="update"><dt>${date}</dt><dd>${text}</dd></div>`).join("")}
    </dl>`;
}

function at1Download() {
  return `
    ${viewHead("下载与补丁教程")}
    <div class="download-hero">
      <div class="dl-head">
        <a class="big-link" href="${at1DownloadUrl}" target="_blank" rel="noopener noreferrer">百度网盘下载</a>
        <div class="dl-code" role="button" tabindex="0" title="点击复制提取码"><span class="dl-code-label">提取码</span><span class="dl-code-value">0bms</span></div>
      </div>
      <dl class="dl-meta">
        <div><dt>适用镜像</dt><dd>日版、美版、欧版</dd></div>
        <div><dt>主要支持</dt><dd>日版</dd></div>
      </dl>
    </div>

    <div class="notice">
      补丁直接修改原镜像，失败可能导致镜像损坏。请先备份完整镜像，并在补丁器中选择「实行 → 备份」备份主程序。
    </div>

    <h2>安装步骤</h2>
    <ol class="instructions">
      <li>从自己的 AT1 光碟制作 ISO 镜像。</li>
      <li>在补丁器主界面点击「选择镜像」。</li>
      <li>如需高级设置，打开「文件 → 偏好」。美版、欧版请在修补前选择日语或英语配音；完成后无法在游戏内切换。</li>
      <li>确认设置与备份完毕，点击「修补」。</li>
      <li>若主程序出现问题，可尝试「实行 → 恢复」。完整镜像损坏时请使用事先保留的镜像备份。</li>
    </ol>

    <p class="empty-note">不提供原始镜像，请以正当方式获取。</p>`;
}

function at1Staff() {
  return `
    ${viewHead("制作名单与感言")}
    <h2>SingingHill Project</h2>
    <dl class="staff-list">
      ${at1Credits.map(([role, names]) => `<div class="staff-row"><dt>${role}</dt><dd>${names}</dd></div>`).join("")}
    </dl>

    <p class="thanks">Infel yora.</p>

    <h2>感言</h2>
    <dl class="staff-messages">
      ${at1Messages.map(([name, message]) => `<div class="msg"><dt>${name}</dt><dd>${message}</dd></div>`).join("")}
    </dl>`;
}

/* ── 其他作品：套用 AT1 三页结构 ─────────────── */

/* 三个模板与 at1Home / at1Download / at1Staff 的结构一一对应，只是把文案换成参数，
   让其他作品复用同一套版式。 */
function seriesHome(d) {
  return `
    ${viewHead(d.title)}
    <div class="home-intro">
      <p class="intro-motto">${d.motto}</p>
      <p>${d.intro}</p>
    </div>
    <p class="lead home-summary">${d.summary}</p>

    <h2>补丁内容</h2>
    <ol class="feature-items">
      ${d.features.map((x) => `<li>${x}</li>`).join("")}
    </ol>

    <h2>最新更新</h2>
    <dl class="updates">
      ${d.updates.map(([date, text]) => `<div class="update"><dt>${date}</dt><dd>${text}</dd></div>`).join("")}
    </dl>`;
}

function seriesDownload(d) {
  const link = d.downloadUrl
    ? `<a class="big-link" href="${d.downloadUrl}" target="_blank" rel="noopener noreferrer">${d.downloadLabel}</a>`
    : `<a class="big-link" aria-disabled="true">${d.downloadLabel}</a>`;
  const code = d.downloadUrl
    ? `<div class="dl-code" role="button" tabindex="0" title="点击复制提取码"><span class="dl-code-label">提取码</span><span class="dl-code-value">${d.code}</span></div>`
    : `<div class="dl-code" aria-disabled="true"><span class="dl-code-label">提取码</span><span class="dl-code-value">${d.code}</span></div>`;
  return `
    ${viewHead("下载与补丁教程")}
    <div class="download-hero">
      <div class="dl-head">
        ${link}
        ${code}
      </div>
      <dl class="dl-meta">
        <div><dt>适用镜像</dt><dd>${d.mirrors}</dd></div>
        <div><dt>主要支持</dt><dd>${d.primary}</dd></div>
      </dl>
    </div>

    <div class="notice">
      ${d.notice}
    </div>

    <h2>安装步骤</h2>
    <ol class="instructions">
      ${d.steps.map((x) => `<li>${x}</li>`).join("")}
    </ol>

    <p class="empty-note">${d.note}</p>`;
}

function seriesStaff(d) {
  return `
    ${viewHead("制作名单与感言")}
    <h2>${d.group}</h2>
    <dl class="staff-list">
      ${d.credits.map(([role, names]) => `<div class="staff-row"><dt>${role}</dt><dd>${names}</dd></div>`).join("")}
    </dl>

    <p class="thanks">${d.thanks}</p>

    <h2>感言</h2>
    <dl class="staff-messages">
      ${d.messages.map(([name, message]) => `<div class="msg"><dt>${name}</dt><dd>${message}</dd></div>`).join("")}
    </dl>`;
}

/* 占位文案：字段与 AT1 三页一一对应，填内容时整段替换成写全字段的对象。
   group 是制作组名称，各作品不同；AT1 是 SingingHill Project。 */
function placeholderSeries(name) {
  return {
    title: `${name} 本地化补丁`,
    group: "【制作组占位符】",
    motto: "占位符",
    intro: "占位符",
    summary: "占位符",
    features: ["占位符"],
    updates: [["占位符", "占位符"]],
    downloadLabel: "占位符",
    downloadUrl: "",
    code: "占位符",
    mirrors: "占位符",
    primary: "占位符",
    notice: "占位符",
    steps: ["占位符"],
    note: "占位符",
    credits: [["占位符", "占位符"]],
    thanks: "占位符",
    messages: [["占位符", "占位符"]]
  };
}

const SERIES_PAGES = {
  at2: placeholderSeries("Ar tonelico II"),
  at3: placeholderSeries("Ar tonelico III"),
  ciel: placeholderSeries("Ciel nosurge"),
  arn: placeholderSeries("Ar nosurge")
};
