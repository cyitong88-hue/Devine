(() => {
  const storageKey = "yi_simple_gua";
  const views = {
    home: document.getElementById("view-home"),
    process: document.getElementById("view-process"),
    result: document.getElementById("view-result"),
  };
  const els = {
    homeMsg: document.getElementById("home-message"),
    startBtn: document.getElementById("start-btn"),
    processMsg: document.getElementById("process-message"),
    shakeBtn: document.getElementById("shake-btn"),
    resetBtn: document.getElementById("reset-btn"),
    shakeCount: document.getElementById("shake-count"),
    guaName: document.getElementById("gua-name"),
    zhiGuaName: document.getElementById("zhi-gua-name"),
    benGua: document.getElementById("ben-gua"),
    zhiGua: document.getElementById("zhi-gua"),
    changingList: document.getElementById("changing-list"),
    yaoCis: document.getElementById("yao-cis"),
    guaCi: document.getElementById("gua-ci"),
    emotionalTitle: document.getElementById("emotional-title"),
    userNote: document.getElementById("user-note"),
    saveCardBtn: document.getElementById("save-card-btn"),
    againBtn: document.getElementById("again-btn"),
    coreCard: document.getElementById("core-card"),
    navHome: document.getElementById("navHome"),
    navProcess: document.getElementById("navProcess"),
    navResult: document.getElementById("navResult"),
    coin1: document.getElementById("coin1"),
    coin2: document.getElementById("coin2"),
    coin3: document.getElementById("coin3"),
    coinLast: document.getElementById("coin-last"),
    coinRecordList: document.getElementById("coin-record-list"),
  };

  const showView = (name) => {
    Object.values(views).forEach((v) => v.classList.remove("active"));
    views[name].classList.add("active");
  };

  const randomPick = (arr) => arr[Math.floor(Math.random() * arr.length)];
  const vibrate = (ms) => {
    if (navigator.vibrate) navigator.vibrate(ms);
  };

  const loadHome = () => {
    els.homeMsg.textContent = randomPick(window.homeMessages);
    showView("home");
  };

  const readGua = () => {
    const raw = sessionStorage.getItem(storageKey);
    return raw ? JSON.parse(raw) : null;
  };
  const writeGua = (gua) => {
    sessionStorage.setItem(storageKey, JSON.stringify(gua));
  };
  const clearGua = () => {
    sessionStorage.removeItem(storageKey);
  };

  const toYaoTitle = (pos, value) => {
    const map = { 1: "初", 2: "二", 3: "三", 4: "四", 5: "五", 6: "上" };
    const yinYang = valueIsYang(value) ? "九" : "六";
    return `${map[pos]}${yinYang}`;
  };

  const computeZhiGua = (lines) => {
    return lines.map((l) => {
      let newVal = l.value;
      if (l.value === 9) newVal = 8;
      else if (l.value === 6) newVal = 7;
      return {
        position: l.position,
        value: newVal,
        symbol: valueToSymbol(newVal),
        isChanging: false,
      };
    });
  };

  const renderLines = (container, lines) => {
    container.innerHTML = "";
    lines.forEach((l) => {
      const div = document.createElement("div");
      div.className = "line";
      const span = document.createElement("span");
      span.className = valueIsYang(l.value) ? "yang" : "yin";
      span.textContent = l.symbol;
      div.appendChild(span);
      if (valueIsYang(l.value) && l.value === 9) {
        const mark = document.createElement("span");
        mark.className = "mark";
        mark.textContent = "○";
        div.appendChild(mark);
      } else if (valueIsYin(l.value) && l.value === 6) {
        const mark = document.createElement("span");
        mark.className = "mark";
        mark.textContent = "×";
        div.appendChild(mark);
      }
      container.appendChild(div);
    });
  };

  const renderChangingList = (lines) => {
    const changes = lines.filter((l) => valueIsChanging(l.value));
    if (!changes.length) return "無";
    return changes
      .map((l) => toYaoTitle(l.position, l.value))
      .join("、");
  };

  const renderTexts = (guaLines) => {
    const name = detectGuaName(guaLines);
    els.guaName.textContent = `本卦：${name}`;
    const zhi = computeZhiGua(guaLines);
    els.zhiGuaName.textContent = `之卦：${detectGuaName(zhi)}`;

    const changing = guaLines.filter((l) => valueIsChanging(l.value));
    const onlyOne = changing.length === 1;
    const noChange = changing.length === 0;

    let data = null;
    if (name === window.YI_JING_DATA.qian.name) data = window.YI_JING_DATA.qian;
    else if (name === window.YI_JING_DATA.kun.name) data = window.YI_JING_DATA.kun;

    els.guaCi.textContent = data ? data.guaCi : "";
    els.yaoCis.innerHTML = "";
    if (data) {
      for (let i = 1; i <= 6; i++) {
        const p = document.createElement("p");
        const isHighlight = changing.some((c) => c.position === i);
        p.textContent = data.yaoCis[i] || "";
        if (isHighlight) p.classList.add("highlight");
        els.yaoCis.appendChild(p);
      }
      if (onlyOne) {
        const pos = changing[0].position;
        els.emotionalTitle.textContent = data.emotionalPhrases[String(pos)] || data.emotionalPhrases.multi;
      } else if (noChange) {
        els.emotionalTitle.textContent = data.emotionalPhrases.static;
      } else {
        els.emotionalTitle.textContent = data.emotionalPhrases.multi;
      }
    } else {
      els.emotionalTitle.textContent = "變化之際，守正爲宜。";
      els.yaoCis.innerHTML = "";
    }
    els.changingList.textContent = renderChangingList(guaLines);
  };

  const renderCoinRecord = (guaLines) => {
    els.coinRecordList.innerHTML = "";
    (guaLines || []).forEach((l) => {
      const mapPos = { 1: "初", 2: "二", 3: "三", 4: "四", 5: "五", 6: "上" };
      const row = document.createElement("div");
      const faces = (l.coinFaces || []).map((f) => (f === "H" ? "正" : "反")).join(" ");
      row.textContent = `${mapPos[l.position]}：${faces} → ${l.value}`;
      els.coinRecordList.appendChild(row);
    });
  };

  const goProcess = () => {
    els.processMsg.textContent = randomPick(window.processMessages);
    els.shakeCount.textContent = "0 / 6";
    els.coinLast.textContent = "本次銅錢：— — —";
    [els.coin1, els.coin2, els.coin3].forEach((c) => c.classList.remove("flip"));
    showView("process");
  };

  const goResult = () => {
    const gua = readGua();
    if (!gua || gua.length !== 6) {
      loadHome();
      return;
    }
    renderLines(els.benGua, gua);
    const zhi = computeZhiGua(gua);
    renderLines(els.zhiGua, zhi);
    renderTexts(gua);
    renderCoinRecord(gua);
    showView("result");
  };

  const handleShake = () => {
    let gua = readGua() || [];
    if (gua.length >= 6) return;
    const faces = ["H","T","H"].map(() => (Math.random() < 0.5 ? "H" : "T"));
    const values = faces.map((f) => (f === "H" ? 3 : 2));
    const v = values.reduce((a,b) => a + b, 0); // 6/7/8/9
    vibrate(20);
    els.processMsg.textContent = randomPick(window.processMessages);
    // 動畫顯示
    const coins = [els.coin1, els.coin2, els.coin3];
    coins.forEach((c, i) => {
      const isHead = faces[i] === "H";
      // flip 顯示反面；不 flip 顯示正面
      c.classList.toggle("flip", !isHead);
    });
    els.coinLast.textContent = `本次銅錢：${faces.map((f)=> f==="H"?"正":"反").join(" ")}`;
    gua.push({
      position: gua.length + 1,
      value: v,
      symbol: valueToSymbol(v),
      isChanging: valueIsChanging(v),
      coinFaces: faces,
      coinValues: values,
    });
    writeGua(gua);
    els.shakeCount.textContent = `${gua.length} / 6`;
    if (gua.length === 6) {
      setTimeout(goResult, 200);
    }
  };

  const saveCard = (() => {
    let locked = false;
    return async () => {
      if (locked) return;
      locked = true;
      try {
        const node = els.coreCard;
        const canvas = await html2canvas(node, {backgroundColor: null, scale: window.devicePixelRatio});
        const dataURL = canvas.toDataURL("image/png");
        const link = document.createElement("a");
        link.href = dataURL;
        link.download = "易簡-情感卡片.png";
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
      } finally {
        setTimeout(() => { locked = false; }, 1000);
      }
    };
  })();

  // Events
  els.startBtn.addEventListener("click", () => {
    clearGua();
    goProcess();
  });
  els.shakeBtn.addEventListener("click", handleShake);
  els.resetBtn.addEventListener("click", () => {
    clearGua();
    els.shakeCount.textContent = "0 / 6";
    els.processMsg.textContent = randomPick(window.processMessages);
  });
  els.againBtn.addEventListener("click", () => {
    clearGua();
    goProcess();
  });
  els.saveCardBtn.addEventListener("click", saveCard);

  els.navHome.addEventListener("click", loadHome);
  els.navProcess.addEventListener("click", goProcess);
  els.navResult.addEventListener("click", goResult);

  // 初始
  loadHome();
})();
