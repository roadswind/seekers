
const __FILES = {"/app.css":{"type":"text/css; charset=utf-8","body":":root {\n    --ink: #211828;\n    --ink-2: #2c2136;\n    --ink-3: #3b2e47;\n    --cream: #fffbee;\n    --sand: #f1e9d2;\n    --sand-2: #e6dcc0;\n    --lime: #eaf205;\n    --muted: #6b6172;\n    --line: rgba(33, 24, 40, 0.12);\n    --on-ink-muted: rgba(255, 251, 238, 0.68);\n    --line-on-ink: rgba(255, 251, 238, 0.14);\n    --ok: #2f8a4f;\n    --warn: #b86b00;\n    --bad: #b3261e;\n    --r-lg: 1.5rem;\n    --r-md: 1rem;\n    --r-sm: 0.625rem;\n    --font-display: \"Bricolage Grotesque\", system-ui, sans-serif;\n    --font-body: \"DM Sans\", system-ui, sans-serif;\n    --shadow: 0 1px 2px rgba(33, 24, 40, 0.06), 0 8px 24px rgba(33, 24, 40, 0.06);\n    --side: 16.5rem;\n}\n\n*,\n*::before,\n*::after {\n    box-sizing: border-box;\n}\n\nhtml {\n    -webkit-text-size-adjust: 100%;\n}\n\nbody {\n    margin: 0;\n    background: var(--cream);\n    color: var(--ink);\n    font: 400 1rem/1.55 var(--font-body);\n    -webkit-font-smoothing: antialiased;\n}\n\nh1,\nh2,\nh3,\nh4,\np {\n    margin: 0;\n}\n\nh1,\nh2,\nh3 {\n    font-family: var(--font-display);\n    letter-spacing: -0.02em;\n    line-height: 1.1;\n}\n\na {\n    color: inherit;\n}\n\nimg,\nvideo,\niframe {\n    display: block;\n    max-width: 100%;\n}\n\nbutton,\ninput,\nselect,\ntextarea {\n    font: inherit;\n    color: inherit;\n}\n\n[hidden] {\n    display: none !important;\n}\n\n:focus-visible {\n    outline: 3px solid var(--lime);\n    outline-offset: 2px;\n}\n\n.sr-only {\n    position: absolute;\n    width: 1px;\n    height: 1px;\n    overflow: hidden;\n    clip: rect(0 0 0 0);\n    white-space: nowrap;\n}\n\n/* ---------------------------------------------------------------- Botones */\n.btn {\n    display: inline-flex;\n    align-items: center;\n    justify-content: center;\n    gap: 0.5rem;\n    min-height: 2.75rem;\n    padding: 0.6rem 1.2rem;\n    border: 1px solid transparent;\n    border-radius: 999px;\n    background: var(--ink);\n    color: var(--cream);\n    font-weight: 600;\n    text-decoration: none;\n    white-space: nowrap;\n    cursor: pointer;\n    transition: transform 0.15s, background-color 0.15s;\n}\n\n.btn:hover {\n    transform: translateY(-1px);\n}\n\n.btn:disabled {\n    opacity: 0.5;\n    cursor: default;\n    transform: none;\n}\n\n.btn--lime {\n    background: var(--lime);\n    color: var(--ink);\n}\n\n.btn--ghost {\n    background: transparent;\n    border-color: var(--line);\n    color: var(--ink);\n}\n\n.btn--ghost:hover {\n    background: rgba(33, 24, 40, 0.05);\n}\n\n.btn--sm {\n    min-height: 2.25rem;\n    padding: 0.35rem 0.9rem;\n    font-size: 0.875rem;\n}\n\n.btn--danger {\n    background: transparent;\n    border-color: rgba(179, 38, 30, 0.35);\n    color: var(--bad);\n}\n\n.link {\n    background: none;\n    border: 0;\n    padding: 0;\n    color: var(--ink);\n    font-weight: 600;\n    text-decoration: underline;\n    text-decoration-color: var(--lime);\n    text-decoration-thickness: 3px;\n    text-underline-offset: 0.3em;\n    cursor: pointer;\n}\n\n/* ---------------------------------------------------------------- Login */\n.auth {\n    min-height: 100vh;\n    min-height: 100dvh;\n    display: grid;\n    background: var(--ink);\n    color: var(--cream);\n}\n\n@media (min-width: 60rem) {\n    .auth {\n        grid-template-columns: 1fr 1fr;\n    }\n}\n\n.auth__panel {\n    display: flex;\n    flex-direction: column;\n    justify-content: center;\n    gap: 2rem;\n    padding: 2.5rem 1.5rem;\n    max-width: 30rem;\n    width: 100%;\n    margin: 0 auto;\n}\n\n.auth__logo {\n    height: 2rem;\n    width: auto;\n}\n\n.auth__title {\n    font-size: clamp(2rem, 5vw, 2.75rem);\n}\n\n.auth__lead {\n    color: var(--on-ink-muted);\n    margin-top: 0.75rem;\n}\n\n.auth__art {\n    display: none;\n    position: relative;\n    overflow: hidden;\n    background: var(--ink-2);\n}\n\n@media (min-width: 60rem) {\n    .auth__art {\n        display: block;\n    }\n}\n\n.auth__art-inner {\n    position: absolute;\n    inset: 3rem;\n    display: grid;\n    grid-template-columns: repeat(2, 1fr);\n    gap: 1rem;\n    align-content: center;\n}\n\n.auth__tile {\n    border-radius: var(--r-lg);\n    padding: 1.5rem;\n    background: var(--ink-3);\n    min-height: 9rem;\n    display: flex;\n    flex-direction: column;\n    justify-content: space-between;\n}\n\n.auth__tile strong {\n    font-family: var(--font-display);\n    font-size: 1.5rem;\n}\n\n.auth__tile span {\n    color: var(--on-ink-muted);\n    font-size: 0.9rem;\n}\n\n.auth__tile--lime {\n    background: var(--lime);\n    color: var(--ink);\n}\n\n.auth__tile--lime span {\n    color: var(--ink);\n    opacity: 0.75;\n}\n\n.field {\n    display: grid;\n    gap: 0.4rem;\n}\n\n.field label {\n    font-size: 0.875rem;\n    font-weight: 600;\n}\n\n.input,\n.field input,\n.field select,\n.field textarea {\n    width: 100%;\n    min-height: 2.9rem;\n    padding: 0.65rem 0.9rem;\n    border: 1px solid var(--line);\n    border-radius: var(--r-sm);\n    background: #fff;\n    color: var(--ink);\n}\n\n.field textarea {\n    min-height: 6rem;\n    resize: vertical;\n}\n\n.auth .field input {\n    background: var(--ink-2);\n    border-color: var(--line-on-ink);\n    color: var(--cream);\n    font-size: 1.05rem;\n}\n\n.auth .code-input {\n    letter-spacing: 0.5em;\n    font-size: 1.5rem !important;\n    text-align: center;\n}\n\n.hint {\n    font-size: 0.85rem;\n    color: var(--muted);\n}\n\n.auth .hint {\n    color: var(--on-ink-muted);\n}\n\n.form-error {\n    color: #ff9b8f;\n    font-size: 0.9rem;\n}\n\n.shell .form-error {\n    color: var(--bad);\n}\n\n/* ---------------------------------------------------------------- Estructura */\n.shell {\n    min-height: 100vh;\n    min-height: 100dvh;\n}\n\n@media (min-width: 64rem) {\n    .shell {\n        display: grid;\n        grid-template-columns: var(--side) 1fr;\n        background: linear-gradient(90deg, var(--ink) var(--side), var(--cream) var(--side));\n    }\n}\n\n.side {\n    position: sticky;\n    top: 0;\n    z-index: 20;\n    display: flex;\n    align-items: center;\n    gap: 1rem;\n    padding: 0.75rem 1rem;\n    background: var(--ink);\n    color: var(--cream);\n}\n\n@media (min-width: 64rem) {\n    .side {\n        height: 100vh;\n        flex-direction: column;\n        align-items: stretch;\n        padding: 1.5rem 1rem;\n        overflow-y: auto;\n    }\n}\n\n.side__brand {\n    display: flex;\n    align-items: center;\n    gap: 0.6rem;\n    text-decoration: none;\n}\n\n.side__brand img {\n    height: 1.6rem;\n    width: auto;\n}\n\n.side__tag {\n    padding: 0.1rem 0.5rem;\n    border-radius: 999px;\n    background: var(--lime);\n    color: var(--ink);\n    font-size: 0.7rem;\n    font-weight: 700;\n    letter-spacing: 0.04em;\n    text-transform: uppercase;\n}\n\n.side__toggle {\n    margin-left: auto;\n    display: grid;\n    place-items: center;\n    width: 2.75rem;\n    height: 2.75rem;\n    border: 0;\n    border-radius: 50%;\n    background: var(--ink-3);\n    color: var(--cream);\n    cursor: pointer;\n}\n\n@media (min-width: 64rem) {\n    .side__toggle {\n        display: none;\n    }\n}\n\n.side__nav {\n    display: none;\n}\n\n.side.is-open .side__nav {\n    display: flex;\n    position: fixed;\n    inset: 4.25rem 0 0;\n    padding: 1rem;\n    background: var(--ink);\n    overflow-y: auto;\n}\n\n@media (min-width: 64rem) {\n    .side__nav,\n    .side.is-open .side__nav {\n        position: static;\n        display: flex;\n        padding: 0;\n        flex: 1;\n    }\n}\n\n.side__nav {\n    flex-direction: column;\n    gap: 0.25rem;\n    margin-top: 1rem;\n}\n\n.side__label {\n    margin: 1.25rem 0.75rem 0.4rem;\n    font-size: 0.72rem;\n    font-weight: 700;\n    letter-spacing: 0.08em;\n    text-transform: uppercase;\n    color: var(--on-ink-muted);\n}\n\n.side__link {\n    display: flex;\n    align-items: center;\n    gap: 0.75rem;\n    padding: 0.65rem 0.75rem;\n    border-radius: var(--r-sm);\n    color: var(--on-ink-muted);\n    text-decoration: none;\n    font-weight: 500;\n}\n\n.side__link:hover {\n    background: var(--ink-2);\n    color: var(--cream);\n}\n\n.side__link.is-active {\n    background: var(--ink-3);\n    color: var(--cream);\n}\n\n.side__link svg {\n    flex: none;\n    width: 1.2rem;\n    height: 1.2rem;\n}\n\n.side__badge {\n    margin-left: auto;\n    min-width: 1.4rem;\n    padding: 0 0.4rem;\n    border-radius: 999px;\n    background: var(--lime);\n    color: var(--ink);\n    font-size: 0.75rem;\n    font-weight: 700;\n    text-align: center;\n}\n\n.side__foot {\n    margin-top: auto;\n    padding-top: 1.5rem;\n    display: grid;\n    gap: 0.75rem;\n}\n\n.side__who {\n    padding: 0.75rem;\n    border-radius: var(--r-sm);\n    background: var(--ink-2);\n    font-size: 0.85rem;\n    overflow-wrap: anywhere;\n}\n\n.side__who small {\n    display: block;\n    color: var(--on-ink-muted);\n}\n\n.side .btn--ghost {\n    border-color: var(--line-on-ink);\n    color: var(--cream);\n}\n\n.main {\n    min-width: 0;\n    padding: 1.5rem 1rem 4rem;\n}\n\n@media (min-width: 48rem) {\n    .main {\n        padding: 2.5rem 2.5rem 5rem;\n    }\n}\n\n.main__inner {\n    max-width: 72rem;\n    margin: 0 auto;\n}\n\n.topbar {\n    display: flex;\n    flex-wrap: wrap;\n    align-items: flex-end;\n    justify-content: space-between;\n    gap: 1rem;\n    margin-bottom: 2rem;\n}\n\n.eyebrow {\n    font-size: 0.8rem;\n    font-weight: 700;\n    letter-spacing: 0.08em;\n    text-transform: uppercase;\n    color: var(--muted);\n}\n\n.page-title {\n    margin-top: 0.35rem;\n    font-size: clamp(1.9rem, 4vw, 2.75rem);\n}\n\n.page-lead {\n    margin-top: 0.5rem;\n    max-width: 40rem;\n    color: var(--muted);\n}\n\n.client-switch {\n    display: flex;\n    align-items: center;\n    gap: 0.5rem;\n    font-size: 0.875rem;\n}\n\n.client-switch select {\n    min-height: 2.5rem;\n    padding: 0.35rem 0.75rem;\n    border: 1px solid var(--line);\n    border-radius: 999px;\n    background: #fff;\n}\n\n/* ---------------------------------------------------------------- Tarjetas */\n.grid {\n    display: grid;\n    gap: 1rem;\n}\n\n@media (min-width: 48rem) {\n    .grid--2 {\n        grid-template-columns: repeat(2, minmax(0, 1fr));\n    }\n\n    .grid--3 {\n        grid-template-columns: repeat(3, minmax(0, 1fr));\n    }\n\n    .grid--4 {\n        grid-template-columns: repeat(2, minmax(0, 1fr));\n    }\n}\n\n@media (min-width: 72rem) {\n    .grid--4 {\n        grid-template-columns: repeat(4, minmax(0, 1fr));\n    }\n}\n\n.card {\n    position: relative;\n    padding: 1.25rem;\n    border: 1px solid var(--line);\n    border-radius: var(--r-lg);\n    background: #fff;\n    box-shadow: var(--shadow);\n    min-width: 0;\n}\n\n@media (min-width: 48rem) {\n    .card {\n        padding: 1.5rem;\n    }\n}\n\n.card--ink {\n    background: var(--ink);\n    color: var(--cream);\n    border-color: transparent;\n}\n\n.card--ink .muted {\n    color: var(--on-ink-muted);\n}\n\n.card--lime {\n    background: var(--lime);\n    border-color: transparent;\n}\n\n.card__head {\n    display: flex;\n    align-items: center;\n    justify-content: space-between;\n    gap: 1rem;\n    margin-bottom: 1rem;\n}\n\n.card__title {\n    font-family: var(--font-display);\n    font-size: 1.15rem;\n    font-weight: 600;\n}\n\n.card__link {\n    font-size: 0.875rem;\n    font-weight: 600;\n}\n\n.muted {\n    color: var(--muted);\n}\n\n.small {\n    font-size: 0.875rem;\n}\n\n.stack {\n    display: grid;\n    gap: 0.75rem;\n}\n\n.row {\n    display: flex;\n    flex-wrap: wrap;\n    align-items: center;\n    gap: 0.75rem;\n}\n\n.row--between {\n    justify-content: space-between;\n}\n\n.section {\n    margin-top: 2.5rem;\n}\n\n.section__title {\n    font-size: 1.35rem;\n    margin-bottom: 1rem;\n}\n\n/* KPI */\n.kpi__label {\n    font-size: 0.85rem;\n    color: var(--muted);\n}\n\n.card--ink .kpi__label {\n    color: var(--on-ink-muted);\n}\n\n.kpi__value {\n    margin-top: 0.35rem;\n    font-family: var(--font-display);\n    font-size: clamp(1.9rem, 3vw, 2.4rem);\n    font-weight: 700;\n    letter-spacing: -0.03em;\n    line-height: 1;\n}\n\n.kpi__delta {\n    margin-top: 0.5rem;\n    font-size: 0.85rem;\n    font-weight: 600;\n}\n\n.kpi__delta.up {\n    color: var(--ok);\n}\n\n.kpi__delta.down {\n    color: var(--bad);\n}\n\n/* Estados */\n.pill {\n    display: inline-flex;\n    align-items: center;\n    gap: 0.35rem;\n    padding: 0.2rem 0.65rem;\n    border-radius: 999px;\n    background: var(--sand);\n    font-size: 0.78rem;\n    font-weight: 600;\n    white-space: nowrap;\n}\n\n.pill::before {\n    content: \"\";\n    width: 0.45rem;\n    height: 0.45rem;\n    border-radius: 50%;\n    background: currentColor;\n    opacity: 0.6;\n}\n\n.pill--ok {\n    background: #dff1e4;\n    color: #1d5e34;\n}\n\n.pill--warn {\n    background: #fbecd3;\n    color: #7a4700;\n}\n\n.pill--bad {\n    background: #fbe0dd;\n    color: #8a1c15;\n}\n\n.pill--info {\n    background: #ece6f3;\n    color: var(--ink);\n}\n\n.pill--lime {\n    background: var(--lime);\n    color: var(--ink);\n}\n\n/* Listas */\n.list {\n    display: grid;\n    margin: 0;\n    padding: 0;\n    list-style: none;\n}\n\n.list__item {\n    display: flex;\n    align-items: center;\n    justify-content: space-between;\n    gap: 1rem;\n    padding: 0.85rem 0;\n    border-top: 1px solid var(--line);\n}\n\n.list__item:first-child {\n    border-top: 0;\n    padding-top: 0;\n}\n\n.list__main {\n    min-width: 0;\n}\n\n.list__title {\n    font-weight: 600;\n    overflow-wrap: anywhere;\n}\n\n.empty {\n    padding: 2rem 1.25rem;\n    border: 1px dashed var(--sand-2);\n    border-radius: var(--r-lg);\n    text-align: center;\n    color: var(--muted);\n}\n\n.empty strong {\n    display: block;\n    color: var(--ink);\n    font-family: var(--font-display);\n    font-size: 1.1rem;\n    margin-bottom: 0.35rem;\n}\n\n/* Rodajes */\n.shoot {\n    display: grid;\n    grid-template-columns: auto 1fr;\n    gap: 1rem 1.25rem;\n}\n\n.datebox {\n    display: grid;\n    place-items: center;\n    align-content: center;\n    width: 4.5rem;\n    height: 4.75rem;\n    border-radius: var(--r-md);\n    background: var(--ink);\n    color: var(--cream);\n    text-align: center;\n    line-height: 1;\n}\n\n.datebox b {\n    font-family: var(--font-display);\n    font-size: 1.75rem;\n}\n\n.datebox span {\n    margin-top: 0.3rem;\n    font-size: 0.75rem;\n    letter-spacing: 0.08em;\n    text-transform: uppercase;\n    color: var(--lime);\n}\n\n.shoot__meta {\n    display: flex;\n    flex-wrap: wrap;\n    gap: 0.4rem 1rem;\n    margin-top: 0.4rem;\n    color: var(--muted);\n    font-size: 0.9rem;\n}\n\n.shoot__body {\n    grid-column: 1 / -1;\n}\n\n@media (min-width: 40rem) {\n    .shoot__body {\n        grid-column: 2;\n    }\n}\n\n.check {\n    display: flex;\n    align-items: flex-start;\n    gap: 0.6rem;\n    padding: 0.35rem 0;\n    cursor: pointer;\n}\n\n.check input {\n    width: 1.15rem;\n    height: 1.15rem;\n    margin-top: 0.2rem;\n    accent-color: var(--ink);\n}\n\n.check.is-done span {\n    text-decoration: line-through;\n    color: var(--muted);\n}\n\n/* Entregables */\n.tabs {\n    display: flex;\n    flex-wrap: wrap;\n    gap: 0.5rem;\n    margin-bottom: 1.25rem;\n}\n\n.tab {\n    padding: 0.45rem 1rem;\n    border: 1px solid var(--line);\n    border-radius: 999px;\n    background: transparent;\n    font-size: 0.9rem;\n    font-weight: 600;\n    cursor: pointer;\n}\n\n.tab.is-active {\n    background: var(--ink);\n    border-color: var(--ink);\n    color: var(--cream);\n}\n\n.assets {\n    display: grid;\n    grid-template-columns: repeat(auto-fill, minmax(14rem, 1fr));\n    gap: 1rem;\n}\n\n.asset {\n    display: flex;\n    flex-direction: column;\n    padding: 0;\n    border: 1px solid var(--line);\n    border-radius: var(--r-lg);\n    background: #fff;\n    overflow: hidden;\n    text-align: left;\n    cursor: pointer;\n    box-shadow: var(--shadow);\n    transition: transform 0.15s;\n}\n\n.asset:hover {\n    transform: translateY(-2px);\n}\n\n.asset__thumb {\n    position: relative;\n    aspect-ratio: 4 / 5;\n    background: var(--ink-2);\n    color: var(--on-ink-muted);\n    display: grid;\n    place-items: center;\n}\n\n.asset__thumb img,\n.asset__thumb video {\n    position: absolute;\n    inset: 0;\n    width: 100%;\n    height: 100%;\n    object-fit: cover;\n}\n\n.asset__thumb .pill {\n    position: absolute;\n    top: 0.75rem;\n    left: 0.75rem;\n}\n\n.asset__play {\n    position: absolute;\n    display: grid;\n    place-items: center;\n    width: 3rem;\n    height: 3rem;\n    border-radius: 50%;\n    background: var(--lime);\n    color: var(--ink);\n}\n\n.asset__info {\n    padding: 0.9rem 1rem 1rem;\n}\n\n.asset__title {\n    font-weight: 600;\n    overflow-wrap: anywhere;\n}\n\n/* Diálogo / cajón */\n.drawer {\n    width: min(64rem, 100%);\n    max-width: none;\n    max-height: 100dvh;\n    margin: auto 0 0;\n    padding: 0;\n    border: 0;\n    border-radius: var(--r-lg) var(--r-lg) 0 0;\n    background: var(--cream);\n    color: var(--ink);\n}\n\n@media (min-width: 48rem) {\n    .drawer {\n        margin: auto;\n        max-height: calc(100dvh - 3rem);\n        width: min(64rem, calc(100% - 3rem));\n        border-radius: var(--r-lg);\n    }\n}\n\n.drawer::backdrop {\n    background: rgba(33, 24, 40, 0.7);\n    backdrop-filter: blur(3px);\n}\n\n.drawer__head {\n    position: sticky;\n    top: 0;\n    z-index: 2;\n    display: flex;\n    align-items: center;\n    justify-content: space-between;\n    gap: 1rem;\n    padding: 1rem 1.25rem;\n    background: var(--cream);\n    border-bottom: 1px solid var(--line);\n}\n\n.drawer__body {\n    padding: 1.25rem;\n}\n\n@media (min-width: 48rem) {\n    .drawer__body {\n        padding: 1.75rem;\n    }\n}\n\n.icon-btn {\n    display: grid;\n    place-items: center;\n    width: 2.5rem;\n    height: 2.5rem;\n    border: 0;\n    border-radius: 50%;\n    background: var(--ink);\n    color: var(--cream);\n    cursor: pointer;\n    flex: none;\n}\n\n.review {\n    display: grid;\n    gap: 1.5rem;\n}\n\n@media (min-width: 56rem) {\n    .review {\n        grid-template-columns: minmax(0, 1.5fr) minmax(0, 1fr);\n    }\n}\n\n.review__media {\n    border-radius: var(--r-md);\n    overflow: hidden;\n    background: var(--ink);\n}\n\n.review__media img,\n.review__media video {\n    width: 100%;\n    max-height: 70vh;\n    object-fit: contain;\n    margin: 0 auto;\n}\n\n.comments {\n    display: grid;\n    gap: 0.75rem;\n    max-height: 22rem;\n    overflow-y: auto;\n}\n\n.comment {\n    padding: 0.75rem 0.9rem;\n    border-radius: var(--r-md);\n    background: #fff;\n    border: 1px solid var(--line);\n}\n\n.comment--team {\n    background: var(--ink);\n    color: var(--cream);\n    border-color: transparent;\n}\n\n.comment__meta {\n    font-size: 0.75rem;\n    opacity: 0.7;\n    margin-bottom: 0.2rem;\n}\n\n/* Video embebido */\n.video {\n    position: relative;\n    aspect-ratio: 16 / 9;\n    border-radius: var(--r-lg);\n    overflow: hidden;\n    background: var(--ink);\n}\n\n.video iframe,\n.video video {\n    position: absolute;\n    inset: 0;\n    width: 100%;\n    height: 100%;\n    border: 0;\n}\n\n.video video {\n    object-fit: contain;\n}\n\n/* Texto de propuesta */\n.prose {\n    max-width: 44rem;\n}\n\n.prose > * + * {\n    margin-top: 0.85rem;\n}\n\n.prose h2,\n.prose h3 {\n    margin-top: 1.75rem;\n    font-size: 1.35rem;\n}\n\n.prose ul {\n    padding-left: 1.2rem;\n}\n\n.prose li + li {\n    margin-top: 0.35rem;\n}\n\n/* Gráficas */\n.chart {\n    width: 100%;\n    height: auto;\n    overflow: visible;\n}\n\n.chart text {\n    font-size: 11px;\n    fill: var(--muted);\n}\n\n.legend {\n    display: flex;\n    flex-wrap: wrap;\n    gap: 1rem;\n    font-size: 0.85rem;\n    color: var(--muted);\n}\n\n.legend i {\n    display: inline-block;\n    width: 0.75rem;\n    height: 0.75rem;\n    margin-right: 0.35rem;\n    border-radius: 3px;\n    vertical-align: -1px;\n}\n\n/* Formularios */\n.form {\n    display: grid;\n    gap: 1rem;\n}\n\n@media (min-width: 48rem) {\n    .form--2 {\n        grid-template-columns: repeat(2, minmax(0, 1fr));\n    }\n\n    .form--2 .span-2 {\n        grid-column: 1 / -1;\n    }\n}\n\n.progress {\n    height: 0.5rem;\n    border-radius: 999px;\n    background: var(--sand);\n    overflow: hidden;\n}\n\n.progress i {\n    display: block;\n    height: 100%;\n    background: var(--ink);\n    transition: width 0.2s;\n}\n\n/* Tablas de admin */\n.table-wrap {\n    overflow-x: auto;\n}\n\n.table {\n    width: 100%;\n    border-collapse: collapse;\n    font-size: 0.9rem;\n}\n\n.table th,\n.table td {\n    padding: 0.7rem 0.6rem;\n    border-bottom: 1px solid var(--line);\n    text-align: left;\n    vertical-align: top;\n}\n\n.table th {\n    font-size: 0.75rem;\n    letter-spacing: 0.06em;\n    text-transform: uppercase;\n    color: var(--muted);\n}\n\n/* Propuesta pública */\n.pub {\n    background: var(--ink);\n    color: var(--cream);\n    min-height: 100vh;\n}\n\n.pub__wrap {\n    max-width: 60rem;\n    margin: 0 auto;\n    padding: 1.5rem 1rem 4rem;\n}\n\n@media (min-width: 48rem) {\n    .pub__wrap {\n        padding: 2.5rem 2rem 5rem;\n    }\n}\n\n.pub__head {\n    display: flex;\n    align-items: center;\n    justify-content: space-between;\n    gap: 1rem;\n    margin-bottom: 3rem;\n}\n\n.pub__head img {\n    height: 1.75rem;\n    width: auto;\n}\n\n.pub__title {\n    font-size: clamp(2.25rem, 6vw, 4rem);\n    margin: 0.75rem 0 1rem;\n}\n\n.pub__lead {\n    font-size: 1.15rem;\n    color: var(--on-ink-muted);\n    max-width: 40rem;\n}\n\n.pub .prose {\n    color: var(--cream);\n}\n\n.pub .card {\n    background: var(--ink-2);\n    border-color: var(--line-on-ink);\n    color: var(--cream);\n    box-shadow: none;\n}\n\n.pub .field input,\n.pub .field textarea {\n    background: var(--ink);\n    border-color: var(--line-on-ink);\n    color: var(--cream);\n}\n\n.pub .btn--ghost {\n    border-color: var(--line-on-ink);\n    color: var(--cream);\n}\n\n.pub .eyebrow,\n.pub .muted {\n    color: var(--on-ink-muted);\n}\n\n.price {\n    font-family: var(--font-display);\n    font-size: clamp(1.75rem, 4vw, 2.5rem);\n    font-weight: 700;\n}\n\n/* Aviso */\n.toast {\n    position: fixed;\n    left: 50%;\n    bottom: 1.5rem;\n    z-index: 100;\n    transform: translateX(-50%);\n    max-width: calc(100% - 2rem);\n    padding: 0.8rem 1.2rem;\n    border-radius: 999px;\n    background: var(--ink);\n    color: var(--cream);\n    box-shadow: 0 10px 30px rgba(33, 24, 40, 0.3);\n    font-weight: 600;\n}\n\n.toast.is-error {\n    background: var(--bad);\n}\n\n.loading {\n    padding: 4rem 0;\n    text-align: center;\n    color: var(--muted);\n}\n\n.notice {\n    padding: 1rem 1.25rem;\n    border-radius: var(--r-md);\n    background: var(--sand);\n    font-size: 0.92rem;\n}\n\n@media (prefers-reduced-motion: reduce) {\n    * {\n        transition: none !important;\n    }\n}\n"},"/app.js":{"type":"text/javascript; charset=utf-8","body":"// Seekers Studio — interfaz (SPA sin dependencias)\n\nconst $app = document.getElementById(\"app\");\nconst $toast = document.getElementById(\"toast\");\n\nconst state = {\n  me: null,\n  clients: [],\n  clientId: null,\n  booking: null,\n  instagramReady: false,\n};\n\n// ---------------------------------------------------------------- utilidades\nconst esc = (s) =>\n  String(s ?? \"\").replace(/[&<>\"']/g, (c) => ({ \"&\": \"&amp;\", \"<\": \"&lt;\", \">\": \"&gt;\", '\"': \"&quot;\", \"'\": \"&#39;\" })[c]);\n\nconst icons = {\n  home: '<path d=\"M3 11l9-7 9 7v9a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z\"/>',\n  proposal: '<path d=\"M14 3H6a1 1 0 0 0-1 1v16a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1V8z\"/><path d=\"M14 3v5h5M9 13h6M9 17h6\"/>',\n  calendar: '<rect x=\"3\" y=\"5\" width=\"18\" height=\"16\" rx=\"2\"/><path d=\"M3 10h18M8 3v4M16 3v4\"/>',\n  box: '<path d=\"M21 8l-9-5-9 5v8l9 5 9-5z\"/><path d=\"M3 8l9 5 9-5M12 13v8\"/>',\n  chart: '<path d=\"M4 20V10M10 20V4M16 20v-7M22 20H2\"/>',\n  spark: '<path d=\"M12 3l2.2 6.8L21 12l-6.8 2.2L12 21l-2.2-6.8L3 12l6.8-2.2z\"/>',\n  brand: '<circle cx=\"12\" cy=\"12\" r=\"9\"/><path d=\"M12 3a9 9 0 0 0 0 18M3 12h18\"/>',\n  users: '<circle cx=\"9\" cy=\"8\" r=\"4\"/><path d=\"M2 21a7 7 0 0 1 14 0M17 4a4 4 0 0 1 0 8M22 21a7 7 0 0 0-4-6.3\"/>',\n  crm: '<path d=\"M3 5h18M3 12h12M3 19h7\"/><circle cx=\"19\" cy=\"17\" r=\"3\"/>',\n  cog: '<circle cx=\"12\" cy=\"12\" r=\"3\"/><path d=\"M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z\"/>',\n  play: '<path d=\"M8 5.5v13l11-6.5z\" fill=\"currentColor\" stroke=\"none\"/>',\n  close: '<path d=\"M6 6l12 12M18 6L6 18\"/>',\n  menu: '<path d=\"M4 7h16M4 12h16M4 17h16\"/>',\n  download: '<path d=\"M12 3v12M7 10l5 5 5-5M5 21h14\"/>',\n  pin: '<path d=\"M12 21s-7-6.2-7-12a7 7 0 0 1 14 0c0 5.8-7 12-7 12z\"/><circle cx=\"12\" cy=\"9\" r=\"2.5\"/>',\n  clock: '<circle cx=\"12\" cy=\"12\" r=\"9\"/><path d=\"M12 7v5l3 2\"/>',\n};\nconst icon = (name, size = 20) =>\n  `<svg width=\"${size}\" height=\"${size}\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\">${icons[name] || \"\"}</svg>`;\n\nfunction toast(msg, isError = false) {\n  $toast.textContent = msg;\n  $toast.classList.toggle(\"is-error\", isError);\n  $toast.hidden = false;\n  clearTimeout(toast.t);\n  toast.t = setTimeout(() => ($toast.hidden = true), 3500);\n}\n\nasync function api(path, opts = {}) {\n  const url = new URL(path, location.origin);\n  if (opts.client !== false && state.clientId && state.me?.role === \"admin\" && !path.startsWith(\"/api/admin\")) {\n    url.searchParams.set(\"client\", state.clientId);\n  }\n  const res = await fetch(url, {\n    method: opts.method || \"GET\",\n    headers: opts.body ? { \"content-type\": \"application/json\" } : {},\n    body: opts.body ? JSON.stringify(opts.body) : undefined,\n    credentials: \"same-origin\",\n  });\n  let data = {};\n  try {\n    data = await res.json();\n  } catch {}\n  if (!res.ok) {\n    if (res.status === 401 && !opts.allow401) {\n      state.me = null;\n      navigate(\"/entrar\");\n    }\n    throw new Error(data.error || \"Algo salió mal\");\n  }\n  return data;\n}\n\nconst fmtDate = (d, opts = { day: \"numeric\", month: \"short\", year: \"numeric\" }) => {\n  if (!d) return \"\";\n  const date = new Date(d.length === 10 ? d + \"T12:00:00\" : d.replace(\" \", \"T\") + (d.includes(\"Z\") || d.length === 10 ? \"\" : \"Z\"));\n  return date.toLocaleDateString(\"es-CO\", opts);\n};\nconst fmtNum = (n) => (n === null || n === undefined ? \"—\" : Number(n).toLocaleString(\"es-CO\"));\nconst fmtMoney = (n, cur = \"COP\") =>\n  n ? Number(n).toLocaleString(\"es-CO\", { style: \"currency\", currency: cur || \"COP\", maximumFractionDigits: 0 }) : \"—\";\nconst ago = (d) => {\n  if (!d) return \"\";\n  const t = new Date(d.replace(\" \", \"T\") + (d.includes(\"Z\") ? \"\" : \"Z\"));\n  const s = (Date.now() - t) / 1000;\n  if (s < 60) return \"hace un momento\";\n  if (s < 3600) return `hace ${Math.round(s / 60)} min`;\n  if (s < 86400) return `hace ${Math.round(s / 3600)} h`;\n  if (s < 86400 * 30) return `hace ${Math.round(s / 86400)} d`;\n  return fmtDate(d);\n};\n\nconst STATUS = {\n  proposal: {\n    draft: [\"Borrador\", \"\"],\n    sent: [\"Enviada\", \"info\"],\n    viewed: [\"Vista\", \"warn\"],\n    approved: [\"Aprobada\", \"ok\"],\n    changes: [\"Con ajustes\", \"bad\"],\n  },\n  deliverable: { in_review: [\"Por revisar\", \"warn\"], approved: [\"Aprobado\", \"ok\"], changes: [\"Con cambios\", \"bad\"] },\n  shoot: { scheduled: [\"Programado\", \"info\"], confirmed: [\"Confirmado\", \"ok\"], done: [\"Realizado\", \"\"], cancelled: [\"Cancelado\", \"bad\"] },\n  request: { new: [\"Nueva\", \"lime\"], in_progress: [\"En curso\", \"warn\"], done: [\"Lista\", \"ok\"] },\n  stage: {\n    lead: [\"Lead\", \"\"],\n    contacted: [\"Contactado\", \"info\"],\n    meeting: [\"Reunión\", \"warn\"],\n    proposal: [\"Propuesta\", \"lime\"],\n    won: [\"Ganado\", \"ok\"],\n    lost: [\"Perdido\", \"bad\"],\n  },\n};\nconst pill = (group, value) => {\n  const [label, tone] = STATUS[group][value] || [value, \"\"];\n  return `<span class=\"pill ${tone ? \"pill--\" + tone : \"\"}\">${esc(label)}</span>`;\n};\n\n// Markdown mínimo: títulos, listas, negritas, enlaces y párrafos\nfunction md(text) {\n  if (!text) return \"\";\n  const inline = (s) =>\n    esc(s)\n      .replace(/\\*\\*(.+?)\\*\\*/g, \"<strong>$1</strong>\")\n      .replace(/\\[(.+?)\\]\\((https?:\\/\\/[^\\s)]+)\\)/g, '<a href=\"$2\" target=\"_blank\" rel=\"noopener\">$1</a>');\n  const out = [];\n  let list = null;\n  for (const raw of String(text).split(\"\\n\")) {\n    const line = raw.trim();\n    if (/^[-*] /.test(line)) {\n      list = list || [];\n      list.push(`<li>${inline(line.slice(2))}</li>`);\n      continue;\n    }\n    if (list) {\n      out.push(`<ul>${list.join(\"\")}</ul>`);\n      list = null;\n    }\n    if (!line) continue;\n    if (line.startsWith(\"### \")) out.push(`<h3>${inline(line.slice(4))}</h3>`);\n    else if (line.startsWith(\"## \")) out.push(`<h2>${inline(line.slice(3))}</h2>`);\n    else out.push(`<p>${inline(line)}</p>`);\n  }\n  if (list) out.push(`<ul>${list.join(\"\")}</ul>`);\n  return out.join(\"\");\n}\n\nfunction videoEmbed(url) {\n  if (!url) return \"\";\n  let m;\n  if ((m = url.match(/(?:youtube\\.com\\/watch\\?v=|youtu\\.be\\/|youtube\\.com\\/shorts\\/)([\\w-]{6,})/)))\n    return `<iframe src=\"https://www.youtube-nocookie.com/embed/${m[1]}\" title=\"Video\" allow=\"autoplay; encrypted-media; picture-in-picture\" allowfullscreen></iframe>`;\n  if ((m = url.match(/vimeo\\.com\\/(\\d+)/)))\n    return `<iframe src=\"https://player.vimeo.com/video/${m[1]}\" title=\"Video\" allow=\"autoplay; fullscreen; picture-in-picture\" allowfullscreen></iframe>`;\n  if ((m = url.match(/drive\\.google\\.com\\/file\\/d\\/([\\w-]+)/)))\n    return `<iframe src=\"https://drive.google.com/file/d/${m[1]}/preview\" title=\"Video\" allow=\"autoplay\" allowfullscreen></iframe>`;\n  if ((m = url.match(/loom\\.com\\/share\\/([\\w-]+)/)))\n    return `<iframe src=\"https://www.loom.com/embed/${m[1]}\" title=\"Video\" allowfullscreen></iframe>`;\n  return `<video src=\"${esc(url)}\" controls playsinline preload=\"metadata\"></video>`;\n}\n\nfunction formData(form) {\n  const data = {};\n  for (const el of form.elements) {\n    if (!el.name || el.type === \"file\") continue;\n    if (el.type === \"checkbox\") data[el.name] = el.checked;\n    else data[el.name] = el.value.trim();\n  }\n  return data;\n}\n\n// Sube un archivo a R2 con barra de progreso\nfunction upload(file, onProgress) {\n  return new Promise((resolve, reject) => {\n    const xhr = new XMLHttpRequest();\n    xhr.open(\"PUT\", `/api/admin/upload?name=${encodeURIComponent(file.name)}`);\n    xhr.setRequestHeader(\"content-type\", file.type || \"application/octet-stream\");\n    xhr.upload.onprogress = (e) => e.lengthComputable && onProgress && onProgress(e.loaded / e.total);\n    xhr.onload = () => {\n      let data = {};\n      try {\n        data = JSON.parse(xhr.responseText);\n      } catch {}\n      xhr.status < 300 ? resolve(data) : reject(new Error(data.error || \"No se pudo subir el archivo\"));\n    };\n    xhr.onerror = () => reject(new Error(\"Se cortó la conexión al subir\"));\n    xhr.send(file);\n  });\n}\n\n// ---------------------------------------------------------------- router\nconst routes = [];\nconst route = (pattern, view, opts = {}) => routes.push({ pattern, view, ...opts });\n\nfunction navigate(path, replace = false) {\n  if (replace) history.replaceState({}, \"\", path);\n  else history.pushState({}, \"\", path);\n  render();\n}\n\ndocument.addEventListener(\"click\", (e) => {\n  const a = e.target.closest(\"a[data-link]\");\n  if (a && !e.metaKey && !e.ctrlKey) {\n    e.preventDefault();\n    navigate(a.getAttribute(\"href\"));\n  }\n});\nwindow.addEventListener(\"popstate\", render);\n\nasync function render() {\n  const path = location.pathname.replace(/\\/+$/, \"\") || \"/\";\n  for (const r of routes) {\n    const m = path.match(r.pattern);\n    if (!m) continue;\n    if (r.public) return r.view(...m.slice(1));\n    if (!state.me) {\n      const ok = await loadMe();\n      if (!ok) return navigate(\"/entrar\", true);\n    }\n    if (r.admin && state.me.role !== \"admin\") return navigate(\"/\", true);\n    shell(r.nav);\n    const main = document.getElementById(\"main\");\n    main.innerHTML = `<div class=\"loading\">Cargando…</div>`;\n    try {\n      await r.view(main, ...m.slice(1));\n    } catch (e) {\n      main.innerHTML = `<div class=\"empty\"><strong>No pudimos cargar esta sección</strong>${esc(e.message)}</div>`;\n    }\n    window.scrollTo(0, 0);\n    return;\n  }\n  navigate(\"/\", true);\n}\n\nasync function loadMe() {\n  try {\n    const d = await api(\"/api/me\", { allow401: true, client: false });\n    state.me = d.user;\n    state.clients = d.clients;\n    state.booking = d.booking;\n    state.instagramReady = d.instagramReady;\n    let saved = null;\n    try {\n      saved = localStorage.getItem(\"ss_client\");\n    } catch {}\n    state.clientId =\n      d.user.role === \"admin\"\n        ? d.clients.find((c) => c.id === saved)?.id || d.clients[0]?.id || null\n        : d.user.client_id;\n    return true;\n  } catch {\n    return false;\n  }\n}\n\n// ---------------------------------------------------------------- estructura\nfunction shell(active) {\n  const isAdmin = state.me.role === \"admin\";\n  const client = state.clients.find((c) => c.id === state.clientId);\n  const link = (href, name, ic) =>\n    `<a class=\"side__link ${active === href ? \"is-active\" : \"\"}\" href=\"${href}\" data-link>${icon(ic)}<span>${name}</span></a>`;\n  if (document.getElementById(\"main\") && $app.dataset.shell === `${state.clientId}`) {\n    document.querySelectorAll(\".side__link\").forEach((a) => a.classList.toggle(\"is-active\", a.getAttribute(\"href\") === active));\n    document.querySelector(\".side\")?.classList.remove(\"is-open\");\n    return;\n  }\n  $app.dataset.shell = `${state.clientId}`;\n  $app.innerHTML = `\n  <div class=\"shell\">\n    <aside class=\"side\">\n      <a class=\"side__brand\" href=\"/\" data-link><img src=\"/assets/brand/Logo.svg\" alt=\"Seekers\" width=\"120\" height=\"25\"><span class=\"side__tag\">Studio</span></a>\n      <button class=\"side__toggle\" type=\"button\" aria-label=\"Abrir menú\" data-toggle-menu>${icon(\"menu\")}</button>\n      <nav class=\"side__nav\" aria-label=\"Principal\">\n        ${isAdmin ? `<p class=\"side__label\">Seekers</p>${link(\"/crm\", \"CRM\", \"crm\")}${link(\"/admin\", \"Gestión\", \"cog\")}` : \"\"}\n        <p class=\"side__label\">${isAdmin ? esc(client ? client.name : \"Sin clientes\") : \"Tu marca\"}</p>\n        ${client ? link(\"/\", \"Inicio\", \"home\") + link(\"/propuestas\", \"Propuestas\", \"proposal\") + link(\"/rodajes\", \"Rodajes\", \"calendar\") + link(\"/entregables\", \"Entregables\", \"box\") + link(\"/metricas\", \"Métricas\", \"chart\") + link(\"/solicitudes\", \"Solicitudes\", \"spark\") + link(\"/marca\", \"Cerebro de marca\", \"brand\") : \"\"}\n        <div class=\"side__foot\">\n          ${state.booking ? `<a class=\"btn btn--lime btn--sm\" href=\"${esc(state.booking)}\" target=\"_blank\" rel=\"noopener\">Agenda una llamada</a>` : \"\"}\n          <div class=\"side__who\">${esc(state.me.name || state.me.email)}<small>${esc(state.me.email)}</small></div>\n          <button class=\"btn btn--ghost btn--sm\" type=\"button\" data-logout>Cerrar sesión</button>\n        </div>\n      </nav>\n    </aside>\n    <main class=\"main\"><div class=\"main__inner\" id=\"main\"></div></main>\n  </div>`;\n  $app.querySelector(\"[data-toggle-menu]\").onclick = () => $app.querySelector(\".side\").classList.toggle(\"is-open\");\n  $app.querySelector(\"[data-logout]\").onclick = async () => {\n    await api(\"/api/auth/logout\", { method: \"POST\" }).catch(() => {});\n    state.me = null;\n    navigate(\"/entrar\");\n  };\n}\n\nfunction topbar({ eyebrow, title, lead, actions = \"\" }) {\n  const isAdmin = state.me?.role === \"admin\";\n  const switcher =\n    isAdmin && state.clients.length && !location.pathname.startsWith(\"/crm\") && !location.pathname.startsWith(\"/admin\")\n      ? `<label class=\"client-switch\"><span class=\"muted\">Cliente</span><select data-client-switch>${state.clients\n          .map((c) => `<option value=\"${c.id}\" ${c.id === state.clientId ? \"selected\" : \"\"}>${esc(c.name)}</option>`)\n          .join(\"\")}</select></label>`\n      : \"\";\n  return `<header class=\"topbar\">\n    <div><p class=\"eyebrow\">${esc(eyebrow || \"\")}</p><h1 class=\"page-title\">${esc(title)}</h1>${lead ? `<p class=\"page-lead\">${esc(lead)}</p>` : \"\"}</div>\n    <div class=\"row\">${switcher}${actions}</div>\n  </header>`;\n}\n\ndocument.addEventListener(\"change\", (e) => {\n  if (e.target.matches(\"[data-client-switch]\")) {\n    state.clientId = e.target.value;\n    try {\n      localStorage.setItem(\"ss_client\", state.clientId);\n    } catch {}\n    $app.dataset.shell = \"\";\n    render();\n  }\n});\n\nfunction needClient(main) {\n  if (state.clientId) return false;\n  main.innerHTML =\n    topbar({ eyebrow: \"Seekers Studio\", title: \"Aún no hay clientes\" }) +\n    `<div class=\"empty\"><strong>Crea tu primer cliente</strong>Ve a <a href=\"/admin\" data-link>Gestión</a> o convierte un prospecto desde el <a href=\"/crm\" data-link>CRM</a>.</div>`;\n  return true;\n}\n\nfunction drawer(title, html) {\n  const d = document.createElement(\"dialog\");\n  d.className = \"drawer\";\n  d.innerHTML = `<div class=\"drawer__head\"><h2 class=\"card__title\">${esc(title)}</h2><button class=\"icon-btn\" type=\"button\" aria-label=\"Cerrar\" data-close>${icon(\"close\", 18)}</button></div><div class=\"drawer__body\">${html}</div>`;\n  document.body.appendChild(d);\n  d.querySelector(\"[data-close]\").onclick = () => d.close();\n  d.addEventListener(\"click\", (e) => e.target === d && d.close());\n  d.addEventListener(\"close\", () => d.remove());\n  d.showModal();\n  return d;\n}\n\n// ---------------------------------------------------------------- acceso\nroute(/^\\/entrar$/, () => {\n  $app.dataset.shell = \"\";\n  $app.innerHTML = `\n  <div class=\"auth\">\n    <section class=\"auth__panel\">\n      <img class=\"auth__logo\" src=\"/assets/brand/Logo.svg\" alt=\"Seekers\" width=\"150\" height=\"31\">\n      <div>\n        <h1 class=\"auth__title\">Tu marca, en un solo lugar</h1>\n        <p class=\"auth__lead\">Propuestas, rodajes, entregables y métricas de tu restaurante u hotel. Entra con tu correo, sin contraseñas.</p>\n      </div>\n      <form class=\"stack\" id=\"login-email\" novalidate>\n        <div class=\"field\"><label for=\"email\">Correo</label><input id=\"email\" name=\"email\" type=\"email\" autocomplete=\"email\" required placeholder=\"tu@restaurante.com\"></div>\n        <p class=\"form-error\" data-error hidden></p>\n        <button class=\"btn btn--lime\" type=\"submit\">Recibir código</button>\n      </form>\n      <form class=\"stack\" id=\"login-code\" hidden novalidate>\n        <p class=\"hint\" data-sent></p>\n        <div class=\"field\"><label for=\"code\">Código de 6 dígitos</label><input id=\"code\" class=\"code-input\" name=\"code\" inputmode=\"numeric\" autocomplete=\"one-time-code\" maxlength=\"6\" required></div>\n        <p class=\"form-error\" data-error hidden></p>\n        <button class=\"btn btn--lime\" type=\"submit\">Entrar</button>\n        <button class=\"link\" type=\"button\" style=\"color:var(--cream)\" data-back>Usar otro correo</button>\n      </form>\n    </section>\n    <aside class=\"auth__art\" aria-hidden=\"true\">\n      <div class=\"auth__art-inner\">\n        <div class=\"auth__tile auth__tile--lime\"><span>Propuestas</span><strong>En video, listas para aprobar</strong></div>\n        <div class=\"auth__tile\"><span>Rodajes</span><strong>Qué preparar y cuándo</strong></div>\n        <div class=\"auth__tile\"><span>Entregables</span><strong>Revisa, aprueba y descarga</strong></div>\n        <div class=\"auth__tile\"><span>Métricas</span><strong>Instagram, en vivo</strong></div>\n      </div>\n    </aside>\n  </div>`;\n  const f1 = document.getElementById(\"login-email\");\n  const f2 = document.getElementById(\"login-code\");\n  let email = \"\";\n  const showErr = (f, m) => {\n    const e = f.querySelector(\"[data-error]\");\n    e.textContent = m;\n    e.hidden = !m;\n  };\n  f1.onsubmit = async (e) => {\n    e.preventDefault();\n    email = f1.email.value.trim();\n    if (!/^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/.test(email)) return showErr(f1, \"Escribe un correo válido\");\n    const btn = f1.querySelector(\"button\");\n    btn.disabled = true;\n    try {\n      let preview = new URLSearchParams(location.search).get(\"vista\");\n      try {\n        if (preview) sessionStorage.setItem(\"ss_preview\", preview);\n        else preview = sessionStorage.getItem(\"ss_preview\");\n      } catch {}\n      const r = await api(\"/api/auth/request\", { method: \"POST\", body: { email, preview: preview || undefined }, client: false });\n      showErr(f1, \"\");\n      f1.hidden = true;\n      f2.hidden = false;\n      f2.querySelector(\"[data-sent]\").textContent = `Si ${email} tiene acceso, te llegó un código. Revisa también spam.`;\n      if (r.devCode) f2.code.value = r.devCode;\n      f2.code.focus();\n    } catch (err) {\n      showErr(f1, err.message);\n    } finally {\n      btn.disabled = false;\n    }\n  };\n  f2.onsubmit = async (e) => {\n    e.preventDefault();\n    const btn = f2.querySelector(\"button[type=submit]\");\n    btn.disabled = true;\n    try {\n      await api(\"/api/auth/verify\", { method: \"POST\", body: { email, code: f2.code.value }, client: false });\n      await loadMe();\n      navigate(state.me.role === \"admin\" ? \"/crm\" : \"/\", true);\n    } catch (err) {\n      showErr(f2, err.message);\n    } finally {\n      btn.disabled = false;\n    }\n  };\n  f2.querySelector(\"[data-back]\").onclick = () => {\n    f2.hidden = true;\n    f1.hidden = false;\n  };\n}, { public: true });\n\n// ---------------------------------------------------------------- inicio\nroute(/^\\/$/, async (main) => {\n  if (needClient(main)) return;\n  const d = await api(\"/api/overview\");\n  const client = state.clients.find((c) => c.id === state.clientId);\n  const next = d.nextShoots[0];\n  const m = d.metrics;\n  const last30 = m.slice(-30);\n  const sum = (k) => last30.reduce((a, r) => a + (r[k] || 0), 0);\n  const followers = [...m].reverse().find((r) => r.followers != null)?.followers;\n  const pending = d.proposals.filter((p) => [\"sent\", \"viewed\"].includes(p.status));\n  const hour = new Date().getHours();\n  const hello = hour < 12 ? \"Buenos días\" : hour < 19 ? \"Buenas tardes\" : \"Buenas noches\";\n  main.innerHTML =\n    topbar({\n      eyebrow: client?.name || \"\",\n      title: `${hello}${state.me.role === \"admin\" ? \"\" : state.me.name ? \", \" + state.me.name.split(\" \")[0] : \"\"}`,\n      lead: \"Esto es lo que está pasando con tu marca.\",\n      actions: `<a class=\"btn btn--lime\" href=\"/solicitudes\" data-link>Nueva solicitud</a>`,\n    }) +\n    `<div class=\"grid grid--4\">\n      <div class=\"card card--ink\"><p class=\"kpi__label\">Seguidores</p><p class=\"kpi__value\">${fmtNum(followers)}</p></div>\n      <div class=\"card\"><p class=\"kpi__label\">Alcance · 30 días</p><p class=\"kpi__value\">${last30.length ? fmtNum(sum(\"reach\")) : \"—\"}</p></div>\n      <div class=\"card\"><p class=\"kpi__label\">Interacciones · 30 días</p><p class=\"kpi__value\">${last30.length ? fmtNum(sum(\"interactions\")) : \"—\"}</p></div>\n      <a class=\"card card--lime\" href=\"/entregables\" data-link style=\"text-decoration:none\"><p class=\"kpi__label\" style=\"color:var(--ink)\">Por revisar</p><p class=\"kpi__value\">${d.pendingReview}</p></a>\n    </div>\n    <div class=\"grid grid--2 section\">\n      <section class=\"card\">\n        <div class=\"card__head\"><h2 class=\"card__title\">Próximo rodaje</h2><a class=\"card__link\" href=\"/rodajes\" data-link>Ver cronograma</a></div>\n        ${\n          next\n            ? `<div class=\"shoot\">${datebox(next.date)}<div><p class=\"list__title\">${esc(next.title)}</p><div class=\"shoot__meta\">${next.start_time ? `<span>${icon(\"clock\", 16)} ${esc(next.start_time)}${next.end_time ? \"–\" + esc(next.end_time) : \"\"}</span>` : \"\"}${next.location ? `<span>${icon(\"pin\", 16)} ${esc(next.location)}</span>` : \"\"}</div><p style=\"margin-top:.6rem\">${pill(\"shoot\", next.status)}</p></div></div>`\n            : `<div class=\"empty\"><strong>Sin rodajes programados</strong>Cuando agendemos el próximo, aparece aquí.</div>`\n        }\n      </section>\n      <section class=\"card\">\n        <div class=\"card__head\"><h2 class=\"card__title\">Propuestas</h2><a class=\"card__link\" href=\"/propuestas\" data-link>Ver todas</a></div>\n        ${\n          d.proposals.length\n            ? `<ul class=\"list\">${d.proposals\n                .map((p) => `<li class=\"list__item\"><div class=\"list__main\"><a class=\"list__title\" href=\"/propuestas/${p.id}\" data-link>${esc(p.title)}</a><p class=\"small muted\">${fmtDate(p.created_at)}</p></div>${pill(\"proposal\", p.status)}</li>`)\n                .join(\"\")}</ul>`\n            : `<div class=\"empty\"><strong>Sin propuestas todavía</strong></div>`\n        }\n        ${pending.length ? `<p class=\"notice\" style=\"margin-top:1rem\">Tienes ${pending.length} propuesta${pending.length > 1 ? \"s\" : \"\"} esperando tu respuesta.</p>` : \"\"}\n      </section>\n    </div>\n    <section class=\"section\">\n      <div class=\"row row--between\" style=\"margin-bottom:1rem\"><h2 class=\"section__title\" style=\"margin:0\">Últimos entregables</h2><a class=\"card__link\" href=\"/entregables\" data-link>Ver todos</a></div>\n      ${d.deliverables.length ? `<div class=\"assets\">${d.deliverables.map(assetCard).join(\"\")}</div>` : `<div class=\"empty\"><strong>Aún no hay entregables</strong>Aquí verás las fotos y videos para revisar y descargar.</div>`}\n    </section>\n    ${\n      m.length > 1\n        ? `<section class=\"card section\"><div class=\"card__head\"><h2 class=\"card__title\">Alcance diario</h2><a class=\"card__link\" href=\"/metricas\" data-link>Ver métricas</a></div>${lineChart(m.slice(-30), [{ key: \"reach\", color: \"#211828\", label: \"Alcance\" }])}</section>`\n        : \"\"\n    }`;\n  bindAssets(main, d.deliverables);\n}, { nav: \"/\" });\n\nfunction datebox(date) {\n  const d = new Date(date + \"T12:00:00\");\n  return `<div class=\"datebox\"><b>${d.getDate()}</b><span>${d.toLocaleDateString(\"es-CO\", { month: \"short\" }).replace(\".\", \"\")}</span></div>`;\n}\n\n// ---------------------------------------------------------------- propuestas\nroute(/^\\/propuestas$/, async (main) => {\n  if (needClient(main)) return;\n  const { items } = await api(\"/api/proposals\");\n  main.innerHTML =\n    topbar({ eyebrow: \"Propuestas\", title: \"Ideas para tu marca\", lead: \"Cada propuesta trae su video, el alcance y la inversión. Apruébala o pídenos ajustes aquí mismo.\" }) +\n    (items.length\n      ? `<div class=\"grid grid--2\">${items\n          .map(\n            (p) => `<a class=\"card\" href=\"/propuestas/${p.id}\" data-link style=\"text-decoration:none\">\n              <div class=\"row row--between\">${pill(\"proposal\", p.status)}${p.video_url || p.has_video ? `<span class=\"pill pill--lime\">Video</span>` : \"\"}</div>\n              <h2 class=\"card__title\" style=\"margin-top:1rem\">${esc(p.title)}</h2>\n              ${p.summary ? `<p class=\"muted small\" style=\"margin-top:.4rem\">${esc(p.summary)}</p>` : \"\"}\n              <p class=\"small\" style=\"margin-top:1rem\"><strong>${esc(p.investment || \"\")}</strong> <span class=\"muted\">· ${fmtDate(p.created_at)}</span></p>\n            </a>`,\n          )\n          .join(\"\")}</div>`\n      : `<div class=\"empty\"><strong>Aún no hay propuestas</strong>Cuando tengamos una idea para ti, llega aquí.</div>`);\n}, { nav: \"/propuestas\" });\n\nroute(/^\\/propuestas\\/(\\w+)$/, async (main, id) => {\n  if (needClient(main)) return;\n  const { items } = await api(\"/api/proposals\");\n  const p = items.find((x) => x.id === id);\n  if (!p) throw new Error(\"Propuesta no encontrada\");\n  const full = await api(`/api/public/proposals/${p.share_token}`, { client: false }).catch(() => ({ proposal: p }));\n  const pr = full.proposal;\n  const videoHtml = pr.has_video ? `<video src=\"/files/proposal/${p.id}\" controls playsinline preload=\"metadata\"></video>` : videoEmbed(pr.video_url);\n  const canRespond = [\"sent\", \"viewed\", \"changes\"].includes(p.status);\n  main.innerHTML =\n    topbar({\n      eyebrow: \"Propuesta\",\n      title: pr.title,\n      lead: pr.summary,\n      actions: `<a class=\"btn btn--ghost\" href=\"/propuestas\" data-link>Volver</a>${state.me.role === \"admin\" ? `<a class=\"btn btn--ghost\" href=\"/p/${p.share_token}\" target=\"_blank\" rel=\"noopener\">Enlace público</a>` : \"\"}`,\n    }) +\n    `${videoHtml ? `<div class=\"video\">${videoHtml}</div>` : \"\"}\n    <div class=\"grid grid--2 section\" style=\"align-items:start\">\n      <article class=\"prose\">${md(pr.body) || '<p class=\"muted\">Sin detalle escrito.</p>'}</article>\n      <aside class=\"stack\">\n        <div class=\"card card--ink\"><p class=\"kpi__label\">Inversión</p><p class=\"price\">${esc(pr.investment || \"Por definir\")}</p><p style=\"margin-top:.75rem\">${pill(\"proposal\", p.status)}</p></div>\n        ${canRespond ? respondForm() : \"\"}\n        <div class=\"card\"><h3 class=\"card__title\" style=\"margin-bottom:.75rem\">Conversación</h3><div data-comments class=\"comments\"></div>${commentForm()}</div>\n      </aside>\n    </div>`;\n  bindRespond(main, (decision, note) => api(`/api/proposals/${id}/respond`, { method: \"POST\", body: { decision, note } }));\n  bindComments(main, \"proposal\", id);\n}, { nav: \"/propuestas\" });\n\nfunction respondForm() {\n  return `<form class=\"card stack\" data-respond>\n    <h3 class=\"card__title\">¿Qué te parece?</h3>\n    <div class=\"field\"><label for=\"rnote\">Comentario (opcional para aprobar)</label><textarea id=\"rnote\" name=\"note\" placeholder=\"Cuéntanos qué te gustó o qué ajustarías\"></textarea></div>\n    <div class=\"row\"><button class=\"btn btn--lime\" type=\"submit\" value=\"approved\">Aprobar propuesta</button><button class=\"btn btn--ghost\" type=\"submit\" value=\"changes\">Pedir ajustes</button></div>\n  </form>`;\n}\n\nfunction bindRespond(root, send) {\n  const f = root.querySelector(\"[data-respond]\");\n  if (!f) return;\n  f.onsubmit = async (e) => {\n    e.preventDefault();\n    const decision = e.submitter?.value || \"approved\";\n    const note = f.note.value.trim();\n    if (decision === \"changes\" && !note) return toast(\"Cuéntanos qué ajustar\", true);\n    try {\n      await send(decision, note);\n      toast(decision === \"approved\" ? \"¡Propuesta aprobada! Te contactamos pronto.\" : \"Recibimos tus ajustes.\");\n      render();\n    } catch (err) {\n      toast(err.message, true);\n    }\n  };\n}\n\nconst commentForm = () =>\n  `<form class=\"row\" data-comment-form style=\"margin-top:.75rem;flex-wrap:nowrap\"><label class=\"sr-only\" for=\"ctext\">Comentario</label><input class=\"input\" id=\"ctext\" name=\"text\" placeholder=\"Escribe un comentario\" autocomplete=\"off\"><button class=\"btn btn--sm\" type=\"submit\">Enviar</button></form>`;\n\nasync function bindComments(root, entity, id) {\n  const box = root.querySelector(\"[data-comments]\");\n  const load = async () => {\n    const { items } = await api(`/api/comments?entity=${entity}&id=${id}`);\n    box.innerHTML = items.length\n      ? items\n          .map((c) => {\n            const team = !c.user_id || state.clients.length !== 1 ? false : false;\n            return `<div class=\"comment ${c.author && /seekers/i.test(c.author) ? \"comment--team\" : \"\"}\"><p class=\"comment__meta\">${esc(c.author || \"\")} · ${ago(c.created_at)}</p><p>${esc(c.body)}</p></div>`;\n          })\n          .join(\"\")\n      : `<p class=\"muted small\">Aún no hay comentarios.</p>`;\n    box.scrollTop = box.scrollHeight;\n  };\n  await load();\n  const f = root.querySelector(\"[data-comment-form]\");\n  f.onsubmit = async (e) => {\n    e.preventDefault();\n    const text = f.text.value.trim();\n    if (!text) return;\n    try {\n      await api(`/api/comments?entity=${entity}&id=${id}`, { method: \"POST\", body: { text } });\n      f.text.value = \"\";\n      load();\n    } catch (err) {\n      toast(err.message, true);\n    }\n  };\n}\n\n// Página pública de propuesta (prospectos)\nroute(/^\\/p\\/([\\w-]+)$/, async (tokenValue) => {\n  $app.dataset.shell = \"\";\n  $app.innerHTML = `<div class=\"pub\"><div class=\"pub__wrap\"><p class=\"loading\">Cargando propuesta…</p></div></div>`;\n  let d;\n  try {\n    d = await api(`/api/public/proposals/${tokenValue}`, { client: false, allow401: true });\n  } catch (e) {\n    $app.innerHTML = `<div class=\"pub\"><div class=\"pub__wrap\"><h1 class=\"pub__title\">Propuesta no disponible</h1><p class=\"pub__lead\">${esc(e.message)}</p></div></div>`;\n    return;\n  }\n  const p = d.proposal;\n  const videoHtml = p.has_video ? `<video src=\"/api/public/video/${p.share_token}\" controls playsinline preload=\"metadata\"></video>` : videoEmbed(p.video_url);\n  const done = [\"approved\"].includes(p.status);\n  $app.innerHTML = `<div class=\"pub\"><div class=\"pub__wrap\">\n    <header class=\"pub__head\"><img src=\"/assets/brand/Logo.svg\" alt=\"Seekers\" width=\"140\" height=\"29\">${d.booking ? `<a class=\"btn btn--lime btn--sm\" href=\"${esc(d.booking)}\" target=\"_blank\" rel=\"noopener\">Agenda una llamada</a>` : \"\"}</header>\n    <p class=\"eyebrow\">Propuesta para ${esc(p.prospect_name || \"ti\")}</p>\n    <h1 class=\"pub__title\">${esc(p.title)}</h1>\n    ${p.summary ? `<p class=\"pub__lead\">${esc(p.summary)}</p>` : \"\"}\n    ${videoHtml ? `<div class=\"video section\">${videoHtml}</div>` : \"\"}\n    <div class=\"grid grid--2 section\" style=\"align-items:start\">\n      <article class=\"prose\">${md(p.body)}</article>\n      <aside class=\"stack\">\n        <div class=\"card\"><p class=\"eyebrow\">Inversión</p><p class=\"price\">${esc(p.investment || \"Por definir\")}</p></div>\n        ${\n          done\n            ? `<div class=\"card\"><h3 class=\"card__title\">¡Propuesta aprobada!</h3><p class=\"muted\" style=\"margin-top:.5rem\">Gracias. Te escribimos para arrancar.</p></div>`\n            : `<form class=\"card stack\" data-respond>\n                <h3 class=\"card__title\">¿Arrancamos?</h3>\n                <div class=\"field\"><label for=\"pname\">Tu nombre</label><input id=\"pname\" name=\"name\" autocomplete=\"name\"></div>\n                <div class=\"field\"><label for=\"rnote\">Comentario</label><textarea id=\"rnote\" name=\"note\" placeholder=\"¿Algo que quieras ajustar?\"></textarea></div>\n                <div class=\"row\"><button class=\"btn btn--lime\" type=\"submit\" value=\"approved\">Aprobar propuesta</button><button class=\"btn btn--ghost\" type=\"submit\" value=\"changes\">Pedir ajustes</button></div>\n              </form>`\n        }\n      </aside>\n    </div>\n  </div></div>`;\n  const f = $app.querySelector(\"[data-respond]\");\n  if (f)\n    f.onsubmit = async (e) => {\n      e.preventDefault();\n      const decision = e.submitter?.value || \"approved\";\n      const note = f.note.value.trim();\n      if (decision === \"changes\" && !note) return toast(\"Cuéntanos qué ajustar\", true);\n      try {\n        await api(`/api/public/proposals/${tokenValue}/respond`, { method: \"POST\", body: { decision, note, name: f.name.value.trim() }, client: false });\n        toast(decision === \"approved\" ? \"¡Gracias! Te contactamos para arrancar.\" : \"Recibimos tus comentarios.\");\n        render();\n      } catch (err) {\n        toast(err.message, true);\n      }\n    };\n}, { public: true });\n\n// ---------------------------------------------------------------- rodajes\nroute(/^\\/rodajes$/, async (main) => {\n  if (needClient(main)) return;\n  const { items } = await api(\"/api/shoots\");\n  const today = new Date().toISOString().slice(0, 10);\n  const upcoming = items.filter((s) => s.date >= today && s.status !== \"cancelled\");\n  const past = items.filter((s) => s.date < today || s.status === \"cancelled\").reverse();\n  const card = (s) => `<article class=\"card shoot\" data-shoot=\"${s.id}\">\n      ${datebox(s.date)}\n      <div>\n        <div class=\"row row--between\"><h2 class=\"card__title\">${esc(s.title)}</h2>${pill(\"shoot\", s.status)}</div>\n        <div class=\"shoot__meta\">\n          <span>${fmtDate(s.date, { weekday: \"long\", day: \"numeric\", month: \"long\" })}</span>\n          ${s.start_time ? `<span>${icon(\"clock\", 16)} ${esc(s.start_time)}${s.end_time ? \"–\" + esc(s.end_time) : \"\"}</span>` : \"\"}\n          ${s.location ? `<a href=\"https://www.google.com/maps/search/${encodeURIComponent(s.location)}\" target=\"_blank\" rel=\"noopener\">${icon(\"pin\", 16)} ${esc(s.location)}</a>` : \"\"}\n        </div>\n      </div>\n      <div class=\"shoot__body stack\">\n        ${s.notes ? `<p>${esc(s.notes)}</p>` : \"\"}\n        ${\n          s.checklist.length\n            ? `<div><p class=\"eyebrow\" style=\"margin-bottom:.4rem\">Qué preparar</p>${s.checklist\n                .map((c, i) => `<label class=\"check ${c.done ? \"is-done\" : \"\"}\"><input type=\"checkbox\" data-check=\"${i}\" ${c.done ? \"checked\" : \"\"}><span>${esc(c.text)}</span></label>`)\n                .join(\"\")}</div>`\n            : \"\"\n        }\n        <div class=\"row\">\n          ${s.status === \"scheduled\" && s.date >= today ? `<button class=\"btn btn--lime btn--sm\" type=\"button\" data-confirm>Confirmar rodaje</button>` : \"\"}\n          ${s.date >= today ? `<button class=\"btn btn--ghost btn--sm\" type=\"button\" data-ics>Añadir a mi calendario</button>` : \"\"}\n        </div>\n      </div>\n    </article>`;\n  main.innerHTML =\n    topbar({ eyebrow: \"Rodajes\", title: \"Cronograma de rodajes\", lead: \"Fechas, horarios, lugar y lo que necesitamos que tengas listo para cada jornada.\" }) +\n    (upcoming.length ? `<div class=\"stack\">${upcoming.map(card).join(\"\")}</div>` : `<div class=\"empty\"><strong>No hay rodajes próximos</strong>Cuando agendemos uno, lo verás aquí con todo lo que hay que preparar.</div>`) +\n    (past.length ? `<section class=\"section\"><h2 class=\"section__title\">Anteriores</h2><div class=\"stack\">${past.map(card).join(\"\")}</div></section>` : \"\");\n  main.querySelectorAll(\"[data-shoot]\").forEach((el) => {\n    const s = items.find((x) => x.id === el.dataset.shoot);\n    el.querySelector(\"[data-confirm]\")?.addEventListener(\"click\", async () => {\n      await api(`/api/shoots/${s.id}/confirm`, { method: \"POST\" });\n      toast(\"Rodaje confirmado\");\n      render();\n    });\n    el.querySelector(\"[data-ics]\")?.addEventListener(\"click\", () => downloadIcs(s));\n    el.querySelectorAll(\"[data-check]\").forEach((cb) =>\n      cb.addEventListener(\"change\", async () => {\n        cb.closest(\".check\").classList.toggle(\"is-done\", cb.checked);\n        await api(`/api/shoots/${s.id}/checklist`, { method: \"POST\", body: { index: Number(cb.dataset.check), done: cb.checked } }).catch((e) => toast(e.message, true));\n      }),\n    );\n  });\n}, { nav: \"/rodajes\" });\n\nfunction downloadIcs(s) {\n  const d = s.date.replace(/-/g, \"\");\n  const t = (x) => (x ? x.replace(\":\", \"\") + \"00\" : null);\n  const start = s.start_time ? `DTSTART;TZID=America/Bogota:${d}T${t(s.start_time)}` : `DTSTART;VALUE=DATE:${d}`;\n  const end = s.end_time ? `DTEND;TZID=America/Bogota:${d}T${t(s.end_time)}` : \"\";\n  const ics = [\n    \"BEGIN:VCALENDAR\",\n    \"VERSION:2.0\",\n    \"PRODID:-//Seekers//Studio//ES\",\n    \"BEGIN:VEVENT\",\n    `UID:${s.id}@seekers.business`,\n    `DTSTAMP:${new Date().toISOString().replace(/[-:]/g, \"\").slice(0, 15)}Z`,\n    start,\n    end,\n    `SUMMARY:Rodaje Seekers: ${s.title}`,\n    s.location ? `LOCATION:${s.location}` : \"\",\n    `DESCRIPTION:${(s.notes || \"\").replace(/\\n/g, \"\\\\n\")}`,\n    \"END:VEVENT\",\n    \"END:VCALENDAR\",\n  ]\n    .filter(Boolean)\n    .join(\"\\r\\n\");\n  const a = document.createElement(\"a\");\n  a.href = URL.createObjectURL(new Blob([ics], { type: \"text/calendar\" }));\n  a.download = `rodaje-${s.date}.ics`;\n  a.click();\n}\n\n// ---------------------------------------------------------------- entregables\nfunction assetCard(d) {\n  const src = `/files/deliverable/${d.id}`;\n  let thumb = `<span>${icon(\"box\", 32)}</span>`;\n  if (d.kind === \"photo\" && (d.file_key || d.url)) thumb = `<img src=\"${d.file_key ? src : esc(d.url)}\" alt=\"\" loading=\"lazy\">`;\n  if (d.kind === \"video\" && d.file_key) thumb = `<video src=\"${src}#t=0.5\" muted playsinline preload=\"metadata\"></video><span class=\"asset__play\">${icon(\"play\", 18)}</span>`;\n  if (d.kind === \"video\" && !d.file_key) thumb = `<span class=\"asset__play\">${icon(\"play\", 18)}</span>`;\n  return `<button class=\"asset\" type=\"button\" data-asset=\"${d.id}\">\n    <span class=\"asset__thumb\">${thumb}${pill(\"deliverable\", d.status)}</span>\n    <span class=\"asset__info\"><span class=\"asset__title\">${esc(d.title)}</span><span class=\"small muted\" style=\"display:block\">v${d.version || 1} · ${fmtDate(d.created_at)}</span></span>\n  </button>`;\n}\n\nfunction bindAssets(root, items) {\n  root.querySelectorAll(\"[data-asset]\").forEach((b) =>\n    b.addEventListener(\"click\", () => openAsset(items.find((x) => x.id === b.dataset.asset))),\n  );\n}\n\nasync function openAsset(d) {\n  const src = `/files/deliverable/${d.id}`;\n  let media = \"\";\n  if (d.file_key && d.kind === \"photo\") media = `<img src=\"${src}\" alt=\"${esc(d.title)}\">`;\n  else if (d.file_key && d.kind === \"video\") media = `<video src=\"${src}\" controls playsinline autoplay></video>`;\n  else if (d.url && d.kind === \"photo\") media = `<img src=\"${esc(d.url)}\" alt=\"${esc(d.title)}\">`;\n  else if (d.url) media = `<div class=\"video\">${videoEmbed(d.url)}</div>`;\n  const dl = d.file_key\n    ? `<a class=\"btn btn--ghost\" href=\"${src}?dl=1\" download>${icon(\"download\", 18)} Descargar</a>`\n    : d.url\n      ? `<a class=\"btn btn--ghost\" href=\"${esc(d.url)}\" target=\"_blank\" rel=\"noopener\">${icon(\"download\", 18)} Abrir</a>`\n      : \"\";\n  const dlg = drawer(d.title, `<div class=\"review\">\n    <div class=\"review__media\">${media || `<div class=\"empty\" style=\"color:var(--cream)\">Sin vista previa</div>`}</div>\n    <div class=\"stack\">\n      <div class=\"row row--between\">${pill(\"deliverable\", d.status)}<span class=\"small muted\">Versión ${d.version || 1}</span></div>\n      <div class=\"row\">${dl}</div>\n      ${\n        d.status !== \"approved\"\n          ? `<form class=\"stack\" data-review>\n              <div class=\"field\"><label for=\"rv\">¿Qué cambiarías?</label><textarea id=\"rv\" name=\"note\" placeholder=\"Ej: más luz en el plato, cortar 2 segundos al inicio…\"></textarea></div>\n              <div class=\"row\"><button class=\"btn btn--lime\" type=\"submit\" value=\"approved\">Aprobar</button><button class=\"btn btn--ghost\" type=\"submit\" value=\"changes\">Pedir cambios</button></div>\n            </form>`\n          : \"\"\n      }\n      <div><h3 class=\"card__title\" style=\"margin-bottom:.75rem\">Comentarios</h3><div class=\"comments\" data-comments></div>${commentForm()}</div>\n    </div>\n  </div>`);\n  bindComments(dlg, \"deliverable\", d.id);\n  const f = dlg.querySelector(\"[data-review]\");\n  if (f)\n    f.onsubmit = async (e) => {\n      e.preventDefault();\n      const decision = e.submitter?.value || \"approved\";\n      try {\n        await api(`/api/deliverables/${d.id}/review`, { method: \"POST\", body: { decision, note: f.note.value.trim() } });\n        toast(decision === \"approved\" ? \"Pieza aprobada\" : \"Enviamos tus cambios al equipo\");\n        dlg.close();\n        render();\n      } catch (err) {\n        toast(err.message, true);\n      }\n    };\n}\n\nroute(/^\\/entregables$/, async (main) => {\n  if (needClient(main)) return;\n  const { items } = await api(\"/api/deliverables\");\n  const filters = [\n    [\"all\", \"Todos\"],\n    [\"in_review\", \"Por revisar\"],\n    [\"approved\", \"Aprobados\"],\n    [\"changes\", \"Con cambios\"],\n  ];\n  main.innerHTML =\n    topbar({ eyebrow: \"Entregables\", title: \"Fotos y videos\", lead: \"Revisa cada pieza, apruébala o pídenos cambios con comentarios. Lo aprobado queda listo para descargar.\" }) +\n    `<div class=\"tabs\" role=\"tablist\">${filters.map(([k, l], i) => `<button class=\"tab ${i === 0 ? \"is-active\" : \"\"}\" type=\"button\" data-filter=\"${k}\">${l}</button>`).join(\"\")}</div>\n    <div data-list></div>`;\n  const list = main.querySelector(\"[data-list]\");\n  const show = (f) => {\n    const sel = f === \"all\" ? items : items.filter((d) => d.status === f);\n    list.innerHTML = sel.length ? `<div class=\"assets\">${sel.map(assetCard).join(\"\")}</div>` : `<div class=\"empty\"><strong>Nada por aquí</strong>No hay piezas en este estado.</div>`;\n    bindAssets(list, items);\n  };\n  main.querySelectorAll(\"[data-filter]\").forEach((b) =>\n    b.addEventListener(\"click\", () => {\n      main.querySelectorAll(\"[data-filter]\").forEach((x) => x.classList.toggle(\"is-active\", x === b));\n      show(b.dataset.filter);\n    }),\n  );\n  show(\"all\");\n}, { nav: \"/entregables\" });\n\n// ---------------------------------------------------------------- métricas\nfunction lineChart(rows, series, h = 220) {\n  const w = 720;\n  const pad = { l: 44, r: 12, t: 10, b: 26 };\n  const vals = rows.flatMap((r) => series.map((s) => r[s.key] || 0));\n  const max = Math.max(1, ...vals);\n  const x = (i) => pad.l + (i * (w - pad.l - pad.r)) / Math.max(1, rows.length - 1);\n  const y = (v) => h - pad.b - ((v || 0) / max) * (h - pad.t - pad.b);\n  const grid = [0, 0.5, 1]\n    .map((f) => `<line x1=\"${pad.l}\" x2=\"${w - pad.r}\" y1=\"${y(max * f)}\" y2=\"${y(max * f)}\" stroke=\"rgba(33,24,40,.08)\"/><text x=\"${pad.l - 8}\" y=\"${y(max * f) + 4}\" text-anchor=\"end\">${fmtNum(Math.round(max * f))}</text>`)\n    .join(\"\");\n  const lines = series\n    .map((s) => {\n      const pts = rows.map((r, i) => `${x(i)},${y(r[s.key])}`).join(\" \");\n      const area = `${pad.l},${h - pad.b} ${pts} ${x(rows.length - 1)},${h - pad.b}`;\n      return `<polygon points=\"${area}\" fill=\"${s.color}\" opacity=\".06\"/><polyline points=\"${pts}\" fill=\"none\" stroke=\"${s.color}\" stroke-width=\"2.25\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>`;\n    })\n    .join(\"\");\n  const step = Math.max(1, Math.ceil(rows.length / 6));\n  const labels = rows\n    .map((r, i) => (i % step === 0 || i === rows.length - 1 ? `<text x=\"${x(i)}\" y=\"${h - 6}\" text-anchor=\"middle\">${fmtDate(r.date, { day: \"numeric\", month: \"short\" })}</text>` : \"\"))\n    .join(\"\");\n  return `<svg class=\"chart\" viewBox=\"0 0 ${w} ${h}\" role=\"img\" aria-label=\"${esc(series.map((s) => s.label).join(\", \"))} por día\">${grid}${lines}${labels}</svg>\n  ${series.length > 1 ? `<div class=\"legend\">${series.map((s) => `<span><i style=\"background:${s.color}\"></i>${esc(s.label)}</span>`).join(\"\")}</div>` : \"\"}`;\n}\n\nroute(/^\\/metricas$/, async (main) => {\n  if (needClient(main)) return;\n  const params = new URLSearchParams(location.search);\n  const days = Number(params.get(\"dias\")) || 30;\n  const { items, instagram } = await api(`/api/metrics?days=${days * 2}`);\n  const cut = new Date(Date.now() - days * 86400000).toISOString().slice(0, 10);\n  const cur = items.filter((r) => r.date >= cut);\n  const prev = items.filter((r) => r.date < cut);\n  const sum = (rows, k) => rows.reduce((a, r) => a + (r[k] || 0), 0);\n  const delta = (k) => {\n    const a = sum(cur, k);\n    const b = sum(prev, k);\n    if (!b) return \"\";\n    const pct = Math.round(((a - b) / b) * 100);\n    return `<p class=\"kpi__delta ${pct >= 0 ? \"up\" : \"down\"}\">${pct >= 0 ? \"▲\" : \"▼\"} ${Math.abs(pct)}% vs. ${days} días anteriores</p>`;\n  };\n  const fol = cur.filter((r) => r.followers != null);\n  const folNow = fol.at(-1)?.followers;\n  const folDelta = fol.length > 1 ? folNow - fol[0].followers : null;\n  const igMsg = params.get(\"ig\");\n  const igBlock = instagram\n    ? `<p class=\"small muted\">Instagram conectado: <strong>@${esc(instagram.username || \"\")}</strong> · última sincronización ${instagram.last_sync ? ago(instagram.last_sync) : \"pendiente\"}</p>`\n    : state.instagramReady\n      ? `<a class=\"btn btn--lime btn--sm\" href=\"/api/instagram/connect${state.me.role === \"admin\" ? \"?client=\" + state.clientId : \"\"}\">Conectar Instagram</a>`\n      : `<span class=\"pill\">Conexión con Instagram: muy pronto</span>`;\n  main.innerHTML =\n    topbar({\n      eyebrow: \"Métricas\",\n      title: \"Cómo le va a tu marca\",\n      lead: \"Resultados de Instagram día a día. Comparamos siempre contra el periodo anterior.\",\n      actions: `<div class=\"tabs\" style=\"margin:0\">${[7, 30, 90].map((n) => `<a class=\"tab ${n === days ? \"is-active\" : \"\"}\" href=\"/metricas?dias=${n}\" data-link>${n} días</a>`).join(\"\")}</div>`,\n    }) +\n    `${igMsg ? `<p class=\"notice\" style=\"margin-bottom:1rem\">${igMsg === \"conectado\" ? \"¡Instagram quedó conectado! Ya estamos trayendo tus datos.\" : \"No se completó la conexión con Instagram. Intenta de nuevo.\"}</p>` : \"\"}\n    <div class=\"row row--between\" style=\"margin-bottom:1rem\">${igBlock}${instagram && state.me.role === \"admin\" ? `<button class=\"btn btn--ghost btn--sm\" type=\"button\" data-sync>Sincronizar ahora</button>` : \"\"}</div>\n    ${\n      !items.length\n        ? `<div class=\"empty\"><strong>Todavía no hay datos</strong>${state.instagramReady ? \"Conecta el Instagram de tu marca para ver tus resultados aquí.\" : \"Muy pronto verás aquí los resultados de tu Instagram.\"}</div>`\n        : `<div class=\"grid grid--4\">\n            <div class=\"card card--ink\"><p class=\"kpi__label\">Seguidores</p><p class=\"kpi__value\">${fmtNum(folNow)}</p>${folDelta != null ? `<p class=\"kpi__delta\" style=\"color:var(--lime)\">${folDelta >= 0 ? \"+\" : \"\"}${fmtNum(folDelta)} en ${days} días</p>` : \"\"}</div>\n            <div class=\"card\"><p class=\"kpi__label\">Alcance</p><p class=\"kpi__value\">${fmtNum(sum(cur, \"reach\"))}</p>${delta(\"reach\")}</div>\n            <div class=\"card\"><p class=\"kpi__label\">Interacciones</p><p class=\"kpi__value\">${fmtNum(sum(cur, \"interactions\"))}</p>${delta(\"interactions\")}</div>\n            <div class=\"card\"><p class=\"kpi__label\">Visitas al perfil</p><p class=\"kpi__value\">${fmtNum(sum(cur, \"profile_visits\"))}</p>${delta(\"profile_visits\")}</div>\n          </div>\n          <section class=\"card section\"><div class=\"card__head\"><h2 class=\"card__title\">Alcance y visualizaciones</h2></div>${lineChart(cur, [\n            { key: \"views\", color: \"#b9b3bf\", label: \"Visualizaciones\" },\n            { key: \"reach\", color: \"#211828\", label: \"Alcance\" },\n          ])}</section>\n          <div class=\"grid grid--2 section\">\n            <section class=\"card\"><div class=\"card__head\"><h2 class=\"card__title\">Interacciones</h2></div>${lineChart(cur, [{ key: \"interactions\", color: \"#211828\", label: \"Interacciones\" }], 180)}</section>\n            <section class=\"card\"><div class=\"card__head\"><h2 class=\"card__title\">Clics al sitio web</h2></div><p class=\"kpi__value\">${fmtNum(sum(cur, \"website_clicks\"))}</p>${delta(\"website_clicks\")}<p class=\"small muted\" style=\"margin-top:.75rem\">Personas que tocaron el enlace de tu perfil: reservas, menú o domicilios.</p></section>\n          </div>`\n    }`;\n  main.querySelector(\"[data-sync]\")?.addEventListener(\"click\", async (e) => {\n    e.target.disabled = true;\n    try {\n      const r = await api(\"/api/instagram/sync\", { method: \"POST\" });\n      toast(`Sincronizados ${r.days} días`);\n      render();\n    } catch (err) {\n      toast(err.message, true);\n      e.target.disabled = false;\n    }\n  });\n}, { nav: \"/metricas\" });\n\n// ---------------------------------------------------------------- solicitudes\nroute(/^\\/solicitudes$/, async (main) => {\n  if (needClient(main)) return;\n  const { items } = await api(\"/api/requests\");\n  main.innerHTML =\n    topbar({ eyebrow: \"Solicitudes\", title: \"Pídenos algo nuevo\", lead: \"Un lanzamiento de plato, una fecha especial, un evento o una campaña. Cuéntanos y lo convertimos en un plan.\" }) +\n    `<div class=\"grid grid--2\" style=\"align-items:start\">\n      <form class=\"card form\" data-brief>\n        <h2 class=\"card__title\">Nuevo brief</h2>\n        <div class=\"field\"><label for=\"bt\">¿Qué necesitas?</label><input id=\"bt\" name=\"title\" required placeholder=\"Ej: lanzamiento del menú de diciembre\"></div>\n        <div class=\"field\"><label for=\"bty\">Tipo</label><select id=\"bty\" name=\"type\"><option>Fotografía</option><option>Reel o video</option><option>Campaña</option><option>Cobertura de evento</option><option>Estrategia</option><option>Otro</option></select></div>\n        <div class=\"field\"><label for=\"bg\">Objetivo</label><select id=\"bg\" name=\"goal\"><option>Más reservas</option><option>Subir el ticket promedio</option><option>Atraer nuevos clientes</option><option>Que vuelvan más seguido</option><option>Lanzar algo nuevo</option><option>Otro</option></select></div>\n        <div class=\"field\"><label for=\"bd\">Para cuándo</label><input id=\"bd\" name=\"deadline\" type=\"date\"></div>\n        <div class=\"field\"><label for=\"bde\">Cuéntanos más</label><textarea id=\"bde\" name=\"description\" placeholder=\"Platos, fechas, referencias, lo que se te ocurra\"></textarea></div>\n        <button class=\"btn btn--lime\" type=\"submit\">Enviar solicitud</button>\n      </form>\n      <section class=\"card\">\n        <h2 class=\"card__title\" style=\"margin-bottom:1rem\">Tus solicitudes</h2>\n        ${\n          items.length\n            ? `<ul class=\"list\">${items\n                .map((r) => `<li class=\"list__item\"><div class=\"list__main\"><p class=\"list__title\">${esc(r.title)}</p><p class=\"small muted\">${esc(r.type || \"\")}${r.goal ? \" · \" + esc(r.goal) : \"\"} · ${fmtDate(r.created_at)}</p></div>${pill(\"request\", r.status)}</li>`)\n                .join(\"\")}</ul>`\n            : `<div class=\"empty\"><strong>Aún no hay solicitudes</strong>Tu primera idea empieza aquí.</div>`\n        }\n      </section>\n    </div>`;\n  main.querySelector(\"[data-brief]\").onsubmit = async (e) => {\n    e.preventDefault();\n    try {\n      await api(\"/api/requests\", { method: \"POST\", body: formData(e.target) });\n      toast(\"¡Recibido! Te respondemos pronto.\");\n      render();\n    } catch (err) {\n      toast(err.message, true);\n    }\n  };\n}, { nav: \"/solicitudes\" });\n\n// ---------------------------------------------------------------- cerebro de marca\nconst BRAND_FIELDS = [\n  [\"essence\", \"Esencia\", \"En una o dos frases, qué es tu marca y qué la hace distinta.\"],\n  [\"audience\", \"Para quién\", \"Quiénes son tus clientes ideales y en qué momento te eligen.\"],\n  [\"voice\", \"Tono de voz\", \"Cómo hablas: cercano, elegante, divertido… y palabras que sí y que no.\"],\n  [\"heroes\", \"Platos o productos estrella\", \"Los que más venden, los de mayor margen y los que quieres impulsar.\"],\n  [\"visual\", \"Estilo visual\", \"Colores, luz, encuadres y referencias que te representan.\"],\n  [\"avoid\", \"Qué evitar\", \"Lo que nunca debería aparecer en tu contenido.\"],\n  [\"links\", \"Enlaces útiles\", \"Menú, reservas, Drive con tu logo, referencias.\"],\n];\n\nroute(/^\\/marca$/, async (main) => {\n  if (needClient(main)) return;\n  const { data, updated_at } = await api(\"/api/brand\");\n  main.innerHTML =\n    topbar({\n      eyebrow: \"Cerebro de marca\",\n      title: \"Lo que hace única a tu marca\",\n      lead: \"Esta guía viva la usamos en cada propuesta, rodaje y pieza. Mientras más clara, mejor sale el contenido.\",\n    }) +\n    `<form class=\"card form form--2\" data-brand>\n      ${BRAND_FIELDS.map(([k, label, hint]) => `<div class=\"field ${k === \"essence\" || k === \"links\" ? \"span-2\" : \"\"}\"><label for=\"b-${k}\">${label}</label><textarea id=\"b-${k}\" name=\"${k}\" placeholder=\"${esc(hint)}\">${esc(data[k] || \"\")}</textarea></div>`).join(\"\")}\n      <div class=\"row row--between span-2\"><p class=\"small muted\">${updated_at ? \"Actualizado \" + ago(updated_at) : \"Sin guardar todavía\"}</p><button class=\"btn btn--lime\" type=\"submit\">Guardar</button></div>\n    </form>`;\n  main.querySelector(\"[data-brand]\").onsubmit = async (e) => {\n    e.preventDefault();\n    try {\n      await api(\"/api/brand\", { method: \"PUT\", body: { data: formData(e.target) } });\n      toast(\"Cerebro de marca guardado\");\n    } catch (err) {\n      toast(err.message, true);\n    }\n  };\n}, { nav: \"/marca\" });\n\n// ---------------------------------------------------------------- CRM (admin)\nconst STAGES = [\"lead\", \"contacted\", \"meeting\", \"proposal\", \"won\", \"lost\"];\n\nroute(/^\\/crm$/, async (main) => {\n  const { items } = await api(\"/api/admin/prospects\");\n  const open = items.filter((p) => ![\"won\", \"lost\"].includes(p.stage));\n  const pipeline = open.reduce((a, p) => a + (p.value || 0), 0);\n  const today = new Date().toISOString().slice(0, 10);\n  const due = open.filter((p) => p.next_action_date && p.next_action_date <= today);\n  main.innerHTML =\n    topbar({\n      eyebrow: \"CRM\",\n      title: \"Prospectos\",\n      lead: \"Todo tu pipeline comercial: de primer contacto a cliente, con propuestas y seguimiento.\",\n      actions: `<button class=\"btn btn--lime\" type=\"button\" data-new>Nuevo prospecto</button>`,\n    }) +\n    `<div class=\"grid grid--4\">\n      <div class=\"card card--ink\"><p class=\"kpi__label\">En proceso</p><p class=\"kpi__value\">${open.length}</p></div>\n      <div class=\"card\"><p class=\"kpi__label\">Valor del pipeline</p><p class=\"kpi__value\" style=\"font-size:1.6rem\">${fmtMoney(pipeline)}</p></div>\n      <div class=\"card\"><p class=\"kpi__label\">Ganados</p><p class=\"kpi__value\">${items.filter((p) => p.stage === \"won\").length}</p></div>\n      <div class=\"card ${due.length ? \"card--lime\" : \"\"}\"><p class=\"kpi__label\" ${due.length ? 'style=\"color:var(--ink)\"' : \"\"}>Seguimientos para hoy</p><p class=\"kpi__value\">${due.length}</p></div>\n    </div>\n    <div class=\"tabs section\" data-stage-tabs>${[[\"open\", \"En proceso\"], ...STAGES.map((s) => [s, STATUS.stage[s][0]]), [\"all\", \"Todos\"]]\n      .map(([k, l], i) => `<button class=\"tab ${i === 0 ? \"is-active\" : \"\"}\" type=\"button\" data-stage=\"${k}\">${l} <span class=\"muted\">${k === \"open\" ? open.length : k === \"all\" ? items.length : items.filter((p) => p.stage === k).length}</span></button>`)\n      .join(\"\")}</div>\n    <div class=\"card\"><div class=\"table-wrap\" data-table></div></div>`;\n  const table = main.querySelector(\"[data-table]\");\n  const show = (k) => {\n    const sel = k === \"all\" ? items : k === \"open\" ? open : items.filter((p) => p.stage === k);\n    table.innerHTML = sel.length\n      ? `<table class=\"table\"><thead><tr><th>Prospecto</th><th>Etapa</th><th>Valor</th><th>Próximo paso</th><th>Última actividad</th></tr></thead><tbody>${sel\n          .map(\n            (p) => `<tr><td><a class=\"list__title\" href=\"/crm/${p.id}\" data-link>${esc(p.name)}</a><div class=\"small muted\">${esc([p.contact_name, p.city].filter(Boolean).join(\" · \"))}</div></td>\n              <td>${pill(\"stage\", p.stage)}</td><td>${p.value ? fmtMoney(p.value, p.currency) : \"—\"}</td>\n              <td>${p.next_action ? esc(p.next_action) : \"—\"}${p.next_action_date ? `<div class=\"small ${p.next_action_date <= today ? \"\" : \"muted\"}\" style=\"${p.next_action_date <= today ? \"color:var(--bad);font-weight:600\" : \"\"}\">${fmtDate(p.next_action_date)}</div>` : \"\"}</td>\n              <td class=\"small muted\">${p.last_activity ? esc(p.last_activity.slice(0, 80)) + \"<br>\" + ago(p.last_activity_at) : \"—\"}</td></tr>`,\n          )\n          .join(\"\")}</tbody></table>`\n      : `<div class=\"empty\"><strong>Sin prospectos aquí</strong></div>`;\n  };\n  main.querySelectorAll(\"[data-stage]\").forEach((b) =>\n    b.addEventListener(\"click\", () => {\n      main.querySelectorAll(\"[data-stage]\").forEach((x) => x.classList.toggle(\"is-active\", x === b));\n      show(b.dataset.stage);\n    }),\n  );\n  show(\"open\");\n  main.querySelector(\"[data-new]\").onclick = () => prospectForm();\n}, { nav: \"/crm\", admin: true });\n\nfunction prospectForm(p = {}) {\n  const f = (name, label, type = \"text\", extra = \"\") =>\n    `<div class=\"field\"><label for=\"pf-${name}\">${label}</label><input id=\"pf-${name}\" name=\"${name}\" type=\"${type}\" value=\"${esc(p[name] ?? \"\")}\" ${extra}></div>`;\n  const dlg = drawer(p.id ? \"Editar prospecto\" : \"Nuevo prospecto\", `<form class=\"form form--2\" data-pf>\n    ${f(\"name\", \"Negocio\", \"text\", \"required\")}${f(\"segment\", \"Tipo (restaurante, hotel…)\")}\n    ${f(\"contact_name\", \"Contacto\")}${f(\"contact_role\", \"Cargo\")}\n    ${f(\"email\", \"Correo\", \"email\")}${f(\"phone\", \"Teléfono / WhatsApp\", \"tel\")}\n    ${f(\"instagram\", \"Instagram\")}${f(\"city\", \"Ciudad\")}\n    ${f(\"country\", \"País\")}${f(\"source\", \"Origen (Apollo, referido, Instagram…)\")}\n    <div class=\"field\"><label for=\"pf-stage\">Etapa</label><select id=\"pf-stage\" name=\"stage\">${STAGES.map((s) => `<option value=\"${s}\" ${s === (p.stage || \"lead\") ? \"selected\" : \"\"}>${STATUS.stage[s][0]}</option>`).join(\"\")}</select></div>\n    ${f(\"value\", \"Valor mensual estimado\", \"number\", 'min=\"0\" step=\"1000\"')}\n    ${f(\"next_action\", \"Próximo paso\")}${f(\"next_action_date\", \"Fecha del próximo paso\", \"date\")}\n    <div class=\"field span-2\"><label for=\"pf-notes\">Notas</label><textarea id=\"pf-notes\" name=\"notes\">${esc(p.notes || \"\")}</textarea></div>\n    <div class=\"row span-2\"><button class=\"btn btn--lime\" type=\"submit\">${p.id ? \"Guardar\" : \"Crear prospecto\"}</button></div>\n  </form>`);\n  dlg.querySelector(\"[data-pf]\").onsubmit = async (e) => {\n    e.preventDefault();\n    const b = formData(e.target);\n    if (b.value) b.value = Number(b.value);\n    try {\n      if (p.id) await api(`/api/admin/prospects/${p.id}`, { method: \"PATCH\", body: b });\n      else {\n        const r = await api(\"/api/admin/prospects\", { method: \"POST\", body: b });\n        p.id = r.id;\n      }\n      dlg.close();\n      toast(\"Prospecto guardado\");\n      navigate(`/crm/${p.id}`);\n    } catch (err) {\n      toast(err.message, true);\n    }\n  };\n}\n\nroute(/^\\/crm\\/(\\w+)$/, async (main, id) => {\n  const [{ items }, acts, props] = await Promise.all([\n    api(\"/api/admin/prospects\"),\n    api(`/api/admin/prospects/${id}/activities`),\n    api(\"/api/admin/proposals\"),\n  ]);\n  const p = items.find((x) => x.id === id);\n  if (!p) throw new Error(\"Prospecto no encontrado\");\n  const mine = props.items.filter((x) => x.prospect_id === id);\n  const actIcons = { note: \"📝\", call: \"📞\", email: \"✉️\", whatsapp: \"💬\", meeting: \"🤝\", proposal: \"📄\", stage: \"➜\" };\n  main.innerHTML =\n    topbar({\n      eyebrow: \"CRM · \" + STATUS.stage[p.stage][0],\n      title: p.name,\n      lead: [p.segment, p.city, p.country].filter(Boolean).join(\" · \"),\n      actions: `<a class=\"btn btn--ghost\" href=\"/crm\" data-link>Volver</a><button class=\"btn btn--ghost\" type=\"button\" data-edit>Editar</button>${p.client_id ? \"\" : `<button class=\"btn btn--lime\" type=\"button\" data-convert>Convertir en cliente</button>`}`,\n    }) +\n    `<div class=\"tabs\">${STAGES.map((s) => `<button class=\"tab ${s === p.stage ? \"is-active\" : \"\"}\" type=\"button\" data-move=\"${s}\">${STATUS.stage[s][0]}</button>`).join(\"\")}</div>\n    <div class=\"grid grid--2\" style=\"align-items:start\">\n      <div class=\"stack\">\n        <section class=\"card\">\n          <h2 class=\"card__title\" style=\"margin-bottom:1rem\">Contacto</h2>\n          <ul class=\"list\">\n            ${[\n              [\"Persona\", [p.contact_name, p.contact_role].filter(Boolean).join(\" · \")],\n              [\"Correo\", p.email ? `<a href=\"mailto:${esc(p.email)}\">${esc(p.email)}</a>` : \"\"],\n              [\"Teléfono\", p.phone ? `<a href=\"https://wa.me/${esc(p.phone.replace(/\\D/g, \"\"))}\" target=\"_blank\" rel=\"noopener\">${esc(p.phone)}</a>` : \"\"],\n              [\"Instagram\", p.instagram ? `<a href=\"https://instagram.com/${esc(p.instagram.replace(/^@/, \"\"))}\" target=\"_blank\" rel=\"noopener\">${esc(p.instagram)}</a>` : \"\"],\n              [\"Origen\", esc(p.source || \"\")],\n              [\"Valor estimado\", p.value ? fmtMoney(p.value, p.currency) + \" / mes\" : \"\"],\n              [\"Próximo paso\", p.next_action ? `${esc(p.next_action)}${p.next_action_date ? \" · \" + fmtDate(p.next_action_date) : \"\"}` : \"\"],\n            ]\n              .filter(([, v]) => v)\n              .map(([k, v]) => `<li class=\"list__item\"><span class=\"muted small\">${k}</span><span style=\"text-align:right\">${k === \"Persona\" || k === \"Próximo paso\" ? esc(v).replace(/&amp;middot;/g, \"·\") : v}</span></li>`)\n              .join(\"\")}\n          </ul>\n          ${p.notes ? `<div class=\"notice\" style=\"margin-top:1rem\">${md(p.notes)}</div>` : \"\"}\n          ${p.client_id ? `<p class=\"notice\" style=\"margin-top:1rem\">Ya es cliente. <a href=\"/\" data-link data-goclient=\"${p.client_id}\">Ver su espacio</a></p>` : \"\"}\n        </section>\n        <section class=\"card\">\n          <div class=\"card__head\"><h2 class=\"card__title\">Propuestas</h2><button class=\"btn btn--sm\" type=\"button\" data-newprop>Nueva propuesta</button></div>\n          ${\n            mine.length\n              ? `<ul class=\"list\">${mine\n                  .map((x) => `<li class=\"list__item\"><div class=\"list__main\"><p class=\"list__title\">${esc(x.title)}</p><p class=\"small muted\">${x.views} vista${x.views === 1 ? \"\" : \"s\"} · ${fmtDate(x.created_at)}</p></div><div class=\"row\">${pill(\"proposal\", x.status)}<button class=\"btn btn--ghost btn--sm\" type=\"button\" data-copy=\"${x.share_token}\">Copiar enlace</button></div></li>`)\n                  .join(\"\")}</ul>`\n              : `<div class=\"empty\"><strong>Sin propuestas</strong>Crea una con video y compártela por WhatsApp o correo.</div>`\n          }\n        </section>\n      </div>\n      <section class=\"card\">\n        <h2 class=\"card__title\" style=\"margin-bottom:1rem\">Actividad</h2>\n        <form class=\"stack\" data-act>\n          <div class=\"row\" style=\"flex-wrap:nowrap\"><label class=\"sr-only\" for=\"at\">Tipo</label><select class=\"input\" id=\"at\" name=\"type\" style=\"max-width:9rem\"><option value=\"note\">Nota</option><option value=\"call\">Llamada</option><option value=\"whatsapp\">WhatsApp</option><option value=\"email\">Correo</option><option value=\"meeting\">Reunión</option></select>\n          <label class=\"sr-only\" for=\"ab\">Detalle</label><input class=\"input\" id=\"ab\" name=\"body\" placeholder=\"Qué pasó, qué sigue…\" autocomplete=\"off\"><button class=\"btn btn--sm\" type=\"submit\">Añadir</button></div>\n        </form>\n        <ul class=\"list\" style=\"margin-top:1rem\">${\n          acts.items.length\n            ? acts.items.map((a) => `<li class=\"list__item\" style=\"justify-content:flex-start;align-items:flex-start\"><span aria-hidden=\"true\">${actIcons[a.type] || \"•\"}</span><div class=\"list__main\"><p>${esc(a.body)}</p><p class=\"small muted\">${esc(a.author || \"\")} · ${ago(a.created_at)}</p></div></li>`).join(\"\")\n            : `<li class=\"muted small\">Sin actividad registrada.</li>`\n        }</ul>\n      </section>\n    </div>`;\n  main.querySelector(\"[data-edit]\").onclick = () => prospectForm(p);\n  main.querySelectorAll(\"[data-move]\").forEach((b) =>\n    b.addEventListener(\"click\", async () => {\n      if (b.dataset.move === p.stage) return;\n      await api(`/api/admin/prospects/${id}/stage`, { method: \"POST\", body: { stage: b.dataset.move } });\n      render();\n    }),\n  );\n  main.querySelector(\"[data-convert]\")?.addEventListener(\"click\", async () => {\n    if (!confirm(`¿Convertir a ${p.name} en cliente? Se creará su espacio${p.email ? \" y el acceso para \" + p.email : \"\"}.`)) return;\n    const r = await api(`/api/admin/prospects/${id}/convert`, { method: \"POST\" });\n    await loadMe();\n    state.clientId = r.client_id;\n    toast(`${p.name} ya es cliente`);\n    $app.dataset.shell = \"\";\n    navigate(\"/\");\n  });\n  main.querySelector(\"[data-goclient]\")?.addEventListener(\"click\", () => {\n    state.clientId = p.client_id;\n    $app.dataset.shell = \"\";\n  });\n  main.querySelectorAll(\"[data-copy]\").forEach((b) =>\n    b.addEventListener(\"click\", async () => {\n      const link = `${location.origin}/p/${b.dataset.copy}`;\n      try {\n        await navigator.clipboard.writeText(link);\n        toast(\"Enlace copiado\");\n      } catch {\n        prompt(\"Copia el enlace\", link);\n      }\n    }),\n  );\n  main.querySelector(\"[data-newprop]\").onclick = () => proposalForm({ prospect_id: id, prospect_name: p.name, client_id: p.client_id });\n  main.querySelector(\"[data-act]\").onsubmit = async (e) => {\n    e.preventDefault();\n    const b = formData(e.target);\n    if (!b.body) return;\n    await api(`/api/admin/prospects/${id}/activities`, { method: \"POST\", body: b });\n    render();\n  };\n}, { nav: \"/crm\", admin: true });\n\nfunction proposalForm(defaults = {}) {\n  const dlg = drawer(\"Nueva propuesta\", `<form class=\"form form--2\" data-prop>\n    <div class=\"field span-2\"><label for=\"pp-title\">Título</label><input id=\"pp-title\" name=\"title\" required placeholder=\"Ej: Contenido que llena las mesas los martes\"></div>\n    <div class=\"field span-2\"><label for=\"pp-summary\">Resumen (una frase)</label><input id=\"pp-summary\" name=\"summary\"></div>\n    <div class=\"field span-2\"><label for=\"pp-video\">Video de la propuesta: enlace (YouTube, Vimeo, Drive, Loom)</label><input id=\"pp-video\" name=\"video_url\" type=\"url\" placeholder=\"https://\"></div>\n    <div class=\"field span-2\"><label for=\"pp-file\">…o sube el video (máx. ~95 MB)</label><input id=\"pp-file\" type=\"file\" accept=\"video/*\"><div class=\"progress\" hidden><i style=\"width:0\"></i></div></div>\n    <div class=\"field span-2\"><label for=\"pp-body\">Detalle (admite ## títulos, - listas y **negritas**)</label><textarea id=\"pp-body\" name=\"body\" style=\"min-height:12rem\" placeholder=\"## El reto&#10;…&#10;## Lo que haremos&#10;- …\"></textarea></div>\n    <div class=\"field\"><label for=\"pp-inv\">Inversión</label><input id=\"pp-inv\" name=\"investment\" placeholder=\"$5.500.000 COP / mes\"></div>\n    <div class=\"field\"><label for=\"pp-status\">Estado</label><select id=\"pp-status\" name=\"status\"><option value=\"sent\">Lista para compartir</option><option value=\"draft\">Borrador</option></select></div>\n    <div class=\"row span-2\"><button class=\"btn btn--lime\" type=\"submit\">Crear propuesta</button></div>\n  </form>`);\n  const form = dlg.querySelector(\"[data-prop]\");\n  form.onsubmit = async (e) => {\n    e.preventDefault();\n    const b = { ...defaults, ...formData(form) };\n    const file = form.querySelector(\"#pp-file\").files[0];\n    const btn = form.querySelector(\"button[type=submit]\");\n    btn.disabled = true;\n    try {\n      if (file) {\n        const bar = form.querySelector(\".progress\");\n        bar.hidden = false;\n        const up = await upload(file, (p) => (bar.firstElementChild.style.width = `${Math.round(p * 100)}%`));\n        b.video_key = up.key;\n      }\n      Object.keys(b).forEach((k) => (b[k] === \"\" || b[k] == null) && delete b[k]);\n      await api(\"/api/admin/proposals\", { method: \"POST\", body: b });\n      toast(\"Propuesta creada\");\n      dlg.close();\n      render();\n    } catch (err) {\n      toast(err.message, true);\n      btn.disabled = false;\n    }\n  };\n}\n\n// ---------------------------------------------------------------- Gestión (admin)\nroute(/^\\/admin$/, async (main) => {\n  const [users, reqs] = await Promise.all([api(\"/api/admin/users\"), api(\"/api/admin/requests\")]);\n  const client = state.clients.find((c) => c.id === state.clientId);\n  const opts = state.clients.map((c) => `<option value=\"${c.id}\" ${c.id === state.clientId ? \"selected\" : \"\"}>${esc(c.name)}</option>`).join(\"\");\n  main.innerHTML =\n    topbar({ eyebrow: \"Gestión\", title: \"Panel de Seekers\", lead: \"Crea clientes, da acceso, programa rodajes, sube entregables y registra métricas.\" }) +\n    `<div class=\"grid grid--2\" style=\"align-items:start\">\n      <section class=\"card stack\">\n        <h2 class=\"card__title\">Clientes</h2>\n        <ul class=\"list\">${state.clients.map((c) => `<li class=\"list__item\"><span class=\"list__title\">${esc(c.name)}</span><span class=\"small muted\">${esc(c.city || \"\")}</span></li>`).join(\"\") || '<li class=\"muted small\">Sin clientes</li>'}</ul>\n        <form class=\"form\" data-new-client><div class=\"row\" style=\"flex-wrap:nowrap\"><label class=\"sr-only\" for=\"nc\">Nombre</label><input class=\"input\" id=\"nc\" name=\"name\" required placeholder=\"Nombre del cliente\"><button class=\"btn btn--sm\" type=\"submit\">Crear</button></div></form>\n      </section>\n      <section class=\"card stack\">\n        <h2 class=\"card__title\">Accesos</h2>\n        <ul class=\"list\">${users.items.map((u) => `<li class=\"list__item\"><div class=\"list__main\"><p class=\"list__title\">${esc(u.email)}</p><p class=\"small muted\">${u.role === \"admin\" ? \"Equipo Seekers\" : esc(u.client_name || \"Sin cliente\")}</p></div><button class=\"btn btn--danger btn--sm\" type=\"button\" data-del-user=\"${u.id}\">Quitar</button></li>`).join(\"\")}</ul>\n        <form class=\"form\" data-new-user>\n          <div class=\"field\"><label for=\"nu-e\">Correo</label><input id=\"nu-e\" name=\"email\" type=\"email\" required></div>\n          <div class=\"field\"><label for=\"nu-n\">Nombre</label><input id=\"nu-n\" name=\"name\"></div>\n          <div class=\"field\"><label for=\"nu-c\">Cliente</label><select id=\"nu-c\" name=\"client_id\">${opts}</select></div>\n          <label class=\"check\"><input type=\"checkbox\" name=\"invite\" checked><span>Enviar correo de bienvenida</span></label>\n          <button class=\"btn btn--sm\" type=\"submit\">Dar acceso</button>\n        </form>\n      </section>\n    </div>\n    ${\n      client\n        ? `<h2 class=\"section__title section\">Para ${esc(client.name)}</h2>\n    <div class=\"grid grid--2\" style=\"align-items:start\">\n      <form class=\"card form\" data-new-shoot>\n        <h3 class=\"card__title\">Programar rodaje</h3>\n        <div class=\"field\"><label for=\"ns-t\">Título</label><input id=\"ns-t\" name=\"title\" required placeholder=\"Rodaje menú de temporada\"></div>\n        <div class=\"grid grid--3\"><div class=\"field\"><label for=\"ns-d\">Fecha</label><input id=\"ns-d\" name=\"date\" type=\"date\" required></div><div class=\"field\"><label for=\"ns-s\">Inicio</label><input id=\"ns-s\" name=\"start_time\" type=\"time\"></div><div class=\"field\"><label for=\"ns-e\">Fin</label><input id=\"ns-e\" name=\"end_time\" type=\"time\"></div></div>\n        <div class=\"field\"><label for=\"ns-l\">Lugar</label><input id=\"ns-l\" name=\"location\"></div>\n        <div class=\"field\"><label for=\"ns-n\">Notas</label><textarea id=\"ns-n\" name=\"notes\"></textarea></div>\n        <div class=\"field\"><label for=\"ns-c\">Qué preparar (uno por línea)</label><textarea id=\"ns-c\" name=\"checklist\" placeholder=\"Platos emplatados a las 10 am&#10;Mesa de la terraza libre\"></textarea></div>\n        <button class=\"btn btn--sm\" type=\"submit\">Programar</button>\n      </form>\n      <form class=\"card form\" data-new-deliv>\n        <h3 class=\"card__title\">Subir entregable</h3>\n        <div class=\"field\"><label for=\"nd-t\">Título</label><input id=\"nd-t\" name=\"title\" required></div>\n        <div class=\"field\"><label for=\"nd-k\">Tipo</label><select id=\"nd-k\" name=\"kind\"><option value=\"photo\">Foto</option><option value=\"video\">Video</option><option value=\"doc\">Documento</option><option value=\"link\">Enlace</option></select></div>\n        <div class=\"field\"><label for=\"nd-f\">Archivo (hasta ~95 MB)</label><input id=\"nd-f\" type=\"file\"><div class=\"progress\" hidden><i style=\"width:0\"></i></div></div>\n        <div class=\"field\"><label for=\"nd-u\">…o enlace (Drive, Frame.io, WeTransfer)</label><input id=\"nd-u\" name=\"url\" type=\"url\"></div>\n        <div class=\"field\"><label for=\"nd-v\">Versión</label><input id=\"nd-v\" name=\"version\" type=\"number\" min=\"1\" value=\"1\"></div>\n        <button class=\"btn btn--sm\" type=\"submit\">Subir</button>\n      </form>\n      <form class=\"card form\" data-new-metric>\n        <h3 class=\"card__title\">Registrar métricas del día</h3>\n        <p class=\"small muted\">Úsalo mientras Instagram no esté conectado. Si ya hay datos ese día, se actualizan.</p>\n        <div class=\"field\"><label for=\"nm-d\">Fecha</label><input id=\"nm-d\" name=\"date\" type=\"date\" required></div>\n        <div class=\"grid grid--2\">${[[\"followers\", \"Seguidores\"], [\"reach\", \"Alcance\"], [\"views\", \"Visualizaciones\"], [\"interactions\", \"Interacciones\"], [\"profile_visits\", \"Visitas al perfil\"], [\"website_clicks\", \"Clics al sitio\"]].map(([k, l]) => `<div class=\"field\"><label for=\"nm-${k}\">${l}</label><input id=\"nm-${k}\" name=\"${k}\" type=\"number\" min=\"0\"></div>`).join(\"\")}</div>\n        <button class=\"btn btn--sm\" type=\"submit\">Guardar</button>\n      </form>\n      <section class=\"card stack\">\n        <div class=\"card__head\"><h3 class=\"card__title\">Propuesta para ${esc(client.name)}</h3><button class=\"btn btn--sm\" type=\"button\" data-new-prop>Nueva</button></div>\n        <p class=\"small muted\">Aparece en su sección de Propuestas y además tiene un enlace público para compartir.</p>\n      </section>\n    </div>`\n        : \"\"\n    }\n    <section class=\"card section\">\n      <h2 class=\"card__title\" style=\"margin-bottom:1rem\">Solicitudes de clientes</h2>\n      ${\n        reqs.items.length\n          ? `<div class=\"table-wrap\"><table class=\"table\"><thead><tr><th>Cliente</th><th>Solicitud</th><th>Para</th><th>Estado</th></tr></thead><tbody>${reqs.items\n              .map((r) => `<tr><td>${esc(r.client_name)}</td><td><strong>${esc(r.title)}</strong><div class=\"small muted\">${esc(r.type || \"\")} · ${esc(r.goal || \"\")}</div>${r.description ? `<div class=\"small\">${esc(r.description)}</div>` : \"\"}</td><td>${r.deadline ? fmtDate(r.deadline) : \"—\"}</td><td><select class=\"input\" data-req=\"${r.id}\">${Object.entries(STATUS.request).map(([k, [l]]) => `<option value=\"${k}\" ${k === r.status ? \"selected\" : \"\"}>${l}</option>`).join(\"\")}</select></td></tr>`)\n              .join(\"\")}</tbody></table></div>`\n          : `<p class=\"muted small\">Sin solicitudes todavía.</p>`\n      }\n    </section>`;\n\n  const reload = async () => {\n    await loadMe();\n    $app.dataset.shell = \"\";\n    render();\n  };\n  main.querySelector(\"[data-new-client]\").onsubmit = async (e) => {\n    e.preventDefault();\n    const r = await api(\"/api/admin/clients\", { method: \"POST\", body: formData(e.target) }).catch((err) => toast(err.message, true));\n    if (r) {\n      state.clientId = r.id;\n      try {\n        localStorage.setItem(\"ss_client\", r.id);\n      } catch {}\n      toast(\"Cliente creado\");\n      reload();\n    }\n  };\n  main.querySelector(\"[data-new-user]\").onsubmit = async (e) => {\n    e.preventDefault();\n    const b = formData(e.target);\n    b.role = \"client\";\n    try {\n      await api(\"/api/admin/users\", { method: \"POST\", body: b });\n      toast(\"Acceso creado\");\n      render();\n    } catch (err) {\n      toast(err.message.includes(\"UNIQUE\") ? \"Ese correo ya tiene acceso\" : err.message, true);\n    }\n  };\n  main.querySelectorAll(\"[data-del-user]\").forEach((b) =>\n    b.addEventListener(\"click\", async () => {\n      if (!confirm(\"¿Quitar este acceso?\")) return;\n      await api(`/api/admin/users/${b.dataset.delUser}`, { method: \"DELETE\" });\n      render();\n    }),\n  );\n  main.querySelectorAll(\"[data-req]\").forEach((s) =>\n    s.addEventListener(\"change\", async () => {\n      await api(`/api/admin/requests/${s.dataset.req}`, { method: \"PATCH\", body: { status: s.value } });\n      toast(\"Estado actualizado\");\n    }),\n  );\n  if (!client) return;\n  main.querySelector(\"[data-new-shoot]\").onsubmit = async (e) => {\n    e.preventDefault();\n    try {\n      await api(\"/api/admin/shoots\", { method: \"POST\", body: { ...formData(e.target), client_id: state.clientId } });\n      toast(\"Rodaje programado\");\n      e.target.reset();\n    } catch (err) {\n      toast(err.message, true);\n    }\n  };\n  main.querySelector(\"[data-new-deliv]\").onsubmit = async (e) => {\n    e.preventDefault();\n    const form = e.target;\n    const b = { ...formData(form), client_id: state.clientId };\n    const file = form.querySelector(\"#nd-f\").files[0];\n    if (!file && !b.url) return toast(\"Sube un archivo o pega un enlace\", true);\n    const btn = form.querySelector(\"button[type=submit]\");\n    btn.disabled = true;\n    try {\n      if (file) {\n        const bar = form.querySelector(\".progress\");\n        bar.hidden = false;\n        const up = await upload(file, (p) => (bar.firstElementChild.style.width = `${Math.round(p * 100)}%`));\n        Object.assign(b, { file_key: up.key, file_name: up.name, file_size: up.size, content_type: up.type });\n        if (file.type.startsWith(\"video/\")) b.kind = \"video\";\n        if (file.type.startsWith(\"image/\")) b.kind = \"photo\";\n      }\n      b.version = Number(b.version) || 1;\n      Object.keys(b).forEach((k) => b[k] === \"\" && delete b[k]);\n      await api(\"/api/admin/deliverables\", { method: \"POST\", body: b });\n      toast(\"Entregable subido\");\n      form.reset();\n      form.querySelector(\".progress\").hidden = true;\n    } catch (err) {\n      toast(err.message, true);\n    } finally {\n      btn.disabled = false;\n    }\n  };\n  main.querySelector(\"[data-new-metric]\").onsubmit = async (e) => {\n    e.preventDefault();\n    try {\n      await api(\"/api/admin/metrics\", { method: \"POST\", body: { ...formData(e.target), client_id: state.clientId } });\n      toast(\"Métricas guardadas\");\n      e.target.reset();\n    } catch (err) {\n      toast(err.message, true);\n    }\n  };\n  main.querySelector(\"[data-new-prop]\").onclick = () => proposalForm({ client_id: state.clientId });\n}, { nav: \"/admin\", admin: true });\n\nrender();\n"},"/assets/brand/Icon.svg":{"type":"image/svg+xml","body":"<?xml version=\"1.0\" encoding=\"UTF-8\" standalone=\"no\"?>\n<!DOCTYPE svg PUBLIC \"-//W3C//DTD SVG 1.1//EN\" \"http://www.w3.org/Graphics/SVG/1.1/DTD/svg11.dtd\">\n<svg width=\"100%\" height=\"100%\" viewBox=\"0 0 2255 2255\" version=\"1.1\" xmlns=\"http://www.w3.org/2000/svg\" xmlns:xlink=\"http://www.w3.org/1999/xlink\" xml:space=\"preserve\" xmlns:serif=\"http://www.serif.com/\" style=\"fill-rule:evenodd;clip-rule:evenodd;stroke-linejoin:round;stroke-miterlimit:2;\">\n    <g transform=\"matrix(1,0,0,1,-1003.025,-740.037347)\">\n        <g transform=\"matrix(4.166667,0,0,4.166667,0,0)\">\n            <g id=\"Ícono\">\n                <g id=\"Nave\">\n                    <g transform=\"matrix(1,0,0,1,554.211,443.609)\">\n                        <path d=\"M0,-38.294C-6.044,-44.338 -13.516,-48.189 -19.914,-51.515C-27.285,-46.97 -33.84,-42.023 -38.009,-37.853C-51.515,-24.347 -33.793,-25.249 -23.419,-14.875C-13.045,-4.501 -13.947,13.221 -0.441,-0.285C3.729,-4.454 8.676,-11.009 13.221,-18.38C9.895,-24.778 6.044,-32.25 0,-38.294\" style=\"fill:rgb(234,242,5);fill-rule:nonzero;\"/>\n                    </g>\n                    <g transform=\"matrix(0.707107,-0.707107,-0.707107,-0.707107,751.129651,353.107166)\">\n                        <path d=\"M-80.392,10.569C-146.366,10.569 -100.877,51.65 -100.877,102.326C-100.878,153.002 -146.365,194.083 -80.392,194.082C-14.418,194.083 132.572,153.002 132.572,102.326C132.571,51.65 -14.417,10.569 -80.392,10.569\" style=\"fill:rgb(255,251,238);fill-rule:nonzero;\"/>\n                    </g>\n                    <g transform=\"matrix(1,0,0,1,594.2581,419.8701)\">\n                        <path d=\"M0,-54.602C-11.264,-65.866 -25.034,-73.28 -37.174,-79.602C-44.727,-74.257 -51.266,-68.916 -56.025,-64.157C-79.602,-40.58 -48.666,-42.155 -30.556,-24.046C-12.447,-5.936 -14.022,25 9.555,1.423C14.314,-3.336 19.655,-9.875 25,-17.428C18.678,-29.568 11.264,-43.338 0,-54.602\" style=\"fill:rgb(255,251,238);fill-rule:nonzero;\"/>\n                    </g>\n                </g>\n                <g id=\"Órbita\" transform=\"matrix(369.577698,-369.577698,-369.577698,-369.577698,319.982066,639.544841)\">\n                    <path d=\"M0.152,0.366C-0.051,0.164 -0.051,-0.164 0.152,-0.366C0.354,-0.568 0.682,-0.568 0.884,-0.366C0.936,-0.314 0.975,-0.253 1,-0.189C0.958,-0.2 0.915,-0.209 0.876,-0.215C0.859,-0.244 0.838,-0.271 0.813,-0.296C0.65,-0.459 0.385,-0.459 0.222,-0.296C0.059,-0.132 0.059,0.132 0.222,0.296C0.385,0.459 0.65,0.459 0.813,0.296C0.838,0.271 0.859,0.244 0.876,0.215C0.915,0.209 0.958,0.2 1,0.189C0.975,0.253 0.936,0.314 0.884,0.366C0.682,0.568 0.354,0.568 0.152,0.366Z\" style=\"fill:url(#_Linear1);fill-rule:nonzero;\"/>\n                </g>\n            </g>\n        </g>\n    </g>\n    <defs>\n        <linearGradient id=\"_Linear1\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"0\" gradientUnits=\"userSpaceOnUse\" gradientTransform=\"matrix(1,0,0,-1,0,0.000001)\"><stop offset=\"0\" style=\"stop-color:rgb(234,242,5);stop-opacity:1\"/><stop offset=\"0.5\" style=\"stop-color:rgb(234,242,5);stop-opacity:1\"/><stop offset=\"0.5\" style=\"stop-color:rgb(255,251,238);stop-opacity:1\"/><stop offset=\"1\" style=\"stop-color:rgb(255,251,238);stop-opacity:1\"/></linearGradient>\n    </defs>\n</svg>\n"},"/assets/brand/Logo.svg":{"type":"image/svg+xml","body":"<?xml version=\"1.0\" encoding=\"UTF-8\" standalone=\"no\"?>\n<!DOCTYPE svg PUBLIC \"-//W3C//DTD SVG 1.1//EN\" \"http://www.w3.org/Graphics/SVG/1.1/DTD/svg11.dtd\">\n<svg width=\"100%\" height=\"100%\" viewBox=\"0 0 11017 2278\" version=\"1.1\" xmlns=\"http://www.w3.org/2000/svg\" xmlns:xlink=\"http://www.w3.org/1999/xlink\" xml:space=\"preserve\" xmlns:serif=\"http://www.serif.com/\" style=\"fill-rule:evenodd;clip-rule:evenodd;stroke-linejoin:round;stroke-miterlimit:2;\">\n    <g transform=\"matrix(1,0,0,1,-3945.1575,-740.04)\">\n        <g transform=\"matrix(4.166667,0,0,4.166667,0,0)\">\n            <g id=\"Texto\">\n                <g transform=\"matrix(1,0,0,1,1138.6378,214.7094)\">\n                    <path d=\"M0,509.599C-24.741,509.599 -48.42,505.509 -71.05,497.349C-93.69,489.19 -112.47,478.34 -127.4,464.799L-137.9,503.999L-179.2,503.999L-191.8,351.4L-142.8,345.099C-136.27,362.37 -128.69,377.54 -120.05,390.599C-111.42,403.669 -101.391,414.749 -89.95,423.849C-78.52,432.95 -66.15,439.84 -52.85,444.499C-39.55,449.169 -25.2,451.499 -9.8,451.499C7.93,451.499 22.75,448.94 34.65,443.799C46.55,438.669 55.53,431.09 61.6,421.049C67.66,411.02 70.7,398.999 70.7,384.999C70.7,370.07 67.31,357.24 60.55,346.499C53.78,335.77 42.7,326.32 27.3,318.15C11.9,309.99 -8.641,301.94 -34.3,294C-57.17,287 -77.59,279.19 -95.55,270.55C-113.52,261.92 -128.57,251.891 -140.7,240.45C-152.84,229.02 -162.05,215.37 -168.35,199.5C-174.65,183.641 -177.8,165.2 -177.8,144.2C-177.8,129.74 -175.82,115.62 -171.85,101.85C-167.891,88.09 -161.7,75.141 -153.3,63C-144.9,50.87 -134.291,40.02 -121.45,30.45C-108.62,20.891 -93.57,13.42 -76.3,8.05C-59.041,2.69 -39.44,0 -17.5,0C3.959,0 23.56,3.15 41.3,9.45C59.03,15.75 74.9,24.5 88.9,35.7L98,0L137.9,0L153.3,147L104.3,155.4C96.83,130.67 87.15,110.84 75.25,95.9C63.35,80.97 50.05,70.24 35.35,63.7C20.65,57.17 4.66,53.9 -12.6,53.9C-34.07,53.9 -51.69,59.62 -65.45,71.05C-79.22,82.49 -86.1,98.24 -86.1,118.3C-86.1,132.3 -82.6,144.32 -75.6,154.35C-68.6,164.391 -57.52,173.25 -42.35,180.95C-27.19,188.65 -7.94,196.47 15.4,204.4C40.13,211.87 61.95,220.15 80.85,229.25C99.75,238.349 115.5,248.74 128.1,260.4C140.7,272.07 150.15,285.599 156.45,300.999C162.75,316.4 165.9,334.599 165.9,355.599C165.9,379.4 161.459,400.749 152.6,419.65C143.73,438.549 131.709,454.77 116.55,468.299C101.38,481.84 83.759,492.099 63.7,499.099C43.63,506.099 22.4,509.599 0,509.599\" style=\"fill:rgb(255,251,238);fill-rule:nonzero;\"/>\n                </g>\n                <g transform=\"matrix(1,0,0,1,1464.1339,573.8083)\">\n                    <path d=\"M0,-75.599L135.8,-75.599C136.729,-80.729 137.31,-85.979 137.55,-91.349C137.78,-96.708 137.9,-102.429 137.9,-108.499C137.9,-130.899 133,-148.159 123.2,-160.299C113.4,-172.429 98.7,-178.499 79.1,-178.499C63.229,-178.499 49.7,-174.299 38.5,-165.899C27.3,-157.499 18.43,-145.708 11.9,-130.549C5.359,-115.379 1.4,-97.058 0,-75.599M79.1,150.5C41.759,150.5 9.909,143.03 -16.45,128.101C-42.82,113.171 -63,92.051 -77,64.75C-91,37.45 -98,5.601 -98,-30.8C-98,-71.399 -90.19,-106.279 -74.55,-135.449C-58.92,-164.609 -37.341,-187.009 -9.8,-202.649C17.729,-218.279 49.7,-226.099 86.1,-226.099C114.56,-226.099 139.53,-220.849 161,-210.349C182.459,-199.849 199.03,-184.909 210.7,-165.549C222.359,-146.179 228.2,-122.958 228.2,-95.899C228.2,-85.159 227.5,-73.849 226.1,-61.949C224.7,-50.05 222.6,-38.259 219.8,-26.599L0,-26.599C1.4,-3.729 6.3,15.871 14.7,32.2C23.1,48.541 34.65,60.791 49.35,68.95C64.05,77.121 81.43,81.2 101.5,81.2C121.56,81.2 140,77.7 156.8,70.7C173.6,63.7 189,54.141 203,42L233.8,75.601C216.53,98 194.359,116.091 167.3,129.851C140.229,143.609 110.83,150.5 79.1,150.5\" style=\"fill:rgb(255,251,238);fill-rule:nonzero;\"/>\n                </g>\n                <g transform=\"matrix(1,0,0,1,1847.0323,573.8083)\">\n                    <path d=\"M0,-75.599L135.799,-75.599C136.729,-80.729 137.309,-85.979 137.549,-91.349C137.78,-96.708 137.9,-102.429 137.9,-108.499C137.9,-130.899 133,-148.159 123.2,-160.299C113.4,-172.429 98.7,-178.499 79.1,-178.499C63.229,-178.499 49.7,-174.299 38.5,-165.899C27.3,-157.499 18.43,-145.708 11.9,-130.549C5.359,-115.379 1.4,-97.058 0,-75.599M79.1,150.5C41.759,150.5 9.909,143.03 -16.45,128.101C-42.82,113.171 -63,92.051 -77,64.75C-91,37.45 -98,5.601 -98,-30.8C-98,-71.399 -90.19,-106.279 -74.55,-135.449C-58.92,-164.609 -37.341,-187.009 -9.8,-202.649C17.729,-218.279 49.7,-226.099 86.1,-226.099C114.559,-226.099 139.53,-220.849 161,-210.349C182.459,-199.849 199.03,-184.909 210.7,-165.549C222.359,-146.179 228.2,-122.958 228.2,-95.899C228.2,-85.159 227.499,-73.849 226.1,-61.949C224.7,-50.05 222.6,-38.259 219.799,-26.599L0,-26.599C1.4,-3.729 6.3,15.871 14.7,32.2C23.1,48.541 34.65,60.791 49.35,68.95C64.049,77.121 81.429,81.2 101.5,81.2C121.559,81.2 140,77.7 156.799,70.7C173.6,63.7 189,54.141 202.999,42L233.799,75.601C216.53,98 194.359,116.091 167.299,129.851C140.229,143.609 110.83,150.5 79.1,150.5\" style=\"fill:rgb(255,251,238);fill-rule:nonzero;\"/>\n                </g>\n                <g transform=\"matrix(1,0,0,1,2475.6392,177.6096)\">\n                    <path d=\"M0,543.899C-12.601,543.899 -24.041,542.378 -34.3,539.349C-44.57,536.32 -54.601,530.839 -64.4,522.899C-74.2,514.969 -84.471,503.769 -95.2,489.299L-200.2,354.899L-200.2,345.799L-98,252.699C-91.471,247.1 -88.32,241.74 -88.55,236.6C-88.791,231.47 -92.171,228.44 -98.7,227.5L-129.5,222.6L-121.8,179.9L48.3,179.9L48.3,223.299L23.8,228.199C16.8,229.6 9.56,232.29 2.1,236.25C-5.37,240.22 -13.541,245.94 -22.4,253.399L-111.3,331.1L-11.2,450.799C-2.8,462 5.25,470.519 12.95,476.349C20.649,482.19 29.859,485.099 40.6,485.099C43.859,485.099 47.359,484.64 51.1,483.699C54.829,482.769 60.2,481.599 67.2,480.199L76.3,514.5C66.5,523.37 54.829,530.49 41.3,535.849C27.759,541.209 14,543.899 0,543.899M-354.2,536.899L-354.2,493.5L-319.9,487.899C-311.5,486.5 -305.9,483.589 -303.101,479.149C-300.3,474.719 -298.9,466.199 -298.9,453.599L-298.9,98.699C-298.9,82.84 -300.541,72.22 -303.8,66.85C-307.07,61.49 -315,57.87 -327.601,56L-354.9,51.799L-350.7,5.6L-215.601,0L-206.5,7.699L-206.5,455C-206.5,466.199 -205.341,474.019 -203,478.449C-200.671,482.89 -195.3,486.04 -186.9,487.899L-164.5,492.799L-164.5,536.899L-354.2,536.899Z\" style=\"fill:rgb(255,251,238);fill-rule:nonzero;\"/>\n                </g>\n                <g transform=\"matrix(1,0,0,1,2665.3472,573.8083)\">\n                    <path d=\"M0,-75.599L135.8,-75.599C136.729,-80.729 137.31,-85.979 137.55,-91.349C137.779,-96.708 137.899,-102.429 137.899,-108.499C137.899,-130.899 133,-148.159 123.2,-160.299C113.399,-172.429 98.7,-178.499 79.1,-178.499C63.229,-178.499 49.7,-174.299 38.5,-165.899C27.3,-157.499 18.43,-145.708 11.899,-130.549C5.359,-115.379 1.399,-97.058 0,-75.599M79.1,150.5C41.759,150.5 9.909,143.03 -16.45,128.101C-42.82,113.171 -63,92.051 -77,64.75C-91,37.45 -98,5.601 -98,-30.8C-98,-71.399 -90.19,-106.279 -74.55,-135.449C-58.921,-164.609 -37.341,-187.009 -9.8,-202.649C17.729,-218.279 49.7,-226.099 86.1,-226.099C114.56,-226.099 139.529,-220.849 161,-210.349C182.459,-199.849 199.029,-184.909 210.7,-165.549C222.359,-146.179 228.2,-122.958 228.2,-95.899C228.2,-85.159 227.5,-73.849 226.1,-61.949C224.7,-50.05 222.6,-38.259 219.8,-26.599L0,-26.599C1.399,-3.729 6.3,15.871 14.7,32.2C23.1,48.541 34.649,60.791 49.35,68.95C64.05,77.121 81.43,81.2 101.5,81.2C121.56,81.2 140,77.7 156.8,70.7C173.6,63.7 189,54.141 203,42L233.8,75.601C216.529,98 194.359,116.091 167.3,129.851C140.229,143.609 110.829,150.5 79.1,150.5\" style=\"fill:rgb(255,251,238);fill-rule:nonzero;\"/>\n                </g>\n                <g transform=\"matrix(1,0,0,1,2948.8491,347.7096)\">\n                    <path d=\"M0,366.799L0,323.4L30.8,317.799C38.259,316.4 43.05,313.369 45.149,308.699C47.25,304.04 48.3,295.64 48.3,283.499L48.3,106.4C48.3,90.54 47.129,79.799 44.8,74.199C42.459,68.599 35.93,64.87 25.199,63L-5.601,58.799L-0.7,13.3L114.8,4.9L124.6,10.5L131.6,74.199L134.399,74.199C146.529,50.87 161.929,32.67 180.6,19.599C199.259,6.54 219.8,0 242.199,0C266.459,0 285.6,6.54 299.6,19.599C313.6,32.67 320.6,50.4 320.6,72.799C320.6,86.799 318.499,98.59 314.3,108.15C310.1,117.72 303.909,124.949 295.749,129.849C287.579,134.75 277.429,137.199 265.3,137.199C249.899,137.199 238.229,134.049 230.3,127.75C222.358,121.449 218.399,113.17 218.399,102.9C218.399,99.17 218.749,95.549 219.449,92.049C220.149,88.549 221.429,84.349 223.3,79.449C225.159,74.549 227.499,68.84 230.3,62.299C220.499,58.099 210.35,57.52 199.85,60.549C189.35,63.59 179.659,69.65 170.8,78.75C161.929,87.849 154.809,99.049 149.449,112.349C144.079,125.65 141.399,140 141.399,155.4L141.399,284.9C141.399,296.57 142.559,304.499 144.899,308.699C147.229,312.9 152.359,315.47 160.3,316.4L214.899,324.099L214.899,366.799L0,366.799Z\" style=\"fill:rgb(255,251,238);fill-rule:nonzero;\"/>\n                </g>\n                <g transform=\"matrix(1,0,0,1,3317.0425,347.7094)\">\n                    <path d=\"M0,376.599L-10.5,254.099L39.2,250.599C46.2,267.4 54.359,281.4 63.7,292.599C73.029,303.799 83.88,312.2 96.25,317.799C108.609,323.4 122.029,326.2 136.5,326.2C155.63,326.2 170.33,321.77 180.6,312.9C190.859,304.04 196,291.9 196,276.499C196,267.169 193.43,259.47 188.3,253.4C183.159,247.34 174.76,241.849 163.1,236.95C151.43,232.049 135.56,227.27 115.5,222.599C97.76,217.94 81.43,212.57 66.5,206.499C51.56,200.44 38.729,193.2 28,184.799C17.26,176.4 9.1,166.249 3.5,154.349C-2.1,142.45 -4.9,127.87 -4.9,110.599C-4.9,87.27 0.459,67.44 11.2,51.099C21.93,34.77 37.1,22.17 56.7,13.3C76.3,4.44 99.159,0 125.3,0C141.63,0 157.26,2.22 172.2,6.65C187.13,11.09 199.029,16.57 207.9,23.1L213.5,0L254.1,0L262.5,116.9L212.8,113.4C206.26,91.47 195.409,74.55 180.25,62.65C165.08,50.75 148.159,44.8 129.5,44.8C111.3,44.8 97.3,48.54 87.5,56C77.7,63.47 72.8,74.2 72.8,88.2C72.8,97.07 75.25,104.54 80.15,110.599C85.05,116.67 93.209,122.15 104.65,127.05C116.08,131.95 131.6,137.2 151.2,142.8C171.26,147.94 189,153.65 204.4,159.95C219.8,166.249 232.63,173.599 242.9,181.999C253.159,190.4 260.859,200.549 266,212.45C271.13,224.349 273.7,238.47 273.7,254.799C273.7,279.54 268.1,300.999 256.9,319.2C245.7,337.4 230.06,351.52 210,361.549C189.93,371.579 166.359,376.599 139.3,376.599C119.7,376.599 101.959,374.379 86.1,369.95C70.229,365.52 57.159,359.57 46.9,352.099L39.2,376.599L0,376.599Z\" style=\"fill:rgb(255,251,238);fill-rule:nonzero;\"/>\n                </g>\n            </g>\n        </g>\n    </g>\n</svg>\n"},"/assets/brand/favicon.svg":{"type":"image/svg+xml","body":"<?xml version=\"1.0\" encoding=\"UTF-8\" standalone=\"no\"?>\n<!DOCTYPE svg PUBLIC \"-//W3C//DTD SVG 1.1//EN\" \"http://www.w3.org/Graphics/SVG/1.1/DTD/svg11.dtd\">\n<svg width=\"100%\" height=\"100%\" viewBox=\"0 0 512 512\" version=\"1.1\" xmlns=\"http://www.w3.org/2000/svg\" xmlns:xlink=\"http://www.w3.org/1999/xlink\" xml:space=\"preserve\" xmlns:serif=\"http://www.serif.com/\" style=\"fill-rule:evenodd;clip-rule:evenodd;stroke-linejoin:round;stroke-miterlimit:2;\">\n    <g transform=\"matrix(1,0,0,1,0,-4935.757088)\">\n        <g id=\"Favicon\" transform=\"matrix(0.13363,0,0,0.567679,0,4935.757088)\">\n            <rect x=\"0\" y=\"0\" width=\"3831.47\" height=\"901.918\" style=\"fill:none;\"/>\n            <clipPath id=\"_clip1\">\n                <rect x=\"0\" y=\"0\" width=\"3831.47\" height=\"901.918\"/>\n            </clipPath>\n            <g clip-path=\"url(#_clip1)\">\n                <g id=\"Seekers-logo\" serif:id=\"Seekers logo\" transform=\"matrix(31.180583,0,0,7.339827,-12845.742155,-2859.002258)\">\n                    <g id=\"Fondo\" transform=\"matrix(0.032071,0,0,0.136243,411.9789,389.519)\">\n                        <path d=\"M3831.469,139.267L3831.469,762.651C3831.469,839.515 3566.371,901.918 3239.845,901.918L591.624,901.918C265.098,901.918 0,839.515 0,762.651L0,139.267C0,62.403 265.098,0 591.624,0L3239.845,0C3566.371,0 3831.469,62.403 3831.469,139.267Z\" style=\"fill:rgb(33,24,40);\"/>\n                    </g>\n                    <g id=\"Ícono\" transform=\"matrix(0.172902,0,0,0.172902,385.010317,373.463485)\">\n                        <g id=\"Nave\">\n                            <g transform=\"matrix(1,0,0,1,554.211,443.609)\">\n                                <path d=\"M0,-38.294C-6.044,-44.338 -13.516,-48.189 -19.914,-51.515C-27.285,-46.97 -33.84,-42.023 -38.009,-37.853C-51.515,-24.347 -33.793,-25.249 -23.419,-14.875C-13.045,-4.501 -13.947,13.221 -0.441,-0.285C3.729,-4.454 8.676,-11.009 13.221,-18.38C9.895,-24.778 6.044,-32.25 0,-38.294\" style=\"fill:rgb(234,242,5);fill-rule:nonzero;\"/>\n                            </g>\n                            <g transform=\"matrix(0.707107,-0.707107,-0.707107,-0.707107,751.129651,353.107166)\">\n                                <path d=\"M-80.392,10.569C-146.366,10.569 -100.877,51.65 -100.877,102.326C-100.878,153.002 -146.365,194.083 -80.392,194.082C-14.418,194.083 132.572,153.002 132.572,102.326C132.571,51.65 -14.417,10.569 -80.392,10.569\" style=\"fill:rgb(255,251,238);fill-rule:nonzero;\"/>\n                            </g>\n                            <g transform=\"matrix(1,0,0,1,594.2581,419.8701)\">\n                                <path d=\"M0,-54.602C-11.264,-65.866 -25.034,-73.28 -37.174,-79.602C-44.727,-74.257 -51.266,-68.916 -56.025,-64.157C-79.602,-40.58 -48.666,-42.155 -30.556,-24.046C-12.447,-5.936 -14.022,25 9.555,1.423C14.314,-3.336 19.655,-9.875 25,-17.428C18.678,-29.568 11.264,-43.338 0,-54.602\" style=\"fill:rgb(255,251,238);fill-rule:nonzero;\"/>\n                            </g>\n                        </g>\n                        <g id=\"Órbita\" transform=\"matrix(369.577698,-369.577698,-369.577698,-369.577698,319.982066,639.544841)\">\n                            <path d=\"M0.152,0.366C-0.051,0.164 -0.051,-0.164 0.152,-0.366C0.354,-0.568 0.682,-0.568 0.884,-0.366C0.936,-0.314 0.975,-0.253 1,-0.189C0.958,-0.2 0.915,-0.209 0.876,-0.215C0.859,-0.244 0.838,-0.271 0.813,-0.296C0.65,-0.459 0.385,-0.459 0.222,-0.296C0.059,-0.132 0.059,0.132 0.222,0.296C0.385,0.459 0.65,0.459 0.813,0.296C0.838,0.271 0.859,0.244 0.876,0.215C0.915,0.209 0.958,0.2 1,0.189C0.975,0.253 0.936,0.314 0.884,0.366C0.682,0.568 0.354,0.568 0.152,0.366Z\" style=\"fill:url(#_Linear2);fill-rule:nonzero;\"/>\n                        </g>\n                    </g>\n                </g>\n            </g>\n        </g>\n    </g>\n    <defs>\n        <linearGradient id=\"_Linear2\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"0\" gradientUnits=\"userSpaceOnUse\" gradientTransform=\"matrix(1,0,0,-1,0,0.000001)\"><stop offset=\"0\" style=\"stop-color:rgb(234,242,5);stop-opacity:1\"/><stop offset=\"0.5\" style=\"stop-color:rgb(234,242,5);stop-opacity:1\"/><stop offset=\"0.5\" style=\"stop-color:rgb(255,251,238);stop-opacity:1\"/><stop offset=\"1\" style=\"stop-color:rgb(255,251,238);stop-opacity:1\"/></linearGradient>\n    </defs>\n</svg>\n"},"/index.html":{"type":"text/html; charset=utf-8","body":"<!doctype html>\n<html lang=\"es\">\n<head>\n    <meta charset=\"utf-8\">\n    <meta name=\"viewport\" content=\"width=device-width, initial-scale=1\">\n    <title>Seekers Studio</title>\n    <meta name=\"description\" content=\"Seekers Studio: propuestas, rodajes, entregables y métricas de tu marca en un solo lugar.\">\n    <meta name=\"theme-color\" content=\"#211828\">\n    <meta name=\"robots\" content=\"noindex\">\n    <link rel=\"icon\" href=\"/assets/brand/favicon.svg\" type=\"image/svg+xml\">\n    <link rel=\"preconnect\" href=\"https://fonts.googleapis.com\">\n    <link rel=\"preconnect\" href=\"https://fonts.gstatic.com\" crossorigin>\n    <link rel=\"stylesheet\" href=\"https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,400..800&family=DM+Sans:opsz,wght@9..40,400..700&display=swap\">\n    <link rel=\"stylesheet\" href=\"/app.css?v=1\">\n</head>\n<body>\n    <div id=\"app\" aria-live=\"polite\"></div>\n    <div id=\"toast\" class=\"toast\" role=\"status\" hidden></div>\n    <script src=\"/app.js?v=1\" type=\"module\"></script>\n</body>\n</html>\n"}};
const __assets = { async fetch(request) {
  const url = new URL(request.url);
  let f = __FILES[url.pathname];
  if (!f && !/\.[a-z0-9]+$/i.test(url.pathname)) f = __FILES["/index.html"];
  if (!f) return new Response("No encontrado", { status: 404 });
  const html = f.type.startsWith("text/html");
  return new Response(f.body, { headers: { "content-type": f.type, "cache-control": html ? "no-cache" : "public, max-age=3600" } });
} };
// Seekers Studio — portal de clientes (Cloudflare Worker + D1 + R2)

