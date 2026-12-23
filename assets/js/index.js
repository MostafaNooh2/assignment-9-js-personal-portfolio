var pageTag = document.documentElement;
var bodyTag = document.body;

var themeButton = document.getElementById('theme-toggle-button');
var menu = document.querySelector('.nav-links');
var navLinks = document.querySelectorAll('.nav-links a');

var menuButton = document.createElement('button');
menuButton.id = 'mobile-menu-btn';
menuButton.className = 'mobile-menu-btn w-12 h-12 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-white text-center';
menuButton.setAttribute('type', 'button');
menuButton.setAttribute('aria-label', 'فتح القائمة');
menuButton.setAttribute('aria-expanded', 'false');
menuButton.innerHTML = '<i class="fa-solid fa-bars text-xl" aria-hidden="true"></i>';
menu.parentElement.insertBefore(menuButton, menu);

var filterButtons = document.querySelectorAll('.portfolio-filter');
var projectCards = document.querySelectorAll('.portfolio-item');

var carousel = document.getElementById('testimonials-carousel');
var cards = document.querySelectorAll('.testimonial-card');
var nextButton = document.getElementById('next-testimonial');
var prevButton = document.getElementById('prev-testimonial');
var dotsBox = document.querySelector('[role="tablist"]');

var scrollButton = document.getElementById('scroll-to-top');

var settingsButton = document.getElementById('settings-toggle');
var settingsPanel = document.getElementById('settings-sidebar');
var closeSettingsButton = document.getElementById('close-settings');
var resetButton = document.getElementById('reset-settings');
var fontButtons = document.querySelectorAll('.font-option');
var colorsGrid = document.getElementById('theme-colors-grid');

var form = document.querySelector('form');

var formMessage = document.createElement('p');
formMessage.id = 'form-message';
formMessage.className = 'hidden text-center text-lg font-bold text-emerald-600 dark:text-emerald-400 mt-4';
formMessage.setAttribute('role', 'status');
form.appendChild(formMessage);

var filterActive = 'portfolio-filter active px-8 py-3 rounded-xl bg-linear-to-r from-primary to-secondary text-white font-bold transition-all duration-300 hover:shadow-lg hover:shadow-primary/50';
var filterNormal = 'portfolio-filter px-8 py-3 rounded-xl bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-300 font-bold transition-all duration-300 hover:bg-slate-100 dark:hover:bg-slate-700 border border-slate-300 dark:border-slate-700';

function updateThemeButton() {
  if (pageTag.classList.contains('dark')) {
    themeButton.setAttribute('aria-pressed', 'true');
    themeButton.setAttribute('aria-label', 'التبديل إلى الوضع الفاتح');
  } else {
    themeButton.setAttribute('aria-pressed', 'false');
    themeButton.setAttribute('aria-label', 'التبديل إلى الوضع الداكن');
  }
}

themeButton.addEventListener('click', function () {
  pageTag.classList.toggle('dark');
  updateThemeButton();
});

updateThemeButton();

function setActiveLink() {
  var position = window.scrollY + 150;
  var activeLink = navLinks[0];

  navLinks.forEach(function (link) {
    var section = document.querySelector(link.getAttribute('href'));

    if (section && section.offsetTop <= position) {
      activeLink = link;
    }
  });

  navLinks.forEach(function (link) {
    link.classList.remove('active');
  });

  activeLink.classList.add('active');
}

window.addEventListener('scroll', setActiveLink);
setActiveLink();

menuButton.addEventListener('click', function () {
  menu.classList.toggle('active');

  if (menu.classList.contains('active')) {
    menuButton.setAttribute('aria-expanded', 'true');
  } else {
    menuButton.setAttribute('aria-expanded', 'false');
  }
});

navLinks.forEach(function (link) {
  link.addEventListener('click', function () {
    menu.classList.remove('active');
    menuButton.setAttribute('aria-expanded', 'false');
  });
});

