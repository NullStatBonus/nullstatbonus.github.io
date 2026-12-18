const picker = document.querySelector('#picker')
const addons = [...picker.querySelectorAll('input')]
const issues = document.querySelector('#issues')

function updateLinks() {
  const addon = addons.find(input => input.checked)
  const base = 'https://github.com/NullStatBonus/wow-' + addon.value + '/issues'
  const draft = base + '/new?body='
  issues.href = base
  issues.querySelector('span').textContent = 'Browse ' + addon.labels[0].textContent.trim() + ' issues'
  document.querySelector('#bug').href = draft + encodeURIComponent(
    '### What happened?\n\n\n### What did you expect?\n\n\n### Steps to reproduce\n1. \n\n### Setup\n- Game client (Classic Era or WoW Forever) or offline tools: \n- Addon version: \n\n<!-- Remove private details from logs and screenshots before posting. -->'
  )
  document.querySelector('#idea').href = draft + encodeURIComponent(
    '### What are you trying to do?\n\n\n### What change would help?\n\n\n### Example\n\n'
  )
}

function selectFromLink() {
  const selected = addons.find(input => input.value === location.hash.slice(1)) || addons[0]
  selected.checked = true
  updateLinks()
}

picker.addEventListener('change', event => {
  updateLinks()
  history.replaceState(null, '', '#' + event.target.value)
})
window.addEventListener('hashchange', selectFromLink)
selectFromLink()
picker.hidden = false
