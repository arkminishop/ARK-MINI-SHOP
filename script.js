// 1. Menu toggle
const menuBtn = document.getElementById('menuBtn');
const navLinks = document.getElementById('navLinks');
if(menuBtn){ menuBtn.addEventListener('click', ()=> navLinks.classList.toggle('show')); }

// 2. Saved Theme (localStorage)
const themeBtn = document.getElementById('themeBtn');
if(localStorage.getItem('theme')==='dark') document.body.classList.add('dark');
if(themeBtn){ themeBtn.addEventListener('click', ()=>{
  document.body.classList.toggle('dark');
  localStorage.setItem('theme', document.body.classList.contains('dark') ? 'dark' : 'light');
});}

// 3. Cart count (saved)
let cart = Number(localStorage.getItem('cart') || 0);
const cartCount = document.getElementById('cartCount');
if(cartCount) cartCount.textContent = cart;
document.querySelectorAll('.add-btn').forEach(btn=>{
  btn.addEventListener('click', ()=>{
    cart++; localStorage.setItem('cart', cart);
    if(cartCount) cartCount.textContent = cart;
    alert('Added to cart!');
  });
});

// 4. Filter + Search
const searchInput = document.getElementById('search');
const categorySelect = document.getElementById('category');
function filterProducts(){
  const q = searchInput.value.toLowerCase();
  const cat = categorySelect.value;
  let visible = 0;
  document.querySelectorAll('.card').forEach(card=>{
    const match = card.dataset.name.toLowerCase().includes(q) && (cat==='all' || card.dataset.category===cat);
    card.style.display = match ? 'block' : 'none';
    if(match) visible++;
  });
  document.getElementById('noResult').style.display = visible===0 ? 'block' : 'none';
}
if(searchInput){ searchInput.addEventListener('input', filterProducts); categorySelect.addEventListener('change', filterProducts); }

// 5. Form validation
const form = document.getElementById('contactForm');
if(form){
  form.addEventListener('submit', (e)=>{
    e.preventDefault();
    const name = document.getElementById('name').value.trim();
    const phone = document.getElementById('phone').value.trim();
    const msg = document.getElementById('message').value.trim();
    const err = document.getElementById('formError');
    if(name.length < 2 || phone.length < 10 || msg.length < 3){
      err.textContent = 'Please fill name, valid phone (10+ digits) and your order.';
      return;
    }
    err.textContent = '';
    document.getElementById('formSuccess').textContent = `Thank you ${name}! We will call you on ${phone} to confirm your order.`;
    form.reset();
  });
}