const SESSION_DAYS = 30;
const CODE_MINUTES = 10;
const IG_API = "https://graph.instagram.com/v23.0";

// ---------------------------------------------------------------------------
// Utilidades
// ---------------------------------------------------------------------------
const json = (data, status = 200, headers = {}) =>
  new Response(JSON.stringify(data), {
    status,
    headers: { "content-type": "application/json; charset=utf-8", "cache-control": "no-store", ...headers },
  });

const err = (status, message) => json({ error: message }, status);

class HttpError extends Error {
  constructor(status, message) {
    super(message);
    this.status = status;
  }
}

const uid = () => crypto.randomUUID().replace(/-/g, "").slice(0, 16);
const token = (bytes = 24) => {
  const a = crypto.getRandomValues(new Uint8Array(bytes));
  return btoa(String.fromCharCode(...a)).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
};

async function sha256(text) {
  const buf = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(text));
  return [...new Uint8Array(buf)].map((b) => b.toString(16).padStart(2, "0")).join("");
}

const normEmail = (e) => String(e || "").trim().toLowerCase();
const isEmail = (e) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(e);

async function body(request) {
  try {
    return await request.json();
  } catch {
    throw new HttpError(400, "JSON inválido");
  }
}

function cookie(request, name) {
  const raw = request.headers.get("cookie") || "";
  for (const part of raw.split(/;\s*/)) {
    const i = part.indexOf("=");
    if (i > 0 && part.slice(0, i) === name) return decodeURIComponent(part.slice(i + 1));
  }
  return null;
}

