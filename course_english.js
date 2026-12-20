const LEGAL_DICT_EN_RU = {
  "law": "право, закон",
  "legislation": "законодательство",
  "statute": "статут, законодательный акт",
  "constitution": "конституция",
  "amendment": "поправка (к закону, конституции)",
  "bill": "законопроект",
  "court": "суд",
  "supreme court": "Верховный суд",
  "constitutional court": "Конституционный суд",
  "judge": "судья",
  "justice": "правосудие; судья высшего суда",
  "jury": "суд присяжных, присяжные заседатели",
  "prosecutor": "прокурор, государственный обвинитель",
  "attorney": "адвокат, поверенный (США)",
  "lawyer": "юрист, адвокат",
  "solicitor": "солиситор (юрисконсульт в Великобритании)",
  "barrister": "барристер (судебный адвокат в Великобритании)",
  "plaintiff": "истец",
  "claimant": "истец, заявитель",
  "defendant": "ответчик (в гражд. процессе); подсудимый (в угол. процессе)",
  "witness": "свидетель",
  "evidence": "доказательства, улики",
  "proof": "доказательство",
  "verdict": "вердикт (присяжных)",
  "sentence": "приговор (в уголовном деле)",
  "judgment": "судебное решение (по гражданскому делу)",
  "appeal": "апелляция, обжалование",
  "crime": "преступление",
  "offence": "правонарушение, преступление",
  "felony": "тяжкое преступление",
  "misdemeanor": "уголовный проступок, преступление небольшой тяжести",
  "murder": "убийство (умышленное)",
  "manslaughter": "причинение смерти по неосторожности / неумышленное убийство",
  "theft": "кража",
  "robbery": "грабеж, разбой",
  "fraud": "мошенничество",
  "bribery": "взяточничество",
  "bail": "залог (мера пресечения)",
  "custody": "содержание под стражей; опека над ребенком",
  "imprisonment": "лишение свободы",
  "fine": "штраф",
  "probation": "условное осуждение, испытательный срок",
  "presumption of innocence": "презумпция невиновности",
  "contract": "договор, контракт",
  "agreement": "соглашение",
  "party": "сторона (договора или процесса)",
  "obligation": "обязательство",
  "liability": "юридическая ответственность",
  "damages": "убытки, возмещение вреда",
  "breach of contract": "нарушение договора",
  "force majeure": "форс-мажор, обстоятельства непреодолимой силы",
  "property": "собственность, имущество",
  "ownership": "право собственности",
  "inheritance": "наследство, наследование",
  "will": "завещание",
  "marriage": "брак",
  "divorce": "расторжение брака, развод",
  "alimony": "алименты",
  "adoption": "усыновление (удочерение)",
  "guardianship": "опека и попечительство",
  "employment contract": "трудовой договор",
  "employer": "работодатель",
  "employee": "работник",
  "dismissal": "увольнение",
  "salary": "заработная плата, оклад",
  "rights": "права",
  "human rights": "права человека",
  "citizen": "гражданин",
  "citizenship": "гражданство",
  "sovereignty": "суверенитет",
  "jurisdiction": "юрисдикция, подсудность",
  "whereas": "принимая во внимание, что; поскольку (в преамбуле договора)",
  "hereinafter": "далее именуемый (в договоре)",
  "hereby": "настоящим"
};

let transDir = "en|ru";

function swapTranslationDir() {
  transDir = transDir === "en|ru" ? "ru|en" : "en|ru";
  const label = document.getElementById("tr-dir-label");
  const input = document.getElementById("tr-input");
  const output = document.getElementById("tr-output");
  if (label) {
    label.textContent = transDir === "en|ru" ? "🇬🇧 Английский → 🇷🇺 Русский" : "🇷🇺 Русский → 🇬🇧 Английский";
  }
  if (input && output && output.dataset.raw) {
    const temp = input.value;
    input.value = output.dataset.raw;
    runLegalTranslate();
  }
}

function setQuickPhrase(text, dir) {
  transDir = dir;
  const label = document.getElementById("tr-dir-label");
  if (label) {
    label.textContent = transDir === "en|ru" ? "🇬🇧 Английский → 🇷🇺 Русский" : "🇷🇺 Русский → 🇬🇧 Английский";
  }
  const input = document.getElementById("tr-input");
  if (input) {
    input.value = text;
    runLegalTranslate();
  }
}

