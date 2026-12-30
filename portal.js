'use strict';

const NUTRIDOSSIER = 'https://xn--d1achthjkdi0h.xn--p1ai/';
const CATALOG = {
  '4607012340016': {
    gtin: '4607012340016',
    name: 'Хлеб «Полевой белок»',
    category: 'Функциональная выпечка',
    manufacturer: 'ООО «Учебная пекарня Север»',
    innNote: 'Образец корпоративных сведений производителя',
    status: 'Учебный образец · демонстрация статуса',
    portion: '100 г готового хлеба',
    nutrients: [
      ['Белок', '12,0 г'],
      ['Пищевые волокна', '6,4 г'],
      ['Сахара', '2,1 г'],
      ['Порция сверки', '100 г']
    ],
    benefits: [
      'Повышенное содержание белка относительно обычного пшеничного хлеба той же категории.',
      'Пищевые волокна сохранены после выпечки в заявленной порции.',
      'Сверка идёт по конкретной версии рецептуры, а не по названию линейки.'
    ],
    scope: 'Белок и пищевые волокна на 100 г готового хлеба.',
    note: 'Образец для проверки интерфейса. Не является товаром в продаже и не внесён в государственные реестры.'
  },
  '4607012340023': {
    gtin: '4607012340023',
    name: 'Батончик «Овсяная клетка»',
    category: 'Функциональный снек',
    manufacturer: 'ООО «Образец Функционального Питания»',
    innNote: 'Образец корпоративных сведений производителя',
    status: 'Учебный образец · демонстрация статуса',
    portion: '1 батончик 50 г',
    nutrients: [
      ['Белок', '18,0 г'],
      ['Пищевые волокна', '7,0 г'],
      ['Сахара', '4,8 г'],
      ['Порция сверки', '50 г']
    ],
    benefits: [
      'Белок указан на порцию, которую покупатель реально съедает.',
      'Пищевые волокна выделены отдельно от общего углеводного профиля.',
      'Карточка не делает заявлений о спортивном результате или лечебном эффекте.'
    ],
    scope: 'Белок и пищевые волокна на порцию 50 г.',
    note: 'Образец для проверки интерфейса. На НутриДосье показаны соответствующие учебные бланки; экспертные документы не представлены.'
  },
  '4607012340030': {
    gtin: '4607012340030',
    name: 'Хлебцы «Гречишный лист»',
    category: 'Функциональная выпечка',
    manufacturer: 'ООО «Учебная пекарня Север»',
    innNote: 'Образец корпоративных сведений производителя',
    status: 'Учебный образец · демонстрация статуса',
    portion: '100 г хлебцев',
    nutrients: [
      ['Белок', '11,2 г'],
      ['Пищевые волокна', '8,1 г'],
      ['Сахара', '1,4 г'],
      ['Порция сверки', '100 г']
    ],
    benefits: [
      'Высокое содержание пищевых волокон в сухом готовом продукте.',
      'Сахара показаны отдельно, без сравнительных рекламных формул.',
      'Производитель указан только как организация, без персональных контактов.'
    ],
    scope: 'Пищевые волокна и белок на 100 г хлебцев.',
    note: 'Образец для проверки интерфейса. Добровольная верификация не заменяет обязательную маркировку.'
  },
  '4607001230014': {
    "gtin": "4607001230014",
    "name": "Хлебцы ржаные «Северная нива» с пищевыми волокнами",
    "category": "Хлеб и выпечка",
    "manufacturer": "ООО «Северная нива»",
    "innNote": "Учебные сведения; не проверка действующего изготовителя",
    "status": "Учебный образец · демонстрация статуса",
    "portion": "30 г (3 хлебца)",
    "nutrients": [
      [
        "Пищевые волокна, 100 г",
        "6,4 г"
      ],
      [
        "Пищевые волокна, порция 30 г",
        "1,9 г"
      ],
      [
        "Белок, 100 г",
        "9,1 г"
      ],
      [
        "Порция сверки",
        "30 г (3 хлебца)"
      ]
    ],
    "benefits": [
      "Источник пищевых волокон: 6,4 г / 100 г. Учебный пример; не результат испытаний.",
      "Сохранение волокон после выпечки: 6,2 г / 100 г. Учебный пример; не результат испытаний."
    ],
    "scope": "Иллюстрация карточки продукта и связи с учебным досье.",
    "note": "Учебный образец данных. Ни карточка, ни бланки не удостоверяют свойства продукта."
  },
  '4607001230021': {
    "gtin": "4607001230021",
    "name": "Батончик злаковый протеиновый «Полесье»",
    "category": "Батончики",
    "manufacturer": "ООО «Полесье Фудс»",
    "innNote": "Учебные сведения; не проверка действующего изготовителя",
    "status": "Учебный образец · демонстрация статуса",
    "portion": "50 г (1 батончик)",
    "nutrients": [
      [
        "Белок, 100 г",
        "22,0 г"
      ],
      [
        "Белок, порция 50 г",
        "11,0 г"
      ],
      [
        "Пищевые волокна, 100 г",
        "7,8 г"
      ],
      [
        "Порция сверки",
        "50 г (1 батончик)"
      ]
    ],
    "benefits": [
      "Высокое содержание белка: 22,0 г / 100 г. Учебный пример; не результат испытаний.",
      "Белок на порцию: 11,0 г / 50 г. Учебный пример; не результат испытаний."
    ],
    "scope": "Иллюстрация карточки продукта и связи с учебным досье.",
    "note": "Учебный образец данных. Ни карточка, ни бланки не удостоверяют свойства продукта."
  },
  '4607001230038': {
    "gtin": "4607001230038",
    "name": "Хлеб пшенично-ржаной «Бородино лаборатория» обогащённый",
    "category": "Хлеб и выпечка",
    "manufacturer": "ООО «Бородино лаборатория»",
    "innNote": "Учебные сведения; не проверка действующего изготовителя",
    "status": "Учебный образец · демонстрация статуса",
    "portion": "50 г",
    "nutrients": [
      [
        "Пищевые волокна, 100 г",
        "5,1 г"
      ],
      [
        "Тиамин (B1), 100 г",
        "0,28 мг"
      ],
      [
        "Тиамин после выпечки",
        "0,26 мг / 100 г"
      ],
      [
        "Порция сверки",
        "50 г"
      ]
    ],
    "benefits": [
      "Источник пищевых волокон: 5,1 г / 100 г. Учебный пример; не результат испытаний.",
      "Обогащение тиамином: 0,28 мг / 100 г. Учебный пример; не результат испытаний."
    ],
    "scope": "Иллюстрация карточки продукта и связи с учебным досье.",
    "note": "Учебный образец данных. Ни карточка, ни бланки не удостоверяют свойства продукта."
  }
};