const adminEmails = (env) =>
  String(env.ADMIN_EMAILS || "")
    .split(",")
    .map(normEmail)
    .filter(Boolean);

const all = async (stmt) => (await stmt.all()).results || [];

// ---------------------------------------------------------------------------
// Correo (Cloudflare Email Service o Resend)
// ---------------------------------------------------------------------------
async function sendMail(env, { to, subject, html, text }, preview = false) {
  const from = env.MAIL_FROM || "Seekers <hola@seekers.business>";
  if (env.EMAIL && typeof env.EMAIL.send === "function") {
    const m = from.match(/^(.*)<(.+)>$/);
    await env.EMAIL.send({
      from: m ? { name: m[1].trim(), email: m[2].trim() } : from,
      to,
      subject,
      html,
      text,
    });
    return "cloudflare";
  }
  if (env.RESEND_API_KEY) {
    const r = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { authorization: `Bearer ${env.RESEND_API_KEY}`, "content-type": "application/json" },
      body: JSON.stringify({ from, to: [to], subject, html, text }),
    });
    if (!r.ok) throw new Error(`Resend ${r.status}: ${await r.text()}`);
    return "resend";
  }
  if (env.DEV_MODE === "true" || preview) {
    console.log(`[correo simulado] para ${to}: ${subject}\n${text}`);
    return "dev";
  }
  throw new Error("No hay proveedor de correo configurado");
}