async function runLegalTranslate() {
  const inputEl = document.getElementById("tr-input");
  const outEl = document.getElementById("tr-output");
  if (!inputEl || !outEl) return;

  const rawText = inputEl.value.trim();
  if (!rawText) {
    outEl.innerHTML = `<span style="color:var(--text-muted);">Введите слово, юридический термин или целое предложение выше...</span>`;
    outEl.dataset.raw = "";
    return;
  }

  const lower = rawText.toLowerCase();

  // 1. Мгновенный поиск по встроенному юридическому словарю
  if (transDir === "en|ru" && LEGAL_DICT_EN_RU[lower]) {
    outEl.dataset.raw = LEGAL_DICT_EN_RU[lower];
    outEl.innerHTML = `<div style="font-size:11px; color:var(--gold-primary); margin-bottom:4px;">⚖️ Юридический словарь (мгновенно):</div><b>${LEGAL_DICT_EN_RU[lower]}</b>`;
    return;
  }
  if (transDir === "ru|en") {
    const foundEn = Object.keys(LEGAL_DICT_EN_RU).find(k => LEGAL_DICT_EN_RU[k].toLowerCase().includes(lower));
    if (foundEn && lower.length >= 3) {
      outEl.dataset.raw = foundEn;
      outEl.innerHTML = `<div style="font-size:11px; color:var(--gold-primary); margin-bottom:4px;">⚖️ Юридический словарь (мгновенно):</div><b>${foundEn}</b> <span style="color:var(--text-muted); font-size:13px;">(${LEGAL_DICT_EN_RU[foundEn]})</span>`;
      return;
    }
  }

  // 2. Онлайн-перевод любого произвольного текста/предложения
  outEl.innerHTML = `<span style="color:var(--nomos-blue);">⏳ Переводим...</span>`;
  try {
    const url = `https://translated.net{encodeURIComponent(rawText)}&langpair=${transDir}`;
    const res = await fetch(url);
    const data = await res.json();
    if (data && data.responseData && data.responseData.translatedText) {
      const translated = data.responseData.translatedText;
      outEl.dataset.raw = translated;
      outEl.innerHTML = `<div style="font-size:11px; color:#4ade80; margin-bottom:4px;">🌐 Перевод:</div><b>${translated}</b>`;
    } else {
      outEl.innerHTML = `<span style="color:#f87171;">Не удалось получить перевод. Проверьте подключение к интернету.</span>`;
    }
  } catch (e) {
    outEl.innerHTML = `<span style="color:#f87171;">Нет подключения к сети. В офлайн-режиме доступны термины из встроенного словаря.</span>`;
  }
}

function copyTranslation() {
  const outEl = document.getElementById("tr-output");
  if (outEl && outEl.dataset.raw) {
    navigator.clipboard.writeText(outEl.dataset.raw);
    const btn = document.getElementById("tr-copy-btn");
    if (btn) {
      btn.textContent = "✓ Скопировано";
      setTimeout(() => { btn.textContent = "📋 Копировать"; }, 1500);
    }
  }
}