const SAMPLE_ORDER = ['4607012340016', '4607012340023', '4607012340030'];

function digitsOnly(value) {
  return String(value || '').replace(/\D+/g, '');
}

function ean13CheckDigit(body12) {
  const sum = [...body12].reduce((acc, digit, index) => acc + Number(digit) * (index % 2 === 0 ? 1 : 3), 0);
  return String((10 - (sum % 10)) % 10);
}

function normalizeGtin(raw) {
  let digits = digitsOnly(raw);
  if (digits.length === 12) digits = '0' + digits;
  if (digits.length === 14 && digits.startsWith('0')) digits = digits.slice(1);
  return digits;
}

function isValidEan13(digits) {
  return /^\d{13}$/.test(digits) && ean13CheckDigit(digits.slice(0, 12)) === digits[12];
}

function lookupGtin(raw) {
  const gtin = normalizeGtin(raw);
  if (!digitsOnly(raw)) return { state: 'empty' };
  const entered = digitsOnly(raw);
  if (entered.length !== 13 && !(entered.length === 12) && !(entered.length === 14 && entered.startsWith('0'))) {
    return { state: 'invalid', gtin: entered, reason: 'length' };
  }
  if (!isValidEan13(gtin)) return { state: 'invalid', gtin: entered, reason: 'checksum' };
  const product = CATALOG[gtin];
  if (product) return { state: 'found', product };
  return { state: 'missing', gtin };
}

