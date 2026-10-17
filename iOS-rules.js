const bundle = {
  "com.meituan.imeituan": "美团",
  "com.apple.MobileSMS": "信息",
  "com.apple.weather": "天气",
  "com.apple.MobileAddressBook": "通讯录",
  "com.apple.mobilesafari": "Safari 浏览器",
  "com.apple.ShortcutsActions": "快捷指令操作扩展",
  "com.apple.mobilephone": "电话",
  "com.tencent.xin": "微信",
  "com.apple.mobileslideshow": "照片",
  "com.max.xiaoheihe": "小黑盒",
  "com.apple.Health": "健康",
  "com.apple.TestFlight": "TestFlight",
  "com.alipay.iphoneclient": "支付宝",
  "com.apple.camera": "相机",
  "com.apple.Translate": "翻译",
  "com.apple.Music": "音乐",
  "com.neo.DeviceMonitor": "Device Monitor",
  "com.apple.Passwords": "密码",
  "com.apple.Maps": "地图",
  "com.apple.DocumentsApp": "文件",
  "com.apple.games": "游戏中心",
  "com.bilibili.inter": "哔哩哔哩国际版",
  "com.atebits.Tweetie2": "X / Twitter",
  "com.apple.shortcuts": "快捷指令",
  "com.tencent.mqq": "QQ",
  "com.tencent.smoba": "王者荣耀",
  "com.google.gemini": "Google Gemini",
  "com.ss.iphone.ugc.Aweme": "抖音",
  "com.ss.iphone.article.News": "今日头条",
  "com.shanghaiqiangshu.Xiaohongshu": "小红书",
  "com.taobao.taobao4iphone": "淘宝",
  "com.jingdong.app.mall": "京东",
  "com.xunmeng.pinduoduo": "拼多多",
  "com.sina.weibo": "微博",
  "com.netease.cloudmusic": "网易云音乐",
  "com.tencent.live4iphone": "腾讯视频",
  "com.qiyi.iphone": "爱奇艺",
  "com.youku.YouKu": "优酷",
  "com.tencent.wemeet": "腾讯会议",
  "com.alibaba.DingTalk": "钉钉",
  "com.baidu.searchbox": "百度",
  "com.autonavi.amap": "高德地图",
  "com.ss.iphone.ugc.Feiliao": "剪映",
  "com.tencent.xin.pro": "微信分身/企业微信",
  "com.tencent.karaoke": "全民K歌",
  "com.ss.chime": "TikTok",
  "com.zhiliaoapp.musically": "TikTok (历史包名)",
  "com.facebook.Facebook": "Facebook",
  "com.banyantree.LinkedInIndia": "LinkedIn",
  "com.toyopagroup.picaboo": "Snapchat",
  "com.instagram.da": "Instagram",
  "com.bilibili.app.in": "哔哩哔哩 (国内版)",
  "com.microsoft.Office.Word": "Microsoft Word",
  "com.microsoft.Excel": "Microsoft Excel",
  "com.openai.chatgpt": "ChatGPT",
  "com.meituan.takeout": "美团外卖",
  "com.eleme.Inhouse": "饿了么",
  "com.didichuxing.pda": "滴滴出行",
  "com.didaglobal.pda": "嘀嗒出行",
  "com.chexiang.helloglobal": "哈啰",
  "com.tianya.trip": "携程旅行",
  "com.Qunar.InHouse.QunarAbnormal": "去哪儿旅行",
  "com.tongcheng.travel": "同程旅行",
  "com.zhihu.ios": "知乎",
  "com.douban.frodo": "豆瓣",
  "com.coolapk.market": "酷安",
  "com.hupu.shihuo": "识货",
  "com.hupu.games": "虎扑",
  "com.netease.vopen": "网易公开课",
  "com.netease.mail": "网易邮箱大师",
  "com.tencent.QQMail": "QQ邮箱",
  "com.kingsoft.www.office": "WPS Office",
  "com.tencent.mqqgame": "掌上英雄联盟",
  "com.tencent.tmgp.pubgmhd": "和平精英",
  "com.miHoYo.Yuanshen": "原神",
  "com.miHoYo.hkrpg": "崩坏：星穹铁道",
  "com.netease.g10": "阴阳师",
  "com.netease.cloudgame": "网易云游戏",
  "com.duowan.kiwi": "虎牙直播",
  "com.wanda.douyu": "斗鱼直播",
  "com.ximalaya.ting": "喜马拉雅",
  "com.tencent.QQMusic": "QQ音乐",
  "com.kugou.shoujibang": "酷狗音乐",
  "com.kuwo.player": "酷我音乐",
  "com.apple.store": "Apple Store",
  "com.apple.iBooks": "图书 (Apple Books)",
  "com.apple.podcasts": "播客 (Apple Podcasts)",
  "com.apple.Fitness": "健身 (Fitness)",
  "com.apple.Home": "家庭 (Home)",
  "com.apple.calculator": "计算器",
  "com.apple.reminders": "提醒事项",
  "com.apple.mobilenotes": "备忘录",
  "com.google.Drive": "Google Drive",
  "com.google.Gmail": "Gmail",
  "com.google.Maps": "Google Maps",
  "com.google.ios.youtube": "YouTube",
  "com.netflix.Netflix": "Netflix",
  "com.spotify.client": "Spotify",
  "com.valvesoftware.SteamKey": "Steam Mobile",
  "com.epicgames.EpicGamesStore": "Epic Games Store",
  "org.telegram.Telegram-iOS": "Telegram",
};
const fileInput = document.getElementById("fileInput");
const bundleInput = document.getElementById("bundleInput");
const startBtn = document.getElementById("startBtn");
const statusEl = document.getElementById("status");
const logEl = document.getElementById("log");
const downloadLink = document.getElementById("downloadLink");
const outNameInput = document.getElementById("outName");
const clearBtn = document.getElementById("clearBtn");
const formatRadios = document.querySelectorAll('input[name="format"]');

