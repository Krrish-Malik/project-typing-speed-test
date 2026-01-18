class MinHeap {
  constructor() {
    this.heap = [];
  }

  parent(index) { return Math.floor((index - 1) / 2); }
  leftChild(index) { return 2 * index + 1; }
  rightChild(index) { return 2 * index + 2; }

  swap(i, j) {
    [this.heap[i], this.heap[j]] = [this.heap[j], this.heap[i]];
  }

  insert(entry) {
    this.heap.push(entry);
    this.bubbleUp(this.heap.length - 1);
  }

  bubbleUp(index) {
    while (index > 0) {
      const parent = this.parent(index);
      if (this.compare(this.heap[index], this.heap[parent]) >= 0) break;
      this.swap(index, parent);
      index = parent;
    }
  }

  extractMin() {
    if (this.heap.length === 0) return null;
    if (this.heap.length === 1) return this.heap.pop();

    const min = this.heap[0];
    this.heap[0] = this.heap.pop();
    this.bubbleDown(0);
    return min;
  }

  bubbleDown(index) {
    while (true) {
      const left = this.leftChild(index);
      const right = this.rightChild(index);
      let smallest = index;

      if (left < this.heap.length && this.compare(this.heap[left], this.heap[smallest]) < 0) {
        smallest = left;
      }
      if (right < this.heap.length && this.compare(this.heap[right], this.heap[smallest]) < 0) {
        smallest = right;
      }
      if (smallest === index) break;

      this.swap(index, smallest);
      index = smallest;
    }
  }

  compare(a, b) {
    if (a.wpm === b.wpm) {
      return new Date(a.timestamp) - new Date(b.timestamp);
    }
    return a.wpm - b.wpm;
  }

  size() {
    return this.heap.length;
  }

  getHeap() {
    return this.heap;
  }
}

class TrieNode {
  constructor() {
    this.children = {};
    this.isEndOfWord = false;
  }
}

class Trie {
  constructor() {
    this.root = new TrieNode();
  }

  insert(word) {
    let node = this.root;
    for (const char of word.toLowerCase()) {
      if (!node.children[char]) {
        node.children[char] = new TrieNode();
      }
      node = node.children[char];
    }
    node.isEndOfWord = true;
  }

  findSuggestions(prefix) {
    let node = this.root;
    for (const char of prefix.toLowerCase()) {
      if (!node.children[char]) return [];
      node = node.children[char];
    }
    const suggestions = [];
    this.collectWords(node, prefix, suggestions);
    return suggestions;
  }

  collectWords(node, prefix, suggestions) {
    if (node.isEndOfWord) suggestions.push(prefix);
    for (const char in node.children) {
      this.collectWords(node.children[char], prefix + char, suggestions);
    }
  }
}