const EAN_L = ['0001101','0011001','0010011','0111101','0100011','0110001','0101111','0111011','0110111','0001011'];
const EAN_G = ['0100111','0110011','0011011','0100001','0011101','0111001','0000101','0010001','0001001','0010111'];
const EAN_R = ['1110010','1100110','1101100','1000010','1011100','1001110','1010000','1000100','1001000','1110100'];
const EAN_PARITY = ['LLLLLL','LLGLGG','LLGGLG','LLGGGL','LGLLGG','LGGLLG','LGGGLL','LGLGLG','LGLGGL','LGGLGL'];

function ean13Bits(gtin) {
  const digits = [...gtin].map(Number);
  const parity = EAN_PARITY[digits[0]];
  let bits = '101';
  for (let i = 1; i <= 6; i += 1) bits += (parity[i - 1] === 'L' ? EAN_L : EAN_G)[digits[i]];
  bits += '01010';
  for (let i = 7; i <= 12; i += 1) bits += EAN_R[digits[i]];
  return bits + '101';
}

function barcodeSvg(gtin) {
  const bits = ean13Bits(gtin);
  const bars = [...bits].map((bit, index) => bit === '1'
    ? `<rect x="${index}" y="0" width="1" height="52"></rect>`
    : '').join('');
  return `<svg viewBox="0 0 ${bits.length} 64" role="img" aria-label="Штрихкод ${gtin}"><g fill="#0E2F23">${bars}</g></svg>`;
}

if (typeof module === 'object') {
  module.exports = { CATALOG, SAMPLE_ORDER, digitsOnly, normalizeGtin, isValidEan13, lookupGtin, ean13CheckDigit, barcodeSvg };
}