const codeEmail = (code) => ({
  subject: `Tu código de acceso a Seekers: ${code}`,
  text: `Tu código para entrar a Seekers Studio es ${code}. Vence en ${CODE_MINUTES} minutos. Si no lo pediste, ignora este correo.`,
  html: `<div style="font-family:Arial,sans-serif;background:#211828;color:#fffbee;padding:32px;border-radius:16px;max-width:460px">
  <p style="margin:0 0 8px;font-size:14px;opacity:.7">Seekers Studio</p>
  <h1 style="margin:0 0 16px;font-size:22px">Tu código de acceso</h1>
  <p style="font-size:36px;letter-spacing:8px;font-weight:bold;margin:0 0 16px;color:#eaf205">${code}</p>
  <p style="font-size:14px;opacity:.8;margin:0">Vence en ${CODE_MINUTES} minutos. Si no lo pediste, ignora este correo.</p>
</div>`,
});

// ---------------------------------------------------------------------------
// Sesión
// ---------------------------------------------------------------------------
async function currentUser(request, env) {
  const t = cookie(request, "ss_session");
  if (!t) return null;
  const row = await env.DB.prepare(
    `SELECT u.* FROM sessions s JOIN users u ON u.id = s.user_id WHERE s.token_hash = ? AND s.expires_at > ?`,
  )
    .bind(await sha256(t), Date.now())
    .first();
  return row || null;
}

