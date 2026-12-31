import './mobile-navigation.css';

const header = document.querySelector('.nav-wrap .nav, header.head');
const toggle = header.querySelector('#menuBtn') || document.createElement('button');
toggle.type = 'button';
toggle.classList.add('mobile-menu-toggle');
toggle.innerHTML = '<span aria-hidden="true"></span><span aria-hidden="true"></span><span aria-hidden="true"></span>';
toggle.setAttribute('aria-label', 'Open menu');
toggle.setAttribute('aria-expanded', 'false');
toggle.setAttribute('aria-controls', 'mobile-navigation');
toggle.setAttribute('aria-haspopup', 'dialog');
if (!toggle.isConnected) header.prepend(toggle);

const pages = [
  ['index.html', 'Home'], ['shop.html', 'Shop'], ['style-guide.html', 'Style Guide'],
  ['collections.html', 'Collections'], ['about.html', 'About Us'], ['contact.html', 'Contact'],
];
const current = location.pathname.split('/').pop() || 'index.html';
const dialog = document.createElement('dialog');
dialog.id = 'mobile-navigation';
dialog.setAttribute('aria-label', 'Main menu');
dialog.innerHTML = `<button type="button" class="mobile-menu-close" aria-label="Close menu" autofocus>×</button>
  <nav aria-label="Mobile navigation">${pages.map(([url, label]) =>
    `<a href="${url}"${url === current ? ' aria-current="page"' : ''}>${label}</a>`).join('')}</nav>`;
document.body.append(dialog);

toggle.addEventListener('click', () => {
  dialog.showModal();
  toggle.setAttribute('aria-expanded', 'true');
});
dialog.querySelector('button').addEventListener('click', () => dialog.close());
dialog.addEventListener('click', (event) => {
  if (event.target === dialog || event.target.closest('a')) dialog.close();
});
dialog.addEventListener('close', () => toggle.setAttribute('aria-expanded', 'false'));
matchMedia('(max-width: 1024px)').addEventListener('change', (event) => {
  if (!event.matches && dialog.open) dialog.close();
});
