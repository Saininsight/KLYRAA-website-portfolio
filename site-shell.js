(() => {
  const active = location.pathname.split('/').pop() || 'index.html';
  const nav = [['index.html','Home'],['shop.html','Shop'],['style-guide.html','Style guide'],['collections.html','Collections'],['about.html','About us'],['contact.html','Contact']];
  const header = document.querySelector('header.head');
  if (header) header.innerHTML = `<a class="logo" href="index.html"><img src="/assets/klyraa-official-logo.png" alt="Klyraa — Modern Women's Fashion"></a><nav>${nav.map(([href,label]) => `<a href="${href}" class="${href === active ? 'active' : ''}">${label}</a>`).join('')}</nav><div class="secondary" aria-label="Quick actions"><button aria-label="Search">⌕</button><button aria-label="Wishlist">♡</button><button aria-label="Account">◯</button><button aria-label="Cart">Bag <small>(0)</small></button></div>`;
  const footer = document.querySelector('footer');
  if (footer) footer.innerHTML = `<div class="footer-grid"><div><p class="footer-brand">Klyraa</p><p>Modern women's fashion<br>for a life well styled.</p></div><div><h3>Company</h3><a href="#">Terms</a><a href="#">Privacy policy</a><a href="#">Customer reviews</a></div><div><h3>Support</h3><a href="#">FAQ</a><a href="#">Shipping</a><a href="#">Returns</a></div><div><h3>Follow</h3><a href="#">Instagram</a><a href="#">TikTok</a><a href="#">Facebook</a><a href="#">Pinterest</a></div></div><div class="footer-bottom"><p>© 2026 Klyraa, Kathmandu</p><a href="mailto:hello.klyraa@gmail.com">hello.klyraa@gmail.com</a><p>Made with intention</p></div>`;
})();
