# Tabs

Линейные вкладки с подчёркиванием текущей, класс `.tabs`, используются на экранах «Библиотека агентов» и настройках.

## Правила

- Контейнер `.tabs`: `display: flex`, зазор `--space-4`, `padding: 0`, нижняя граница `1px solid var(--line)`. Отступ до содержимого ниже (`--space-5`) задаётся на следующем элементе (`.tabs + :not(.chat-panel-scroll)`).
- Кнопка `.tab`: высота `36px`, `padding: 0`, `border: 0`, фон прозрачный, цвет `--muted`, кегль `14px`, `line-height: 1.4`.
- Наведение (`.is-hover`, `:hover`): цвет `--ink`.
- Активная вкладка (`.tab-on`): цвет `--ink`, `font-weight: 500`, псевдоэлемент `::before` снизу (`bottom: -1px`, `height: 2px`, `border-radius: 2px`, `background: var(--accent)`).
- Фокус (`.is-focus`, `:focus-visible`): `outline: var(--focus-ring) solid var(--accent)`, `outline-offset: 2px`, `border-radius: var(--radius-xs)`.
- Отключённая (disabled): `opacity: 0.4`, `cursor: default`.
