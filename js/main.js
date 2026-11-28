/* HSC Physics Chapter 8 - Main JavaScript */
/* ========================================= */

(function() {
  'use strict';

  // ========================================
  // State Management
  // ========================================
  const state = {
    theme: localStorage.getItem('theme') || 'light',
    progress: JSON.parse(localStorage.getItem('lessonProgress') || '{}'),
    currentLesson: 1,
    sidebarOpen: false
  };

  // ========================================
  // DOM Elements
  // ========================================
  const elements = {
    html: document.documentElement,
    body: document.body,
    sidebar: document.querySelector('.site-sidebar'),
    sidebarOverlay: document.querySelector('.sidebar-overlay'),
    mobileMenuBtn: document.querySelector('.mobile-menu-btn'),
    themeToggle: document.querySelector('.theme-toggle'),
    searchInput: document.querySelector('.search-input'),
    lessonLinks: document.querySelectorAll('.lesson-nav a'),
    progressFill: document.querySelector('.progress-fill'),
    progressText: document.querySelector('.progress-text'),
    copyButtons: document.querySelectorAll('.copy-formula'),
    navPrev: document.querySelector('.nav-btn.prev'),
    navNext: document.querySelector('.nav-btn.next')
  };

  // ========================================
  // Theme Management
  // ========================================
  function initTheme() {
    applyTheme(state.theme);
    updateThemeIcon();
  }

  function applyTheme(theme) {
    state.theme = theme;
    elements.html.setAttribute('data-theme', theme);
    localStorage.setItem('theme', theme);
  }

  function toggleTheme() {
    const newTheme = state.theme === 'light' ? 'dark' : 'light';
    applyTheme(newTheme);
    updateThemeIcon();
  }

  function updateThemeIcon() {
    const toggle = elements.themeToggle;
    if (!toggle) return;
    const isDark = state.theme === 'dark';
    toggle.innerHTML = isDark
      ? '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="5"/><line x1="12" y1="1" x2="12" y2="3"/><line x1="12" y1="21" x2="12" y2="23"/><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/><line x1="1" y1="12" x2="3" y2="12"/><line x1="21" y1="12" x2="23" y2="12"/><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/></svg>'
      : '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>';
    toggle.setAttribute('aria-label', isDark ? 'Switch to light mode' : 'Switch to dark mode');
  }

  // ========================================
  // Sidebar Management
  // ========================================
  function toggleSidebar() {
    state.sidebarOpen = !state.sidebarOpen;
    elements.sidebar.classList.toggle('open', state.sidebarOpen);
    elements.sidebarOverlay.classList.toggle('open', state.sidebarOpen);
    elements.body.style.overflow = state.sidebarOpen ? 'hidden' : '';
  }

  function closeSidebar() {
    state.sidebarOpen = false;
    elements.sidebar.classList.remove('open');
    elements.sidebarOverlay.classList.remove('open');
    elements.body.style.overflow = '';
  }

  // ========================================
  // Progress Tracking
  // ========================================
  function updateProgress() {
    const totalLessons = 11;
    const completedLessons = Object.keys(state.progress).filter(k => state.progress[k]).length;
    const percentage = Math.round((completedLessons / totalLessons) * 100);
    
    if (elements.progressFill) {
      elements.progressFill.style.width = `${percentage}%`;
    }
    if (elements.progressText) {
      elements.progressText.textContent = `${completedLessons} of ${totalLessons} lessons completed (${percentage}%)`;
    }
  }

  function markLessonComplete(lessonNum) {
    state.progress[lessonNum] = true;
    localStorage.setItem('lessonProgress', JSON.stringify(state.progress));
    updateProgress();
    updateLessonNavActive();
  }

  function updateLessonNavActive() {
    elements.lessonLinks.forEach(link => {
      const lessonNum = parseInt(link.dataset.lesson, 10);
      link.classList.toggle('active', lessonNum === state.currentLesson);
      // Add completion indicator
      if (state.progress[lessonNum]) {
        link.classList.add('completed');
      } else {
        link.classList.remove('completed');
      }
    });
  }

  // ========================================
  // Search Functionality
  // ========================================
  function initSearch() {
    if (!elements.searchInput) return;
    
    let searchIndex = null;
    
    // Build search index from all lesson content
    async function buildSearchIndex() {
      // For now, we'll use a simple client-side search
      // In production, this could be pre-built
      searchIndex = Array.from(document.querySelectorAll('.lesson-content h2, .lesson-content h3, .lesson-content h4, .lesson-content p'))
        .map(el => ({
          text: el.textContent.trim(),
          element: el,
          tag: el.tagName.toLowerCase()
        }))
        .filter(item => item.text.length > 10);
    }
    
    function performSearch(query) {
      if (!query.trim()) {
        clearSearchHighlights();
        return;
      }
      
      const terms = query.toLowerCase().split(/\s+/).filter(t => t.length > 1);
      const results = searchIndex.filter(item => 
        terms.some(term => item.text.toLowerCase().includes(term))
      ).slice(0, 20);
      
      highlightResults(results, terms);
    }
    
    function highlightResults(results, terms) {
      clearSearchHighlights();
      results.forEach(result => {
        const el = result.element;
        let html = el.innerHTML;
        terms.forEach(term => {
          const regex = new RegExp(`(${escapeRegex(term)})`, 'gi');
          html = html.replace(regex, '<mark class="search-highlight">$1</mark>');
        });
        el.innerHTML = html;
      });
      
      // Scroll to first result
      if (results.length > 0) {
        results[0].element.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
    }
    
    function clearSearchHighlights() {
      document.querySelectorAll('.search-highlight').forEach(mark => {
        const parent = mark.parentNode;
        parent.replaceChild(document.createTextNode(mark.textContent), mark);
        parent.normalize();
      });
    }
    
    function escapeRegex(string) {
      return string.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    }
    
    // Debounced search
    let searchTimeout;
    elements.searchInput.addEventListener('input', (e) => {
      clearTimeout(searchTimeout);
      searchTimeout = setTimeout(() => performSearch(e.target.value), 200);
    });
    
    // Build index after DOM ready
    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', buildSearchIndex);
    } else {
      buildSearchIndex();
    }
  }

  // ========================================
  // Formula Copy
  // ========================================
  function initFormulaCopy() {
    document.querySelectorAll('.copy-formula').forEach(btn => {
      btn.addEventListener('click', function() {
        const container = this.closest('.formula-container');
        const formula = container.querySelector('.katex, .equation, pre, code');
        if (!formula) return;
        
        const text = formula.textContent || formula.innerText;
        navigator.clipboard.writeText(text).then(() => {
          this.classList.add('copied');
          this.textContent = 'Copied!';
          setTimeout(() => {
            this.classList.remove('copied');
            this.textContent = 'Copy';
          }, 2000);
        }).catch(() => {
          this.textContent = 'Failed';
          setTimeout(() => { this.textContent = 'Copy'; }, 2000);
        });
      });
    });
  }

  // ========================================
  // Scroll Progress & Reading Tracking
  // ========================================
  function initScrollTracking() {
    const content = document.querySelector('.lesson-content');
    if (!content) return;
    
    let maxScroll = 0;
    let lessonNum = state.currentLesson;
    
    content.addEventListener('scroll', () => {
      const scrollPercent = (content.scrollTop + content.clientHeight) / content.scrollHeight * 100;
      maxScroll = Math.max(maxScroll, scrollPercent);
      
      // Mark as complete if scrolled 90%
      if (maxScroll >= 90 && !state.progress[lessonNum]) {
        markLessonComplete(lessonNum);
      }
    }, { passive: true });
  }

  // ========================================
  // Table of Contents Generation
  // ========================================
  function generateTOC() {
    const tocContainer = document.querySelector('.toc');
    if (!tocContainer) return;
    
    const content = document.querySelector('.lesson-content');
    if (!content) return;
    
    const headings = content.querySelectorAll('h2, h3, h4');
    if (headings.length === 0) {
      tocContainer.style.display = 'none';
      return;
    }
    
    const tocList = document.createElement('ul');
    let currentLevel = 2;
    let currentUl = tocList;
    const ulStack = [tocList];
    
    headings.forEach((heading, index) => {
      const level = parseInt(heading.tagName.charAt(1), 10);
      const id = heading.id || `heading-${index}`;
      heading.id = id;
      
      const li = document.createElement('li');
      const a = document.createElement('a');
      a.href = `#${id}`;
      a.textContent = heading.textContent;
      li.appendChild(a);
      
      if (level > currentLevel) {
        // Go deeper
        const newUl = document.createElement('ul');
        currentUl.lastElementChild.appendChild(newUl);
        ulStack.push(newUl);
        currentUl = newUl;
      } else if (level < currentLevel) {
        // Go shallower
        while (level < currentLevel && ulStack.length > 1) {
          ulStack.pop();
          currentLevel--;
        }
        currentUl = ulStack[ulStack.length - 1];
      }
      
      currentUl.appendChild(li);
      currentLevel = level;
    });
    
    const tocTitle = tocContainer.querySelector('.toc-title');
    tocContainer.innerHTML = '';
    if (tocTitle) tocContainer.appendChild(tocTitle);
    tocContainer.appendChild(tocList);
  }

  // ========================================
  // Smooth Scroll for Anchor Links
  // ========================================
  function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
      anchor.addEventListener('click', function(e) {
        const targetId = this.getAttribute('href').slice(1);
        const target = document.getElementById(targetId);
        if (target) {
          e.preventDefault();
          target.scrollIntoView({ behavior: 'smooth', block: 'start' });
          history.pushState(null, '', `#${targetId}`);
          closeSidebar();
        }
      });
    });
  }

  // ========================================
  // Keyboard Navigation
  // ========================================
  function initKeyboardNav() {
    document.addEventListener('keydown', (e) => {
      // ESC closes sidebar
      if (e.key === 'Escape') {
        closeSidebar();
      }
      
      // Arrow keys for lesson navigation (with Alt)
      if (e.altKey) {
        if (e.key === 'ArrowLeft' && elements.navPrev && !elements.navPrev.disabled) {
          elements.navPrev.click();
        } else if (e.key === 'ArrowRight' && elements.navNext && !elements.navNext.disabled) {
          elements.navNext.click();
        }
      }
    });
  }

  // ========================================
  // Initialize Current Lesson from URL/Path
  // ========================================
  function detectCurrentLesson() {
    const path = window.location.pathname;
    const match = path.match(/lesson-(\d+)\.html$/);
    if (match) {
      state.currentLesson = parseInt(match[1], 10);
    }
    return state.currentLesson;
  }

  // ========================================
  // Main Initialization
  // ========================================
  function init() {
    detectCurrentLesson();
    initTheme();
    updateProgress();
    updateLessonNavActive();
    initSearch();
    initFormulaCopy();
    initScrollTracking();
    generateTOC();
    initSmoothScroll();
    initKeyboardNav();
    
    // Event listeners
    if (elements.themeToggle) {
      elements.themeToggle.addEventListener('click', toggleTheme);
    }
    if (elements.mobileMenuBtn) {
      elements.mobileMenuBtn.addEventListener('click', toggleSidebar);
    }
    if (elements.sidebarOverlay) {
      elements.sidebarOverlay.addEventListener('click', closeSidebar);
    }
    
    // Mark lesson as visited when page loads
    if (state.currentLesson) {
      setTimeout(() => {
        const scrollPercent = (document.documentElement.scrollTop + window.innerHeight) / document.documentElement.scrollHeight * 100;
        if (scrollPercent > 10) { // User has scrolled a bit
          markLessonComplete(state.currentLesson);
        }
      }, 5000);
    }
    
    console.log(`HSC Physics Chapter 8 - Lesson ${state.currentLesson} loaded`);
  }

  // Start when DOM is ready
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }

  // Expose for debugging
  window.HSCPhysics = {
    state,
    toggleTheme,
    markLessonComplete,
    closeSidebar
  };
})();
