// 文案庫（繁體）
window.homeMessages = [
  "此刻，萬物皆靜",
  "一念誠心，感而遂通",
  "問心，問事，問天地",
  "靜待啟示",
  "易則易知，簡則易從"
];

window.processMessages = [
  "每一次點擊，都是一念",
  "莫急，卦由心生",
  "心誠則靈",
  "傾聽內心的聲音",
  "一念起，萬物生"
];

// 64卦資料（示例：乾卦 + 坤卦，其他待補充）
window.YI_JING_DATA = {
  qian: {
    name: "乾卦",
    symbol: "䷀",
    guaCi: "乾。元亨利貞。",
    yaoCis: {
      1: "初九：潛龍勿用。",
      2: "九二：見龍在田，利見大人。",
      3: "九三：君子終日乾乾，夕惕若厲，無咎。",
      4: "九四：或躍在淵，無咎。",
      5: "九五：飛龍在天，利見大人。",
      6: "上九：亢龍有悔。"
    },
    emotionalPhrases: {
      static: "天行健，君子以自強不息。",
      "1": "潛龍勿用。蟄伏，是為了飛翔。",
      "2": "見龍在田。光芒初現，莫忘初心。",
      "3": "終日乾乾。夕惕若，無咎。",
      "4": "或躍在淵。進退有度，待時而動。",
      "5": "飛龍在天。利見大人，正是此時。",
      "6": "亢龍有悔。高處不勝寒，知進知退。",
      multi: "變化之際，守正爲宜。"
    }
  },
  kun: {
    name: "坤卦",
    symbol: "䷁",
    guaCi: "坤。元亨，利牝馬之貞。",
    yaoCis: {
      1: "初六：履霜，堅冰至。",
      2: "六二：直方大，不習無不利。",
      3: "六三：含章可貞，或從王事，無成有終。",
      4: "六四：括囊；無咎無譽。",
      5: "六五：黃裳，元吉。",
      6: "上六：龍戰於野，其血玄黃。"
    },
    emotionalPhrases: {
      static: "地勢坤，君子以厚德載物。",
      "1": "履霜堅冰，未雨綢繆。",
      "2": "直方大，心正行端。",
      "3": "含章待時，終有成。",
      "4": "括囊守藏，靜以自持。",
      "5": "黃裳元吉，柔順得中。",
      "6": "龍戰於野，收斂其鋒。",
      multi: "變化之際，守正爲宜。"
    }
  }
};

// 小工具
window.randomInt6to9 = () => Math.floor(Math.random() * 4) + 6;
window.valueToSymbol = (v) => (v % 2 === 1 ? "———" : "— —");
window.valueIsChanging = (v) => v === 6 || v === 9;
window.valueIsYang = (v) => v % 2 === 1; // 7/9
window.valueIsYin = (v) => v % 2 === 0; // 6/8

// 由六爻判斷簡易卦名（暫僅支持乾/坤，其他顯示未知）
window.detectGuaName = (lines) => {
  const allYang = lines.every((l) => window.valueIsYang(l.value));
  const allYin = lines.every((l) => window.valueIsYin(l.value));
  if (allYang) return window.YI_JING_DATA.qian.name;
  if (allYin) return window.YI_JING_DATA.kun.name;
  return "未知卦";
};

