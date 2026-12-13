# Activity

> Каноническая спецификация компонента `Luminescence.Activity`. Все токены сверяются с `../../tokens.json`, стили живут в `../bundle.css`, реализация — в `../bundle.js`.

### Диагноз бага в дизайн-системе
При инспекции `Activity/preview.html`, `bundle.css` (`4890-4967`, `6186-6208`), `bundle.js` (`4837-4891`), `Profile.dc.html` (`802-823`, `1179-1187`) и эталонных скриншотов `shots/components/Activity/grid.png` и `shots/artboards/Profile.png` выявлены **три взаимосвязанных дефекта**:

1. **Рассинхрон числа колонок между `.act-months` и `.act-grid` (главная причина сломанного превью `Activity/grid.png`):**
   - В `Activity/preview.html` массив `levels` содержит **269 ячеек** → `Math.ceil(269 / 7) = 39` столбцов недель (индексы `0..38`, последняя 39-я неделя неполная — 3 дня).
   - Массив `months` содержит **40 элементов** (индексы `0..39`), причём `"ноя"` стоит на индексе `39` (**40-й столбец!**).
   - Поскольку `.act-months` и `.act-grid` — это два **независимых** CSS Grid-а (`grid-auto-flow: column`), `.act-months` создаёт **40** колонок, а `.act-grid` — **39**. В результате в `shots/components/Activity/grid.png`:
     - подпись `"ноя"` висит **правее сетки ячеек** над пустым белым полем;
     - сама `.act-card` (`width: max-content`) растягивается по более широкому `.act-months`, оставляя пустой зазор справа от `.act-grid` (визуальный эффект «сжатия влево»).
2. **Архитектурная хрупкость двух независимых CSS Grid-ов в `full`-режиме (`.act-card-full`):**
   - В `bundle.css:6197-6200` оба грида задают `grid-auto-columns: minmax(0, 1fr)` без явного `grid-template-columns: repeat(var(--act-weeks), ...)` и без привязки `months.length` к `weeks = Math.ceil(cells.length / 7)`.
   - Если `months.length !== weeks`, браузер делит `100%` ширины `.act-months` на `months.length` равных колонок, а `.act-grid` — на `weeks` колонок, что **полностью сбивает выравнивание всех подписей месяцев относительно столбцов недель**.
   - Кроме того, в `.act-months` каждая подпись месяца (`"фев"`, `"мар"`, `"ноя"`, ширина ~18–22px) лежит в одном треке шириной `11px` (компактный) или `~13px` (`1fr` в `Profile.png`) и переполняет его вправо за счёт `white-space: nowrap`. В последней колонке (`w = weeks - 1`, как в `Profile.dc.html`, где `"ноя"` стоит на 52-й неделе из 2 дней) переполнение упирается в правый край карточки и может визуально выходить за сетку.
3. **Некорректная расстановка меток в `Activity/preview.html`:** индексы месяцев `0, 4, 9, 13, 17, 22, 26, 31, 35, 39` не соответствуют 39-недельной сетке (лишняя 40-я колонка для `"ноя"`).

---

### 1. Назначение и инварианты
Тепловая карта активности пользователя по дням (7 строк Пн–Вс × `W` столбцов недель) в компактном (фиксированный размер ячейки `11px`) и полноширинном (`full: true`, растягивается на всю ширину колонки профиля) режимах.
- **Строгие инварианты выравнивания (обязательны для обоих режимов):**
  1. **Единое число колонок `W`:** `W = Math.ceil(cells.length / 7)`. Компонент `Activity` **обязан** вычислять `W` и передавать его через локальную CSS-переменную компонента (не токен `tokens.json`) `style={{ "--act-weeks": W }}`, так чтобы `.act-months` и `.act-grid` **всегда** имели ровно `W` колонок одинаковой ширины и одинаковый `gap: var(--space-0.5)` (`2px`).
  2. **Инвариант массива `months`:** длина отображаемого ряда месяцев строго равна `W` (если передано больше — обрезать до `W`; если меньше — дополнить пустыми слотами до `W`; запрещено создавать лишние треки сверх `W`).
  3. **Выравнивание в компактном режиме (`.act-card`):** `grid-template-columns: repeat(var(--act-weeks), var(--act-cell))` для обоих гридов (`.act-months` и `.act-grid`). Левый край каждой метки месяца строго совпадает с левым краем первого столбца недели этого месяца.
  4. **Выравнивание в полноширинном режиме (`.act-card-full`):** `grid-template-columns: repeat(var(--act-weeks), minmax(0, 1fr))` для обоих гридов (`.act-months` и `.act-grid`), ячейки квадратные (`width: 100%; height: auto; aspect-ratio: 1`), строки дней недели (`.act-days`) растянуты `grid-template-rows: repeat(7, 1fr)` с `align-items: center`, чтобы `Пн`, `Ср`, `Пт` центрировались по вертикали напротив строк 1, 3, 5.
  5. **Детерминированная защита от переполнения на правом крае и наложения подписей:** подпись месяца **не выводится**, если до правого края сетки остаётся менее 3 колонок (`w > W - 3`), а между любыми двумя соседними непустыми подписями должно быть не менее 3 колонок недель; на `.act-months span` задаётся `min-width: 0; overflow: visible; white-space: nowrap`. Это математически исключает переполнение на правом крае (включая `"ноя"` на 52-й неделе в `Profile.dc.html:822`) и наложение меток.
  6. **Доступность:** контейнер `.act-grid` не должен использовать `role="grid"` без дочерних `role="row"` / `role="gridcell"` (использовать `role="img"` с `aria-label` либо корректную табличную ARIA-структуру).