const ENGLISH_TOPICS = [
  {
    title: "Тема 1. Интерактивный юридический переводчик (EN ↔ RU) + Базовый глоссарий юриста",
    content: `
      <div class="answer-mode-label oral-label">Инструмент • Переводчик Legal English</div>
      <div style="background:rgba(11,15,20,0.75); border:1px solid var(--border-gold); border-radius:14px; padding:14px; margin-bottom:14px;">
        <div style="display:flex; justify-content:space-between; align-items:center; gap:8px; margin-bottom:10px;">
          <span id="tr-dir-label" style="font-size:13px; font-weight:700; color:var(--gold-primary);">🇬🇧 Английский → 🇷🇺 Русский</span>
          <button type="button" onclick="swapTranslationDir()" style="background:#385875; color:#fff; border:none; border-radius:8px; padding:6px 10px; font-size:12px; font-weight:600; cursor:pointer;">⇄ Поменять</button>
        </div>
        <textarea id="tr-input" rows="3" placeholder="Введите слово или предложение на английском или русском..." style="width:100%; background:#131a22; color:#f1f5f9; border:1px solid var(--border-subtle); border-radius:10px; padding:10px; font-size:14px; resize:vertical; outline:none; margin-bottom:8px;"></textarea>
        <div style="display:flex; gap:8px; margin-bottom:10px;">
          <button type="button" onclick="runLegalTranslate()" style="flex:1; background:linear-gradient(135deg, #d4af37, #b58d24); color:#0b0f14; border:none; border-radius:9px; padding:10px; font-size:13.5px; font-weight:700; cursor:pointer;">Перевести</button>
          <button type="button" id="tr-copy-btn" onclick="copyTranslation()" style="background:#1e293b; color:#cbd5e1; border:1px solid var(--border-subtle); border-radius:9px; padding:10px 12px; font-size:12.5px; font-weight:600; cursor:pointer;">📋 Копировать</button>
        </div>
        <div id="tr-output" style="background:#131a22; border-left:3px solid var(--nomos-blue); border-radius:0 9px 9px 0; padding:10px 12px; font-size:14.5px; min-height:46px;">
          <span style="color:var(--text-muted);">Введите слово, юридический термин или целое предложение выше...</span>
        </div>
        <div style="margin-top:10px; font-size:11.5px; color:var(--text-muted);">Быстрые примеры (нажмите для перевода):</div>
        <div style="display:flex; flex-wrap:wrap; gap:6px; margin-top:6px;">
          <button type="button" onclick="setQuickPhrase('Presumption of innocence', 'en|ru')" style="background:rgba(107,154,196,0.14); color:#93c5fd; border:1px solid rgba(107,154,196,0.25); border-radius:6px; padding:4px 8px; font-size:11.5px; cursor:pointer;">Presumption of innocence</button>
          <button type="button" onclick="setQuickPhrase('Breach of contract', 'en|ru')" style="background:rgba(107,154,196,0.14); color:#93c5fd; border:1px solid rgba(107,154,196,0.25); border-radius:6px; padding:4px 8px; font-size:11.5px; cursor:pointer;">Breach of contract</button>
          <button type="button" onclick="setQuickPhrase('Судебное разбирательство', 'ru|en')" style="background:rgba(107,154,196,0.14); color:#93c5fd; border:1px solid rgba(107,154,196,0.25); border-radius:6px; padding:4px 8px; font-size:11.5px; cursor:pointer;">Судебное разбирательство</button>
          <button type="button" onclick="setQuickPhrase('Право собственности', 'ru|en')" style="background:rgba(107,154,196,0.14); color:#93c5fd; border:1px solid rgba(107,154,196,0.25); border-radius:6px; padding:4px 8px; font-size:11.5px; cursor:pointer;">Право собственности</button>
        </div>
      </div>
      <p><b>Ключевые базовые термины профессии юриста (учить наизусть):</b></p>
      <ul>
        <li><b>Law</b> [lɔː] — право (в целом, без артикля) / закон (с артиклем <i>a law / the law</i>); <b>Rule of law</b> — верховенство права;</li>
        <li><b>Lawyer</b> [ˈlɔːjər] — общее название любого юриста; <b>Attorney</b> [əˈtɜːrni] — адвокат, поверенный (в США); <b>Solicitor</b> — юрисконсульт, готовящий дела (в Великобритании); <b>Barrister</b> — судебный адвокат, выступающий в высших судах Великобритании;</li>
        <li><b>Plaintiff / Claimant</b> — истец; <b>Defendant</b> — ответчик (в гражданском процессе) / подсудимый (в уголовном процессе);</li>
        <li><b>Judge</b> — судья; <b>Jury</b> — присяжные заседатели; <b>Prosecutor</b> — прокурор; <b>Witness</b> — свидетель;</li>
        <li><b>Legislation</b> — законодательство; <b>Jurisdiction</b> — юрисдикция, подсудность; <b>Evidence</b> — доказательства (<i>неисчисляемое!</i>).</li>
      </ul>
    `
  },
  {
    title: "Тема 2. Особенности юридического английского (Legal English) и грамматика контрактов (shall, whereas, hereinafter)",
    content: `
      <div class="answer-mode-label oral-label">Полный конспект • Legal English</div>
      <p><b>5 главных особенностей перевода юридических текстов:</b></p>
      <ol>
        <li><b>Особое значение глагола <i>SHALL</i> в законах и договорах:</b> в обычном английском <i>shall</i> означает будущее время, но в юридических текстах <b>shall = обязан, должен (императивное обязательство)</b>! Например: <i>«The Tenant shall pay the rent monthly»</i> переводится <b>«Арендатор обязан вносить арендную плату ежемесячно»</b> (а не «будет платить»). Для выражения права используется глагол <b>may</b> («вправе, может»).</li>
        <li><b>Архаичные наречия (Legalese):</b>
          <ul>
            <li><b>Whereas</b> [weərˈæz] — <i>«принимая во внимание, что...; поскольку...»</i> (используется в преамбуле договоров);</li>
            <li><b>Hereinafter</b> [ˌhɪərɪnˈɑːftər] — <i>«далее именуемый»</i> (напр., <i>hereinafter referred to as the “Seller”</i> — далее именуемый «Продавец»);</li>
            <li><b>Hereby</b> [ˌhɪəˈbaɪ] — <i>«настоящим»</i> (напр., <i>The Parties hereby agree...</i> — Стороны настоящим договорились...);</li>
            <li><b>Thereof / Thereto / Therein</b> — <i>«этого / к этому / в этом»</i> (ссылка на упомянутый выше документ или пункт);</li>
            <li><b>Notwithstanding</b> [ˌnɒtwɪθˈstændɪŋ] — <i>«несмотря на, вопреки»</i> (напр., <i>Notwithstanding the foregoing...</i> — Несмотря на вышеизложенное...).</li>
          </ul>
        </li>
        <li><b>Парные и тройные синонимы (Legal Doublets & Triplets):</b> исторически сложившиеся устойчивые формулы, которые на русский переводятся <b>одним</b> точным термином:
          <ul>
            <li><i>terms and conditions</i> — условия (договора);</li>
            <li><i>null and void</i> — недействительный, не имеющий юридической силы;</li>
            <li><i>last will and testament</i> — завещание;</li>
            <li><i>aid and abet</i> — содействовать и подстрекать (соучастие);</li>
            <li><i>cease and desist</i> — прекратить и воздержаться в дальнейшем.</li>
          </ul>
        </li>
        <li><b>«Ложные друзья переводчика» (False Friends) в праве:</b> <b>advocate</b> — защитник, сторонник (а не только адвокат); <b>article</b> — статья (закона/договора), <i>но</i> <b>clause</b> — пункт договора; <b>sentence</b> — приговор (только по уголовному делу), а <b>judgment / decision</b> — решение суда (по гражданскому делу); <b>fine</b> — штраф (а не «прекрасный»).</li>
      </ol>
    `
  },
  {
    title: "Тема 3. Правовые системы мира (Common Law vs Civil Law) и источники права Великобритании и США",
    content: `
      <div class="answer-mode-label oral-label">Полный конспект • Legal English</div>
      <p><b>Две главные правовые семьи (Legal Families):</b></p>
      <ul>
        <li><b>Common Law (Англосаксонское / общее право — UK, USA, Canada, Australia):</b> основным источником права является <b>судебный прецедент (judicial precedent / case law)</b> — решение высшего суда по конкретному делу, обязательное для нижестоящих судов при рассмотрении аналогичных дел (принцип <i>stare decisis</i> — стоять на решенном).</li>
        <li><b>Civil Law / Continental Law (Романо-германское / континентальное право — Russia, France, Germany):</b> основным источником права являются <b>кодифицированные нормативные акты (statutes / codes)</b>, принятые парламентом.</li>
      </ul>
      <p><b>Источники права Великобритании (Sources of English Law):</b> 1) <i>Common Law</i> (общее право, сложившееся из судебных прецедентов); 2) <i>Equity</i> (право справедливости); 3) <i>Statute Law</i> (статутное право — <b>Acts of Parliament</b>, законы, принятые Парламентом); 4) <i>Legal Custom</i> (правовой обычай). Особенность Великобритании: у неё <b>нет единой писаной Конституции</b> (uncodified constitution — состоит из исторических актов: <i>Magna Carta 1215</i>, <i>Bill of Rights 1689</i>, законов и конституционных соглашений).</p>
      <p><b>Источники права США (Sources of US Law):</b> 1) <b>The US Constitution (1787)</b> — старейшая действующая писаная Конституция в мире (состоит из Преамбулы, 7 статей и <b>27 поправок</b>; первые 10 поправок — <b>The Bill of Rights / Билль о правах 1791 г.</b>); 2) <i>Federal Statutes</i> (федеральные законы, принятые Конгрессом США); 3) <i>State Constitutions and Laws</i> (конституции и законы отдельных штатов); 4) <i>Case Law</i> (прецедентное право Верховного суда США и судов штатов).</p>
    `
  },
  {
    title: "Тема 4. Судебные системы Великобритании, США и Российской Федерации (на английском языке с переводом)",
    content: `
      <div class="answer-mode-label oral-label">Полный конспект • Legal English</div>
      <p><b>1. Судебная система Великобритании (Courts of England and Wales):</b></p>
      <ul>
        <li><b>Magistrates' Courts (Магистратские суды)</b> — рассматривают мелкие уголовные дела (summary offences) без присяжных и некоторые семейные дела;</li>
        <li><b>Crown Court (Коронный суд)</b> — рассматривает тяжкие уголовные дела (indictable offences) с участием <b>суда присяжных (jury of 12 citizens)</b>;</li>
        <li><b>County Courts (Суды графств)</b> — рассматривают большинство гражданских исков;</li>
        <li><b>High Court of Justice (Высокий суд правосудия)</b> — сложные гражданские дела и апелляции (включает 3 отделения: King's Bench Division, Chancery Division, Family Division);</li>
        <li><b>Court of Appeal (Апелляционный суд)</b> и <b>The Supreme Court of the United Kingdom (Верховный суд Великобритании)</b> — высшая апелляционная инстанция.</li>
      </ul>
      <p><b>2. Судебная система США (The US Court System — двухуровневая: федеральные суды и суды штатов):</b></p>
      <ul>
        <li><b>US District Courts (Федеральные окружные суды)</b> — суды первой инстанции (94 округа);</li>
        <li><b>US Courts of Appeals (Федеральные апелляционные суды)</b> — 13 окружных апелляционных судов;</li>
        <li><b>The Supreme Court of the United States — SCOTUS (Верховный суд США)</b> — высший судебный орган, состоит из <b>9 судей (Chief Justice + 8 Associate Justices)</b>, назначаемых Президентом США с согласия Сената <b>пожизненно (for life)</b>.</li>
      </ul>
      <p><b>3. Судебная система РФ на английском языке (The Judicial System of the Russian Federation):</b> <i>The Constitutional Court of the RF</i> (Конституционный Суд РФ), <i>The Supreme Court of the RF</i> (Верховный Суд РФ), <i>Courts of General Jurisdiction</i> (суды общей юрисдикции), <i>Commercial / Arbitrazh Courts</i> (арбитражные суды), <i>Magistrates / Justices of the Peace</i> (мировые судьи).</p>
    `
  },
  {
    title: "Тема 5. Конституционное право (Constitutional Law): государственное устройство РФ, Великобритании и США",
    content: `
      <div class="answer-mode-label oral-label">Полный конспект • Legal English</div>
      <p><b>Ключевая лексика по конституционному праву:</b></p>
      <ul>
        <li><b>Separation of powers</b> — разделение властей: <i>legislative branch</i> (законодательная ветвь), <i>executive branch</i> (исполнительная ветвь), <i>judicial branch</i> (судебная ветвь);</li>
        <li><b>Checks and balances</b> — система сдержек и противовесов;</li>
        <li><b>Form of government</b> — форма правления: <i>constitutional monarchy</i> (конституционная монархия — UK) и <i>federal republic</i> (федеративная республика — RF, USA);</li>
        <li><b>Head of state</b> — глава государства; <b>Head of government</b> — глава правительства (<i>Prime Minister</i> — Премьер-министр);</li>
        <li><b>Universal suffrage</b> — всеобщее избирательное право; <b>To elect / election</b> — избирать / выборы; <b>To appoint</b> — назначать на должность; <b>Impeachment</b> — отрешение от должности (импичмент).</li>
      </ul>
      <p><b>Краткое сравнение органов власти для устного ответа на экзамене:</b></p>
      <ul>
        <li><b>Russian Federation:</b> <i>The President of the RF</i> (Head of State, elected for 6 years); <i>The Federal Assembly</i> (Parliament, bicameral — двухпалатный: <i>The Federation Council</i> [Совет Федерации] + <i>The State Duma</i> [Государственная Дума, 450 deputies]); <i>The Government of the RF</i> (executive branch).</li>
        <li><b>United Kingdom:</b> <i>The Monarch</i> (King Charles III — Head of State, reigns but does not rule — царствует, но не правит); <i>The UK Parliament</i> (<i>The House of Lords</i> [Палата лордов] + <i>The House of Commons</i> [Палата общин]); <i>The Prime Minister and the Cabinet</i>.</li>
        <li><b>United States:</b> <i>The President of the USA</i> (Head of State and Head of Government, elected for 4 years); <i>The US Congress</i> (<i>The Senate</i> [100 senators — 2 from each state] + <i>The House of Representatives</i> [435 members]).</li>
      </ul>
    `
  },
  {
    title: "Тема 6. Уголовное право и уголовный процесс (Criminal Law & Criminal Procedure): преступления, стадии процесса и наказания",
    content: `
      <div class="answer-mode-label oral-label">Полный конспект • Legal English</div>
      <div class="term-box"><b>Crime / Offence</b> — преступление (общественно опасное противоправное деяние). В праве США и Великобритании преступления делятся на <b>Felonies</b> (тяжкие преступления) и <b>Misdemeanors</b> (менее тяжкие преступления / проступки).</div>
      <p><b>Элементы состава преступления в англосаксонском праве:</b> <b>Actus Reus</b> (объективная сторона — виновное действие/бездействие) + <b>Mens Rea</b> (субъективная сторона — виновный умысел: <i>intent</i> — умысел, <i>negligence / recklessness</i> — неосторожность).</p>
      <p><b>Основные виды преступлений (Types of Crimes):</b></p>
      <ul>
        <li><b>Murder</b> — умышленное убийство; <b>Manslaughter</b> — причинение смерти по неосторожности / убийство в состоянии аффекта;</li>
        <li><b>Assault and battery</b> — угроза применения насилия и нанесение побоев / причинение телесных повреждений;</li>
        <li><b>Kidnapping</b> — похищение человека; <b>Rape</b> — изнасилование;</li>
        <li><b>Theft / Larceny</b> — кража (тайное хищение); <b>Robbery</b> — грабеж или разбой (открытое хищение с насилием); <b>Burglary</b> — кража со взломом / незаконным проникновением в помещение;</li>
        <li><b>Fraud</b> — мошенничество; <b>Embezzlement</b> — присвоение или растрата вверенного имущества; <b>Extortion / Blackmail</b> — вымогательство / шантаж;</li>
        <li><b>Bribery</b> — взяточничество; <b>Forgery</b> — подделка документов / фальшивомонетничество; <b>Perjury</b> — лжесвидетельство (дача ложных показаний под присягой).</li>
      </ul>
      <p><b>Уголовный процесс и наказания (Criminal Procedure & Punishments):</b> <i>suspect</i> (подозреваемый) → <i>arrest / detention</i> (задержание, арест) → <i>bail</i> (освобождение под залог) → <i>indictment / charge</i> (предъявление обвинения) → <i>trial</i> (судебное разбирательство) → <i>beyond a reasonable doubt</i> (стандарт доказывания в уголовном процессе — «вне разумных сомнений») → <i>verdict: guilty / not guilty</i> (вердикт присяжных: виновен / невиновен) → <i>sentence</i> (приговор суда). <b>Виды наказаний:</b> <i>fine</i> (штраф), <i>community service</i> (обязательные работы), <i>probation</i> (условное осуждение), <i>imprisonment</i> (лишение свободы), <i>life imprisonment</i> (пожизненное лишение свободы), <i>capital punishment / death penalty</i> (смертная казнь).</p>
    `
  },
  {
    title: "Тема 7. Гражданское и договорное право (Civil & Contract Law): элементы договора и структура англоязычного контракта",
    content: `
      <div class="answer-mode-label oral-label">Полный конспект • Legal English</div>
      <div class="term-box"><b>Contract</b> — гражданско-правовой договор (соглашение двух или более сторон, порождающее юридически защищаемые права и обязанности). <b>Tort</b> — деликт (гражданское правонарушение, причинение внедоговорного вреда).</div>
      <p><b>4 обязательных условия действительности договора в английском праве (Elements of a Valid Contract):</b></p>
      <ol>
        <li><b>Offer</b> — оферта (предложение заключить договор; лицо, делающее оферту — <i>Offeror</i>);</li>
        <li><b>Acceptance</b> — акцепт (полное и безоговорочное принятие оферты; лицо, принимающее её — <i>Offeree</i>);</li>
        <li><b>Consideration</b> — встречное удовлетворение (взаимная выгода, цена или встречное обязательство — без <i>consideration</i> договор в общем праве недействителен, если он не оформлен специальным актом за печатью — <i>Deed</i>);</li>
        <li><b>Intention to create legal relations & Capacity</b> — намерение создать правовые последствия и дееспособность сторон.</li>
      </ol>
      <p><b>Типовая структура договора на английском языке (Contract Structure):</b></p>
      <ul>
        <li><b>Title & Preamble (Название и преамбула):</b> <i>Sales Contract / Service Agreement</i>; <i>This Agreement is made and entered into by and between...</i> (Настоящий Договор заключен между...);</li>
        <li><b>Subject of the Contract (Предмет договора):</b> <i>The Seller agrees to sell and the Buyer agrees to buy...</i>;</li>
        <li><b>Price and Payment Terms (Цена и порядок расчетов):</b> <i>Total contract value, advance payment, bank transfer, invoice</i>;</li>
        <li><b>Rights and Obligations of the Parties (Права и обязанности сторон);</b></li>
        <li><b>Liability and Penalties (Ответственность сторон и неустойка/штрафы):</b> <i>breach of contract</i> (нарушение договора), <i>liquidated damages / penalty</i> (неустойка), <i>remedies</i> (средства правовой защиты);</li>
        <li><b>Force Majeure (Обстоятельства непреодолимой силы);</b></li>
        <li><b>Dispute Resolution & Governing Law (Разрешение споров и применимое право):</b> <i>amicable negotiations</i> (мирные переговоры), <i>arbitration</i> (арбитраж);</li>
        <li><b>Signatures and Details of the Parties (Подписи и реквизиты сторон).</b></li>
      </ul>
    `
  },
  {
    title: "Тема 8. Трудовое и семейное право на английском языке (Labour / Employment Law & Family Law)",
    content: `
      <div class="answer-mode-label oral-label">Полный конспект • Legal English</div>
      <p><b>1. Трудовое право (Employment / Labour Law):</b></p>
      <ul>
        <li><b>Employer</b> — работодатель; <b>Employee / Worker</b> — работник;</li>
        <li><b>Employment contract</b> — трудовой договор (<i>fixed-term contract</i> — срочный, <i>indefinite / permanent contract</i> — бессрочный);</li>
        <li><b>Probationary period / Trial period</b> — испытательный срок;</li>
        <li><b>Job description / Duties</b> — должностная инструкция / трудовые обязанности;</li>
        <li><b>Working hours</b> — рабочее время (<i>full-time</i> — полная занятость, <i>part-time</i> — неполное рабочее время, <i>overtime</i> — сверхурочная работа);</li>
        <li><b>Salary / Wages / Remuneration</b> — заработная плата / оплата труда; <b>Minimum wage</b> — МРОТ;</li>
        <li><b>Paid annual leave / Vacation</b> — ежегодный оплачиваемый отпуск; <b>Sick leave</b> — больничный лист; <b>Maternity leave</b> — отпуск по беременности и родам / декретный отпуск;</li>
        <li><b>Resignation</b> — увольнение по собственному желанию; <b>Dismissal / Termination of employment</b> — увольнение по инициативе работодателя; <b>Redundancy</b> — сокращение штата.</li>
      </ul>
      <p><b>2. Семейное право (Family Law):</b></p>
      <ul>
        <li><b>Marriage</b> — брак; <b>Spouse</b> — супруг / супруга (<i>husband</i> — муж, <i>wife</i> — жена); <b>Civil registry office</b> — орган ЗАГС;</li>
        <li><b>Prenuptial agreement (Prenup) / Marriage contract</b> — брачный договор;</li>
        <li><b>Joint property / Marital property</b> — совместная собственность супругов; <b>Separate property</b> — раздельная (личная) собственность;</li>
        <li><b>Divorce / Dissolution of marriage</b> — расторжение брака (развод);</li>
        <li><b>Child custody</b> — определение места жительства ребенка / опека родителей над ребенком; <b>Child support / Alimony</b> — алименты;</li>
        <li><b>Adoption</b> — усыновление (удочерение); <b>Guardianship</b> — опека и попечительство.</li>
      </ul>
    `
  },
  {
    title: "Тема 9. Латинские юридические выражения в английском языке (Latin Legal Maxims & Terms)",
    content: `
      <div class="answer-mode-label oral-label">Полный конспект • Legal English</div>
      <p>В англоязычной юридической литературе и судебных решениях постоянно используются классические латинские формулы без перевода. <b>Топ-15 обязательных терминов для юриста:</b></p>
      <ol>
        <li><b>Ad hoc</b> — «для данного случая» (специально созданный для конкретной цели, напр., <i>ad hoc committee</i>);</li>
        <li><b>Alibi</b> — «в другом месте» (доказательство нахождения обвиняемого в другом месте в момент преступления);</li>
        <li><b>Bona fide</b> — «добросовестно, с добрыми намерениями» (напр., <i>bona fide purchaser</i> — добросовестный приобретатель);</li>
        <li><b>De facto</b> — «фактически, на деле» (в реальности, даже если не закреплено законом);</li>
        <li><b>De jure</b> — «юридически, по праву» (официально признано законом);</li>
        <li><b>Ex officio</b> — «по должности, в силу занимаемого положения»;</li>
        <li><b>Habeas corpus</b> — «представить тело в суд» (фундаментальный институт защиты от незаконного ареста и задержания);</li>
        <li><b>In dubio pro reo</b> — «при сомнении — в пользу обвиняемого» (основа презумпции невиновности);</li>
        <li><b>Ipso facto</b> — «в силу самого факта»;</li>
        <li><b>Mens rea</b> — «виновный разум / умысел» (субъективная сторона преступления);</li>
        <li><b>Nullum crimen sine lege</b> — «нет преступления без указания на то в законе» (принцип законности);</li>
        <li><b>Pacta sunt servanda</b> — «договоры должны соблюдаться» (основа договорного и международного права);</li>
        <li><b>Persona non grata</b> — «нежелательное лицо» (дипломат, подлежащий отзыву);</li>
        <li><b>Pro bono</b> — «ради общественного блага» (бесплатная юридическая помощь нуждающимся);</li>
        <li><b>Status quo</b> — «существующее положение дел» (исходное состояние).</li>
      </ol>
    `
  },
  {
    title: "Тема 10. Профессиональная коммуникация юриста: составление резюме (CV) и сопроводительного письма (Cover Letter)",
    content: `
      <div class="answer-mode-label oral-label">Полный конспект • Legal English</div>
      <p><b>Структура юридического резюме — Curriculum Vitae (CV) / Resume:</b></p>
      <ol>
        <li><b>Personal Information (Личные данные):</b> Full Name, Address, Phone number, Professional Email, LinkedIn / portfolio;</li>
        <li><b>Objective / Career Summary (Цель и краткий профиль):</b> <i>Law student / Junior Legal Counsel seeking a paralegal or legal intern position to apply knowledge of civil, constitutional, and labour law</i>;</li>
        <li><b>Education (Образование — в обратном хронологическом порядке):</b> название учебного заведения (<i>Voronezh Law College / Faculty of Law</i>), специальность (<i>Jurisprudence / Law</i>), годы обучения, средний балл или тема дипломной работы;</li>
        <li><b>Legal Experience / Internship (Опыт работы и юридическая практика):</b> <i>Legal Intern (стажер-юрист)</i> в суде, прокуратуре, адвокатском бюро или юридической клинике — <i>drafting legal documents</i> (составление юридических документов), <i>legal research</i> (поиск и анализ судебной практики), <i>assisting in court hearings</i> (помощь при подготовке к судебным заседаниям);</li>
        <li><b>Skills (Профессиональные навыки):</b> <i>Legal databases</i> (ConsultantPlus, Garant), <i>Contract drafting</i>, <i>MS Office</i>, <i>Languages</i> (Russian — Native, English — Intermediate / Upper-Intermediate Legal English);</li>
        <li><b>Personal Qualities (Личные качества):</b> <i>attention to detail</i> (внимательность к деталям), <i>analytical thinking</i> (аналитическое мышление), <i>responsibility</i> (ответственность), <i>stress resistance</i> (стрессоустойчивость).</li>
      </ol>
      <div class="term-box"><b>Шаблон начала и завершения делового письма / Cover Letter:</b><br>
      • <i>Dear Mr. / Ms. [Фамилия],</i> (если имя известно) или <i>Dear Hiring Manager / To Whom It May Concern,</i> (если неизвестно);<br>
      • <i>I am writing to apply for the position of Junior Lawyer advertised on...</i> (Я пишу, чтобы подать заявку на должность младшего юриста...);<br>
      • <i>Please find my CV attached for your consideration.</i> (Мое резюме прилагается для рассмотрения.);<br>
      • Завершение: <i>Yours sincerely,</i> (если обращались по фамилии) или <i>Yours faithfully,</i> (если обращались обезличенно).</div>
    `
  }
];

if (typeof EXAM_DATA !== "undefined") {
  const sub = EXAM_DATA.find(s => s.id === "foreign_lang");
  if (sub) sub.courseTopics = ENGLISH_TOPICS;
  if (typeof renderSubjects === "function") renderSubjects();
}