filterButtons.forEach(function (button) {
  button.addEventListener('click', function () {
    var type = button.getAttribute('data-filter');

    filterButtons.forEach(function (item) {
      item.className = filterNormal;
      item.setAttribute('aria-pressed', 'false');
    });

    button.className = filterActive;
    button.setAttribute('aria-pressed', 'true');

    projectCards.forEach(function (card) {
      if (type === 'all' || card.getAttribute('data-category') === type) {
        card.classList.remove('hidden');
      } else {
        card.classList.add('hidden');
      }
    });
  });
});

var slide = 0;

function cardsInView() {
  if (window.innerWidth >= 1024) {
    return 3;
  }
  if (window.innerWidth >= 640) {
    return 2;
  }
  return 1;
}

function lastSlide() {
  return cards.length - cardsInView();
}

function buildDots() {
  dotsBox.innerHTML = '';

  for (var i = 0; i <= lastSlide(); i++) {
    var dot = document.createElement('button');

    dot.className = 'carousel-indicator w-3 h-3 rounded-full bg-slate-400 dark:bg-slate-600 transition-all duration-300 hover:scale-125 cursor-pointer';
    dot.setAttribute('type', 'button');
    dot.setAttribute('role', 'tab');
    dot.setAttribute('aria-label', 'التوصية ' + (i + 1));

    dot.addEventListener('click', function () {
      slide = i;
      moveCarousel();
    });

    dotsBox.appendChild(dot);
  }
}

function moveCarousel() {
  if (slide > lastSlide()) {
    slide = lastSlide();
  }
  if (slide < 0) {
    slide = 0;
  }

  carousel.style.transform = 'translateX(' + slide * cards[0].offsetWidth + 'px)';

  var dots = dotsBox.querySelectorAll('.carousel-indicator');

  dots.forEach(function (dot, index) {
    if (index === slide) {
      dot.classList.add('bg-accent');
      dot.setAttribute('aria-selected', 'true');
    } else {
      dot.classList.remove('bg-accent');
      dot.setAttribute('aria-selected', 'false');
    }
  });
}

nextButton.addEventListener('click', function () {
  slide = slide + 1;

  if (slide > lastSlide()) {
    slide = 0;
  }

  moveCarousel();
});

prevButton.addEventListener('click', function () {
  slide = slide - 1;

  if (slide < 0) {
    slide = lastSlide();
  }

  moveCarousel();
});

buildDots();
moveCarousel();

window.addEventListener('resize', function () {
  buildDots();
  moveCarousel();
});

settingsButton.addEventListener('click', function () {
  settingsPanel.classList.remove('translate-x-full');
  settingsPanel.setAttribute('aria-hidden', 'false');
  settingsButton.setAttribute('aria-expanded', 'true');
});

function closeSettings() {
  settingsPanel.classList.add('translate-x-full');
  settingsPanel.setAttribute('aria-hidden', 'true');
  settingsButton.setAttribute('aria-expanded', 'false');
}

closeSettingsButton.addEventListener('click', closeSettings);

var fontList = ['font-tajawal', 'font-cairo', 'font-alexandria'];

function chooseFont(name) {
  fontList.forEach(function (font) {
    bodyTag.classList.remove(font);
  });

  bodyTag.classList.add('font-' + name);

  fontButtons.forEach(function (button) {
    if (button.getAttribute('data-font') === name) {
      button.classList.add('active');
      button.setAttribute('aria-checked', 'true');
    } else {
      button.classList.remove('active');
      button.setAttribute('aria-checked', 'false');
    }
  });
}

fontButtons.forEach(function (button) {
  button.addEventListener('click', function () {
    chooseFont(button.getAttribute('data-font'));
  });
});

var themeColors = [
  { name: 'Purple Blue', primary: '#6366f1', secondary: '#8b5cf6', accent: '#a855f7' },
  { name: 'Pink Orange', primary: '#ec4899', secondary: '#f97316', accent: '#fb923c' },
  { name: 'Green Emerald', primary: '#10b981', secondary: '#059669', accent: '#34d399' },
  { name: 'Blue Cyan', primary: '#3b82f6', secondary: '#06b6d4', accent: '#22d3ee' },
  { name: 'Red Rose', primary: '#ef4444', secondary: '#f43f5e', accent: '#fb7185' },
  { name: 'Amber Orange', primary: '#f59e0b', secondary: '#ea580c', accent: '#fbbf24' }
];