const FORMAT_EXT = {
  surge: ".list",
  loon: ".list",
  qx: ".conf",
  clash: ".yaml",
  v2rayn: ".json",
};

const FORMAT_NAME = {
  surge: "Surge",
  loon: "Loon",
  qx: "QuantumultX",
  clash: "Clash",
  v2rayn: "V2RayN",
};

function getSelectedFormat() {
  var radios = document.querySelectorAll('input[name="format"]');
  for (var i = 0; i < radios.length; i++) {
    if (radios[i].checked) return radios[i].value;
  }
  return "surge";
}

function updateOutputName() {
  var bundleID = bundleInput.value;
  var fmt = getSelectedFormat();
  var ext = FORMAT_EXT[fmt] || ".txt";
  if (!bundleID) {
    outNameInput.value = "domains" + ext;
    return;
  }
  var name = bundleID === "__ALL__" ? "全部App" : (bundle[bundleID] || bundleID);
  outNameInput.value = name + ext;
}

bundleInput.addEventListener("change", updateOutputName);
var formatRadiosArr = document.querySelectorAll('input[name="format"]');
for (var j = 0; j < formatRadiosArr.length; j++) {
  formatRadiosArr[j].addEventListener("change", updateOutputName);
}

function appendLog(line) {
  logEl.value += line + "\n";
  logEl.scrollTop = logEl.scrollHeight;
}

function isIPv4(domain) {
  var ipv4Regex = /^(\d{1,3}\.){3}\d{1,3}$/;
  return ipv4Regex.test(domain);
}

