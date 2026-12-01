/* ===================================================================
   MATEMATIKA WAJIB KELAS XII — EDITORIAL MONOKROM CONTROLLER (app.js)
   Manajemen State, Mesin Kuis 15 Soal, Filter Materi & Render KaTeX
   =================================================================== */

const state = {
  activeTab: 'study', // 'study' | 'quiz' | 'formulas'
  selectedCategory: 'all', // 'all' | 'pencacahan' | 'kejadian' | 'peluang'
  searchQuery: '',
  quizMode: 'practice', // 'practice' | 'exam'
  currentQuizIndex: 0,
  userAnswers: new Array(15).fill(null),
  flaggedQuestions: new Set(),
  soundEnabled: false, // Bisu secara default agar tenang, dapat diaktifkan pengguna
  theme: 'kertas', // 'kertas' | 'tinta'
  timerInterval: null,
  timeRemaining: 30 * 60, // 30 menit untuk 15 soal
  examSubmitted: false,
  audioCtx: null
};

// Web Audio API (Nada Akustik Minimalis)
function getAudioContext() {
  if (!state.audioCtx) {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (AudioCtx) {
      state.audioCtx = new AudioCtx();
    }
  }
  if (state.audioCtx && state.audioCtx.state === 'suspended') {
    state.audioCtx.resume();
  }
  return state.audioCtx;
}

function playTone(type) {
  if (!state.soundEnabled) return;
  try {
    const ctx = getAudioContext();
    if (!ctx) return;

    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.connect(gain);
    gain.connect(ctx.destination);

    if (type === 'click') {
      osc.type = 'sine';
      osc.frequency.setValueAtTime(520, now);
      osc.frequency.exponentialRampToValueAtTime(280, now + 0.03);
      gain.gain.setValueAtTime(0.05, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.03);
      osc.start(now);
      osc.stop(now + 0.03);
    } else if (type === 'correct') {
      osc.type = 'sine';
      osc.frequency.setValueAtTime(587.33, now); // D5
      osc.frequency.setValueAtTime(880.0, now + 0.07); // A5
      gain.gain.setValueAtTime(0.08, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.25);
      osc.start(now);
      osc.stop(now + 0.25);
    } else if (type === 'incorrect') {
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(220, now);
      osc.frequency.exponentialRampToValueAtTime(165, now + 0.18);
      gain.gain.setValueAtTime(0.08, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.18);
      osc.start(now);
      osc.stop(now + 0.18);
    }
  } catch (e) {
    // Abaikan jika browser membatasi AudioContext
  }
}

function renderMath(element) {
  if (!element) return;
  if (window.renderMathInElement) {
    try {
      window.renderMathInElement(element, {
        delimiters: [
          { left: '$$', right: '$$', display: true },
          { left: '$', right: '$', display: false },
          { left: '\\(', right: '\\)', display: false },
          { left: '\\[', right: '\\]', display: true }
        ],
        throwOnError: false
      });
    } catch (e) {
      // Abaikan peringatan parsial KaTeX
    }
  }
}

function padSectionNum(num) {
  return String(num).padStart(2, '0');
}