function requireUser(user) {
  if (!user) throw new HttpError(401, "Inicia sesión para continuar");
  return user;
}

function requireAdmin(user) {
  requireUser(user);
  if (user.role !== "admin") throw new HttpError(403, "Solo para el equipo de Seekers");
  return user;
}

// Cliente sobre el que se trabaja: el propio para clientes; el elegido para admins.
function scopeClient(user, url) {
  if (user.role === "admin") {
    const c = url.searchParams.get("client");
    if (!c) throw new HttpError(400, "Falta el cliente");
    return c;
  }
  if (!user.client_id) throw new HttpError(403, "Tu usuario no tiene un cliente asignado");
  return user.client_id;
}

async function ownedRow(env, table, id, clientId) {
  const row = await env.DB.prepare(`SELECT * FROM ${table} WHERE id = ? AND client_id = ?`).bind(id, clientId).first();
  if (!row) throw new HttpError(404, "No encontrado");
  return row;
}

// ---------------------------------------------------------------------------
// Rutas
// ---------------------------------------------------------------------------
async function handleApi(request, env, url, ctx) {
  const path = url.pathname.replace(/\/+$/, "");
  const method = request.method;
  const user = await currentUser(request, env);
  let m;

  // --- Autenticación -------------------------------------------------------
  if (path === "/api/auth/request" && method === "POST") {
    const { email: rawEmail, preview } = await body(request);
    // Vista previa: sin proveedor de correo, quien tenga la clave privada ve el código en pantalla
    const previewOk = Boolean(env.PREVIEW_KEY && preview && preview === env.PREVIEW_KEY && !env.EMAIL && !env.RESEND_API_KEY);
    const email = normEmail(rawEmail);
    if (!isEmail(email)) throw new HttpError(400, "Escribe un correo válido");

    let u = await env.DB.prepare("SELECT * FROM users WHERE email = ?").bind(email).first();
    if (!u && adminEmails(env).includes(email)) {
      await env.DB.prepare("INSERT INTO users (id, email, name, role) VALUES (?, ?, ?, 'admin')")
        .bind(uid(), email, "Equipo Seekers")
        .run();
      u = { email };
    }
    let devCode;
    if (u) {
      const code = String(crypto.getRandomValues(new Uint32Array(1))[0] % 1000000).padStart(6, "0");
      await env.DB.prepare(
        `INSERT INTO login_codes (email, code_hash, expires_at, attempts) VALUES (?, ?, ?, 0)
         ON CONFLICT(email) DO UPDATE SET code_hash = excluded.code_hash, expires_at = excluded.expires_at, attempts = 0`,
      )
        .bind(email, await sha256(`${email}:${code}`), Date.now() + CODE_MINUTES * 60000)
        .run();
      const via = await sendMail(env, { to: email, ...codeEmail(code) }, previewOk);
      if (via === "dev") devCode = code;
    }
    // Misma respuesta exista o no el usuario, para no revelar quién es cliente.
    return json({ ok: true, ...(devCode ? { devCode } : {}) });
  }

  if (path === "/api/auth/verify" && method === "POST") {
    const { email: rawEmail, code } = await body(request);
    const email = normEmail(rawEmail);
    const row = await env.DB.prepare("SELECT * FROM login_codes WHERE email = ?").bind(email).first();
    if (!row || row.expires_at < Date.now() || row.attempts >= 5) throw new HttpError(400, "El código venció. Pide uno nuevo.");
    if (row.code_hash !== (await sha256(`${email}:${String(code || "").trim()}`))) {
      await env.DB.prepare("UPDATE login_codes SET attempts = attempts + 1 WHERE email = ?").bind(email).run();
      throw new HttpError(400, "Código incorrecto");
    }
    const u = await env.DB.prepare("SELECT * FROM users WHERE email = ?").bind(email).first();
    if (!u) throw new HttpError(400, "Código incorrecto");
    const t = token();
    await env.DB.batch([
      env.DB.prepare("DELETE FROM login_codes WHERE email = ?").bind(email),
      env.DB.prepare("DELETE FROM sessions WHERE expires_at < ?").bind(Date.now()),
      env.DB.prepare("INSERT INTO sessions (token_hash, user_id, expires_at) VALUES (?, ?, ?)").bind(
        await sha256(t),
        u.id,
        Date.now() + SESSION_DAYS * 86400000,
      ),
    ]);
    const secure = url.protocol === "https:" ? "; Secure" : "";
    return json({ ok: true }, 200, {
      "set-cookie": `ss_session=${t}; Path=/; HttpOnly; SameSite=Lax; Max-Age=${SESSION_DAYS * 86400}${secure}`,
    });
  }

  if (path === "/api/auth/logout" && method === "POST") {
    const t = cookie(request, "ss_session");
    if (t) await env.DB.prepare("DELETE FROM sessions WHERE token_hash = ?").bind(await sha256(t)).run();
    return json({ ok: true }, 200, { "set-cookie": "ss_session=; Path=/; HttpOnly; SameSite=Lax; Max-Age=0" });
  }

  // --- Propuesta pública (prospectos, sin cuenta) --------------------------
  if ((m = path.match(/^\/api\/public\/proposals\/([\w-]+)$/)) && method === "GET") {
    const p = await env.DB.prepare(
      `SELECT p.*, c.name AS client_name FROM proposals p LEFT JOIN clients c ON c.id = p.client_id WHERE share_token = ? AND status != 'draft'`,
    )
      .bind(m[1])
      .first();
    if (!p) throw new HttpError(404, "Propuesta no encontrada");
    const isTeam = user && user.role === "admin";
    if (!isTeam) {
      await env.DB.prepare(
        `UPDATE proposals SET views = views + 1, status = CASE WHEN status = 'sent' THEN 'viewed' ELSE status END WHERE id = ?`,
      )
        .bind(p.id)
        .run();
    }
    return json({ proposal: publicProposal(p), booking: env.BOOKING_URL || null });
  }

  if ((m = path.match(/^\/api\/public\/proposals\/([\w-]+)\/respond$/)) && method === "POST") {
    const p = await env.DB.prepare("SELECT * FROM proposals WHERE share_token = ? AND status != 'draft'").bind(m[1]).first();
    if (!p) throw new HttpError(404, "Propuesta no encontrada");
    const { decision, note, name } = await body(request);
    await respondProposal(env, p, decision, note, user, name);
    return json({ ok: true });
  }

  if ((m = path.match(/^\/api\/public\/video\/([\w-]+)$/)) && method === "GET") {
    const p = await env.DB.prepare("SELECT video_key FROM proposals WHERE share_token = ? AND status != 'draft'").bind(m[1]).first();
    if (!p || !p.video_key) throw new HttpError(404, "Video no encontrado");
    return serveObject(env, request, p.video_key, null, true);
  }

  // --- Instagram: retorno de OAuth -----------------------------------------
  if (path === "/api/instagram/callback" && method === "GET") {
    return instagramCallback(request, env, url, user);
  }

  // A partir de aquí todo requiere sesión.
  requireUser(user);

  if (path === "/api/me" && method === "GET") {
    const client = user.client_id
      ? await env.DB.prepare("SELECT * FROM clients WHERE id = ?").bind(user.client_id).first()
      : null;
    const clients =
      user.role === "admin" ? await all(env.DB.prepare("SELECT * FROM clients ORDER BY name")) : client ? [client] : [];
    return json({
      user: { id: user.id, email: user.email, name: user.name, role: user.role, client_id: user.client_id },
      clients,
      booking: env.BOOKING_URL || null,
      instagramReady: Boolean(env.META_APP_ID && env.META_APP_SECRET),
    });
  }

  // --- Resumen -------------------------------------------------------------
  if (path === "/api/overview" && method === "GET") {
    const cid = scopeClient(user, url);
    const today = new Date().toISOString().slice(0, 10);
    const [nextShoots, proposals, deliverables, metrics, requests] = await Promise.all([
      all(env.DB.prepare("SELECT * FROM shoots WHERE client_id = ? AND date >= ? AND status != 'cancelled' ORDER BY date, start_time LIMIT 3").bind(cid, today)),
      all(env.DB.prepare("SELECT id, title, status, created_at FROM proposals WHERE client_id = ? AND status != 'draft' ORDER BY created_at DESC LIMIT 5").bind(cid)),
      all(env.DB.prepare("SELECT * FROM deliverables WHERE client_id = ? ORDER BY created_at DESC LIMIT 6").bind(cid)),
      all(env.DB.prepare("SELECT * FROM metrics WHERE client_id = ? ORDER BY date DESC LIMIT 60").bind(cid)),
      all(env.DB.prepare("SELECT id, title, status, created_at FROM requests WHERE client_id = ? ORDER BY created_at DESC LIMIT 5").bind(cid)),
    ]);
    const pendingReview = await env.DB.prepare(
      "SELECT COUNT(*) AS n FROM deliverables WHERE client_id = ? AND status = 'in_review'",
    )
      .bind(cid)
      .first();
    return json({ nextShoots, proposals, deliverables, metrics: metrics.reverse(), requests, pendingReview: pendingReview.n });
  }

  // --- Propuestas ----------------------------------------------------------
  if (path === "/api/proposals" && method === "GET") {
    const cid = scopeClient(user, url);
    const filter = user.role === "admin" ? "" : "AND status != 'draft'";
    return json({
      items: await all(
        env.DB.prepare(
          `SELECT id, title, summary, status, investment, video_url, video_key IS NOT NULL AS has_video, share_token, views, created_at, responded_at
           FROM proposals WHERE client_id = ? ${filter} ORDER BY created_at DESC`,
        ).bind(cid),
      ),
    });
  }

  if ((m = path.match(/^\/api\/proposals\/(\w+)\/respond$/)) && method === "POST") {
    const cid = scopeClient(user, url);
    const p = await ownedRow(env, "proposals", m[1], cid);
    const { decision, note } = await body(request);
    await respondProposal(env, p, decision, note, user);
    return json({ ok: true });
  }

  // --- Rodajes -------------------------------------------------------------
  if (path === "/api/shoots" && method === "GET") {
    const cid = scopeClient(user, url);
    const items = await all(env.DB.prepare("SELECT * FROM shoots WHERE client_id = ? ORDER BY date, start_time").bind(cid));
    return json({ items: items.map((s) => ({ ...s, checklist: safeJson(s.checklist, []) })) });
  }

  if ((m = path.match(/^\/api\/shoots\/(\w+)\/confirm$/)) && method === "POST") {
    const cid = scopeClient(user, url);
    await ownedRow(env, "shoots", m[1], cid);
    await env.DB.prepare("UPDATE shoots SET status = 'confirmed' WHERE id = ? AND status = 'scheduled'").bind(m[1]).run();
    await addComment(env, "shoot", m[1], user, "Confirmó el rodaje.");
    return json({ ok: true });
  }

  if ((m = path.match(/^\/api\/shoots\/(\w+)\/checklist$/)) && method === "POST") {
    const cid = scopeClient(user, url);
    const s = await ownedRow(env, "shoots", m[1], cid);
    const { index, done } = await body(request);
    const list = safeJson(s.checklist, []);
    if (!list[index]) throw new HttpError(400, "Ítem inválido");
    list[index].done = Boolean(done);
    await env.DB.prepare("UPDATE shoots SET checklist = ? WHERE id = ?").bind(JSON.stringify(list), m[1]).run();
    return json({ ok: true, checklist: list });
  }

  // --- Entregables ---------------------------------------------------------
  if (path === "/api/deliverables" && method === "GET") {
    const cid = scopeClient(user, url);
    return json({
      items: await all(
        env.DB.prepare(
          `SELECT d.*, s.title AS shoot_title,
                  (SELECT COUNT(*) FROM comments c WHERE c.entity = 'deliverable' AND c.entity_id = d.id) AS comments
           FROM deliverables d LEFT JOIN shoots s ON s.id = d.shoot_id
           WHERE d.client_id = ? ORDER BY d.created_at DESC`,
        ).bind(cid),
      ),
    });
  }

  if ((m = path.match(/^\/api\/deliverables\/(\w+)\/review$/)) && method === "POST") {
    const cid = scopeClient(user, url);
    await ownedRow(env, "deliverables", m[1], cid);
    const { decision, note } = await body(request);
    if (!["approved", "changes"].includes(decision)) throw new HttpError(400, "Decisión inválida");
    if (decision === "changes" && !String(note || "").trim()) throw new HttpError(400, "Cuéntanos qué cambiar");
    await env.DB.prepare("UPDATE deliverables SET status = ? WHERE id = ?").bind(decision, m[1]).run();
    await addComment(env, "deliverable", m[1], user, decision === "approved" ? `Aprobó la pieza.${note ? " " + note : ""}` : note);
    ctx.waitUntil(notifyTeam(env, `${user.email} ${decision === "approved" ? "aprobó" : "pidió cambios en"} un entregable`, note || ""));
    return json({ ok: true });
  }

  // --- Comentarios ---------------------------------------------------------
  if (path === "/api/comments") {
    const cid = scopeClient(user, url);
    const entity = url.searchParams.get("entity");
    const id = url.searchParams.get("id");
    const tables = { deliverable: "deliverables", proposal: "proposals", request: "requests", shoot: "shoots" };
    if (!tables[entity]) throw new HttpError(400, "Entidad inválida");
    await ownedRow(env, tables[entity], id, cid);
    if (method === "GET") {
      return json({
        items: await all(env.DB.prepare("SELECT * FROM comments WHERE entity = ? AND entity_id = ? ORDER BY created_at").bind(entity, id)),
      });
    }
    if (method === "POST") {
      const { text } = await body(request);
      if (!String(text || "").trim()) throw new HttpError(400, "Escribe un comentario");
      await addComment(env, entity, id, user, String(text).trim().slice(0, 4000));
      if (user.role !== "admin") ctx.waitUntil(notifyTeam(env, `Nuevo comentario de ${user.email}`, text));
      return json({ ok: true });
    }
  }

  // --- Métricas ------------------------------------------------------------
  if (path === "/api/metrics" && method === "GET") {
    const cid = scopeClient(user, url);
    const days = Math.min(Number(url.searchParams.get("days")) || 90, 365);
    const since = new Date(Date.now() - days * 86400000).toISOString().slice(0, 10);
    const [items, ig] = await Promise.all([
      all(env.DB.prepare("SELECT * FROM metrics WHERE client_id = ? AND date >= ? ORDER BY date").bind(cid, since)),
      env.DB.prepare("SELECT username, last_sync FROM instagram_links WHERE client_id = ?").bind(cid).first(),
    ]);
    return json({ items, instagram: ig || null });
  }

  if (path === "/api/instagram/connect" && method === "GET") {
    const cid = scopeClient(user, url);
    if (!env.META_APP_ID) throw new HttpError(400, "La conexión con Instagram aún no está configurada");
    const state = token(18);
    await env.DB.prepare("INSERT INTO login_codes (email, code_hash, expires_at) VALUES (?, ?, ?)")
      .bind(`ig:${state}`, cid, Date.now() + 15 * 60000)
      .run();
    const auth = new URL("https://www.instagram.com/oauth/authorize");
    auth.searchParams.set("client_id", env.META_APP_ID);
    auth.searchParams.set("redirect_uri", `${url.origin}/api/instagram/callback`);
    auth.searchParams.set("response_type", "code");
    auth.searchParams.set("scope", "instagram_business_basic,instagram_business_manage_insights");
    auth.searchParams.set("state", state);
    return Response.redirect(auth.toString(), 302);
  }

  if (path === "/api/instagram/sync" && method === "POST") {
    const cid = scopeClient(user, url);
    const link = await env.DB.prepare("SELECT * FROM instagram_links WHERE client_id = ?").bind(cid).first();
    if (!link) throw new HttpError(400, "Este cliente no tiene Instagram conectado");
    const n = await syncInstagram(env, link, 30);
    return json({ ok: true, days: n });
  }

  // --- Solicitudes (briefs) ------------------------------------------------
  if (path === "/api/requests") {
    const cid = scopeClient(user, url);
    if (method === "GET") {
      return json({ items: await all(env.DB.prepare("SELECT * FROM requests WHERE client_id = ? ORDER BY created_at DESC").bind(cid)) });
    }
    if (method === "POST") {
      const b = await body(request);
      if (!String(b.title || "").trim()) throw new HttpError(400, "Ponle un título a la solicitud");
      const id = uid();
      await env.DB.prepare(
        "INSERT INTO requests (id, client_id, user_id, title, type, description, goal, deadline) VALUES (?, ?, ?, ?, ?, ?, ?, ?)",
      )
        .bind(id, cid, user.id, b.title.trim(), b.type || null, b.description || null, b.goal || null, b.deadline || null)
        .run();
      ctx.waitUntil(notifyTeam(env, `Nueva solicitud: ${b.title}`, `${user.email}\n\n${b.description || ""}`));
      return json({ ok: true, id });
    }
  }

  // --- Cerebro de marca ----------------------------------------------------
  if (path === "/api/brand") {
    const cid = scopeClient(user, url);
    if (method === "GET") {
      const row = await env.DB.prepare("SELECT * FROM brand WHERE client_id = ?").bind(cid).first();
      return json({ data: row ? safeJson(row.data, {}) : {}, updated_at: row ? row.updated_at : null });
    }
    if (method === "PUT") {
      const b = await body(request);
      const data = JSON.stringify(b.data || {}).slice(0, 100000);
      await env.DB.prepare(
        `INSERT INTO brand (client_id, data, updated_at) VALUES (?, ?, datetime('now'))
         ON CONFLICT(client_id) DO UPDATE SET data = excluded.data, updated_at = excluded.updated_at`,
      )
        .bind(cid, data)
        .run();
      return json({ ok: true });
    }
  }

  // --- Administración ------------------------------------------------------
  if (path.startsWith("/api/admin/")) return handleAdmin(request, env, url, requireAdmin(user), path, method);

  throw new HttpError(404, "Ruta no encontrada");
}