function isIPv6(domain) {
  var ipv6Part = domain.split("/")[0].replace(/[\[\]]/g, "");
  var ipv6Regex =
    /^(([0-9a-fA-F]{1,4}:){7,7}[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,7}:|([0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,5}(:[0-9a-fA-F]{1,4}){1,2}|([0-9a-fA-F]{1,4}:){1,4}(:[0-9a-fA-F]{1,4}){1,3}|([0-9a-fA-F]{1,4}:){1,3}(:[0-9a-fA-F]{1,4}){1,4}|([0-9a-fA-F]{1,4}:){1,2}(:[0-9a-fA-F]{1,4}){1,5}|[0-9a-fA-F]{1,4}:((:[0-9a-fA-F]{1,4}){1,6})|:((:[0-9a-fA-F]{1,4}){1,7}|:)|fe80:(:[0-9a-fA-F]{0,4}){0,4}%[0-9a-zA-Z]{1,}|::(ffff(:0{1,4}){0,1}:){0,1}((25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])\.){3,3}(25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])|([0-9a-fA-F]{1,4}:){1,4}:((25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])\.){3,3}(25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9]))$/;
  return ipv6Regex.test(ipv6Part);
}

function isIP(domain) {
  return isIPv4(domain) || isIPv6(domain);
}

// 过滤虚拟网卡/内网/保留IP，这些不应出现在分流规则中
function isReservedIP(ipStr) {
  var baseIP = ipStr.split("/")[0];
  var parts = baseIP.split(".");
  if (parts.length !== 4) return false;
  var first = parseInt(parts[0], 10);
  var second = parseInt(parts[1], 10);
  var third = parseInt(parts[2], 10);

  // 0.0.0.0/8 - 本网络
  if (first === 0) return true;
  // 10.0.0.0/8 - 内网 A 类
  if (first === 10) return true;
  // 100.64.0.0/10 - CGN 运营商级NAT
  if (first === 100 && second >= 64 && second <= 127) return true;
  // 127.0.0.0/8 - 本地回环
  if (first === 127) return true;
  // 169.254.0.0/16 - 链路本地
  if (first === 169 && second === 254) return true;
  // 172.16.0.0/12 - 内网 B 类
  if (first === 172 && second >= 16 && second <= 31) return true;
  // 192.168.0.0/16 - 内网 C 类
  if (first === 192 && second === 168) return true;
  // 192.0.0.0/24 - IETF 协议分配
  if (first === 192 && second === 0 && third === 0) return true;
  // 192.0.2.0/24 - TEST-NET-1 文档测试
  if (first === 192 && second === 0 && third === 2) return true;
  // 198.18.0.0/15 - Surge/Clash/Loon 等代理工具的 TUN 虚拟网卡地址
  if (first === 198 && (second === 18 || second === 19)) return true;
  // 198.51.100.0/24 - TEST-NET-2 文档测试
  if (first === 198 && second === 51 && third === 100) return true;
  // 203.0.113.0/24 - TEST-NET-3 文档测试
  if (first === 203 && second === 0 && third === 113) return true;
  // 224.0.0.0/4 - 多播地址
  if (first >= 224 && first <= 239) return true;
  // 240.0.0.0/4 - 保留地址
  if (first >= 240) return true;

  return false;
}

// 过滤 IPv6 保留/特殊地址
function isReservedIPv6(ipStr) {
  var baseIP = ipStr.split("/")[0].replace(/[\[\]]/g, "").toLowerCase();
  // 链路本地 fe80::
  if (baseIP.indexOf("fe80:") === 0) return true;
  // 回环 ::1
  if (baseIP === "::1" || baseIP === "0:0:0:0:0:0:0:1") return true;
  // 未指定 ::
  if (baseIP === "::" || baseIP === "0:0:0:0:0:0:0:0") return true;
  // 唯一本地 fc00::/7
  if (baseIP.indexOf("fc") === 0 || baseIP.indexOf("fd") === 0) return true;
  // 多播 ff00::
  if (baseIP.indexOf("ff") === 0) return true;
  return false;
}

function aggregateIPsTo24(ipArray) {
  var ipv4Regex = /^(\d{1,3}\.){3}\d{1,3}$/;
  var prefixMap = Object.create(null);
  var others = [];
  for (var i = 0; i < ipArray.length; i++) {
    var ip = ipArray[i];
    if (ipv4Regex.test(ip)) {
      var parts = ip.split(".");
      var prefix = parts[0] + "." + parts[1] + "." + parts[2];
      if (!prefixMap[prefix]) prefixMap[prefix] = [];
      prefixMap[prefix].push(ip);
    } else {
      others.push(ip);
    }
  }
  var result = [];
  var keys = Object.keys(prefixMap).sort();
  for (var k = 0; k < keys.length; k++) {
    var p = keys[k];
    var arr = prefixMap[p];
    if (arr.length > 2) {
      result.push(p + ".0/24");
    } else {
      arr.sort(function(a, b) { return a.localeCompare(b); });
      for (var m = 0; m < arr.length; m++) result.push(arr[m]);
    }
  }
  return result.concat(others.sort());
}