if (typeof document !== 'undefined') {
  const $ = (id) => document.getElementById(id);
  const form = $('lookup-form');
  const input = $('gtin');
  const result = $('result');
  const statusLine = $('status-line');
  const sampleList = $('sample-list');
  const scanner = $('scanner');
  const video = $('scanner-video');
  const scannerNote = $('scanner-note');
  const scanButton = $('scan-open');
  const scanClose = $('scan-close');
  const scanManual = $('scan-manual');

  let stream = null;
  let scanTimer = 0;
  let zxingControls = null;
  let detector = null;

  function setStatus(text) {
    statusLine.textContent = text || '';
  }

  function setQuery(gtin) {
    const url = new URL(window.location.href);
    if (gtin) url.searchParams.set('gtin', gtin);
    else url.searchParams.delete('gtin');
    history.replaceState({}, '', url);
  }

  function renderIdle() {
    result.innerHTML = `
      <article class="idle-card">
        <p class="kicker">Паспорт продукта</p>
        <h2>Карточка появится после проверки</h2>
        <p class="fine">Введите 13 цифр с упаковки, отсканируйте штрихкод камерой или откройте один из учебных образцов паспортов.</p>
      </article>`;
  }

  function renderInvalid(raw, reason) {
    const detail = reason === 'length'
      ? `Нужны ровно 13 цифр EAN-13. Сейчас введено ${raw ? raw.length : 0}: <strong>${raw || '—'}</strong>.`
      : `Контрольная сумма не совпала. Сейчас введено: <strong>${raw || '—'}</strong>.`;
    result.innerHTML = `
      <article class="miss-card">
        <p class="kicker">Проверьте номер</p>
        <h2>Это не похоже на корректный EAN-13</h2>
        <p class="fine">${detail} Код можно считать с упаковки или ввести вручную, без пробелов.</p>
      </article>`;
  }

  function renderMissing(gtin) {
    result.innerHTML = `
      <article class="miss-card">
        <p class="kicker">GTIN ${gtin}</p>
        <h2>Запись по этому GTIN не найдена</h2>
        <p class="fine">Этого штрихкода нет в открытом каталоге НеПростоЕда. Отсутствие записи не позволяет сделать вывод о качестве, безопасности, соответствии требованиям или прохождении добровольной верификации. Обязательные сведения по-прежнему смотрят в государственных реестрах и на маркировке.</p>
        <div class="miss-actions">
          <a class="button forest" href="${NUTRIDOSSIER}#apply/${gtin}" rel="noreferrer">Производителю: бриф на нутридосье.рф</a>
          <a class="button line" href="#producer">Как проходит корпоративная проверка</a>
        </div>
        <p class="fine">На портале нутридосье.рф производитель может оформить заявку на добровольную верификацию и лицензионное соглашение.</p>
      </article>`;
  }

  function renderFound(product) {
    result.innerHTML = `
      <article class="passport" aria-labelledby="passport-title">
        <div class="passport-top">
          <div>
            <span class="badge sample">Образец · Добровольная верификация</span>
            <h2 id="passport-title">${product.name}</h2>
            <p class="meta">${product.category} · ${product.portion}</p>
            <p class="fine">${product.status}. Условные данные, не подтверждение свойств или безопасности продукта.</p>
          </div>
          <div class="seal-box">
            <img src="seal.svg" width="240" height="240" alt="Образец векторной печати: добровольная верификация">
            <p class="seal-caption">Образец · Добровольная верификация</p>
          </div>
        </div>
        <div class="passport-body">
          <section>
            <p class="kicker">Нутриентные ориентиры</p>
            <dl class="nutrients">
              ${product.nutrients.map(([label, value]) => `<div><dt>${label}</dt><dd>${value}</dd></div>`).join('')}
            </dl>
          </section>
          <section>
            <p class="kicker">Изготовитель</p>
            <dl class="facts">
              <div><dt>Организация</dt><dd>${product.manufacturer}</dd></div>
              <div><dt>Предмет сверки</dt><dd>${product.scope}</dd></div>
              <div><dt>Сведения в паспорте</dt><dd>${product.innNote}</dd></div>
            </dl>
          </section>
          <section class="passport-span">
            <p class="kicker">Что видно покупателю</p>
            <ul class="benefits">${product.benefits.map((item) => `<li>${item}</li>`).join('')}</ul>
          </section>
          <section>
            <div class="barcode-plate">${barcodeSvg(product.gtin)}<code>${product.gtin}</code></div>
          </section>
          <section>
            <p class="fine">${product.note}</p>
            <div class="passport-actions">
              <a class="button forest" href="${NUTRIDOSSIER}#passport/${product.gtin}" rel="noreferrer">Учебное досье по GTIN на НутриДосье</a>
            </div>
            <p class="fine">По ссылке открывается учебная карточка того же GTIN и четыре бланка для демонстрации структуры. Образцы не являются выданными удостоверениями, протоколами или экспертными заключениями.</p>
          </section>
        </div>
      </article>`;
  }

  function runLookup(raw, source) {
    const outcome = lookupGtin(raw);
    sampleList.querySelectorAll('button').forEach((button) => {
      button.setAttribute('aria-pressed', String(outcome.state === 'found' && button.dataset.gtin === outcome.product.gtin));
    });
    if (outcome.state === 'empty') {
      renderIdle();
      setQuery('');
      setStatus('Введите штрихкод или выберите учебный образец.');
      return;
    }
    if (outcome.state === 'invalid') {
      renderInvalid(outcome.gtin, outcome.reason);
      setQuery('');
      setStatus(outcome.reason === 'length' ? 'Нужны 13 цифр EAN-13.' : 'Контрольная сумма не совпала.');
      if (source !== 'link') result.scrollIntoView({ behavior: 'smooth', block: 'start' });
      return;
    }
    if (outcome.state === 'missing') {
      renderMissing(outcome.gtin);
      input.value = outcome.gtin;
      setQuery(outcome.gtin);
      setStatus(source === 'scan' ? 'Код считан. Записи в каталоге нет.' : 'Записи в каталоге нет.');
      if (source !== 'link') result.scrollIntoView({ behavior: 'smooth', block: 'start' });
      return;
    }
    renderFound(outcome.product);
    input.value = outcome.product.gtin;
    setQuery(outcome.product.gtin);
    setStatus(source === 'scan' ? 'Код считан. Открыт учебный паспорт.' : 'Открыт учебный паспорт образца.');
    if (source !== 'link') result.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  function stopScanner() {
    if (scanTimer) {
      cancelAnimationFrame(scanTimer);
      scanTimer = 0;
    }
    if (zxingControls) {
      try { zxingControls.stop(); } catch (error) { /* already stopped */ }
      zxingControls = null;
    }
    if (stream) {
      stream.getTracks().forEach((track) => track.stop());
      stream = null;
    }
    video.srcObject = null;
    scanner.hidden = true;
    scanButton.focus();
  }

  async function detectLoop() {
    if (!detector || scanner.hidden) return;
    try {
      const codes = await detector.detect(video);
      const hit = codes.find((item) => digitsOnly(item.rawValue).length >= 8);
      if (hit) {
        stopScanner();
        runLookup(hit.rawValue, 'scan');
        return;
      }
    } catch (error) {
      scannerNote.textContent = 'Камера открыта, но кадр пока не читается. Держите код ровно или введите цифры вручную.';
    }
    scanTimer = requestAnimationFrame(detectLoop);
  }

  async function startZxingFallback() {
    if (!window.ZXingBrowser) {
      await new Promise((resolve, reject) => {
        const script = document.createElement('script');
        script.src = 'vendor/zxing-browser.min.js';
        script.onload = resolve;
        script.onerror = reject;
        document.head.appendChild(script);
      });
    }
    const reader = new window.ZXingBrowser.BrowserMultiFormatReader();
    scannerNote.textContent = 'Встроенный сканер браузера недоступен. Используется локальное распознавание кадра, без отправки изображения.';
    zxingControls = await reader.decodeFromVideoDevice(undefined, video, (scanResult) => {
      if (!scanResult) return;
      const text = scanResult.getText();
      stopScanner();
      runLookup(text, 'scan');
    });
  }

  async function openScanner() {
    scanner.hidden = false;
    scannerNote.textContent = 'Наведите камеру на штрихкод. Кадр обрабатывается только на устройстве.';
    scanClose.focus();
    try {
      stream = await navigator.mediaDevices.getUserMedia({
        audio: false,
        video: { facingMode: { ideal: 'environment' } }
      });
      video.srcObject = stream;
      await video.play();
      if ('BarcodeDetector' in window) {
        const formats = await window.BarcodeDetector.getSupportedFormats();
        const wanted = ['ean_13', 'ean_8', 'upc_a', 'upc_e'].filter((format) => formats.includes(format));
        detector = new window.BarcodeDetector(wanted.length ? { formats: wanted } : undefined);
        scannerNote.textContent = 'Сканер браузера активен. Держите код внутри рамки.';
        detectLoop();
        return;
      }
      await startZxingFallback();
    } catch (error) {
      scannerNote.textContent = 'Камера недоступна на этом устройстве или доступ не разрешён. Закройте сканер и введите 13 цифр вручную.';
    }
  }

  SAMPLE_ORDER.forEach((gtin) => {
    const product = CATALOG[gtin];
    const button = document.createElement('button');
    button.type = 'button';
    button.dataset.gtin = gtin;
    button.setAttribute('aria-pressed', 'false');
    button.innerHTML = `<strong>${product.name}</strong><span>${gtin} · ${product.category}</span>`;
    button.addEventListener('click', () => runLookup(gtin, 'sample'));
    sampleList.appendChild(button);
  });

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    runLookup(input.value, 'typed');
  });

  input.addEventListener('input', () => {
    input.value = digitsOnly(input.value).slice(0, 14);
  });

  scanButton.addEventListener('click', openScanner);
  scanClose.addEventListener('click', stopScanner);
  scanManual.addEventListener('click', () => {
    stopScanner();
    input.focus();
  });
  scanner.addEventListener('click', (event) => {
    if (event.target === scanner) stopScanner();
  });
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && !scanner.hidden) stopScanner();
  });

  const initial = new URLSearchParams(window.location.search).get('gtin');
  if (initial) {
    runLookup(initial, 'link');
    result.scrollIntoView({ behavior: 'auto', block: 'start' });
  } else {
    renderIdle();
    setStatus('Готово к проверке у полки.');
  }
}