### 2. Анатомия (слоты)
- **Корень:** `.act-card` (опц. `.act-card-full`).
- **Тело (`.act-body`):**
  - Левая колонка дней недели (`.act-days`, опц.): 7 слотов (`["Пн", "", "Ср", "", "Пт", "", ""]`).
  - Правая область (обёртка с `flex: 1 1 0; min-width: 0` в `full`):
    - Строка месяцев (`.act-months`): ровно `W` слотов `<span>` (текст месяца или пустая строка).
    - Сетка дней (`.act-grid`): `cells` (`7 × W` ячеек `.act-cell.is-l0`..`.is-l4`, опц. с `tip`).
- **Легенда (`.act-legend`):** `.act-legend-label` («Меньше») + 5 образцов `.act-cell.is-l0`..`.is-l4` + `.act-legend-label` («Больше»).

### 3. Геометрия и токены
- **`.act-card`:** `padding: var(--space-3) var(--space-4)` (`12px 16px`), `border: 1px solid var(--line)`, `border-radius: var(--radius-lg)` (`12px`), `background: var(--surface)`; компактный: `width: max-content; max-width: 100%`; `full`: `width: 100%`.
- **`.act-body`:** `gap: var(--space-2)` (`8px`).
- **`.act-days`:** `gap: var(--space-0.5)` (`2px`), `padding-top: var(--space-4)` (`16px` — компенсирует высоту `.act-months`), `font-size: var(--text-2xs)` (`10.5px`), `line-height: var(--leading-none)` (`1`), `color: var(--subtle)`.
- **`.act-months`:** `height: var(--space-4)` (`16px`), `gap: var(--space-0.5)` (`2px`), `font-size: var(--text-2xs)` (`10.5px`), `line-height: var(--leading-none)` (`1`), `color: var(--subtle)`.
- **`.act-grid` / `.act-cell`:** `gap: var(--space-0.5)` (`2px`), ячейка `var(--act-cell)` (`11px`), `border-radius: var(--radius-2xs)` (`2px`, `[NEW]`), уровни заливки: `l0` (`--hover`), `l1` (`--chart-tint`), `l2` (`--chart-3`), `l3` (`--chart-2`), `l4` (`--chart-1`).
- **`.act-legend`:** `margin-top: var(--space-2.5)` (`10px`), `gap: var(--space-0.5)` (`2px`), `font-size: var(--text-xs)` (`12px`), `line-height: var(--leading-snug)` (`1.35`), `color: var(--subtle)`; `.act-legend-label`: `margin: 0 var(--space-1)` (`4px`).

### 4. Варианты и состояния
- Компактный (`full: false`, фиксированные ячейки `11×11px`, `Activity/preview.html`).
- Полноширинный (`full: true`, резиновые квадратные ячейки `1fr`, `Profile.dc.html`, 52 недели).
- 5 уровней интенсивности `is-l0`..`is-l4` + тултип на каждой ячейке (`tip` / `tip-t`).

### 5. Текущие расхождения с реализацией
1. **Сломанная расстановка месяцев в `Activity/preview.html:58-99`:** 40 элементов в `months` против 39 колонок в `levels` (269 ячеек) — `"ноя"` вылезает вправо за пределы сетки (подтверждено в `shots/components/Activity/grid.png`).
2. **Отсутствие синхронизации колонок в `bundle.js:4856-4879` и `bundle.css:4913-4932, 6197-6200`:** `.act-months` и `.act-grid` полагаются на `grid-auto-columns` вместо общего `grid-template-columns: repeat(var(--act-weeks), ...)` и не нормализуют `months.length` под `Math.ceil(cells.length / 7)`.
3. **Нарушение ARIA (`bundle.js:4870`):** `role="grid"` на `.act-grid` без дочерних `role="row"` / `role="gridcell"`.
4. **Нецелевой токен радиуса (`bundle.css:4936`):** `.act-cell` использует `border-radius: var(--space-0.5)` (`2px`, spacing-токен вместо `--radius-2xs` `[NEW]`).
5. **Отсутствует `full`-шот в `Activity/preview.html`:** режим `full: true` не покрыт компонентными скриншотами `shots/components/Activity/`.