function getRecordBundleID(record) {
  if (!record || typeof record !== "object") return "";
  if (typeof record.bundleID === "string" && record.bundleID.trim()) {
    return record.bundleID.trim();
  }
  if (record.accessor && typeof record.accessor.identifier === "string") {
    return record.accessor.identifier.trim();
  }
  return "";
}

function analyzeReport(ndjsonText) {
  var networkIdentifiers = {};
  var accessIdentifiers = {};
  var stats = { lines: 0, invalid: 0, network: 0, access: 0, domains: 0 };
  var lines = ndjsonText.split("\n");
  for (var i = 0; i < lines.length; i++) {
    var line = lines[i].trim();
    if (!line) continue;
    stats.lines++;
    try {
      var record = JSON.parse(line);
      var identifier = getRecordBundleID(record);
      if (record.type === "networkActivity" || record.domain) {
        stats.network++;
        if (record.domain) stats.domains++;
        if (identifier) networkIdentifiers[identifier] = true;
      } else if (record.type === "access" || record.accessor) {
        stats.access++;
        if (identifier) accessIdentifiers[identifier] = true;
      }
    } catch (error) {
      stats.invalid++;
    }
  }
  return {
    networkIdentifiers: Object.keys(networkIdentifiers).sort(),
    accessIdentifiers: Object.keys(accessIdentifiers).sort(),
    stats: stats,
  };
}

function generateSurgeOutput(domains, aggregatedIPv4, ipv6s) {
  var lines = [];
  for (var i = 0; i < domains.length; i++) lines.push("DOMAIN," + domains[i]);
  for (var i = 0; i < aggregatedIPv4.length; i++) lines.push("IP-CIDR," + aggregatedIPv4[i] + ",no-resolve");
  for (var i = 0; i < ipv6s.length; i++) lines.push("IP-CIDR6," + ipv6s[i] + ",no-resolve");
  return lines;
}

function generateLoonOutput(domains, aggregatedIPv4, ipv6s) {
  var lines = [];
  for (var i = 0; i < domains.length; i++) lines.push("DOMAIN," + domains[i]);
  for (var i = 0; i < aggregatedIPv4.length; i++) lines.push("IP-CIDR," + aggregatedIPv4[i] + ",no-resolve");
  for (var i = 0; i < ipv6s.length; i++) lines.push("IP-CIDR6," + ipv6s[i] + ",no-resolve");
  return lines;
}

function generateQXOutput(domains, aggregatedIPv4, ipv6s) {
  // Quantumult X 原生格式：小写 + 空格
  var lines = [];
  for (var i = 0; i < domains.length; i++) lines.push("host, " + domains[i]);
  for (var i = 0; i < aggregatedIPv4.length; i++) lines.push("ip-cidr, " + aggregatedIPv4[i] + ", no-resolve");
  for (var i = 0; i < ipv6s.length; i++) lines.push("ip-cidr6, " + ipv6s[i] + ", no-resolve");
  return lines;
}

function generateClashOutput(domains, aggregatedIPv4, ipv6s) {
  var lines = ["payload:"];
  for (var i = 0; i < domains.length; i++) lines.push("  - DOMAIN," + domains[i]);
  for (var i = 0; i < aggregatedIPv4.length; i++) lines.push("  - IP-CIDR," + aggregatedIPv4[i]);
  for (var i = 0; i < ipv6s.length; i++) lines.push("  - IP-CIDR6," + ipv6s[i]);
  return lines;
}