// ===================================================================
// TAB I: MATERI & PEMBAHASAN (15 KISI-KISI)
// ===================================================================
function renderStudyCards() {
  const container = document.getElementById('study-chapters-container');
  if (!container) return;

  const query = state.searchQuery.toLowerCase().trim();
  const filtered = KISI_KISI_DATA.filter(item => {
    const matchesCategory = state.selectedCategory === 'all' || item.category === state.selectedCategory;
    if (!matchesCategory) return false;

    if (!query) return true;
    const searchable = (
      item.title + ' ' +
      item.kisi + ' ' +
      item.categoryName + ' ' +
      item.materi + ' ' +
      item.contohSoal + ' ' +
      item.pembahasan + ' ' +
      item.catatan
    ).toLowerCase();

    return searchable.includes(query);
  });

  const countLabel = document.getElementById('study-count-label');
  if (countLabel) {
    countLabel.textContent = `Menampilkan ${filtered.length} dari ${KISI_KISI_DATA.length} pokok bahasan`;
  }

  if (filtered.length === 0) {
    container.innerHTML = `
      <div class="chapter-card" style="text-align: center; padding: 3rem 1.5rem;">
        <p style="font-size: 1.05rem; margin-bottom: 1rem;">Tidak ditemukan pokok bahasan yang sesuai dengan kata kunci "<strong>${escapeHtml(state.searchQuery)}</strong>".</p>
        <button class="mono-btn" onclick="resetSearch()">Tampilkan Seluruh Kisi-Kisi</button>
      </div>
    `;
    return;
  }

  let html = '';
  filtered.forEach(item => {
    const secStr = padSectionNum(item.id);
    html += `
      <article class="chapter-card" id="chapter-${item.id}">
        <div class="chapter-header">
          <div class="chapter-badges">
            <span class="section-number-box tabular-nums">§ ${secStr}</span>
            <span class="category-tag">${item.categoryName}</span>
          </div>
          <button class="action-link-btn" onclick="jumpToQuiz(${item.id})">
            Kerjakan Soal Latihan § ${secStr} →
          </button>
        </div>

        <h3 class="chapter-title">${item.title}</h3>

        <div class="kisi-quote">
          <strong>Indikator Kisi-Kisi:</strong> ${item.kisi}
        </div>

        <div class="subsection-block">
          <div class="subsection-heading">I. Landasan Teori &amp; Konsep</div>
          <div class="prose-content">
            ${item.materi}
          </div>
        </div>

        ${item.rumus ? `
          <div class="theorem-formula-box">
            <div class="theorem-formula-label">Rumus Pokok</div>
            <div class="theorem-formula-math">$$ ${item.rumus} $$</div>
          </div>
        ` : ''}

        <div class="subsection-block">
          <div class="subsection-heading">II. Contoh Soal &amp; Penyelesaian Terperinci</div>
          <div class="example-box">
            <div class="example-statement">
              <strong>Soal:</strong> ${item.contohSoal}
            </div>

            <button class="solution-toggle-btn" onclick="toggleSolution(${item.id})" id="btn-sol-${item.id}" aria-expanded="true">
              <span>Pembahasan Langkah demi Langkah</span>
              <span class="toggle-indicator" id="ind-sol-${item.id}">[Tutup —]</span>
            </button>

            <div class="solution-body open" id="sol-body-${item.id}">
              ${item.pembahasan}
            </div>
          </div>
        </div>

        ${item.catatan ? `
          <div class="critical-note-box">
            <strong>Catatan Kritis:</strong> ${item.catatan}
          </div>
        ` : ''}

        <div class="chapter-footer">
          <button class="action-link-btn" onclick="jumpToQuiz(${item.id})">
            Uji Pemahaman pada Soal Latihan § ${secStr} →
          </button>
        </div>
      </article>
    `;
  });

  container.innerHTML = html;
  renderMath(container);
}

function escapeHtml(text) {
  const div = document.createElement('div');
  div.textContent = text;
  return div.innerHTML;
}

function toggleSolution(id) {
  playTone('click');
  const body = document.getElementById(`sol-body-${id}`);
  const btn = document.getElementById(`btn-sol-${id}`);
  const ind = document.getElementById(`ind-sol-${id}`);
  if (!body || !btn || !ind) return;

  const isOpen = body.classList.contains('open');
  if (isOpen) {
    body.classList.remove('open');
    btn.setAttribute('aria-expanded', 'false');
    ind.textContent = '[Buka +]';
  } else {
    body.classList.add('open');
    btn.setAttribute('aria-expanded', 'true');
    ind.textContent = '[Tutup —]';
    renderMath(body);
  }
}

function resetSearch() {
  state.searchQuery = '';
  const input = document.getElementById('search-input-field');
  if (input) input.value = '';
  state.selectedCategory = 'all';
  updateCategoryButtons();
  renderStudyCards();
}

// ===================================================================
// TAB II: LATIHAN KUIS (15 SOAL PILIHAN GANDA)
// ===================================================================
function initQuizTimer() {
  if (state.timerInterval) clearInterval(state.timerInterval);
  state.timeRemaining = 30 * 60;
  updateTimerDisplay();

  state.timerInterval = setInterval(() => {
    if (state.quizMode === 'exam' && !state.examSubmitted) {
      state.timeRemaining--;
      updateTimerDisplay();

      if (state.timeRemaining <= 0) {
        clearInterval(state.timerInterval);
        alert('Waktu simulasi ujian (30 menit) telah berakhir. Lembar jawaban akan dikumpulkan secara otomatis.');
        submitExam();
      }
    }
  }, 1000);
}

