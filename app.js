        // ۱. پیدا کردن تمام کانتینرها
        const containers = document.querySelectorAll('.dropdown-container');

        containers.forEach(container => {
            const button = container.querySelector('.dropdown-button');
            const menu = container.querySelector('.dropdown-menu');
            const arrow = container.querySelector('.arrow-icon');
            const selectedText = button.querySelector('span');
            const items = container.querySelectorAll('.dropdown-item');

            // باز و بسته کردن منوی مربوط به همین کانتینر
            button.addEventListener('click', (e) => {
                e.stopPropagation(); // جلوگیری از انتشار رویداد به window
                
                // بستن بقیه منوها قبل از باز کردن این یکی (اختیاری - برای ظاهر تمیزتر)
                closeAllMenus();

                const isHidden = menu.classList.contains('hidden');
                if (isHidden) {
                    menu.classList.remove('hidden');
                    arrow.classList.add('rotate-180');
                } else {
                    menu.classList.add('hidden');
                    arrow.classList.remove('rotate-180');
                }
            });

            // انتخاب گزینه در همین کانتینر
            items.forEach(item => {
                item.addEventListener('click', () => {
                    selectedText.innerText = item.innerText;
                    menu.classList.add('hidden');
                    arrow.classList.remove('rotate-180');
                });
            });
        });

        // تابع برای بستن تمام منوها
        function closeAllMenus() {
            document.querySelectorAll('.dropdown-menu').forEach(m => m.classList.add('hidden'));
            document.querySelectorAll('.arrow-icon').forEach(a => a.classList.remove('rotate-180'));
        }

        // بستن منوها با کلیک در بیرون از آن‌ها
        window.addEventListener('click', () => {
            closeAllMenus();
        });
        const countryDropdown = document.getElementById("country-dropdown");
  const countryButton = document.getElementById("country-button");
  const countryMenu = document.getElementById("country-menu");
  const countryArrow = document.getElementById("country-arrow");
  const countryCheckboxes = document.querySelectorAll(".country-checkbox");
  const countryMessage = document.getElementById("country-message");

  countryButton.addEventListener("click", () => {
    const isOpening = countryMenu.classList.contains("hidden");

    countryMenu.classList.toggle("hidden");
    countryArrow.classList.toggle("rotate-180", isOpening);
    countryButton.setAttribute("aria-expanded", isOpening);
  });

  countryCheckboxes.forEach((checkbox) => {
    checkbox.addEventListener("change", () => {
      const selected = document.querySelectorAll(".country-checkbox:checked");

      if (selected.length > 3) {
        checkbox.checked = false;
        countryMessage.classList.remove("hidden");
      } else {
        countryMessage.classList.add("hidden");
      }
    });
  });

  // بستن منو با کلیک بیرون از آن
  document.addEventListener("click", (event) => {
    if (!countryDropdown.contains(event.target)) {
      countryMenu.classList.add("hidden");
      countryArrow.classList.remove("rotate-180");
      countryButton.setAttribute("aria-expanded", "false");
    }
  });
   const trigger = document.querySelector('#trigger');
  const panel = document.querySelector('#yearPanel');
  const minYear = document.querySelector('#minYear');
  const maxYear = document.querySelector('#maxYear');
  const summary = document.querySelector('#summary');
  const fill = document.querySelector('#fill');
  const gregorian = document.querySelector('#gregorian');
  const jalali = document.querySelector('#jalali');
  let calendar = 'gregorian';

  function update() {
    const min = +minYear.min, max = +minYear.max;
    const low = +minYear.value, high = +maxYear.value;
    // Match the thumb centers, which travel within half a thumb width of each edge.
    const left = (low - min) / (max - min) * 100;
    const right = (high - min) / (max - min) * 100;
    fill.style.left = `calc(${left}% + ${8.5 - left * .17}px)`;
    fill.style.right = `calc(${100 - right}% + ${right * .17 - 8.5}px)`;
    document.querySelector('#minLabel').textContent = low;
    document.querySelector('#maxLabel').textContent = high;
    summary.textContent = `سال ${low} تا ${high}`;
    minYear.setAttribute('aria-valuetext', String(low));
    maxYear.setAttribute('aria-valuetext', String(high));
  }
  minYear.addEventListener('input', () => { if (+minYear.value > +maxYear.value) minYear.value = maxYear.value; update(); });
  maxYear.addEventListener('input', () => { if (+maxYear.value < +minYear.value) maxYear.value = minYear.value; update(); });
  function setCalendar(next) {
    if (next === calendar) return;
    // Year numbers are mapped approximately; solar and Gregorian years do not start on the same date.
    const shift = next === 'jalali' ? -621 : 621;
    const low = +minYear.value + shift, high = +maxYear.value + shift;
    const min = next === 'jalali' ? 1293 : 1914, max = next === 'jalali' ? 1405 : 2026;
    for (const input of [minYear, maxYear]) { input.min = min; input.max = max; }
    minYear.value = low; maxYear.value = high;
    calendar = next;
    gregorian.classList.toggle('active', next === 'gregorian');
    jalali.classList.toggle('active', next === 'jalali');
    gregorian.setAttribute('aria-pressed', next === 'gregorian');
    jalali.setAttribute('aria-pressed', next === 'jalali');
    update();
  }
  gregorian.addEventListener('click', () => setCalendar('gregorian'));
  jalali.addEventListener('click', () => setCalendar('jalali'));
  trigger.addEventListener('click', () => { panel.hidden = !panel.hidden; trigger.setAttribute('aria-expanded', String(!panel.hidden)); });
  update();