function generateV2RayNOutput(domains, aggregatedIPv4, ipv6s) {
  var items = [];
  for (var i = 0; i < domains.length; i++) items.push('"domain:' + domains[i] + '"');
  for (var i = 0; i < aggregatedIPv4.length; i++) items.push('"ip:' + aggregatedIPv4[i] + '"');
  for (var i = 0; i < ipv6s.length; i++) items.push('"ip:' + ipv6s[i] + '"');
  // 输出 JSON 数组，可直接用于 V2Ray routing.rules[].domain / .ip
  var lines = ["["];
  for (var j = 0; j < items.length; j++) {
    var comma = (j < items.length - 1) ? "," : "";
    lines.push("  " + items[j] + comma);
  }
  lines.push("]");
  return lines;
}

var FORMAT_GENERATORS = {
  surge: generateSurgeOutput,
  loon: generateLoonOutput,
  qx: generateQXOutput,
  clash: generateClashOutput,
  v2rayn: generateV2RayNOutput,
};

function recordMatchesTarget(data, targetBundleID) {
  return targetBundleID === "__ALL__" || getRecordBundleID(data) === targetBundleID;
}

function collectNetworkDomain(data, targetBundleID, unique) {
  if (!data || !recordMatchesTarget(data, targetBundleID)) return false;
  if (typeof data.domain !== "string" || !data.domain.trim()) return false;
  unique[data.domain.trim()] = true;
  return true;
}

function processFile(file, targetBundleID, format) {
  return new Promise(function(resolve) {
    appendLog("开始处理：" + file.name);
    appendLog("输出格式：" + (FORMAT_NAME[format] || format));
    statusEl.textContent = targetBundleID === "__ALL__"
      ? "正在提取全部 App 的网络请求"
      : "正在筛选 bundleID: \"" + targetBundleID + "\"";

    var unique = {};
    var lineCount = 0;
    var matchedCount = 0;

    function processText(text) {
      var lines = text.split(/\r?\n/);
      for (var i = 0; i < lines.length; i++) {
        lineCount++;
        var line = lines[i];
        if (!line.trim()) continue;
        try {
          var data = JSON.parse(line);
          if (collectNetworkDomain(data, targetBundleID, unique)) matchedCount++;
        } catch (e) { /* ignore */ }
      }

      statusEl.textContent = "完成：共读取 " + lineCount + " 行，匹配 " + matchedCount + " 条网络活动，提取 " + Object.keys(unique).length + " 个不重复记录";
      appendLog(statusEl.textContent);

      var sorted = Object.keys(unique).sort();
      var ipv4s = [];
      var ipv6s = [];
      var domains = [];
      var filteredIPs = [];
      for (var j = 0; j < sorted.length; j++) {
        var s = sorted[j];
        if (isIPv4(s)) {
          if (isReservedIP(s)) { filteredIPs.push(s); }
          else { ipv4s.push(s); }
        } else if (isIPv6(s)) {
          if (isReservedIPv6(s)) { filteredIPs.push(s); }
          else { ipv6s.push(s); }
        } else {
          domains.push(s);
        }
      }
      if (filteredIPs.length > 0) {
        appendLog("已过滤 " + filteredIPs.length + " 条虚拟/保留 IP:" + filteredIPs.slice(0, 10).join(", ") + (filteredIPs.length > 10 ? " ..." : ""));
      }
      var aggregatedIPv4 = aggregateIPsTo24(ipv4s);

      var generator = FORMAT_GENERATORS[format] || generateSurgeOutput;
      var outputLines = generator(domains, aggregatedIPv4, ipv6s);

      var content = outputLines.join("\n") + (outputLines.length ? "\n" : "");
      var blob = new Blob([content], { type: "text/plain;charset=utf-8" });
      var url = URL.createObjectURL(blob);
      downloadLink.href = url;
      downloadLink.download = outNameInput.value || "output.txt";
      downloadLink.textContent = "下载 " + (outNameInput.value || "output.txt") + " (" + outputLines.length + " 条)";
      downloadLink.style.display = "inline-block";

      if (outputLines.length > 0) {
        appendLog("前 100 条示例 (" + (FORMAT_NAME[format] || format) + " 格式):");
        var limit = Math.min(100, outputLines.length);
        for (var k = 0; k < limit; k++) appendLog(outputLines[k]);
      } else {
        appendLog("未找到匹配记录");
      }
      resolve();
    }

    if (file.stream) {
      var reader = file.stream().getReader();
      var decoder = new TextDecoder("utf-8");
      reader.read().then(function handleChunk(result) {
        var buf = "";
        function proc(result) {
          if (result.value) {
            buf += decoder.decode(result.value, { stream: true });
          }
          if (result.done) {
            // Flush remaining
            buf += decoder.decode();
            processText(buf);
            return;
          }
          var parts = buf.split(/\r?\n/);
          buf = parts.pop();
          for (var i = 0; i < parts.length; i++) {
            lineCount++;
            var line = parts[i];
            if (!line.trim()) continue;
            try {
              var data = JSON.parse(line);
              if (collectNetworkDomain(data, targetBundleID, unique)) matchedCount++;
            } catch (e) { /* ignore */ }
          }
          if (lineCount % 2000 === 0) {
            statusEl.textContent = "已读取 " + lineCount + " 行，已匹配 " + Object.keys(unique).length + " 个域名";
          }
          return reader.read().then(proc);
        }
        return proc(result);
      });
    } else {
      appendLog("当前浏览器不支持文件流式读取，正在一次性加载整个文件（内存风险）...");
      file.text().then(function(text) {
        processText(text);
      });
    }
  });
}

