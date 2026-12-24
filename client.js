window.__ModuleLoader__.load({
  id: '@local/zhihui-diagnosis-workbench',
  // Cinnabar-and-gold Workbench appearance bundle: palette, startup curtain and product mark.
  factory(require) {
    const React = require('react')
    const h = React.createElement
    const { useEffect, useRef, useState } = React

    const SOURCE = '@local/zhihui-diagnosis-workbench'
    const PRODUCT_NAME = '智能诊断工作台'
    const ORIGINAL_PRODUCT_NAME = 'DeepSeek Harness'
    const SEAL_GLYPH = '诊'
    const INTRO_TITLE = ['智', '能', '诊', '断', '工', '作', '台']
    const INTRO_STATE = { played: false }

    /** Every palette value supplies both modes, as required by ThemeRuntime.overrideTokens. */
    const pair = (light, dark) => ({ light, dark })
    const TOKENS = {
      '--dsw-alias-bg-base': pair('#FBF3E5', '#180B0E'),
      '--dsw-alias-bg-document-preview': pair('#F8EEDF', '#1B0E11'),
      '--dsw-alias-label-document-preview': pair('#604437', '#D9BCA2'),
      '--dsw-alias-bg-presentation-stage': pair('#1F0C10', '#0D0506'),
      '--dsw-alias-bg-multi-select': pair('#F7E7D1', '#32191C'),
      '--dsw-alias-bg-module-platform': pair('#F5E8D3', '#281418'),
      '--dsw-alias-bg-mask-1': pair('rgba(38, 13, 10, 0.3)', 'rgba(0, 0, 0, 0.55)'),
      '--dsw-alias-bg-mask-2': pair('rgba(38, 13, 10, 0.15)', 'rgba(0, 0, 0, 0.22)'),
      '--dsw-alias-bg-mask-3': pair('rgba(30, 9, 8, 0.52)', 'rgba(0, 0, 0, 0.5)'),
      '--dsw-alias-bg-mask-photo': pair('rgba(23, 5, 5, 0.9)', 'rgba(0, 0, 0, 0.9)'),
      '--dsw-alias-bg-mask-drop': pair('rgba(255, 247, 234, 0.78)', 'rgba(36, 16, 18, 0.75)'),
      '--dsw-alias-bg-skeleton': pair('rgba(120, 49, 36, 0.08)', 'rgba(255, 211, 158, 0.08)'),
      '--dsw-alias-bg-layer-1': pair('#FFFBF3', '#231115'),
      '--dsw-alias-bg-layer-2': pair('#FFF6E8', '#2C161A'),
      '--dsw-alias-bg-layer-3': pair('#F9ECD8', '#371B20'),
      '--dsw-alias-bg-overlay': pair('#F1DFC7', '#3E1D22'),
      '--dsw-alias-border-l1': pair('#E7D4B4', 'rgba(243, 203, 139, 0.12)'),
      '--dsw-alias-border-l2-darkmode-thin': pair('#D9BE95', 'rgba(243, 203, 139, 0.12)'),
      '--dsw-alias-border-l2': pair('#D9BE95', 'rgba(243, 203, 139, 0.2)'),
      '--dsw-alias-border-l3': pair('#CBAA78', 'rgba(243, 203, 139, 0.29)'),
      '--dsw-alias-border-l4': pair('#B9925D', 'rgba(243, 203, 139, 0.38)'),
      '--dsw-alias-border-inverted': pair('rgba(255, 247, 230, 0.35)', 'rgba(255, 221, 170, 0.16)'),
      '--dsw-alias-border-inverted2': pair('rgba(255, 247, 230, 0.45)', 'rgba(255, 221, 170, 0.22)'),
      '--dsw-alias-border-selected': pair('#A62A22', '#DCA45A'),
      '--dsw-alias-brand-primary': pair('#A51D24', '#C84A3A'),
      '--dsw-alias-brand-primary-invert': pair('#FFF5E0', '#1B0C0F'),
      '--dsw-alias-brand-text': pair('#7D171D', '#F1CE91'),
      '--dsw-alias-brand-primary-new-colorprimary-new-color': pair('#B3271F', '#E0A55D'),
      '--dsw-alias-label-primary': pair('#2B1914', '#F8E8D2'),
      '--dsw-alias-label-primary-dimmed': pair('#4D2A20', '#F1D8B8'),
      '--dsw-alias-label-primary-bluish': pair('#8A1B20', '#F1CC90'),
      '--dsw-alias-label-primary-foreground': pair('#FFF8EA', '#FFF4E2'),
      '--dsw-alias-label-primary-inverted': pair('#FFF8EA', '#1B0C0F'),
      '--dsw-alias-label-secondary': pair('#6A4B3B', '#D4B796'),
      '--dsw-alias-label-tertiary': pair('#7C6052', '#BDA08B'),
      '--dsw-alias-label-caption': pair('#846857', '#A98B79'),
      '--dsw-alias-label-dimmed': pair('#CBB49A', '#6F5649'),
      '--dsw-alias-label-on-color': pair('#FFF7E7', '#FFF4E2'),
      '--dsw-alias-label-shimmer': pair('rgba(140, 75, 40, 0.26)', 'rgba(255, 237, 204, 0.42)'),
      '--dsw-alias-label-deep-diving': pair('#A24A2B', '#E8B07C'),
      '--dsw-alias-label-deep-diving-shimmer': pair('#D69A4A', '#F5D695'),
      '--dsw-alias-menu-icon': pair('#6B3B2B', '#E8CFB2'),
      '--dsw-alias-link': pair('#9E201B', '#EDA27C'),
      '--dsw-alias-state-business-primary': pair('#B1241C', '#E7A77E'),
      '--dsw-alias-state-business-tertiary': pair('#F6DFD1', '#4B2521'),
      '--dsw-alias-state-error-primary': pair('#B3261E', '#EE8A78'),
      '--dsw-alias-state-error-secondary': pair('#D35A4A', '#CD5B4A'),
      '--dsw-alias-state-idle-primary': pair('#BFA98E', '#765D4F'),
      '--dsw-alias-state-success-primary': pair('#2D7D5B', '#5BC79B'),
      '--dsw-alias-state-success-secondary': pair('#439774', '#7AD8AE'),
      '--dsw-alias-state-success-tertiary': pair('#E4F2E9', '#223E34'),
      '--dsw-alias-state-warn-primary': pair('#B77B25', '#E4AC54'),
      '--dsw-alias-state-warn-secondary': pair('#D7A34D', '#F0C476'),
      '--dsw-alias-state-warn-tertiary': pair('#F9EDD7', '#46301C'),
      '--dsw-alias-state-warn-label': pair('#875916', '#F1C57C'),
      '--dsw-alias-state-done-primary': pair('#8C5A24', '#D7A65E'),
      '--dsw-alias-appearance-selected-fill': pair('#F8E3D8', '#402222'),
      '--dsw-alias-appearance-selected-border': pair('#A62A22', '#DCA45A'),
      '--dsw-alias-button-primary-fill': pair('#A51D24', '#B54032'),
      '--dsw-alias-button-primary-hover': pair('#86171D', '#C64D3D'),
      '--dsw-alias-button-primary-dimmed': pair('#E2BEB0', '#5B2D2C'),
      '--dsw-alias-button-contrast-fill': pair('#6B2F20', '#F0D6AB'),
      '--dsw-alias-button-elevated-fill': pair('#FFFBF3', '#29151A'),
      '--dsw-alias-button-floating-fill': pair('#FFFBF3', '#2D171B'),
      '--dsw-alias-button-floating-hover': pair('#F8E8D2', '#3B1F21'),
      '--dsw-alias-button-ghost-active-fill': pair('#F6E1D6', '#482427'),
      '--dsw-alias-button-ghost-active-hover': pair('#F1D3C6', '#593033'),
      '--dsw-alias-button-ghost-active-border': pair('#BF6A5C', '#A97966'),
      '--dsw-alias-button-info-fill': pair('#AE2A20', '#C36B45'),
      '--dsw-alias-button-info-hover': pair('#921F19', '#D17D55'),
      '--dsw-alias-button-tool-bar-fill-invisible': pair('rgba(63, 35, 25, 0.28)', 'rgba(40, 20, 20, 0.36)'),
      '--dsw-alias-button-tool-bar-fill': pair('rgba(63, 35, 25, 0.48)', 'rgba(70, 38, 32, 0.55)'),
      '--dsw-alias-button-tool-bar-hover': pair('rgba(63, 35, 25, 0.62)', 'rgba(86, 49, 39, 0.68)'),
      '--dsw-alias-card-fill': pair('#FFF8EE', '#2C171B'),
      '--dsw-alias-card-fill-hover': pair('#F8ECDB', '#371D20'),
      '--dsw-alias-card-tile-fill': pair('rgba(255, 255, 255, 0.5)', 'rgba(255, 242, 220, 0.05)'),
      '--dsw-alias-chart-messages': pair('#B42B23', '#D9604F'),
      '--dsw-alias-chart-system': pair('#8B705D', '#B49B88'),
      '--dsw-alias-chart-tools': pair('#B68432', '#DFB370'),
      '--dsw-alias-trajectory-accent': pair('#A51D24', '#D99A53'),
      '--dsw-alias-hovercard-bg': pair('#481318', '#321317'),
      '--dsw-alias-hovercard-label-primary': pair('#FFF1D6', '#F8E6CB'),
      '--dsw-alias-hovercard-label-secondary': pair('#F0D7B7', '#DAB899'),
      '--dsw-alias-hovercard-label-tertiary': pair('#D4B593', '#B3947D'),
      '--dsw-alias-hovercard-state-done': pair('#E4AF64', '#E6B66D'),
      '--dsw-alias-hovercard-state-error': pair('#F29785', '#ED8D7B'),
      '--dsw-alias-toast-bg': pair('#58161C', '#49181E'),
      '--dsw-alias-toast-label': pair('#FFF3DD', '#FFF3DD'),
      '--dsw-alias-toast-action': pair('#F4CA8B', '#F3C888'),
      '--dsw-alias-tooltip-bg': pair('#401014', '#3A1115'),
      '--dsw-alias-tooltip-label': pair('#FFF3DD', '#FFF3DD'),
      '--dsw-alias-tooltip-key-bg': pair('#6B2A2B', '#61302F'),
      '--dsw-alias-scrollbar-bg-l1': pair('#D9C2A2', '#4A2B28'),
      '--dsw-alias-scrollbar-bg-l2': pair('#D2B893', '#53312D'),
      '--dsw-alias-scrollbar-hover-l1': pair('#B89A72', '#6E453E'),
      '--dsw-alias-scrollbar-hover-l2': pair('#AD8D65', '#7C5148'),
      '--dsw-alias-illustration-background': pair('#F8EFDF', '#28161A'),
      '--dsw-alias-illustration-backing': pair('#D9C09E', '#5B3B35'),
      '--dsw-alias-illustration-detail': pair('#B79A78', '#8F6A58'),
      '--dsw-alias-illustration-surface': pair('#F1DFC5', '#4A2E2B'),
      '--dsw-alias-illustration-inset': pair('#F1DFC5', '#4A2E2B'),
      '--dsw-alias-illustration-shadow': pair('#F1DFC5', '#4A2E2B'),
      '--dsw-alias-interactive-bg-hover': pair('rgba(123, 48, 33, 0.06)', 'rgba(255, 218, 170, 0.08)'),
      '--dsw-alias-interactive-bg-active': pair('rgba(123, 48, 33, 0.11)', 'rgba(255, 218, 170, 0.14)'),
      '--dsw-alias-interactive-bg-hover-accent': pair('rgba(123, 48, 33, 0.15)', 'rgba(255, 203, 143, 0.19)'),
      '--dsw-alias-interactive-bg-hover-danger': pair('rgba(178, 36, 28, 0.07)', 'rgba(236, 110, 95, 0.14)'),
      '--dsw-alias-interactive-bg-hover-solid': pair('#F7E9D4', '#351D20'),
      '--dsw-alias-switch-thumb': pair('#FFFBF3', '#F8E2C6'),
      '--dsw-alias-json-tree-hover': pair('rgba(112, 55, 34, 0.05)', 'rgba(255, 232, 199, 0.05)'),
      '--dsw-alias-json-tree-icon': pair('#8A6F5C', '#D3B99E'),
      '--dsw-alias-json-tree-keyword': pair('#9A2A24', '#F3B66F'),
      '--dsw-alias-json-tree-number': pair('#8A5320', '#D9B174'),
      '--dsw-alias-json-tree-property': pair('#7A2E3C', '#E8A6A1'),
      '--dsw-alias-json-tree-punctuation': pair('#3A2721', '#E7D1B8'),
      '--dsw-alias-json-tree-string': pair('#8E3A1F', '#EBC18D'),
      '--dsw-alias-markdown-code-block-banner': pair('#F3E2CA', '#291619'),
      '--dsw-alias-markdown-code-block': pair('#F8EDDB', '#1E1115'),
      '--dsw-alias-markdown-code-segment-selected': pair('#FFFBF3', '#351C20'),
      '--dsw-alias-markdown-code-segment-unselected': pair('#F3E3CA', '#231317'),
      '--dsw-alias-markdown-inline-code': pair('#F7E8D2', '#30191C'),
      '--dsw-alias-markdown-tag': pair('#F4E4CC', '#30191C'),
      '--dsw-alias-markdown-placeholder': pair('#FAF1E2', '#251418'),
      '--dsw-alias-markdown-citation': pair('#F1DFC5', '#3C2022'),
      '--dsw-specific-sidebar-fill': pair('#F7E9D2', '#200F13'),
      '--dsw-specific-sidebar-nav-item-active-accent': pair('#9F2620', '#D4A25D'),
      '--dsw-specific-sidebar-nav-item-active': pair('#F1D9BF', '#391C20'),
      '--dsw-specific-input-major': pair('#FFFBF4', '#2A1519'),
      '--dsw-specific-login-input': pair('#FFF9EE', '#271316'),
      '--dsw-specific-selector': pair('#F3E3CB', '#32191D'),
      '--dsw-specific-menu': pair('rgba(255, 248, 237, 0.93)', 'rgba(44, 24, 27, 0.94)'),
      '--dsw-menu-surface-fill': pair('rgba(255, 248, 237, 0.86)', 'rgba(44, 24, 27, 0.84)'),
      '--dsw-alias-menu-group-header-fill': pair('rgba(247, 233, 211, 0.95)', 'rgba(58, 31, 32, 0.95)'),
      '--dsw-specific-bubble': pair('#F8E2D7', '#3B1C20'),
      '--dsw-specific-bubble-highlight': pair('#EFCBB9', '#5A2D2B'),
      '--dsw-specific-tip': pair('#F7EAD8', '#32191C'),
      '--dsw-specific-guide-hero': pair('#D8BA8F', '#5B342E'),
      '--dsw-specific-sidebar-right-flash': pair('#C28A43', '#E1AE67'),
      '--dsw-specific-file-upload-track': pair('rgba(105, 53, 30, 0.1)', 'rgba(0, 0, 0, 0.1)'),
    }

    const CSS = `
html[data-zdw-theme="zhihui"] {
  --zdw-serif: "Noto Serif SC", "Source Han Serif SC", "Songti SC", "STSong", "SimSun", serif;
  --zdw-kai: "STKaiti", "KaiTi", "Kaiti SC", "FangSong", "Noto Serif SC", serif;
  --zdw-seal-fill: #9C1E24;
  --zdw-seal-line: #D8A75A;
  --zdw-seal-ink: #FFF3D9;
  --zdw-brand-ink: #7D161C;
  --zdw-gold: #B5833D;
  --zdw-gold-soft: #DDB56E;
}
html[data-zdw-theme="zhihui"] body[data-ds-dark-theme] {
  --zdw-seal-fill: #B5282C;
  --zdw-seal-line: #ECC27E;
  --zdw-seal-ink: #FFF1D5;
  --zdw-brand-ink: #F0CE92;
  --zdw-gold: #DCAE67;
  --zdw-gold-soft: #F2D49A;
}
html[data-zdw-theme="zhihui"] :is(h1, h2, h3, h4) {
  font-family: var(--zdw-serif);
}
.zdw-seal { display: block; flex: none; }
.zdw-brand-name {
  display: inline-flex;
  align-items: center;
  gap: 7px;
  color: var(--zdw-brand-ink);
  font-family: var(--zdw-serif);
  font-size: 17px;
  font-weight: 700;
  line-height: 24px;
  letter-spacing: 0.045em;
  white-space: nowrap;
}
.zdw-brand-name::after {
  content: "";
  width: 4px;
  height: 4px;
  background: var(--zdw-gold);
  transform: rotate(45deg);
  box-shadow: 0 0 0 2px color-mix(in srgb, var(--zdw-gold) 17%, transparent);
}
.zdw-hero-seal {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 32px;
  height: 32px;
  color: var(--zdw-brand-ink);
  animation: zdw-hero-mark-in 0.55s cubic-bezier(0.2, 0.8, 0.2, 1) both;
}
.zdw-hero-seal .zdw-seal {
  width: 32px;
  height: 32px;
  filter: drop-shadow(0 2px 2px rgba(86, 24, 15, 0.16));
}
@media (hover: hover) and (prefers-reduced-motion: no-preference) {
  .zdw-hero-seal:hover .zdw-seal { animation: zdw-seal-sway 1.5s ease-in-out infinite; }
}
@keyframes zdw-hero-mark-in {
  from { opacity: 0; transform: translateY(3px) scale(0.86); }
  to { opacity: 1; transform: translateY(0) scale(1); }
}
@keyframes zdw-seal-sway {
  0%, 100% { transform: rotate(0deg) scale(1); }
  35% { transform: rotate(-4deg) scale(1.04); }
  70% { transform: rotate(1.5deg) scale(1.01); }
}
/* The existing enterprise assistant already consumes DSH tokens. Unify its remaining hard-coded accents. */
html[data-zdw-theme="zhihui"] .nj-node { --nj-accent: var(--dsw-alias-brand-primary) !important; }

/* Frame-wide, non-interactive ribbon and hairline corners. */
.zdw-atmosphere {
  position: absolute;
  inset: 0;
  z-index: 0;
  overflow: hidden;
  pointer-events: none !important;
}
.zdw-atmosphere * { pointer-events: none !important; }
.zdw-atmosphere__ribbon {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  height: 3px;
  background: linear-gradient(90deg, transparent 0%, var(--zdw-gold) 15%, var(--dsw-alias-brand-primary) 33%, var(--zdw-gold-soft) 50%, var(--dsw-alias-brand-primary) 67%, var(--zdw-gold) 85%, transparent 100%);
  opacity: 0.92;
}
.zdw-atmosphere__ribbon--bottom {
  top: auto;
  bottom: 0;
  height: 2px;
  opacity: 0.42;
}
.zdw-atmosphere__corner {
  position: absolute;
  width: 44px;
  height: 44px;
  border: 0 solid var(--zdw-gold);
  opacity: 0.55;
}
.zdw-atmosphere__corner--tl { top: 8px; left: 8px; border-top-width: 1px; border-left-width: 1px; }
.zdw-atmosphere__corner--tr { top: 8px; right: 8px; border-top-width: 1px; border-right-width: 1px; }
.zdw-atmosphere__corner--bl { bottom: 8px; left: 8px; border-bottom-width: 1px; border-left-width: 1px; }
.zdw-atmosphere__corner--br { bottom: 8px; right: 8px; border-bottom-width: 1px; border-right-width: 1px; }

/* Startup curtain. It lives in shell.overlay, so it covers every column without touching host flow. */
.zdw-intro {
  position: absolute;
  inset: 0;
  z-index: 99999;
  display: flex;
  align-items: center;
  justify-content: center;
  overflow: hidden;
  isolation: isolate;
  background: radial-gradient(ellipse 90% 75% at 50% 38%, #A7272D 0%, #86161D 35%, #5E0C15 68%, #36060C 100%);
  color: #F9E6C4;
  font-family: var(--zdw-serif, "Noto Serif SC", "SimSun", serif);
  outline: none;
  pointer-events: auto !important;
  user-select: none;
  transition: opacity 0.48s ease, transform 0.48s ease, visibility 0s linear 0s;
}
.zdw-intro:focus { outline: none; }
.zdw-intro::before {
  content: "";
  position: absolute;
  inset: 0;
  z-index: 0;
  background-image:
    repeating-linear-gradient(45deg, transparent 0 18px, rgba(240, 198, 127, 0.075) 18px 19px),
    repeating-linear-gradient(-45deg, transparent 0 18px, rgba(240, 198, 127, 0.075) 18px 19px);
  -webkit-mask-image: radial-gradient(circle at 50% 48%, transparent 0 20%, #000 58%, #000 100%);
  mask-image: radial-gradient(circle at 50% 48%, transparent 0 20%, #000 58%, #000 100%);
  pointer-events: none;
}
.zdw-intro::after {
  content: "";
  position: absolute;
  inset: 0;
  z-index: 0;
  background:
    radial-gradient(circle at 50% 50%, rgba(255, 217, 152, 0.09), transparent 46%),
    linear-gradient(180deg, rgba(17, 3, 6, 0.5) 0%, transparent 18%, transparent 82%, rgba(17, 3, 6, 0.55) 100%);
  pointer-events: none;
}
.zdw-intro--leaving {
  opacity: 0;
  transform: scale(1.012);
  visibility: hidden;
  pointer-events: none !important;
  transition: opacity 0.48s ease, transform 0.48s ease, visibility 0s linear 0.48s;
}
.zdw-intro__doors {
  position: absolute;
  inset: 0;
  z-index: 4;
  display: flex;
  pointer-events: none;
}
.zdw-intro__door {
  position: relative;
  flex: 1 1 50%;
  overflow: hidden;
  background: linear-gradient(100deg, #36070D 0%, #651018 45%, #500B13 100%);
  box-shadow: inset 0 0 0 1px rgba(234, 193, 125, 0.16), 0 0 60px rgba(18, 2, 5, 0.5);
  will-change: transform;
}
.zdw-intro__door--left {
  transform-origin: left center;
  animation: zdw-door-left 1.05s cubic-bezier(0.7, 0, 0.18, 1) 0.45s both;
}
.zdw-intro__door--right {
  transform-origin: right center;
  animation: zdw-door-right 1.05s cubic-bezier(0.7, 0, 0.18, 1) 0.45s both;
}
.zdw-intro__door::before {
  content: "";
  position: absolute;
  inset: 16px;
  border: 1px solid rgba(241, 203, 143, 0.26);
  pointer-events: none;
}
.zdw-intro__door::after {
  content: "";
  position: absolute;
  top: 0;
  bottom: 0;
  width: 1px;
  background: linear-gradient(180deg, transparent, rgba(247, 212, 151, 0.82) 20%, #F2CB8A 50%, rgba(247, 212, 151, 0.82) 80%, transparent);
  box-shadow: 0 0 24px rgba(246, 204, 135, 0.55);
}
.zdw-intro__door--left::after { right: 0; }
.zdw-intro__door--right::after { left: 0; }
.zdw-intro__door-glyph {
  position: absolute;
  inset: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  color: rgba(243, 205, 141, 0.78);
  font-family: var(--zdw-kai, "KaiTi", "SimSun", serif);
  font-size: clamp(84px, 18vw, 220px);
  line-height: 1;
  text-shadow: 0 0 34px rgba(243, 197, 121, 0.25);
}
.zdw-intro__door--left .zdw-intro__door-glyph { transform: translateX(-10%); }
.zdw-intro__door--right .zdw-intro__door-glyph { transform: translateX(10%); }
@keyframes zdw-door-left {
  0%, 16% { transform: translateX(0); }
  100% { transform: translateX(-103%); }
}
@keyframes zdw-door-right {
  0%, 16% { transform: translateX(0); }
  100% { transform: translateX(103%); }
}
.zdw-intro__cloud {
  position: absolute;
  z-index: 2;
  width: clamp(180px, 26vw, 360px);
  height: auto;
  color: #F0CD8D;
  opacity: 0;
  pointer-events: none;
  animation: zdw-cloud-show 1.4s ease 1.25s both;
}
.zdw-intro__cloud--bl { left: 3%; bottom: 4%; }
.zdw-intro__cloud--br { right: 3%; bottom: 4%; transform: scaleX(-1); }
@keyframes zdw-cloud-show { from { opacity: 0; } to { opacity: 0.2; } }
.zdw-intro__spark {
  position: absolute;
  z-index: 2;
  width: var(--zdw-size);
  height: var(--zdw-size);
  border-radius: 1px;
  background: #F9DFAA;
  box-shadow: 0 0 8px rgba(249, 204, 123, 0.8);
  opacity: 0;
  pointer-events: none;
  animation: zdw-spark var(--zdw-dur) ease-in-out var(--zdw-delay) infinite both;
}
@keyframes zdw-spark {
  0%, 100% { opacity: 0; transform: translate3d(0, 16px, 0) rotate(45deg) scale(0.5); }
  35% { opacity: 0.75; }
  70% { opacity: 0.16; }
  100% { opacity: 0; transform: translate3d(var(--zdw-drift), -84px, 0) rotate(45deg) scale(1); }
}
.zdw-intro__stage {
  position: relative;
  z-index: 3;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  width: 100%;
  height: 100%;
  box-sizing: border-box;
  padding: clamp(24px, 6vh, 64px) 24px;
  text-align: center;
}
.zdw-intro__topline {
  position: absolute;
  top: clamp(22px, 4.5vh, 52px);
  left: 50%;
  display: flex;
  align-items: center;
  gap: 14px;
  color: rgba(248, 225, 184, 0.72);
  font-size: 11px;
  letter-spacing: 0.3em;
  white-space: nowrap;
  transform: translateX(-50%);
  opacity: 0;
  animation: zdw-fade-in 0.8s ease 1.25s both;
}
.zdw-intro__topline::before,
.zdw-intro__topline::after {
  content: "";
  width: 34px;
  height: 1px;
  background: linear-gradient(90deg, transparent, rgba(236, 192, 120, 0.65));
}
.zdw-intro__topline::after { transform: scaleX(-1); }
.zdw-intro__emblem {
  position: relative;
  display: grid;
  place-items: center;
  width: clamp(210px, 39vmin, 315px);
  aspect-ratio: 1;
  margin-top: clamp(6px, 2vh, 24px);
  margin-bottom: clamp(2px, 1vh, 12px);
}
.zdw-intro__halo {
  position: absolute;
  border: 1px solid rgba(238, 200, 137, 0.27);
  border-radius: 50%;
  pointer-events: none;
}
.zdw-intro__halo--outer {
  inset: 0;
  border-style: dashed;
  animation: zdw-turn 42s linear infinite;
}
.zdw-intro__halo--inner {
  inset: 14%;
  border-color: rgba(238, 200, 137, 0.42);
  animation: zdw-turn-rev 28s linear infinite;
}
.zdw-intro__halo--inner::before {
  content: "";
  position: absolute;
  inset: -4px;
  border-radius: 50%;
  background: repeating-conic-gradient(from 8deg, rgba(244, 208, 148, 0.58) 0 1.2deg, transparent 1.2deg 30deg);
  -webkit-mask-image: radial-gradient(farthest-side, transparent calc(100% - 1.5px), #000 calc(100% - 1.5px));
  mask-image: radial-gradient(farthest-side, transparent calc(100% - 1.5px), #000 calc(100% - 1.5px));
}
@keyframes zdw-turn { to { transform: rotate(360deg); } }
@keyframes zdw-turn-rev { to { transform: rotate(-360deg); } }
.zdw-intro__seal {
  position: relative;
  z-index: 1;
  display: grid;
  place-items: center;
  width: clamp(104px, 18vmin, 146px);
  height: clamp(104px, 18vmin, 146px);
  filter: drop-shadow(0 12px 26px rgba(20, 2, 6, 0.45));
  opacity: 0;
  animation: zdw-seal-in 0.85s cubic-bezier(0.2, 0.85, 0.25, 1) 1.1s both;
}
.zdw-intro__seal .zdw-seal { width: 100%; height: 100%; }
@keyframes zdw-seal-in {
  0% { opacity: 0; transform: scale(1.38) rotate(-8deg); filter: drop-shadow(0 0 0 rgba(255, 218, 152, 0)); }
  55% { opacity: 1; transform: scale(0.96) rotate(1.5deg); filter: drop-shadow(0 0 34px rgba(255, 213, 142, 0.38)); }
  100% { opacity: 1; transform: scale(1) rotate(0deg); filter: drop-shadow(0 12px 26px rgba(20, 2, 6, 0.45)); }
}
.zdw-intro__kicker {
  margin: 0 0 8px;
  padding-left: 0.26em;
  color: rgba(246, 215, 160, 0.84);
  font-size: clamp(12px, 1.1vw, 14px);
  letter-spacing: 0.26em;
  opacity: 0;
  animation: zdw-fade-up 0.7s ease 1.2s both;
}
.zdw-intro__title {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  margin: 0;
  padding-left: 0.12em;
  color: #F7DEAA;
  font-family: var(--zdw-serif, "Noto Serif SC", serif);
  font-size: clamp(34px, 5.2vw, 72px);
  font-weight: 700;
  line-height: 1.2;
  letter-spacing: 0.12em;
  text-shadow: 0 2px 18px rgba(26, 3, 6, 0.4);
}
.zdw-intro__char {
  display: inline-block;
  opacity: 0;
  transform: translateY(18px) scale(0.96);
  animation: zdw-char-in 0.7s cubic-bezier(0.16, 0.84, 0.24, 1) both;
  animation-delay: calc(1.42s + var(--zdw-i) * 0.065s);
}
@keyframes zdw-char-in {
  from { opacity: 0; transform: translateY(18px) scale(0.96); }
  to { opacity: 1; transform: translateY(0) scale(1); }
}
.zdw-intro__rule {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
  width: min(340px, 60vw);
  margin: clamp(12px, 2vh, 22px) 0 clamp(10px, 1.8vh, 18px);
  opacity: 0;
  animation: zdw-fade-in 0.7s ease 1.85s both;
}
.zdw-intro__rule span {
  flex: 1;
  height: 1px;
  background: linear-gradient(90deg, transparent, rgba(236, 190, 118, 0.7));
}
.zdw-intro__rule span:last-child { transform: scaleX(-1); }
.zdw-intro__rule i {
  width: 7px;
  height: 7px;
  border: 1px solid rgba(246, 214, 158, 0.86);
  background: rgba(166, 34, 38, 0.6);
  box-shadow: 0 0 12px rgba(243, 191, 112, 0.4);
  transform: rotate(45deg);
}
.zdw-intro__subtitle {
  margin: 0;
  padding-left: 0.24em;
  color: rgba(249, 231, 196, 0.9);
  font-family: var(--zdw-kai, "KaiTi", "SimSun", serif);
  font-size: clamp(16px, 1.7vw, 22px);
  letter-spacing: 0.24em;
  opacity: 0;
  animation: zdw-fade-up 0.75s ease 1.95s both;
}
.zdw-intro__meter {
  position: relative;
  width: min(260px, 48vw);
  height: 2px;
  margin-top: clamp(24px, 4vh, 40px);
  background: rgba(246, 212, 153, 0.16);
  opacity: 0;
  animation: zdw-fade-in 0.5s ease 2.02s both;
}
.zdw-intro__meter-fill {
  position: absolute;
  inset: 0 auto 0 0;
  width: 0;
  background: linear-gradient(90deg, rgba(229, 170, 93, 0.4), #F5D18F);
  box-shadow: 0 0 12px rgba(247, 198, 115, 0.65);
  animation: zdw-meter 1.7s cubic-bezier(0.25, 0.6, 0.3, 1) 2.05s both;
}
.zdw-intro__meter-fill::after {
  content: "";
  position: absolute;
  right: -3px;
  top: 50%;
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: #FFE7B7;
  box-shadow: 0 0 12px #F5D18F;
  transform: translateY(-50%);
}
@keyframes zdw-meter { from { width: 0; } to { width: 100%; } }
.zdw-intro__hint {
  margin: 12px 0 0;
  color: rgba(245, 220, 173, 0.56);
  font-size: 11px;
  letter-spacing: 0.16em;
  opacity: 0;
  animation: zdw-fade-in 0.6s ease 2.1s both;
}
@keyframes zdw-fade-in { from { opacity: 0; } to { opacity: 1; } }
@keyframes zdw-fade-up {
  from { opacity: 0; transform: translateY(10px); }
  to { opacity: 1; transform: translateY(0); }
}
.zdw-intro__skip {
  position: absolute;
  top: clamp(20px, 3.5vh, 36px);
  right: clamp(20px, 4vw, 48px);
  z-index: 6;
  display: inline-flex;
  align-items: center;
  gap: 8px;
  height: 34px;
  padding: 0 14px;
  border: 1px solid rgba(244, 206, 143, 0.38);
  border-radius: 999px;
  background: rgba(45, 5, 11, 0.22);
  color: #F4DBAD;
  font-family: var(--zdw-serif, "Noto Serif SC", serif);
  font-size: 12px;
  letter-spacing: 0.12em;
  cursor: pointer;
  opacity: 0;
  animation: zdw-fade-in 0.6s ease 1.3s both;
  -webkit-backdrop-filter: blur(6px);
  backdrop-filter: blur(6px);
}
.zdw-intro__skip:hover {
  border-color: rgba(243, 205, 141, 0.8);
  background: rgba(255, 225, 171, 0.14);
  color: #FFF0D2;
}
.zdw-intro__skip:focus-visible { outline: 2px solid #F5D7A0; outline-offset: 3px; }
.zdw-intro__skip kbd {
  padding: 0 4px;
  border: 1px solid currentColor;
  border-radius: 4px;
  font-family: ui-monospace, SFMono-Regular, Consolas, monospace;
  font-size: 10px;
  line-height: 16px;
  letter-spacing: 0;
  opacity: 0.62;
}
@media (prefers-reduced-motion: reduce) {
  .zdw-hero-seal { animation: none; }
  .zdw-intro,
  .zdw-intro *,
  .zdw-intro *::before,
  .zdw-intro *::after {
    animation-duration: 0.001ms !important;
    animation-delay: 0s !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.001ms !important;
  }
  .zdw-intro__door { display: none !important; }
  .zdw-intro__spark { display: none; }
  .zdw-intro__meter-fill { width: 100%; animation: none !important; }
}
@media (max-width: 560px) {
  .zdw-intro__topline { font-size: 9px; letter-spacing: 0.2em; gap: 8px; }
  .zdw-intro__topline::before, .zdw-intro__topline::after { width: 18px; }
  .zdw-intro__emblem { width: clamp(164px, 44vmin, 230px); }
  .zdw-intro__subtitle { letter-spacing: 0.14em; }
  .zdw-intro__skip { top: 14px; right: 14px; }
}
`

    const SPARKS = Array.from({ length: 18 }, (_, i) => ({
      left: `${7 + ((i * 37 + 11) % 86)}%`,
      top: `${17 + ((i * 53 + 9) % 68)}%`,
      size: i % 3 === 1 ? 3 : 2,
      delay: `${0.6 + (i % 7) * 0.28}s`,
      duration: `${3.1 + (i % 5) * 0.55}s`,
      drift: `${(i % 2 === 0 ? -1 : 1) * (8 + (i % 4) * 6)}px`,
    }))

    function ZdwSeal({ size = 24 }) {
      const px = Number(size) || 24
      return h('svg', {
        className: 'zdw-seal',
        width: px,
        height: px,
        viewBox: '0 0 64 64',
        'aria-hidden': 'true',
        focusable: 'false',
      },
      h('rect', { x: 4.5, y: 4.5, width: 55, height: 55, rx: 11, fill: 'var(--zdw-seal-fill)' }),
      h('rect', { x: 9.5, y: 9.5, width: 45, height: 45, rx: 6, fill: 'none', stroke: 'var(--zdw-seal-line)', strokeWidth: 2.2 }),
      h('rect', { x: 13, y: 13, width: 38, height: 38, rx: 3, fill: 'none', stroke: 'var(--zdw-seal-line)', strokeWidth: 0.8, opacity: 0.65 }),
      h('circle', { cx: 15, cy: 15, r: 1.3, fill: 'var(--zdw-seal-line)' }),
      h('circle', { cx: 49, cy: 15, r: 1.3, fill: 'var(--zdw-seal-line)' }),
      h('circle', { cx: 15, cy: 49, r: 1.3, fill: 'var(--zdw-seal-line)' }),
      h('circle', { cx: 49, cy: 49, r: 1.3, fill: 'var(--zdw-seal-line)' }),
      h('text', {
        x: 32,
        y: 45.5,
        textAnchor: 'middle',
        fill: 'var(--zdw-seal-ink)',
        fontFamily: '"Noto Serif SC", "Source Han Serif SC", "STKaiti", "KaiTi", "SimSun", serif',
        fontSize: 34,
        fontWeight: 700,
      }, SEAL_GLYPH))
    }

    function SidebarBrandMark(props) {
      const size = Number(props && props.size) || 24
      return h('span', { className: 'zdw-brand-mark', style: { display: 'inline-flex' } }, h(ZdwSeal, { size }))
    }

    function SidebarBrandName() {
      return h('span', { className: 'zdw-brand-name', 'data-zdw-brand': 'name' }, PRODUCT_NAME)
    }

    function HeroBrandMark() {
      return h('span', { className: 'zdw-hero-seal' }, h(ZdwSeal, { size: 32 }))
    }

    function Atmosphere() {
      return h('div', { className: 'zdw-atmosphere', 'aria-hidden': 'true', style: { pointerEvents: 'none' } },
        h('span', { className: 'zdw-atmosphere__ribbon' }),
        h('span', { className: 'zdw-atmosphere__ribbon zdw-atmosphere__ribbon--bottom' }),
        h('span', { className: 'zdw-atmosphere__corner zdw-atmosphere__corner--tl' }),
        h('span', { className: 'zdw-atmosphere__corner zdw-atmosphere__corner--tr' }),
        h('span', { className: 'zdw-atmosphere__corner zdw-atmosphere__corner--bl' }),
        h('span', { className: 'zdw-atmosphere__corner zdw-atmosphere__corner--br' }))
    }

    function CloudOrnament({ side }) {
      return h('svg', {
        className: `zdw-intro__cloud zdw-intro__cloud--${side}`,
        viewBox: '0 0 260 100',
        fill: 'none',
        'aria-hidden': 'true',
        focusable: 'false',
      },
      h('path', {
        d: 'M10 82h54c-3-15 8-27 22-27 4-18 25-26 40-14 6-17 29-21 41-7 12-8 27-6 35 4 9-17 35-16 42 3 16-1 24 11 23 22-1 9-8 16-19 16H58c-8 0-13-5-15-11-9 9-21 12-33 14Z',
        stroke: 'currentColor',
        strokeWidth: 1.4,
        strokeLinejoin: 'round',
      }),
      h('path', {
        d: 'M48 67c-4-8 0-17 8-19m22-7c7 2 10 8 10 15m30-17c8 2 13 9 12 17m27-5c7 2 11 9 9 16m16-8c7-8 19-8 26 0',
        stroke: 'currentColor',
        strokeWidth: 1.1,
        strokeLinecap: 'round',
        opacity: 0.75,
      }))
    }

    function prefersReducedMotion() {
      return typeof window !== 'undefined' && typeof window.matchMedia === 'function'
        && window.matchMedia('(prefers-reduced-motion: reduce)').matches
    }

    function StartupCurtain() {
      const [visible, setVisible] = useState(() => !INTRO_STATE.played)
      const [leaving, setLeaving] = useState(false)
      const rootRef = useRef(null)

      useEffect(() => {
        if (!visible) return
        INTRO_STATE.played = true
        const previous = document.activeElement
        const frame = window.requestAnimationFrame(() => {
          if (rootRef.current) rootRef.current.focus({ preventScroll: true })
        })
        const onKeyDown = (event) => {
          if (event.key !== 'Escape') return
          event.preventDefault()
          event.stopPropagation()
          setLeaving(true)
        }
        window.addEventListener('keydown', onKeyDown, true)
        return () => {
          window.cancelAnimationFrame(frame)
          window.removeEventListener('keydown', onKeyDown, true)
          if (previous && previous.isConnected && typeof previous.focus === 'function') {
            previous.focus({ preventScroll: true })
          }
        }
      }, [visible])

      useEffect(() => {
        if (!visible || leaving) return
        const hold = window.setTimeout(() => setLeaving(true), prefersReducedMotion() ? 1350 : 3800)
        return () => window.clearTimeout(hold)
      }, [visible, leaving])

      useEffect(() => {
        if (!leaving) return
        if (prefersReducedMotion()) {
          setVisible(false)
          return
        }
        const gone = window.setTimeout(() => setVisible(false), 520)
        return () => window.clearTimeout(gone)
      }, [leaving])

      if (!visible) return null
      return h('div', {
        ref: rootRef,
        className: `zdw-intro${leaving ? ' zdw-intro--leaving' : ''}`,
        role: 'dialog',
        'aria-modal': 'true',
        'aria-label': `${PRODUCT_NAME}启动动画`,
        tabIndex: -1,
      },
      h('button', {
        type: 'button',
        className: 'zdw-intro__skip',
        onClick: () => setLeaving(true),
        'aria-label': '跳过启动动画',
      }, '跳过', h('kbd', null, 'Esc')),

      h('svg', { className: 'zdw-intro__cloud zdw-intro__cloud--bl', viewBox: '0 0 260 100', fill: 'none', 'aria-hidden': 'true', focusable: 'false' },
        h('path', { d: 'M10 82h54c-3-15 8-27 22-27 4-18 25-26 40-14 6-17 29-21 41-7 12-8 27-6 35 4 9-17 35-16 42 3 16-1 24 11 23 22-1 9-8 16-19 16H58c-8 0-13-5-15-11-9 9-21 12-33 14Z', stroke: 'currentColor', strokeWidth: 1.4, strokeLinejoin: 'round' }),
        h('path', { d: 'M48 67c-4-8 0-17 8-19m22-7c7 2 10 8 10 15m30-17c8 2 13 9 12 17m27-5c7 2 11 9 9 16m16-8c7-8 19-8 26 0', stroke: 'currentColor', strokeWidth: 1.1, strokeLinecap: 'round', opacity: 0.75 })),
      h('svg', { className: 'zdw-intro__cloud zdw-intro__cloud--br', viewBox: '0 0 260 100', fill: 'none', 'aria-hidden': 'true', focusable: 'false' },
        h('path', { d: 'M10 82h54c-3-15 8-27 22-27 4-18 25-26 40-14 6-17 29-21 41-7 12-8 27-6 35 4 9-17 35-16 42 3 16-1 24 11 23 22-1 9-8 16-19 16H58c-8 0-13-5-15-11-9 9-21 12-33 14Z', stroke: 'currentColor', strokeWidth: 1.4, strokeLinejoin: 'round' }),
        h('path', { d: 'M48 67c-4-8 0-17 8-19m22-7c7 2 10 8 10 15m30-17c8 2 13 9 12 17m27-5c7 2 11 9 9 16m16-8c7-8 19-8 26 0', stroke: 'currentColor', strokeWidth: 1.1, strokeLinecap: 'round', opacity: 0.75 })),

      SPARKS.map((spark, i) => h('span', {
        key: i,
        className: 'zdw-intro__spark',
        style: {
          left: spark.left,
          top: spark.top,
          '--zdw-size': `${spark.size}px`,
          '--zdw-drift': spark.drift,
          '--zdw-delay': spark.delay,
          '--zdw-dur': spark.duration,
        },
      })),

      h('div', { className: 'zdw-intro__doors', 'aria-hidden': 'true' },
        h('div', { className: 'zdw-intro__door zdw-intro__door--left' }, h('span', { className: 'zdw-intro__door-glyph' }, '智')),
        h('div', { className: 'zdw-intro__door zdw-intro__door--right' }, h('span', { className: 'zdw-intro__door-glyph' }, '诊'))),

      h('div', { className: 'zdw-intro__stage' },
        h('div', { className: 'zdw-intro__topline' }, 'ZHIHUI · 智能诊断'),
        h('div', { className: 'zdw-intro__emblem', 'aria-hidden': 'true' },
          h('span', { className: 'zdw-intro__halo zdw-intro__halo--outer' }),
          h('span', { className: 'zdw-intro__halo zdw-intro__halo--inner' }),
          h('span', { className: 'zdw-intro__seal' }, h(ZdwSeal, { size: 128 }))),
        h('p', { className: 'zdw-intro__kicker' }, '企业高质量发展 · 智能诊断'),
        h('h1', { className: 'zdw-intro__title', 'aria-label': PRODUCT_NAME },
          INTRO_TITLE.map((char, i) => h('span', {
            key: char,
            className: 'zdw-intro__char',
            'aria-hidden': 'true',
            style: { '--zdw-i': i },
          }, char))),
        h('div', { className: 'zdw-intro__rule', 'aria-hidden': 'true' }, h('span'), h('i'), h('span')),
        h('p', { className: 'zdw-intro__subtitle' }, '洞察经营 · 精准诊断 · 智启未来'),
        h('div', { className: 'zdw-intro__meter', 'aria-hidden': 'true' }, h('span', { className: 'zdw-intro__meter-fill' })),
        h('p', { className: 'zdw-intro__hint' }, '正在开启智能诊断工作台…')))
    }

    /** Rewrite only the product title written by DSH's DocumentTitle; session titles and model names stay untouched. */
    function localizeProductTitle(value) {
      if (typeof value !== 'string') return value
      if (value === ORIGINAL_PRODUCT_NAME) return PRODUCT_NAME
      const suffix = ` — ${ORIGINAL_PRODUCT_NAME}`
      if (value.endsWith(suffix)) return value.slice(0, -suffix.length) + ` — ${PRODUCT_NAME}`
      return value
    }

    function installTitleProjection() {
      let active = true
      const apply = () => {
        if (!active) return
        const next = localizeProductTitle(document.title)
        if (next !== document.title) document.title = next
      }
      apply()
      const observer = new MutationObserver(apply)
      observer.observe(document.head, { childList: true, subtree: true, characterData: true })
      return () => {
        active = false
        observer.disconnect()
        const suffix = ` — ${PRODUCT_NAME}`
        if (document.title.endsWith(suffix)) {
          document.title = document.title.slice(0, -suffix.length) + ` — ${ORIGINAL_PRODUCT_NAME}`
        } else if (document.title === PRODUCT_NAME) {
          document.title = ORIGINAL_PRODUCT_NAME
        }
      }
    }

    function installStyles() {
      const root = document.documentElement
      const style = document.createElement('style')
      style.dataset.zhihuiTheme = 'true'
      style.textContent = CSS
      document.head.appendChild(style)
      root.dataset.zdwTheme = 'zhihui'
      return () => {
        style.remove()
        if (root.dataset.zdwTheme === 'zhihui') delete root.dataset.zdwTheme
      }
    }

    return {
      inject: ['slots', 'theme'],
      apply(ctx) {
        ctx.effect(() => ctx.theme.overrideTokens(SOURCE, TOKENS), 'zhihui: cinnabar and gold token palette')
        ctx.effect(() => installStyles(), 'zhihui: global stylesheet')
        ctx.effect(() => installTitleProjection(), 'zhihui: product title projection')

        // Lower priorities shadow the shipped brand occupants; removing this plugin restores them.
        ctx.slots.inject('sidebar.brand.mark', () => ctx.slots.register({
          name: 'sidebar.brand.mark',
          priority: -100,
        }, SidebarBrandMark))
        ctx.slots.inject('sidebar.brand.name', () => ctx.slots.register({
          name: 'sidebar.brand.name',
          priority: -100,
        }, SidebarBrandName))
        ctx.slots.inject('conversation.hero.brand.mark', () => ctx.slots.register({
          name: 'conversation.hero.brand.mark',
          priority: -100,
        }, HeroBrandMark))

        ctx.slots.inject('shell.overlay', () => ctx.slots.register({
          name: 'shell.overlay',
          id: 'zhihui-atmosphere',
          order: -100,
        }, Atmosphere))
        ctx.slots.inject('shell.overlay', () => ctx.slots.register({
          name: 'shell.overlay',
          id: 'zhihui-startup',
          order: 10000,
        }, StartupCurtain))
      },
    }
  },
})