function updateTimerDisplay() {
  const timerEl = document.getElementById('quiz-timer-text');
  if (!timerEl) return;
  const m = Math.floor(state.timeRemaining / 60);
  const s = state.timeRemaining % 60;
  timerEl.textContent = `Sisa Waktu: ${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
}

function renderQuizQuestion(index) {
  if (index < 0 || index >= QUIZ_QUESTIONS.length) return;
  state.currentQuizIndex = index;

  const q = QUIZ_QUESTIONS[index];
  const kisiRef = KISI_KISI_DATA.find(k => k.id === q.kisiId) || {};

  const numEl = document.getElementById('quiz-num-display');
  if (numEl) {
    numEl.textContent = `Soal ${index + 1} dari ${QUIZ_QUESTIONS.length} (Rujukan § ${padSectionNum(q.kisiId)})`;
  }

  const catBadge = document.getElementById('quiz-cat-badge');
  if (catBadge) {
    catBadge.textContent = kisiRef.categoryName || 'Matematika Wajib';
  }

  const bodyEl = document.getElementById('quiz-prompt-text');
  if (bodyEl) {
    bodyEl.innerHTML = q.question;
  }

  const optionsContainer = document.getElementById('quiz-options-wrapper');
  if (optionsContainer) {
    const letters = ['A', 'B', 'C', 'D', 'E'];
    const currentAnswer = state.userAnswers[index];
    const isAnswered = currentAnswer !== null;
    const revealAnswer = (state.quizMode === 'practice' && isAnswered) || state.examSubmitted;

    let optionsHtml = '';
    q.options.forEach((optText, optIdx) => {
      let btnClass = 'option-btn';
      let statusTag = '';

      if (currentAnswer === optIdx) {
        btnClass += ' selected';
      }

      if (revealAnswer) {
        if (optIdx === q.answer) {
          btnClass += ' correct';
          statusTag = '<span class="option-status-tag">[BENAR]</span>';
        } else if (currentAnswer === optIdx && currentAnswer !== q.answer) {
          btnClass += ' incorrect';
          statusTag = '<span class="option-status-tag">[SALAH]</span>';
        }
      }

      optionsHtml += `
        <button class="${btnClass}" onclick="handleOptionSelect(${index}, ${optIdx})" ${state.examSubmitted ? 'disabled' : ''}>
          <span class="option-letter">${letters[optIdx]}</span>
          <span class="option-text">${optText}</span>
          ${statusTag}
        </button>
      `;
    });

    optionsContainer.innerHTML = optionsHtml;
  }

  // Kotak Petunjuk
  const hintBox = document.getElementById('quiz-hint-box');
  if (hintBox) {
    hintBox.style.display = 'none';
    hintBox.innerHTML = `<strong>Petunjuk Pengerjaan:</strong> ${q.hint}`;
  }

  // Kotak Umpan Balik / Pembahasan
  const feedbackBox = document.getElementById('quiz-feedback-box');
  if (feedbackBox) {
    const isAnswered = state.userAnswers[index] !== null;
    if ((state.quizMode === 'practice' && isAnswered) || state.examSubmitted) {
      const isCorrect = state.userAnswers[index] === q.answer;
      const letters = ['A', 'B', 'C', 'D', 'E'];
      feedbackBox.style.display = 'block';
      feedbackBox.className = `quiz-feedback-panel ${isCorrect ? 'correct' : 'incorrect'}`;
      feedbackBox.innerHTML = `
        <div class="feedback-status-heading">
          ${isCorrect ? '[BENAR] — Jawaban Tepat' : (state.userAnswers[index] === null ? '[KOSONG] — Tidak Terjawab' : '[SALAH] — Jawaban Kurang Tepat')}
        </div>
        <p><strong>Kunci Jawaban:</strong> Pilihan ${letters[q.answer]}</p>
        <p style="margin-top: 0.35rem;"><strong>Pembahasan:</strong> ${q.explanation}</p>
        <a href="#chapter-${q.kisiId}" class="feedback-study-link" onclick="goToChapter(${q.kisiId}); return false;">
          ← Tinjau Kembali Materi &amp; Contoh Soal § ${padSectionNum(q.kisiId)}
        </a>
      `;
    } else {
      feedbackBox.style.display = 'none';
      feedbackBox.innerHTML = '';
    }
  }

  // Tombol Navigasi Soal
  const prevBtn = document.getElementById('btn-quiz-prev');
  if (prevBtn) prevBtn.disabled = index === 0;

  const nextBtn = document.getElementById('btn-quiz-next');
  if (nextBtn) nextBtn.disabled = index === QUIZ_QUESTIONS.length - 1;

  // Tombol Ragu-ragu
  const flagBtn = document.getElementById('btn-quiz-flag');
  if (flagBtn) {
    const isFlagged = state.flaggedQuestions.has(index);
    flagBtn.classList.toggle('flagged', isFlagged);
    flagBtn.textContent = isFlagged ? 'Ditandai [Ragu-ragu]' : 'Tandai Ragu-ragu';
  }

  renderQuizGrid();
  updateQuizProgress();

  const mainCard = document.getElementById('quiz-main-card');
  if (mainCard) renderMath(mainCard);
}

function goToChapter(kisiId) {
  switchTab('study');
  setTimeout(() => {
    const el = document.getElementById(`chapter-${kisiId}`);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }, 80);
}

function handleOptionSelect(questionIndex, optionIndex) {
  if (state.examSubmitted) return;

  const q = QUIZ_QUESTIONS[questionIndex];
  state.userAnswers[questionIndex] = optionIndex;

  if (state.quizMode === 'practice') {
    playTone(optionIndex === q.answer ? 'correct' : 'incorrect');
  } else {
    playTone('click');
  }

  renderQuizQuestion(questionIndex);
}

function toggleFlag() {
  playTone('click');
  const idx = state.currentQuizIndex;
  if (state.flaggedQuestions.has(idx)) {
    state.flaggedQuestions.delete(idx);
  } else {
    state.flaggedQuestions.add(idx);
  }
  renderQuizQuestion(idx);
}

function toggleHint() {
  playTone('click');
  const hintBox = document.getElementById('quiz-hint-box');
  if (!hintBox) return;
  const isHidden = hintBox.style.display === 'none';
  hintBox.style.display = isHidden ? 'block' : 'none';
  if (isHidden) renderMath(hintBox);
}

function navigateQuiz(delta) {
  playTone('click');
  const nextIdx = state.currentQuizIndex + delta;
  if (nextIdx >= 0 && nextIdx < QUIZ_QUESTIONS.length) {
    renderQuizQuestion(nextIdx);
  }
}

function jumpToQuiz(kisiId) {
  playTone('click');
  const quizIdx = QUIZ_QUESTIONS.findIndex(q => q.kisiId === kisiId);
  if (quizIdx !== -1) {
    switchTab('quiz');
    renderQuizQuestion(quizIdx);
  }
}

function renderQuizGrid() {
  const grid = document.getElementById('nav-numbers-grid');
  if (!grid) return;

  let html = '';
  QUIZ_QUESTIONS.forEach((q, idx) => {
    let classes = 'q-num-btn tabular-nums';
    const isCurrent = idx === state.currentQuizIndex;
    const isAnswered = state.userAnswers[idx] !== null;
    const isFlagged = state.flaggedQuestions.has(idx);

    if (isCurrent) classes += ' current';
    if (isFlagged) classes += ' flagged';

    if ((state.quizMode === 'practice' && isAnswered) || (state.examSubmitted && isAnswered)) {
      const isCorrect = state.userAnswers[idx] === q.answer;
      classes += isCorrect ? ' correct' : ' incorrect';
    } else if (isAnswered) {
      classes += ' answered';
    }

    html += `
      <button class="${classes}" onclick="navigateToQuestion(${idx})" title="Nomor ${idx + 1}">
        ${idx + 1}
      </button>
    `;
  });

  grid.innerHTML = html;
}

function navigateToQuestion(idx) {
  playTone('click');
  renderQuizQuestion(idx);
}

function updateQuizProgress() {
  const answered = state.userAnswers.filter(a => a !== null).length;
  const el = document.getElementById('quiz-progress-text');
  if (el) {
    el.textContent = `Terjawab: ${answered} / ${QUIZ_QUESTIONS.length}`;
  }
}

function setQuizMode(mode) {
  playTone('click');
  state.quizMode = mode;
  state.examSubmitted = false;

  document.querySelectorAll('.mode-btn').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.mode === mode);
  });

  const timerBox = document.getElementById('quiz-timer-box');
  const submitBtn = document.getElementById('quiz-submit-btn');

  if (mode === 'exam') {
    if (timerBox) timerBox.style.display = 'inline-block';
    if (submitBtn) submitBtn.style.display = 'inline-block';
    initQuizTimer();
  } else {
    if (state.timerInterval) clearInterval(state.timerInterval);
    if (timerBox) timerBox.style.display = 'none';
    if (submitBtn) submitBtn.style.display = 'none';
  }

  renderQuizQuestion(state.currentQuizIndex);
}

function submitExam() {
  state.examSubmitted = true;
  if (state.timerInterval) clearInterval(state.timerInterval);

  let correctCount = 0;
  let incorrectCount = 0;
  let unansweredCount = 0;

  const catStats = {
    pencacahan: { total: 0, correct: 0, name: 'I. Kaidah Pencacahan (§ 01 – § 07)' },
    kejadian: { total: 0, correct: 0, name: 'II. Ruang Sampel & Kejadian (§ 08 – § 11)' },
    peluang: { total: 0, correct: 0, name: 'III. Teori Peluang (§ 12 – § 15)' }
  };

  QUIZ_QUESTIONS.forEach((q, idx) => {
    const ans = state.userAnswers[idx];
    if (catStats[q.category]) catStats[q.category].total++;

    if (ans === null) {
      unansweredCount++;
    } else if (ans === q.answer) {
      correctCount++;
      if (catStats[q.category]) catStats[q.category].correct++;
    } else {
      incorrectCount++;
    }
  });

  const score = Math.round((correctCount / QUIZ_QUESTIONS.length) * 100);
  playTone(score >= 75 ? 'correct' : 'click');

  const scoreEl = document.getElementById('modal-score-val');
  if (scoreEl) scoreEl.textContent = score;

  const titleEl = document.getElementById('modal-grade-title');
  const descEl = document.getElementById('modal-grade-desc');

  if (score >= 90) {
    if (titleEl) titleEl.textContent = 'Predikat A — Penguasaan Sangat Baik';
    if (descEl) descEl.textContent = 'Penguasaan kaidah pencacahan dan teori peluang sudah sangat solid. Tinjau kembali pembahasan soal untuk menjaga ketelitian.';
  } else if (score >= 75) {
    if (titleEl) titleEl.textContent = 'Predikat B — Memenuhi Kriteria Ketuntasan';
    if (descEl) descEl.textContent = 'Pemahaman dasar sudah baik. Periksa kembali butir soal yang masih keliru pada lembar koreksi.';
  } else if (score >= 60) {
    if (titleEl) titleEl.textContent = 'Predikat C — Cukup, Perlu Latihan Tambahan';
    if (descEl) descEl.textContent = 'Disarankan mengulang kembali pembahasan contoh soal pada bab yang persentasenya masih rendah.';
  } else {
    if (titleEl) titleEl.textContent = 'Perlu Pendalaman Materi Ulang';
    if (descEl) descEl.textContent = 'Silakan pelajari ulang Tab I secara bertahap dari § 01 hingga § 15 sebelum mengulang simulasi ujian.';
  }

  const mCorrect = document.getElementById('modal-metric-correct');
  if (mCorrect) mCorrect.textContent = correctCount;
  const mIncorrect = document.getElementById('modal-metric-incorrect');
  if (mIncorrect) mIncorrect.textContent = incorrectCount;
  const mEmpty = document.getElementById('modal-metric-unanswered');
  if (mEmpty) mEmpty.textContent = unansweredCount;

  const breakdownEl = document.getElementById('modal-category-breakdown');
  if (breakdownEl) {
    let bHtml = '';
    Object.values(catStats).forEach(st => {
      const pct = st.total > 0 ? Math.round((st.correct / st.total) * 100) : 0;
      bHtml += `
        <div class="breakdown-item">
          <div class="breakdown-label-row">
            <span>${st.name}</span>
            <strong class="tabular-nums">${st.correct} / ${st.total} (${pct}%)</strong>
          </div>
          <div class="breakdown-bar-track">
            <div class="breakdown-bar-fill" style="width: ${pct}%;"></div>
          </div>
        </div>
      `;
    });
    breakdownEl.innerHTML = bHtml;
  }

  const modal = document.getElementById('score-modal-overlay');
  if (modal) modal.classList.add('open');

  renderQuizQuestion(state.currentQuizIndex);
}

function closeModal() {
  playTone('click');
  const modal = document.getElementById('score-modal-overlay');
  if (modal) modal.classList.remove('open');
}

function resetQuiz() {
  playTone('click');
  state.userAnswers = new Array(15).fill(null);
  state.flaggedQuestions.clear();
  state.examSubmitted = false;
  state.currentQuizIndex = 0;
  closeModal();
  if (state.quizMode === 'exam') {
    initQuizTimer();
  }
  renderQuizQuestion(0);
}

// ===================================================================
// TAB III: IKHTISAR RUMUS & TEOREMA
// ===================================================================
function renderFormulaSheet() {
  const container = document.getElementById('formulas-container');
  if (!container) return;

  const groups = [
    {
      heading: "I. Kaidah Pencacahan, Faktorial, Permutasi & Kombinasi (§ 01 – § 07)",
      rows: [
        { concept: "Aturan Perkalian", eq: "N = n_1 \\times n_2 \\times \\dots \\times n_k", note: "Tahapan kejadian berurutan atau simultan (kata hubung 'dan')." },
        { concept: "Aturan Penjumlahan", eq: "N = n_1 + n_2 + \\dots + n_k", note: "Alternatif pilihan yang saling lepas (kata hubung 'atau')." },
        { concept: "Notasi Faktorial", eq: "n! = n \\cdot (n-1)!, \\quad 0! = 1", note: "Sederhanakan pecahan faktorial hingga faktorial penyebut terbesar." },
        { concept: "Permutasi r Unsur Berbeda", eq: "P(n, r) = \\frac{n!}{(n - r)!}", note: "Urutan diperhatikan ($AB \\neq BA$), misalnya susunan jabatan atau angka." },
        { concept: "Permutasi Unsur yang Sama", eq: "P = \\frac{n!}{n_1! \\cdot n_2! \\cdot \\dots \\cdot n_k!}", note: "Pembagi adalah faktorial masing-masing jumlah unsur identik." },
        { concept: "Permutasi Siklis", eq: "P_{\\text{siklis}} = (n - 1)!", note: "Susunan melingkar; jika $m$ unsur berdekatan, ikat jadi $1$ unit dan kalikan $m!$." },
        { concept: "Kombinasi", eq: "C(n, r) = \\binom{n}{r} = \\frac{n!}{r!(n - r)!}", note: "Urutan diabaikan ($AB = BA$); memilih tim delegasi atau anggota himpunan." }
      ]
    },
    {
      heading: "II. Ruang Sampel & Kejadian Majemuk (§ 08 – § 11)",
      rows: [
        { concept: "Ruang Sampel Koin & Dadu", eq: "n(S) = 2^k \\times 6^m", note: "Untuk $k$ uang logam dan $m$ dadu bermata enam yang dilambungkan bersama." },
        { concept: "Ruang Sampel Kombinasi", eq: "n(S) = C(N, r)", note: "Untuk pengambilan $r$ objek sekaligus dari $N$ objek yang tersedia." },
        { concept: "Gabungan Saling Lepas", eq: "n(A \\cup B) = n(A) + n(B)", note: "Berlaku jika $A \\cap B = \\emptyset$ (tidak ada anggota irisan)." },
        { concept: "Gabungan Tidak Saling Lepas", eq: "n(A \\cup B) = n(A) + n(B) - n(A \\cap B)", note: "Prinsip inklusi-eksklusi agar irisan tidak terhitung ganda." },
        { concept: "Kejadian Majemuk Saling Bebas", eq: "n(A \\cap B) = n(A_1) \\times n(B_2)", note: "Banyak pasangan hasil simultan dari dua percobaan independen ($S_1 \\times S_2$)." }
      ]
    },
    {
      heading: "III. Teori Peluang, Frekuensi Harapan & Peluang Majemuk (§ 12 – § 15)",
      rows: [
        { concept: "Peluang Sederhana (Laplace)", eq: "P(A) = \\frac{n(A)}{n(S)}, \\quad 0 \\le P(A) \\le 1", note: "Rasio banyak titik sampel kejadian terhadap ruang sampel total." },
        { concept: "Frekuensi Harapan", eq: "F_h(A) = P(A) \\times N", note: "Ekspektasi kemunculan kejadian $A$ dalam $N$ kali percobaan berulang." },
        { concept: "Peluang Komplemen", eq: "P(A^c) = 1 - P(A)", note: "Efektif untuk menghitung peluang bersyarat 'paling sedikit satu'." },
        { concept: "Peluang Gabungan Kejadian", eq: "P(A \\cup B) = P(A) + P(B) - P(A \\cap B)", note: "Jika saling lepas, suku $P(A \\cap B) = 0$." },
        { concept: "Peluang Saling Bebas", eq: "P(A \\cap B) = P(A) \\cdot P(B)", note: "Dua percobaan independen atau pengambilan berulang dengan pengembalian." },
        { concept: "Peluang Kejadian Bersyarat", eq: "P(B \\mid A) = \\frac{P(A \\cap B)}{P(A)}", note: "Peluang $B$ terjadi setelah $A$ terjadi (misal pengambilan tanpa pengembalian)." }
      ]
    }
  ];

  let html = '';
  groups.forEach(g => {
    html += `
      <div class="formula-group-card">
        <h3>${g.heading}</h3>
        <table class="editorial-table">
          <thead>
            <tr>
              <th style="width: 26%;">Konsep / Aturan</th>
              <th style="width: 38%;">Rumus Matematis</th>
              <th style="width: 36%;">Keterangan Penggunaan</th>
            </tr>
          </thead>
          <tbody>
            ${g.rows.map(r => `
              <tr>
                <td><strong>${r.concept}</strong></td>
                <td><div>$$ ${r.eq} $$</div></td>
                <td style="color: var(--ink-secondary);">${r.note}</td>
              </tr>
            `).join('')}
          </tbody>
        </table>
      </div>
    `;
  });

  container.innerHTML = html;
  renderMath(container);
}

// ===================================================================
// KONTROL NAVIGASI, FILTER, TEMA & SUARA
// ===================================================================
function switchTab(tabId) {
  playTone('click');
  state.activeTab = tabId;

  document.querySelectorAll('.nav-tab-btn').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.tab === tabId);
  });

  const studyView = document.getElementById('view-study');
  const quizView = document.getElementById('view-quiz');
  const formulasView = document.getElementById('view-formulas');
  const filterBar = document.getElementById('study-filter-bar');

  if (studyView) studyView.style.display = tabId === 'study' ? 'block' : 'none';
  if (quizView) quizView.style.display = tabId === 'quiz' ? 'block' : 'none';
  if (formulasView) formulasView.style.display = tabId === 'formulas' ? 'block' : 'none';
  if (filterBar) filterBar.style.display = tabId === 'study' ? 'flex' : 'none';

  if (tabId === 'study') {
    renderStudyCards();
  } else if (tabId === 'quiz') {
    renderQuizQuestion(state.currentQuizIndex);
  } else if (tabId === 'formulas') {
    renderFormulaSheet();
  }

  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function updateCategoryButtons() {
  document.querySelectorAll('.cat-filter-btn').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.cat === state.selectedCategory);
  });
}

function setCategoryFilter(cat) {
  playTone('click');
  state.selectedCategory = cat;
  updateCategoryButtons();
  renderStudyCards();
}

function toggleTheme() {
  playTone('click');
  state.theme = state.theme === 'kertas' ? 'tinta' : 'kertas';
  document.documentElement.setAttribute('data-theme', state.theme);
  const btn = document.getElementById('btn-theme-toggle');
  if (btn) {
    btn.textContent = state.theme === 'kertas' ? 'Tema: Kertas' : 'Tema: Tinta Malam';
  }
}

function toggleSound() {
  state.soundEnabled = !state.soundEnabled;
  if (state.soundEnabled) playTone('click');
  const btn = document.getElementById('btn-sound-toggle');
  if (btn) {
    btn.textContent = state.soundEnabled ? 'Suara: Aktif' : 'Suara: Bisu';
  }
}

// Inisialisasi saat DOM siap
document.addEventListener('DOMContentLoaded', () => {
  const searchInput = document.getElementById('search-input-field');
  if (searchInput) {
    let debounceTimer;
    searchInput.addEventListener('input', e => {
      clearTimeout(debounceTimer);
      debounceTimer = setTimeout(() => {
        state.searchQuery = e.target.value;
        renderStudyCards();
      }, 150);
    });
  }

  renderStudyCards();
  renderQuizQuestion(0);
  renderFormulaSheet();
});

// Cadangan render ulang KaTeX setelah seluruh aset eksternal dimuat
window.addEventListener('load', () => {
  renderMath(document.body);
});