const TypingTest = {
  paragraphs: [
    { text: "The quick brown fox jumps over the lazy dog.", difficulty: "easy" },
    { text: "Typing speed tests help improve accuracy and speed.", difficulty: "easy" },
    { text: "Practice makes perfect in the world of typing.", difficulty: "easy" },
    { text: "A sunny day is perfect for a walk in the park.", difficulty: "easy" },
    { text: "Cats and dogs are popular pets around the world.", difficulty: "easy" },
    { text: "I enjoy a cup of tea in the morning.", difficulty: "easy" },
    { text: "Birds sing beautifully in the early dawn.", difficulty: "easy" },
    { text: "The sky is clear and blue today.", difficulty: "easy" },
    { text: "Flowers bloom brightly in the spring season.", difficulty: "easy" },
    { text: "A good book can take you on an adventure.", difficulty: "easy" },
    { text: "Never stop learning because life never stops teaching.", difficulty: "medium" },
    { text: "Success is the result of hard work and determination.", difficulty: "medium" },
    { text: "The journey of a thousand miles begins with a single step.", difficulty: "medium" },
    { text: "Kindness is a language that everyone can understand.", difficulty: "medium" },
    { text: "Challenges are opportunities to grow and improve.", difficulty: "medium" },
    { text: "A smile can brighten someone's day more than you know.", difficulty: "medium" },
    { text: "Dream big and work hard to make those dreams come true.", difficulty: "medium" },
    { text: "The best way to predict the future is to create it.", difficulty: "medium" },
    { text: "Every moment is a fresh beginning to start anew.", difficulty: "medium" },
    { text: "Happiness is found in the little things we often overlook.", difficulty: "medium" },
    { 
      text: "The greatest glory in living lies not in never falling, but in rising every time we fall. Life is a series of challenges that test our resilience. Each setback offers a lesson, and each recovery builds character.", 
      difficulty: "hard" 
    },
    { 
      text: "Without change, something sleeps inside us, and seldom awakens. The sleeper must awaken. Embracing transformation is the key to personal growth and unlocking hidden potential.", 
      difficulty: "hard" 
    },
    { 
      text: "I must not fear. Fear is the mind-killer. Fear is the little-death that brings total obliteration. I will face my fear and let it pass through me. Only then will I see the path clearly and remain.", 
      difficulty: "hard" 
    },
    { 
      text: "It is not the strongest of the species that survives, nor the most intelligent, but the one most responsive to change. Adaptability is the cornerstone of survival and success in an ever-evolving world.", 
      difficulty: "hard" 
    },
    { 
      text: "The only way to make sense out of change is to plunge into it, move with it, and join the dance. Resistance to change stifles progress, while acceptance fuels innovation and growth.", 
      difficulty: "hard" 
    },
    { 
      text: "To be yourself in a world that is constantly trying to make you something else is the greatest accomplishment. Authenticity requires courage to stand firm against external pressures.", 
      difficulty: "hard" 
    },
    { 
      text: "We are what we repeatedly do. Excellence, then, is not an act, but a habit. Consistent effort and dedication shape who we are and what we achieve over time.", 
      difficulty: "hard" 
    }
  ],
  elements: {
    inputBox: document.getElementById("input-box"),
    testText: document.getElementById("test-text"),
    timer: document.getElementById("timer"),
    wpm: document.getElementById("wpm"),
    accuracy: document.getElementById("accuracy"),
    errors: document.getElementById("errors"),
    username: document.getElementById("username"),
    suggestions: document.getElementById("suggestions"),
    countdownDisplay: document.getElementById("countdown-display"),
    leaderboard: document.getElementById("leaderboard"),
    startBtn: document.getElementById("start-btn"),
    resetBtn: document.getElementById("reset-btn"),
    downloadBtn: document.getElementById("download-btn"),
    difficulty: document.getElementById("difficulty"),
    themeSelector: document.getElementById("theme-selector"),
    progress: document.getElementById("progress"),
    toggleDarkBtn: document.querySelector(".toggle-dark"),
    startSound: document.getElementById("start-sound"),
    completeSound: document.getElementById("complete-sound"),
    leaderboardSound: document.getElementById("leaderboard-sound"),
    resultsSummary: document.getElementById("results-summary")
  },
  state: {
    originalText: "",
    startTime: null,
    started: false,
    timerInterval: null,
    countdownInterval: null,
    maxTime: 60,
    trie: null,
    previousInput: "",
    previousErrors: 0,
    leaderboardMap: {},
    leaderboardHeap: new MinHeap(),
    currentWordIndex: 0,
    currentParagraphIndex: 0,
    usedParagraphs: [],
    totalWordsTyped: 0,
    totalErrors: 0,
    totalCorrectChars: 0,
    isPageLoaded: false
  },

  init: function () {
    if (this.elements.startBtn) {
      this.elements.startBtn.disabled = true;
      this.elements.startBtn.textContent = "Loading...";
    }

    this.loadTheme();
    this.elements.startBtn.addEventListener("click", () => this.startTest());
    this.elements.resetBtn.addEventListener("click", () => this.resetTest());
    this.elements.downloadBtn.addEventListener("click", () => this.downloadResults());
    if (this.elements.toggleDarkBtn) {
      this.elements.toggleDarkBtn.addEventListener("click", () => this.toggleDarkMode());
    }
    this.elements.inputBox.addEventListener("input", this.debounce(() => this.handleInput(), 50));
    if (this.elements.themeSelector) {
      this.elements.themeSelector.addEventListener("change", () => this.changeTheme());
    }
    this.elements.difficulty.addEventListener("change", () => this.displayTimeLimit());
    window.addEventListener("load", () => {
      document.body.classList.add("loaded");
      this.state.isPageLoaded = true;
      if (this.elements.startBtn) {
        this.elements.startBtn.disabled = false;
        this.elements.startBtn.textContent = "Start";
      }
      this.loadLeaderboard();
      this.showLeaderboard();
      this.initParticles();
      this.setMaxTime();
      this.displayTimeLimit();
      this.loadTheme();
      this.updateStatsLabels();
    });
  },

  initParticles: function () {
    console.log("Initializing particles.js...");
    if (typeof particlesJS === "undefined") {
      console.error("particlesJS is not defined. Ensure the library is loaded.");
      return;
    }
    const isDark = document.body.classList.contains("dark");
    particlesJS("particles-js", {
      particles: {
        number: { value: isDark ? 50 : 80, density: { enable: true, value_area: 800 } },
        color: { value: isDark ? "#bb86fc" : "#ffffff" },
        shape: { type: "circle" },
        opacity: { value: 0.3, random: true },
        size: { value: 3, random: true },
        line_linked: { enable: false },
        move: { enable: true, speed: 1, direction: "none", random: true, straight: false }
      },
      interactivity: {
        detect_on: "canvas",
        events: { onhover: { enable: true, mode: "repulse" }, onclick: { enable: true, mode: "push" } },
        modes: { repulse: { distance: 100, duration: 0.4 }, push: { particles_nb: 4 } }
      },
      retina_detect: true
    });
    console.log("particles.js initialized successfully.");
  },

  updateParticles: function () {
    console.log("Updating particles.js...");
    if (typeof particlesJS === "undefined") {
      console.error("particlesJS is not defined. Ensure the library is loaded.");
      return;
    }
    const isDark = document.body.classList.contains("dark");
    particlesJS("particles-js", {
      particles: {
        number: { value: isDark ? 50 : 80, density: { enable: true, value_area: 800 } },
        color: { value: isDark ? "#bb86fc" : "#ffffff" },
        shape: { type: "circle" },
        opacity: { value: 0.3, random: true },
        size: { value: 3, random: true },
        line_linked: { enable: false },
        move: { enable: true, speed: 1, direction: "none", random: true, straight: false }
      },
      interactivity: {
        detect_on: "canvas",
        events: { onhover: { enable: true, mode: "repulse" }, onclick: { enable: true, mode: "push" } },
        modes: { repulse: { distance: 100, duration: 0.4 }, push: { particles_nb: 4 } }
      },
      retina_detect: true
    });
    console.log("particles.js updated successfully.");
  },

  loadTheme: function () {
    const validThemes = ["ocean", "lavender"];
    let savedTheme = localStorage.getItem("theme") || "ocean";
    if (!validThemes.includes(savedTheme)) {
      savedTheme = "ocean";
      localStorage.setItem("theme", savedTheme);
    }
    document.body.classList.add(`theme-${savedTheme}`);
    if (this.elements.themeSelector) {
      this.elements.themeSelector.value = savedTheme;
      const options = this.elements.themeSelector.options;
      for (let i = 0; i < options.length; i++) {
        options[i].selected = options[i].value === savedTheme;
      }
    }

    const isDark = localStorage.getItem("darkMode") === "true";
    if (isDark) {
      document.body.classList.add("dark");
      if (this.elements.toggleDarkBtn) {
        this.elements.toggleDarkBtn.innerHTML = '<i class="fas fa-sun"></i> Light Mode';
      }
    }
  },

  changeTheme: function () {
    const theme = this.elements.themeSelector.value;
    console.log(`Changing theme to: ${theme}`);
    document.body.classList.remove("theme-ocean", "theme-lavender");
    document.body.classList.add(`theme-${theme}`);
    localStorage.setItem("theme", theme);
    document.body.style.transition = "all 0.3s ease";
    document.body.offsetHeight;
  },

  debounce: function (func, wait) {
    let timeout;
    return function (...args) {
      clearTimeout(timeout);
      timeout = setTimeout(() => func.apply(this, args), wait);
    };
  },

  toggleDarkMode: function () {
    document.body.classList.toggle("dark");
    const isDark = document.body.classList.contains("dark");
    if (this.elements.toggleDarkBtn) {
      this.elements.toggleDarkBtn.innerHTML = isDark ? '<i class="fas fa-sun"></i> Light Mode' : '<i class="fas fa-moon"></i> Dark Mode';
      this.elements.toggleDarkBtn.style.display = 'inline-flex';
    }
    localStorage.setItem("darkMode", isDark);
    this.updateParticles();
  },

  displayTimeLimit: function () {
    this.setMaxTime();
    if (this.elements.countdownDisplay) {
      this.elements.countdownDisplay.textContent = `Time Limit: ${this.state.maxTime} seconds`;
    }
  },

  setMaxTime: function () {
    const difficulty = this.elements.difficulty ? this.elements.difficulty.value : "medium";
    switch (difficulty) {
      case "easy":
        this.state.maxTime = 30;
        break;
      case "medium":
        this.state.maxTime = 60;
        break;
      case "hard":
        this.state.maxTime = 120;
        break;
      default:
        this.state.maxTime = 60;
    }
  },

  startTest: function () {
    if (!this.state.isPageLoaded) {
      alert("Please wait for the page to fully load before starting the test.");
      return;
    }

    if (!this.elements.username || !this.elements.username.value.trim()) {
      alert("Please enter your name.");
      return;
    }
    this.state.usedParagraphs = [];
    this.state.totalWordsTyped = 0;
    this.state.totalErrors = 0;
    this.state.totalCorrectChars = 0;
    this.setMaxTime();
    this.nextParagraph();
    if (this.elements.inputBox) {
      this.elements.inputBox.disabled = true;
    }
    this.state.started = false;
    this.state.previousInput = "";
    this.state.previousErrors = 0;
    this.state.currentWordIndex = 0;

    if (this.elements.resultsSummary) {
      this.elements.resultsSummary.innerHTML = "";
    }

    if (this.elements.countdownDisplay) {
      this.elements.countdownDisplay.textContent = "Starting in 3...";
      console.log("Countdown started: Starting in 3...");
    }
    let counter = 3;
    this.state.countdownInterval = setInterval(() => {
      counter--;
      if (counter === 0) {
        clearInterval(this.state.countdownInterval);
        if (this.elements.countdownDisplay) {
          this.elements.countdownDisplay.textContent = "";
          console.log("Countdown finished");
        }
        this.beginTyping();
        if (this.elements.startSound) {
          this.elements.startSound.play().catch(err => console.log("Audio play failed:", err));
        }
      } else {
        if (this.elements.countdownDisplay) {
          this.elements.countdownDisplay.textContent = `Starting in ${counter}...`;
          console.log(`Countdown updated: Starting in ${counter}...`);
        }
      }
    }, 1000);
  },

  nextParagraph: function () {
    const difficulty = this.elements.difficulty ? this.elements.difficulty.value : "medium";
    const availableParagraphs = this.paragraphs
      .filter(p => p.difficulty === difficulty && !this.state.usedParagraphs.includes(p.text));
    
    if (availableParagraphs.length === 0) {
      this.state.usedParagraphs = [];
      this.endTest();
      return;
    }

    const randomIndex = Math.floor(Math.random() * availableParagraphs.length);
    this.state.originalText = availableParagraphs[randomIndex].text;
    this.state.usedParagraphs.push(this.state.originalText);
    if (this.elements.testText) {
      this.elements.testText.innerHTML = this.formatText(this.state.originalText);
    }
    if (this.elements.inputBox) {
      this.elements.inputBox.value = "";
    }
    
    this.state.trie = new Trie();
    const words = this.state.originalText.split(/\s+/);
    words.forEach(word => {
      if (word) this.state.trie.insert(word);
    });

    this.state.currentWordIndex = 0;
    this.highlightText();
  },

  beginTyping: function () {
    if (this.elements.inputBox) {
      this.elements.inputBox.disabled = false;
      this.elements.inputBox.focus();
    }
    this.state.startTime = new Date();
    this.state.started = true;
    this.state.timerInterval = setInterval(() => this.updateStats(), 1000);
    console.log("Typing test started, timer interval initiated");
  },

  formatText: function (text) {
    const words = text.split(/\s+/);
    return words.map((word, index) => {
      const chars = word.split("").map(char => `<span>${char}</span>`).join("");
      return `<span class="word${index === this.state.currentWordIndex ? ' current-word' : ''}">${chars}${index < words.length - 1 ? ' ' : ''}</span>`;
    }).join("");
  },

  highlightText: function () {
    const current = this.elements.inputBox ? this.elements.inputBox.value : "";
    const words = this.state.originalText.split(/\s+/);
    let charIndex = 0;
    let html = words.map((word, wordIndex) => {
      const chars = word.split("");
      let wordHtml = "";
      for (let i = 0; i < chars.length; i++) {
        const globalIndex = charIndex + i;
        if (globalIndex < current.length) {
          wordHtml += `<span class="${current[globalIndex] === chars[i] ? 'correct' : 'incorrect'}">${chars[i]}</span>`;
        } else {
          wordHtml += `<span>${chars[i]}</span>`;
        }
      }
      charIndex += chars.length + 1;
      return `<span class="word${wordIndex === this.state.currentWordIndex ? ' current-word' : ''}">${wordHtml}${wordIndex < words.length - 1 ? ' ' : ''}</span>`;
    }).join("");
    if (this.elements.testText) {
      this.elements.testText.innerHTML = html;
    }
  },

  handleInput: function () {
    const current = this.elements.inputBox ? this.elements.inputBox.value : "";
    const normalizedInput = current.trim().replace(/\r\n|\r|\n/g, " ");
    const normalizedOriginal = this.state.originalText.replace(/\r\n|\r|\n/g, " ");

    if (normalizedInput === normalizedOriginal) {
      this.state.totalWordsTyped += normalizedInput.split(/\s+/).length;
      this.state.totalCorrectChars += current.length - this.state.previousErrors;
      this.state.totalErrors += this.state.previousErrors;
      this.nextParagraph();
      if (this.elements.inputBox) {
        this.elements.inputBox.value = "";
      }
      this.state.previousInput = "";
      this.state.previousErrors = 0;
      this.state.currentWordIndex = 0;
    } else {
      this.updateStats();
    }
  },

  updateStatsLabels: function () {
    if (this.elements.wpm) {
      this.elements.wpm.setAttribute("data-label", "WPM (Speed)");
    }
    if (this.elements.accuracy) {
      this.elements.accuracy.setAttribute("data-label", "Accuracy (%)");
    }
    if (this.elements.errors) {
      this.elements.errors.setAttribute("data-label", "Errors");
    }
    if (this.elements.timer) {
      this.elements.timer.setAttribute("data-label", "Time Left");
    }
  },

  updateStats: function () {
    const current = this.elements.inputBox ? this.elements.inputBox.value : "";
    const timeElapsed = this.state.startTime ? Math.min(Math.round((new Date() - this.state.startTime) / 1000), this.state.maxTime) : 0;
    const timeRemaining = Math.max(0, this.state.maxTime - timeElapsed);

    const normalizedInput = current.trim().replace(/\r\n|\r|\n/g, " ");
    const normalizedOriginal = this.state.originalText.replace(/\r\n|\r|\n/g, " ");

    if (timeElapsed >= this.state.maxTime) {
      this.endTest();
      if (this.elements.completeSound) {
        this.elements.completeSound.play().catch(err => console.log("Audio play failed:", err));
      }
      return;
    }

    const words = normalizedInput.length ? normalizedInput.split(/\s+/).length : 0;
    this.state.currentWordIndex = Math.min(words - 1, this.state.originalText.split(/\s+/).length - 1);

    const prev = this.state.previousInput;
    let errors = this.state.previousErrors;
    const minLength = Math.min(prev.length, current.length);
    let i = 0;

    while (i < minLength && prev[i] === current[i]) i++;

    if (i < prev.length) {
      for (let j = i; j < prev.length; j++) {
        if (prev[j] !== this.state.originalText[j]) errors--;
      }
    }
    for (let j = i; j < current.length; j++) {
      if (j >= this.state.originalText.length || current[j] !== this.state.originalText[j]) errors++;
    }

    this.state.previousInput = current;
    this.state.previousErrors = errors;

    const correctChars = current.length - errors;
    const progress = Math.min(100, (normalizedInput.length / normalizedOriginal.length) * 100);

    if (this.elements.timer) {
      this.elements.timer.textContent = `${timeRemaining}/${this.state.maxTime}`;
      console.log(`Timer updated: ${timeRemaining}/${this.state.maxTime} seconds remaining`);
    }
    if (this.elements.wpm) {
      this.elements.wpm.textContent = timeElapsed > 0 ? Math.round(((this.state.totalWordsTyped + words) / timeElapsed) * 60) : 0;
    }
    if (this.elements.accuracy) {
      this.elements.accuracy.textContent = (this.state.totalCorrectChars + correctChars) > 0 ? 
        Math.max(0, Math.round(((this.state.totalCorrectChars + correctChars) / (this.state.totalCorrectChars + current.length)) * 100)) : 100;
    }
    if (this.elements.errors) {
      this.elements.errors.textContent = this.state.totalErrors + errors;
    }
    if (this.elements.progress) {
      this.elements.progress.style.width = `${progress}%`;
    }

    this.updateSuggestions(normalizedInput);
    this.highlightText();
  },

  endTest: function () {
    clearInterval(this.state.timerInterval);
    if (this.elements.inputBox) {
      this.elements.inputBox.disabled = true;
    }
    if (this.elements.progress) {
      this.elements.progress.style.width = "100%";
    }
    const wpm = this.elements.wpm ? parseInt(this.elements.wpm.textContent) : 0;
    const accuracy = this.elements.accuracy ? parseInt(this.elements.accuracy.textContent) : 0;
    const errors = this.elements.errors ? parseInt(this.elements.errors.textContent) : 0;
    const name = this.elements.username ? this.sanitizeName(this.elements.username.value) : "";
    if (name && wpm > 0) {
      this.saveToLeaderboard(name, wpm);
      this.showLeaderboard();
      if (this.elements.leaderboardSound) {
        this.elements.leaderboardSound.play().catch(err => console.log("Audio play failed:", err));
      }
    }
    if (this.elements.countdownDisplay) {
      this.elements.countdownDisplay.textContent = `Time Limit: ${this.state.maxTime} seconds`;
    }
    if (this.elements.timer) {
      this.elements.timer.textContent = `0/${this.state.maxTime}`;
      console.log("Test ended, timer reset");
    }

    // Display results summary
    if (this.elements.resultsSummary) {
      let performanceLevel = "";
      let performanceClass = "";
      if (wpm >= 60) {
        performanceLevel = "Pro Typist";
        performanceClass = "performance-good";
      } else if (wpm >= 30) {
        performanceLevel = "Intermediate";
        performanceClass = "performance-average";
      } else {
        performanceLevel = "Beginner";
        performanceClass = "performance-poor";
      }

      this.elements.resultsSummary.innerHTML = `
        <h3>Your Typing Test Results</h3>
        <p><span class="result-metric">Typing Speed: ${wpm} WPM</span> <br>
        <span class="result-explanation">(Words Per Minute - how fast you type)</span></p>
        <p><span class="result-metric">Accuracy: ${accuracy}%</span> <br>
        <span class="result-explanation">(Percentage of characters typed correctly)</span></p>
        <p><span class="result-metric">Errors: ${errors}</span> <br>
        <span class="result-explanation">(Number of incorrect characters)</span></p>
        <p><span class="result-metric">Time Used: ${this.state.maxTime} seconds</span> <br>
        <span class="result-explanation">(Total time for the test)</span></p>
        <p class="performance-level ${performanceClass}">Performance Level: ${performanceLevel}</p>
      `;
    }
  },

  resetTest: function () {
    clearInterval(this.state.timerInterval);
    clearInterval(this.state.countdownInterval);
    if (this.elements.inputBox) {
      this.elements.inputBox.value = "";
      this.elements.inputBox.disabled = true;
    }
    if (this.elements.testText) {
      this.elements.testText.innerHTML = "Click start to begin typing test.";
    }
    this.setMaxTime();
    if (this.elements.timer) {
      this.elements.timer.textContent = `0/${this.state.maxTime}`;
    }
    if (this.elements.wpm) {
      this.elements.wpm.textContent = "0";
    }
    if (this.elements.accuracy) {
      this.elements.accuracy.textContent = "100";
    }
    if (this.elements.errors) {
      this.elements.errors.textContent = "0";
    }
    if (this.elements.suggestions) {
      this.elements.suggestions.textContent = "";
    }
    if (this.elements.countdownDisplay) {
      this.elements.countdownDisplay.textContent = `Time Limit: ${this.state.maxTime} seconds`;
    }
    if (this.elements.progress) {
      this.elements.progress.style.width = "0";
    }
    if (this.elements.resultsSummary) {
      this.elements.resultsSummary.innerHTML = "";
    }
    this.state.previousInput = "";
    this.state.previousErrors = 0;
    this.state.currentWordIndex = 0;
    this.state.totalWordsTyped = 0;
    this.state.totalErrors = 0;
    this.state.totalCorrectChars = 0;
    this.state.usedParagraphs = [];
  },

  updateSuggestions: function (currentText) {
    const words = currentText.trim().split(/\s+/);
    const lastWord = words[words.length - 1] || "";
    const currentWordIndex = words.length - 1;
    const originalWords = this.state.originalText.split(/\s+/);

    if (currentWordIndex < originalWords.length) {
      const suggestions = this.state.trie.findSuggestions(lastWord);
      const targetWord = originalWords[currentWordIndex];
      if (this.elements.suggestions) {
        this.elements.suggestions.textContent = suggestions.includes(targetWord.toLowerCase()) && targetWord.toLowerCase() !== lastWord.toLowerCase() ? targetWord : "";
      }
    } else {
      if (this.elements.suggestions) {
        this.elements.suggestions.textContent = "";
      }
    }
  },

  sanitizeName: function (name) {
    if (!name || typeof name !== "string") return "";
    return name.trim().replace(/[^a-zA-Z0-9\s]/g, "").substring(0, 20).toLowerCase();
  },

  loadLeaderboard: function () {
    const data = JSON.parse(localStorage.getItem("leaderboard") || "{}");
    this.state.leaderboardMap = {};
    this.state.leaderboardHeap = new MinHeap();

    for (const name in data) {
      const entry = data[name];
      if (entry.name && typeof entry.name === "string" && !isNaN(entry.wpm) && entry.wpm > 0 && !isNaN(new Date(entry.timestamp))) {
        this.state.leaderboardMap[name.toLowerCase()] = entry;
        this.state.leaderboardHeap.insert(entry);
        if (this.state.leaderboardHeap.size() > 10) {
          this.state.leaderboardHeap.extractMin();
        }
      }
    }
  },

  saveToLeaderboard: function (name, score) {
    if (!name || isNaN(score) || score <= 0) return;

    const normalizedName = name.toLowerCase();
    const newEntry = { name, wpm: score, timestamp: new Date().toISOString() };

    if (!this.state.leaderboardMap[normalizedName] || this.state.leaderboardMap[normalizedName].wpm < score) {
      this.state.leaderboardMap[normalizedName] = newEntry;

      this.state.leaderboardHeap = new MinHeap();
      for (const key in this.state.leaderboardMap) {
        this.state.leaderboardHeap.insert(this.state.leaderboardMap[key]);
        if (this.state.leaderboardHeap.size() > 10) {
          this.state.leaderboardHeap.extractMin();
        }
      }

      localStorage.setItem("leaderboard", JSON.stringify(this.state.leaderboardMap));
    }
  },

  showLeaderboard: function () {
    let data = this.state.leaderboardHeap.getHeap();
    data = data.filter(entry => {
      return entry.name && typeof entry.name === "string" && !isNaN(entry.wpm) && entry.wpm > 0 && !isNaN(new Date(entry.timestamp));
    });

    data.sort((a, b) => {
      if (b.wpm === a.wpm) {
        return new Date(b.timestamp) - new Date(a.timestamp);
      }
      return b.wpm - a.wpm;
    });

    if (this.elements.leaderboard) {
      this.elements.leaderboard.innerHTML = "<h3>🏆 Leaderboard</h3><ol>" +
        (data.length ? data.map(e => {
          const date = new Date(e.timestamp);
          return `<li>${e.name}: ${e.wpm} WPM <small>(${date.toLocaleDateString()})</small></li>`;
        }).join("") : "<li>No entries yet.</li>") + "</ol>";
    }
  },

  downloadResults: function () {
    const wpm = this.elements.wpm ? parseInt(this.elements.wpm.textContent) : 0;
    const accuracy = this.elements.accuracy ? parseInt(this.elements.accuracy.textContent) : 0;
    const errors = this.elements.errors ? parseInt(this.elements.errors.textContent) : 0;

    let performanceLevel = "";
    if (wpm >= 60) {
      performanceLevel = "Pro Typist";
    } else if (wpm >= 30) {
      performanceLevel = "Intermediate";
    } else {
      performanceLevel = "Beginner";
    }

    const stats = `Typing Speed Test Results
=================
Name: ${this.elements.username ? this.elements.username.value : "Unknown"}
Date: ${new Date().toLocaleString()}

Results Summary:
- Typing Speed: ${wpm} WPM (Words Per Minute - how fast you type)
- Accuracy: ${accuracy}% (Percentage of characters typed correctly)
- Errors: ${errors} (Number of incorrect characters)
- Time Used: ${this.state.maxTime} seconds (Total time for the test)

Performance Level: ${performanceLevel}
=================
Tips:
- WPM (Words Per Minute): 
  - Below 30: Beginner - Keep practicing!
  - 30-59: Intermediate - You're doing great!
  - 60+: Pro Typist - Amazing speed!
- Accuracy: Aim for 90% or higher for better performance.
- Errors: Try to reduce errors by slowing down and focusing on accuracy.`;
    
    const blob = new Blob([stats], { type: "text/plain" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "typing_stats.txt";
    a.click();
    URL.revokeObjectURL(url);
  }
};

TypingTest.init();