function applyColors(primary, secondary, accent) {
  pageTag.style.setProperty('--color-primary', primary);
  pageTag.style.setProperty('--color-secondary', secondary);
  pageTag.style.setProperty('--color-accent', accent);
}

function setActiveSwatch(activeButton) {
  var swatches = colorsGrid.querySelectorAll('button');

  swatches.forEach(function (swatch) {
    if (swatch === activeButton) {
      swatch.className = 'rounded-xl border-2 border-white cursor-pointer';
    } else {
      swatch.className = 'rounded-xl border-2 border-transparent cursor-pointer';
    }
  });
}

themeColors.forEach(function (color) {
  var swatch = document.createElement('button');

  swatch.className = 'rounded-xl border-2 border-transparent cursor-pointer';
  swatch.setAttribute('type', 'button');
  swatch.setAttribute('aria-label', color.name);
  swatch.style.height = '44px';
  swatch.style.backgroundImage = 'linear-gradient(135deg,' + color.primary + ',' + color.secondary + ')';

  swatch.addEventListener('click', function () {
    applyColors(color.primary, color.secondary, color.accent);
    setActiveSwatch(swatch);
  });

  colorsGrid.appendChild(swatch);
});

setActiveSwatch(colorsGrid.querySelector('button'));

resetButton.addEventListener('click', function () {
  chooseFont('tajawal');
  applyColors(themeColors[0].primary, themeColors[0].secondary, themeColors[0].accent);
  setActiveSwatch(colorsGrid.querySelector('button'));
  pageTag.classList.add('dark');
  updateThemeButton();
  closeSettings();
});

window.addEventListener('scroll', function () {
  if (window.scrollY > 400) {
    scrollButton.classList.remove('opacity-0', 'invisible');
  } else {
    scrollButton.classList.add('opacity-0', 'invisible');
  }
});

scrollButton.addEventListener('click', function () {
  window.scrollTo(0, 0);
});

var selectBoxes = document.querySelectorAll('.custom-select');

selectBoxes.forEach(function (select) {
  var options = select.parentElement.querySelector('.custom-options');
  var label = select.querySelector('.selected-text');
  var items = options.querySelectorAll('.custom-option');

  select.addEventListener('click', function (event) {
    event.stopPropagation();

    document.querySelectorAll('.custom-options').forEach(function (list) {
      if (list !== options) {
        list.classList.add('hidden');
      }
    });

    options.classList.toggle('hidden');

    if (options.classList.contains('hidden')) {
      select.setAttribute('aria-expanded', 'false');
    } else {
      select.setAttribute('aria-expanded', 'true');
    }
  });

  items.forEach(function (item) {
    item.addEventListener('click', function (event) {
      event.stopPropagation();
      label.textContent = item.textContent.trim();
      label.classList.remove('text-slate-500', 'dark:text-slate-400');
      select.setAttribute('data-value', item.getAttribute('data-value'));
      options.classList.add('hidden');
      select.setAttribute('aria-expanded', 'false');
    });
  });
});

document.addEventListener('click', function () {
  document.querySelectorAll('.custom-options').forEach(function (list) {
    list.classList.add('hidden');
  });
});

form.addEventListener('submit', function (event) {
  event.preventDefault();

  formMessage.textContent = 'تم إرسال رسالتك بنجاح، هتواصل معاك في أقرب وقت.';
  formMessage.classList.remove('hidden');

  form.reset();

  selectBoxes.forEach(function (select) {
    var options = select.parentElement.querySelector('.custom-options');

    select.removeAttribute('data-value');
    options.classList.add('hidden');
    select.setAttribute('aria-expanded', 'false');
  });

  var labels = document.querySelectorAll('.selected-text');
  labels[0].textContent = 'اختر نوع المشروع';
  labels[1].textContent = 'اختر الميزانية';
});