// Campos editables por tabla en el panel de administración
const ADMIN_TABLES = {
  clients: ["name", "instagram", "city", "color"],
  users: ["email", "name", "role", "client_id"],
  prospects: ["name", "contact_name", "contact_role", "email", "phone", "instagram", "city", "country", "segment", "source", "stage", "value", "currency", "next_action", "next_action_date", "notes", "client_id"],
  proposals: ["client_id", "prospect_id", "prospect_name", "title", "summary", "body", "video_url", "video_key", "investment", "status"],
  shoots: ["client_id", "title", "date", "start_time", "end_time", "location", "notes", "checklist", "status"],
  deliverables: ["client_id", "shoot_id", "title", "kind", "file_key", "file_name", "file_size", "content_type", "url", "version", "status"],
  requests: ["status"],
};

async function handleAdmin(request, env, url, user, path, method) {
  let m;

  // Subida de archivos a R2 (el cuerpo es el archivo)
  if (path === "/api/admin/upload" && method === "PUT") {
    if (!env.FILES) throw new HttpError(400, "El almacenamiento de archivos (R2) no está activado");
    const name = (url.searchParams.get("name") || "archivo").replace(/[^\w.\- ]+/g, "_").slice(0, 120);
    const key = `${uid()}/${name}`;
    const type = request.headers.get("content-type") || "application/octet-stream";
    const obj = await env.FILES.put(key, request.body, { httpMetadata: { contentType: type } });
    return json({ key, name, size: obj.size, type });
  }

  // --- CRM ---------------------------------------------------------------
  if (path === "/api/admin/prospects" && method === "GET") {
    return json({
      items: await all(
        env.DB.prepare(
          `SELECT p.*, (SELECT body FROM activities a WHERE a.prospect_id = p.id ORDER BY a.created_at DESC LIMIT 1) AS last_activity,
                  (SELECT created_at FROM activities a WHERE a.prospect_id = p.id ORDER BY a.created_at DESC LIMIT 1) AS last_activity_at,
                  (SELECT COUNT(*) FROM proposals pr WHERE pr.prospect_id = p.id) AS proposals
           FROM prospects p ORDER BY CASE WHEN p.next_action_date IS NULL THEN 1 ELSE 0 END, p.next_action_date, p.updated_at DESC`,
        ),
      ),
    });
  }

  if ((m = path.match(/^\/api\/admin\/prospects\/(\w+)\/activities$/))) {
    if (method === "GET") {
      return json({ items: await all(env.DB.prepare("SELECT * FROM activities WHERE prospect_id = ? ORDER BY created_at DESC").bind(m[1])) });
    }
    if (method === "POST") {
      const b = await body(request);
      if (!String(b.body || "").trim()) throw new HttpError(400, "Escribe la actividad");
      await env.DB.batch([
        env.DB.prepare("INSERT INTO activities (id, prospect_id, type, body, author) VALUES (?, ?, ?, ?, ?)").bind(uid(), m[1], b.type || "note", String(b.body).trim(), user.name || user.email),
        env.DB.prepare("UPDATE prospects SET updated_at = datetime('now') WHERE id = ?").bind(m[1]),
      ]);
      return json({ ok: true });
    }
  }

  if ((m = path.match(/^\/api\/admin\/prospects\/(\w+)\/stage$/)) && method === "POST") {
    const { stage } = await body(request);
    const labels = { lead: "Lead", contacted: "Contactado", meeting: "Reunión", proposal: "Propuesta", won: "Ganado", lost: "Perdido" };
    if (!labels[stage]) throw new HttpError(400, "Etapa inválida");
    await env.DB.batch([
      env.DB.prepare("UPDATE prospects SET stage = ?, updated_at = datetime('now') WHERE id = ?").bind(stage, m[1]),
      env.DB.prepare("INSERT INTO activities (id, prospect_id, type, body, author) VALUES (?, ?, 'stage', ?, ?)").bind(uid(), m[1], `Pasó a ${labels[stage]}`, user.name || user.email),
    ]);
    return json({ ok: true });
  }

  if ((m = path.match(/^\/api\/admin\/prospects\/(\w+)\/convert$/)) && method === "POST") {
    const p = await env.DB.prepare("SELECT * FROM prospects WHERE id = ?").bind(m[1]).first();
    if (!p) throw new HttpError(404, "Prospecto no encontrado");
    if (p.client_id) return json({ ok: true, client_id: p.client_id });
    const cid = uid();
    await env.DB.batch([
      env.DB.prepare("INSERT INTO clients (id, name, instagram, city) VALUES (?, ?, ?, ?)").bind(cid, p.name, p.instagram, p.city),
      env.DB.prepare("UPDATE prospects SET client_id = ?, stage = 'won', updated_at = datetime('now') WHERE id = ?").bind(cid, p.id),
      env.DB.prepare("UPDATE proposals SET client_id = ? WHERE prospect_id = ? AND client_id IS NULL").bind(cid, p.id),
      env.DB.prepare("INSERT INTO activities (id, prospect_id, type, body, author) VALUES (?, ?, 'stage', 'Se convirtió en cliente', ?)").bind(uid(), p.id, user.name || user.email),
    ]);
    if (p.email) {
      await env.DB.prepare("INSERT OR IGNORE INTO users (id, email, name, role, client_id) VALUES (?, ?, ?, 'client', ?)")
        .bind(uid(), normEmail(p.email), p.contact_name || null, cid)
        .run();
    }
    return json({ ok: true, client_id: cid });
  }

  if (path === "/api/admin/requests" && method === "GET") {
    return json({
      items: await all(
        env.DB.prepare(
          "SELECT r.*, c.name AS client_name FROM requests r JOIN clients c ON c.id = r.client_id ORDER BY r.created_at DESC LIMIT 100",
        ),
      ),
    });
  }

  if (path === "/api/admin/proposals" && method === "GET") {
    return json({
      items: await all(
        env.DB.prepare(
          "SELECT p.*, c.name AS client_name FROM proposals p LEFT JOIN clients c ON c.id = p.client_id ORDER BY p.created_at DESC",
        ),
      ),
    });
  }

  if (path === "/api/admin/users" && method === "GET") {
    return json({
      items: await all(env.DB.prepare("SELECT u.*, c.name AS client_name FROM users u LEFT JOIN clients c ON c.id = u.client_id ORDER BY u.role, u.email")),
    });
  }

  if (path === "/api/admin/metrics" && method === "POST") {
    const b = await body(request);
    if (!b.client_id || !/^\d{4}-\d{2}-\d{2}$/.test(b.date || "")) throw new HttpError(400, "Faltan cliente o fecha");
    await upsertMetrics(env, b.client_id, b.date, b, "manual");
    return json({ ok: true });
  }

  if ((m = path.match(/^\/api\/admin\/(\w+)$/)) && method === "POST" && ADMIN_TABLES[m[1]]) {
    const table = m[1];
    const b = await body(request);
    const fields = ADMIN_TABLES[table].filter((f) => b[f] !== undefined && b[f] !== "");
    const values = fields.map((f) => normalizeField(f, b[f]));
    const id = uid();
    const extra = table === "proposals" ? ["share_token"] : [];
    const extraValues = table === "proposals" ? [token(12)] : [];
    await env.DB.prepare(
      `INSERT INTO ${table} (id, ${[...fields, ...extra].join(", ")}) VALUES (?, ${[...fields, ...extra].map(() => "?").join(", ")})`,
    )
      .bind(id, ...values, ...extraValues)
      .run();
    if (table === "users" && b.invite) {
      await sendMail(env, {
        to: normEmail(b.email),
        subject: "Te damos la bienvenida a Seekers Studio",
        text: `Ya tienes acceso a Seekers Studio, el espacio donde verás propuestas, rodajes, entregables y métricas. Entra en ${url.origin} con este correo.`,
        html: `<div style="font-family:Arial,sans-serif;background:#211828;color:#fffbee;padding:32px;border-radius:16px;max-width:460px"><h1 style="font-size:22px;margin:0 0 12px">Bienvenido a Seekers Studio</h1><p style="opacity:.85">Aquí verás propuestas, rodajes, entregables y métricas de tu marca.</p><p><a href="${url.origin}" style="display:inline-block;background:#eaf205;color:#211828;padding:12px 20px;border-radius:999px;font-weight:bold;text-decoration:none">Entrar</a></p><p style="font-size:13px;opacity:.7">Usa este mismo correo; te enviaremos un código para entrar.</p></div>`,
      }).catch((e) => console.log("invitación no enviada", e.message));
    }
    return json({ ok: true, id });
  }

  if ((m = path.match(/^\/api\/admin\/(\w+)\/(\w+)$/)) && ADMIN_TABLES[m[1]]) {
    const [, table, id] = m;
    if (method === "PATCH") {
      const b = await body(request);
      const fields = ADMIN_TABLES[table].filter((f) => b[f] !== undefined);
      if (!fields.length) throw new HttpError(400, "Nada que actualizar");
      await env.DB.prepare(`UPDATE ${table} SET ${fields.map((f) => `${f} = ?`).join(", ")} WHERE id = ?`)
        .bind(...fields.map((f) => normalizeField(f, b[f])), id)
        .run();
      return json({ ok: true });
    }
    if (method === "DELETE") {
      if (table === "deliverables" && env.FILES) {
        const d = await env.DB.prepare("SELECT file_key FROM deliverables WHERE id = ?").bind(id).first();
        if (d && d.file_key) await env.FILES.delete(d.file_key);
      }
      await env.DB.prepare(`DELETE FROM ${table} WHERE id = ?`).bind(id).run();
      return json({ ok: true });
    }
  }

  throw new HttpError(404, "Ruta no encontrada");
}