fileInput.addEventListener("change", function(event) {
  var file = event.target.files[0];
  if (!file) return;
  file.text().then(function(text) {
    var report = analyzeReport(text);
    var uniqueIDs = report.networkIdentifiers;
    bundleInput.innerHTML = "";
    if (uniqueIDs.length > 0) {
      bundleInput.add(new Option("全部 App（合并所有网络请求）", "__ALL__"));
    }
    for (var i = 0; i < uniqueIDs.length; i++) {
      var op = uniqueIDs[i];
      if (bundle[op]) {
        bundleInput.add(new Option(bundle[op], op));
      } else {
        bundleInput.add(new Option(op, op));
      }
    }
    if (uniqueIDs.length === 0) {
      var opt = new Option("未找到网络活动记录", "");
      opt.disabled = true;
      bundleInput.add(opt);
    }
    var s = report.stats;
    logEl.value = "";
    appendLog("报告检查：有效记录 " + s.lines + " 条；网络活动 " + s.network + " 条；权限/传感器访问 " + s.access + " 条；解析失败 " + s.invalid + " 条。");
    appendLog("网络活动涉及 " + report.networkIdentifiers.length + " 个 App；权限访问涉及 " + report.accessIdentifiers.length + " 个 App。");
    if (s.network === 0) {
      appendLog("警告：这个文件没有 type=networkActivity / domain 记录，因此无法提取任何网络请求。当前下拉列表不会再把权限访问 App 误当成网络请求 App。");
      statusEl.textContent = "文件中没有网络活动记录，请重新从 iPhone 的 App 隐私报告页面导出";
    } else {
      statusEl.textContent = "已识别 " + report.networkIdentifiers.length + " 个有网络活动的 App";
      bundleInput.value = "__ALL__";
      updateOutputName();
    }
  }).catch(function(err) {
    console.error("读取文件失败：", err);
    alert("读取文件失败，请重试");
  });
});

startBtn.addEventListener("click", function() {
  var file = fileInput.files[0];
  if (!file) {
    alert("请先选择输入文件");
    return;
  }
  var bundleID = bundleInput.value.trim();
  if (!bundleID) {
    alert("请选择或输入 bundleID");
    return;
  }
  var format = getSelectedFormat();
  downloadLink.style.display = "none";
  logEl.value = "";
  processFile(file, bundleID, format);
});

clearBtn.addEventListener("click", function() {
  logEl.value = "";
  bundleInput.value = "";
  downloadLink.style.display = "none";
  statusEl.textContent = "已清空";
  outNameInput.value = "domains.txt";
});
