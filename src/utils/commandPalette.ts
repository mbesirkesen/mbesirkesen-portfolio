export function openCommandPalette() {
  window.dispatchEvent(new CustomEvent('open-command-palette'))
}