function normalizeField(field, value) {
  if (value === "" || value === null) return null;
  if (field === "checklist") {
    if (typeof value === "string") {
      return JSON.stringify(
        value
          .split("\n")
          .map((t) => t.trim())
          .filter(Boolean)
          .map((text) => ({ text, done: false })),
      );
    }
    return JSON.stringify(value);
  }
  if (field === "email") return normEmail(value);
  return value;
}

function safeJson(text, fallback) {
  try {
    return JSON.parse(text);
  } catch {
    return fallback;
  }
}

function publicProposal(p) {
  return {
    id: p.id,
    title: p.title,
    summary: p.summary,
    body: p.body,
    video_url: p.video_url,
    has_video: Boolean(p.video_key),
    investment: p.investment,
    status: p.status,
    prospect_name: p.prospect_name || p.client_name,
    share_token: p.share_token,
    created_at: p.created_at,
  };
}

async function respondProposal(env, p, decision, note, user, name) {
  if (!["approved", "changes"].includes(decision)) throw new HttpError(400, "Decisión inválida");
  await env.DB.prepare("UPDATE proposals SET status = ?, response_note = ?, responded_at = datetime('now') WHERE id = ?")
    .bind(decision, note || null, p.id)
    .run();
  const who = user ? user.email : name || "Prospecto";
  await env.DB.prepare("INSERT INTO comments (id, entity, entity_id, user_id, author, body) VALUES (?, 'proposal', ?, ?, ?, ?)")
    .bind(uid(), p.id, user ? user.id : null, who, decision === "approved" ? `Aprobó la propuesta.${note ? " " + note : ""}` : note || "Pidió ajustes.")
    .run();
  await notifyTeam(env, `${who} ${decision === "approved" ? "aprobó" : "pidió ajustes en"} la propuesta "${p.title}"`, note || "").catch(() => {});
}

async function addComment(env, entity, id, user, text) {
  await env.DB.prepare("INSERT INTO comments (id, entity, entity_id, user_id, author, body) VALUES (?, ?, ?, ?, ?, ?)")
    .bind(uid(), entity, id, user.id, user.name || user.email, text)
    .run();
}

async function notifyTeam(env, subject, text) {
  const to = adminEmails(env)[0];
  if (!to) return;
  try {
    await sendMail(env, { to, subject: `[Seekers Studio] ${subject}`, text, html: `<p>${escapeHtml(text).replace(/\n/g, "<br>")}</p>` });
  } catch (e) {
    console.log("aviso no enviado", e.message);
  }
}

const escapeHtml = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);

// ---------------------------------------------------------------------------
// Archivos (R2)
// ---------------------------------------------------------------------------
async function serveObject(env, request, key, downloadName, inline = false) {
  if (!env.FILES) throw new HttpError(404, "Archivo no disponible");
  const range = request.headers.get("range");
  const obj = await env.FILES.get(key, range ? { range: request.headers } : {});
  if (!obj) throw new HttpError(404, "Archivo no encontrado");
  const headers = new Headers();
  obj.writeHttpMetadata(headers);
  headers.set("etag", obj.httpEtag);
  headers.set("accept-ranges", "bytes");
  headers.set("cache-control", "private, max-age=3600");
  if (downloadName && !inline) headers.set("content-disposition", `attachment; filename*=UTF-8''${encodeURIComponent(downloadName)}`);
  if (range && obj.range) {
    const start = obj.range.offset ?? 0;
    const len = obj.range.length ?? obj.size - start;
    headers.set("content-range", `bytes ${start}-${start + len - 1}/${obj.size}`);
    headers.set("content-length", String(len));
    return new Response(obj.body, { status: 206, headers });
  }
  headers.set("content-length", String(obj.size));
  return new Response(obj.body, { headers });
}

async function handleFiles(request, env, url) {
  const user = requireUser(await currentUser(request, env));
  const m = url.pathname.match(/^\/files\/(deliverable|proposal)\/(\w+)$/);
  if (!m) throw new HttpError(404, "No encontrado");
  const table = m[1] === "deliverable" ? "deliverables" : "proposals";
  const row = await env.DB.prepare(`SELECT * FROM ${table} WHERE id = ?`).bind(m[2]).first();
  if (!row || (user.role !== "admin" && row.client_id !== user.client_id)) throw new HttpError(404, "No encontrado");
  const key = m[1] === "deliverable" ? row.file_key : row.video_key;
  if (!key) throw new HttpError(404, "Sin archivo");
  return serveObject(env, request, key, row.file_name || null, url.searchParams.get("dl") !== "1");
}

// ---------------------------------------------------------------------------
// Instagram (API de Instagram con inicio de sesión de Instagram)
// ---------------------------------------------------------------------------
async function instagramCallback(request, env, url, user) {
  const back = (msg) => Response.redirect(`${url.origin}/metricas?ig=${encodeURIComponent(msg)}`, 302);
  const code = url.searchParams.get("code");
  const state = url.searchParams.get("state");
  if (!code || !state) return back("cancelado");
  const st = await env.DB.prepare("SELECT * FROM login_codes WHERE email = ?").bind(`ig:${state}`).first();
  await env.DB.prepare("DELETE FROM login_codes WHERE email = ?").bind(`ig:${state}`).run();
  if (!st || st.expires_at < Date.now()) return back("vencido");
  const clientId = st.code_hash;

  const form = new URLSearchParams({
    client_id: env.META_APP_ID,
    client_secret: env.META_APP_SECRET,
    grant_type: "authorization_code",
    redirect_uri: `${url.origin}/api/instagram/callback`,
    code,
  });
  const short = await (await fetch("https://api.instagram.com/oauth/access_token", { method: "POST", body: form })).json();
  if (!short.access_token) return back("error");
  const long = await (
    await fetch(
      `https://graph.instagram.com/access_token?grant_type=ig_exchange_token&client_secret=${encodeURIComponent(env.META_APP_SECRET)}&access_token=${encodeURIComponent(short.access_token)}`,
    )
  ).json();
  const accessToken = long.access_token || short.access_token;
  const me = await (await fetch(`${IG_API}/me?fields=user_id,username&access_token=${encodeURIComponent(accessToken)}`)).json();
  await env.DB.prepare(
    `INSERT INTO instagram_links (client_id, ig_user_id, username, access_token, token_expires_at) VALUES (?, ?, ?, ?, ?)
     ON CONFLICT(client_id) DO UPDATE SET ig_user_id = excluded.ig_user_id, username = excluded.username, access_token = excluded.access_token, token_expires_at = excluded.token_expires_at`,
  )
    .bind(clientId, String(me.user_id || short.user_id), me.username || null, accessToken, Date.now() + (long.expires_in || 3600) * 1000)
    .run();
  const link = await env.DB.prepare("SELECT * FROM instagram_links WHERE client_id = ?").bind(clientId).first();
  try {
    await syncInstagram(env, link, 30);
  } catch (e) {
    console.log("sync inicial falló", e.message);
  }
  return back("conectado");
}

async function upsertMetrics(env, clientId, date, v, source) {
  const n = (x) => (x === undefined || x === null || x === "" ? null : Number(x));
  await env.DB.prepare(
    `INSERT INTO metrics (client_id, date, followers, reach, views, interactions, profile_visits, website_clicks, source)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
     ON CONFLICT(client_id, date) DO UPDATE SET
       followers = COALESCE(excluded.followers, followers), reach = COALESCE(excluded.reach, reach),
       views = COALESCE(excluded.views, views), interactions = COALESCE(excluded.interactions, interactions),
       profile_visits = COALESCE(excluded.profile_visits, profile_visits), website_clicks = COALESCE(excluded.website_clicks, website_clicks),
       source = excluded.source`,
  )
    .bind(clientId, date, n(v.followers), n(v.reach), n(v.views), n(v.interactions), n(v.profile_visits), n(v.website_clicks), source)
    .run();
}

async function syncInstagram(env, link, days = 2) {
  let accessToken = link.access_token;
  // Renueva el token largo cuando le quedan menos de 10 días
  if (link.token_expires_at && link.token_expires_at - Date.now() < 10 * 86400000) {
    const r = await (await fetch(`https://graph.instagram.com/refresh_access_token?grant_type=ig_refresh_token&access_token=${encodeURIComponent(accessToken)}`)).json();
    if (r.access_token) {
      accessToken = r.access_token;
      await env.DB.prepare("UPDATE instagram_links SET access_token = ?, token_expires_at = ? WHERE client_id = ?")
        .bind(accessToken, Date.now() + (r.expires_in || 0) * 1000, link.client_id)
        .run();
    }
  }
  const tk = encodeURIComponent(accessToken);
  const profile = await (await fetch(`${IG_API}/me?fields=followers_count&access_token=${tk}`)).json();
  const today = new Date().toISOString().slice(0, 10);
  if (profile.followers_count !== undefined) await upsertMetrics(env, link.client_id, today, { followers: profile.followers_count }, "instagram");

  let count = 0;
  for (let i = 1; i <= days; i++) {
    const day = new Date(Date.now() - i * 86400000);
    const date = day.toISOString().slice(0, 10);
    const since = Math.floor(Date.UTC(day.getUTCFullYear(), day.getUTCMonth(), day.getUTCDate()) / 1000);
    const until = since + 86400;
    const r = await (
      await fetch(
        `${IG_API}/${link.ig_user_id}/insights?metric=reach,views,total_interactions,profile_views,website_clicks&period=day&metric_type=total_value&since=${since}&until=${until}&access_token=${tk}`,
      )
    ).json();
    if (!Array.isArray(r.data)) continue;
    const val = (name) => {
      const it = r.data.find((d) => d.name === name);
      return it && it.total_value ? it.total_value.value : null;
    };
    await upsertMetrics(
      env,
      link.client_id,
      date,
      { reach: val("reach"), views: val("views"), interactions: val("total_interactions"), profile_visits: val("profile_views"), website_clicks: val("website_clicks") },
      "instagram",
    );
    count++;
  }
  await env.DB.prepare("UPDATE instagram_links SET last_sync = datetime('now') WHERE client_id = ?").bind(link.client_id).run();
  return count;
}

// ---------------------------------------------------------------------------
// Entrada
// ---------------------------------------------------------------------------
export default {
  async fetch(request, env, ctx) {
    if (!env.ASSETS) env = { ...env, ASSETS: __assets };
    const url = new URL(request.url);
    try {
      if (url.pathname.startsWith("/api/")) {
        if (!["GET", "HEAD"].includes(request.method)) {
          // Protección CSRF: solo aceptamos escrituras desde el mismo origen
          const origin = request.headers.get("origin");
          if (origin && origin !== url.origin) throw new HttpError(403, "Origen no permitido");
        }
        return await handleApi(request, env, url, ctx);
      }
      if (url.pathname.startsWith("/files/")) return await handleFiles(request, env, url);
      return env.ASSETS.fetch(request);
    } catch (e) {
      if (e instanceof HttpError) return err(e.status, e.message);
      console.error(e);
      return err(500, "Algo salió mal. Intenta de nuevo.");
    }
  },

  // Sincronización diaria de Instagram
  async scheduled(event, env, ctx) {
    const links = await all(env.DB.prepare("SELECT * FROM instagram_links"));
    for (const link of links) {
      ctx.waitUntil(syncInstagram(env, link, 2).catch((e) => console.log("sync", link.client_id, e.message)));
    }
  },
};
