'use strict';

const copy = {
  en: {
    title: 'Hachi | Little bites. Big joy.', skip: 'Skip to content', home: 'Hachi home',
    navigation: 'Main navigation', language: 'Language', flavors: 'Flavors', about: 'About Hachi',
    contact: 'Get in touch', find: 'Find Hachi', collection: 'The mochi collection',
    heroLine1: 'Little bites.', heroLine2: 'Big joy.',
    heroBody: 'Soft, chewy mochi with a happy little burst of flavor in every bite.',
    explore: 'Explore flavors', inSpotlight: 'FEATURED MOCHI',
    featured: 'Featured mochi', previous: 'Previous flavor', next: 'Next flavor',
    flavorHeading: 'Find your flavor.', previousProducts: 'Previous products', nextProducts: 'Next products',
    mochi: 'Mochi', crunch: 'Crunchy snacks', snackType: 'Snack type',
    aboutHeading: 'Make time for a little treat.',
    aboutBody: 'A soft mochi for your afternoon break. A handful of crunchy peas to share. Hachi makes the little moments between meals worth looking forward to.',
    meetSnacks: 'Meet the snacks', contactHeading: 'Let’s talk snacks.',
    findNear: 'Find Hachi near you', findCardBody: 'Tell us your area so we can point you to a shop.',
    stock: 'Stock Hachi', stockCardBody: 'Ask about carrying Hachi in your shop or business.',
    backToTop: 'Back to top', close: 'Close', yourName: 'Your name', yourEmail: 'Email address',
    business: 'Business name', location: 'City or district', interestedIn: 'Product of interest',
    extraDetails: 'Anything else? (optional)', formNote: 'We’ll use these details to reply to your inquiry.',
    send: 'Send inquiry', sending: 'Sending…', sentHeading: 'Inquiry received.',
    openEmail: 'Open email draft', emailDraftNote: 'Review and send your inquiry in your email app.',
    sentBody: 'Thanks for getting in touch with Hachi.', done: 'Done',
    findDescription: 'Tell us where you’re looking and which snack you’d like to try.',
    stockDescription: 'Tell us about your business and which products you’d like to carry.',
    anyProduct: 'Any Hachi snack', error: 'We couldn’t save your inquiry. Try again or',
    emailUs: 'email Hachi directly', packSuffix: 'pack', packView: 'Pack front', boxView: 'Display box',
    backView: 'Pack back', productViews: 'Product views', openImage: 'Open full image',
    themeLabel: 'Background', themeWaves: 'Waves', themeSakura: 'Sakura', themeAsanoha: 'Asanoha',
    messenger: 'Message on Messenger', directory: 'Contact directory', reels: 'Watch Hachi Reels',
    facebookPage: 'Visit our page', emailLabel: 'Email', gmail: 'Compose in Gmail',
    phoneLabel: 'Phone', websiteLabel: 'Fafa Food website',
    reelsNav: 'Reels', reelsHeading: 'Watch the reels.', moreReels: 'More on Facebook',
    mochiReel: 'A sweet mochi bite', coconutReel: 'Hachi coconut biscuits', pchumReel: 'A coconut treat for Pchum Ben',
  },
  km: {
    title: 'ហាឈី | មួយម៉ាត់តូច ពោរពេញដោយភាពរីករាយ', skip: 'រំលងទៅមាតិកា', home: 'ទំព័រដើម ហាឈី',
    navigation: 'ម៉ឺនុយចម្បង', language: 'ភាសា', flavors: 'រសជាតិ', about: 'អំពី ហាឈី',
    contact: 'ទាក់ទងមកយើង', find: 'រកទិញ ហាឈី', collection: 'នំម៉ូឈី ហាឈី',
    heroLine1: 'មួយម៉ាត់តូច', heroLine2: 'រីករាយពេញចិត្ត',
    heroBody: 'នំម៉ូឈីទន់ស្វិត លាយឡំជាមួយរសជាតិឈ្ងុយឆ្ងាញ់ក្នុងមួយម៉ាត់ៗ។',
    explore: 'ស្វែងយល់ពីរសជាតិ', inSpotlight: 'រសជាតិណែនាំ',
    featured: 'នំម៉ូឈីណែនាំ', previous: 'រសជាតិមុន', next: 'រសជាតិបន្ទាប់',
    flavorHeading: 'រករសជាតិដែលអ្នកចូលចិត្ត', previousProducts: 'ផលិតផលមុន', nextProducts: 'ផលិតផលបន្ទាប់',
    mochi: 'នំម៉ូឈី', crunch: 'អាហារសម្រន់ស្រួយ', snackType: 'ប្រភេទអាហារសម្រន់',
    aboutHeading: 'ឆ្លៀតពេលញ៉ាំអ្វីឆ្ងាញ់ៗ',
    aboutBody: 'នំម៉ូឈីទន់ៗសម្រាប់ពេលសម្រាករសៀល ឬសណ្ដែកបំពងស្រួយៗសម្រាប់ចែកគ្នាញ៉ាំ។ ហាឈី បន្ថែមភាពរីករាយដល់ពេលសម្រាករវាងអាហារម្ដងៗ។',
    meetSnacks: 'មើលអាហារសម្រន់', contactHeading: 'និយាយគ្នាពីអាហារសម្រន់',
    findNear: 'រកទិញ ហាឈី នៅជិតអ្នក', findCardBody: 'ប្រាប់យើងពីតំបន់របស់អ្នក ដើម្បីយើងអាចណែនាំហាងជូនអ្នក។',
    stock: 'យក ហាឈី ទៅលក់', stockCardBody: 'សាកសួរអំពីការលក់ ហាឈី នៅក្នុងហាង ឬអាជីវកម្មរបស់អ្នក។',
    backToTop: 'ត្រឡប់ទៅខាងលើ', close: 'បិទ', yourName: 'ឈ្មោះរបស់អ្នក', yourEmail: 'អាសយដ្ឋានអ៊ីមែល',
    business: 'ឈ្មោះអាជីវកម្ម', location: 'ក្រុង ឬស្រុក/ខណ្ឌ', interestedIn: 'ផលិតផលដែលអ្នកចាប់អារម្មណ៍',
    extraDetails: 'ព័ត៌មានបន្ថែម (មិនចាំបាច់)', formNote: 'យើងនឹងប្រើព័ត៌មាននេះដើម្បីឆ្លើយតបនឹងសំណើរបស់អ្នក។',
    send: 'ផ្ញើសំណើ', sending: 'កំពុងផ្ញើ…', sentHeading: 'យើងបានទទួលសំណើរបស់អ្នក',
    openEmail: 'បើកសេចក្តីព្រាងអ៊ីមែល', emailDraftNote: 'សូមពិនិត្យ និងផ្ញើសំណើក្នុងកម្មវិធីអ៊ីមែលរបស់អ្នក។',
    sentBody: 'អរគុណដែលបានទាក់ទងមក ហាឈី។', done: 'រួចរាល់',
    findDescription: 'ប្រាប់យើងពីតំបន់របស់អ្នក និងផលិតផលដែលអ្នកចង់សាក។',
    stockDescription: 'ប្រាប់យើងអំពីអាជីវកម្មរបស់អ្នក និងផលិតផលដែលអ្នកចង់យកទៅលក់។',
    anyProduct: 'ផលិតផល ហាឈី ណាមួយ', error: 'យើងមិនអាចរក្សាទុកសំណើរបស់អ្នកបានទេ។ សូមព្យាយាមម្ដងទៀត ឬ',
    emailUs: 'ផ្ញើអ៊ីមែលទៅ ហាឈី ផ្ទាល់', packSuffix: 'កញ្ចប់', packView: 'ផ្នែកមុខកញ្ចប់',
    boxView: 'ប្រអប់តាំងលក់', backView: 'ផ្នែកខាងក្រោយកញ្ចប់', productViews: 'រូបភាពផលិតផល',
    openImage: 'បើកមើលរូបភាពពេញ',
    themeLabel: 'ផ្ទៃខាងក្រោយ', themeWaves: 'រលក', themeSakura: 'សាគូរ៉ា', themeAsanoha: 'អាសាណូហា',
    messenger: 'ផ្ញើសារតាម Messenger', directory: 'ព័ត៌មានទំនាក់ទំនង', reels: 'មើលវីដេអូ Reels របស់ ហាឈី',
    facebookPage: 'ចូលមើលទំព័រ', emailLabel: 'អ៊ីមែល', gmail: 'សរសេរអ៊ីមែលក្នុង Gmail',
    phoneLabel: 'ទូរសព្ទ', websiteLabel: 'គេហទំព័រ Fafa Food',
    reelsNav: 'វីដេអូ Reels', reelsHeading: 'ទស្សនាវីដេអូ Reels', moreReels: 'មើលបន្ថែមលើ Facebook',
    mochiReel: 'នំម៉ូឈីផ្អែមឆ្ងាញ់', coconutReel: 'នំដូងជប៉ុន ហាឈី', pchumReel: 'នំដូងសម្រាប់ពិធីបុណ្យភ្ជុំបិណ្ឌ',
  },
};

const products = [
  { id: 'taro', type: 'mochi', color: '#dcc6f9', name: ['Taro Mochi', 'នំម៉ូឈីរសជាតិត្រាវ'], description: ['Soft mochi with a mellow, sweet taro filling.', 'នំម៉ូឈីទន់ ជាមួយស្នូលរសជាតិត្រាវផ្អែមស្រាល។'] },
  { id: 'blueberry', type: 'mochi', color: '#cce2fc', name: ['Blueberry Mochi', 'នំម៉ូឈីរសជាតិប៊្លូបឺរី'], description: ['Chewy mochi with a fruity blueberry filling.', 'នំម៉ូឈីទន់ស្វិត ជាមួយស្នូលរសជាតិផ្លែប៊្លូបឺរី។'] },
  { id: 'avocado', type: 'mochi', color: '#e0edb5', name: ['Avocado Mochi', 'នំម៉ូឈីរសជាតិបឺរ'], description: ['Soft mochi with a smooth avocado-flavored center.', 'នំម៉ូឈីទន់ ជាមួយស្នូលរសជាតិផ្លែបឺរ។'] },
  { id: 'durian', type: 'mochi', color: '#fce9a8', name: ['Durian Mochi', 'នំម៉ូឈីរសជាតិធុរេន'], description: ['Tender mochi with a fragrant durian filling.', 'នំម៉ូឈីទន់ ជាមួយស្នូលរសជាតិធុរេនដ៏ឈ្ងុយ។'] },
  { id: 'bean', type: 'mochi', color: '#f8d8b9', name: ['Bean Mochi', 'នំម៉ូឈីរសជាតិសណ្ដែក'], description: ['A chewy bite with a smooth, gently sweet bean filling.', 'នំម៉ូឈីទន់ស្វិត ជាមួយស្នូលសណ្ដែកផ្អែមស្រាល។'] },
  { id: 'original-peas', type: 'crunch', color: '#deedbb', name: ['Original Green Peas', 'សណ្ដែកខៀវរសជាតិដើម'], description: ['Crunchy coated green peas in the original savory flavor.', 'សណ្ដែកខៀវស្រោប ស្រួយឆ្ងាញ់ជាមួយរសជាតិដើម។'] },
  { id: 'spicy-peas', type: 'crunch', color: '#ffd4b8', name: ['Spicy Green Peas', 'សណ្ដែកខៀវរសជាតិហឹរ'], description: ['Coated green peas with a spicy kick.', 'សណ្ដែកខៀវស្រោប ស្រួយឆ្ងាញ់ជាមួយរសជាតិហឹរ។'] },
  { id: 'crab-peas', type: 'crunch', color: '#f7dfad', name: ['Crab & Truffle Green Peas', 'សណ្ដែកខៀវរសជាតិក្ដាម និងផ្សិតត្រុហ្វល'], description: ['Crunchy coated peas with crab and truffle flavor.', 'សណ្ដែកខៀវស្រោបស្រួយ រសជាតិក្ដាម និងផ្សិតត្រុហ្វល។'] },
  { id: 'coconut-biscuit', type: 'crunch', color: '#e3eccd', name: ['Coconut Biscuit', 'នំស្រួយរសជាតិដូង'], description: ['A crisp biscuit with a sweet coconut flavor.', 'នំស្រួយ រសជាតិដូងផ្អែម។'] },
  { id: 'matcha-wafer', type: 'crunch', color: '#dceeb9', name: ['Green Tea Wafers', 'នំវ៉ាហ្វឺររសជាតិតែបៃតង'], description: ['Light, crisp wafers with a green tea flavor.', 'នំវ៉ាហ្វឺរស្រួយស្រាល រសជាតិតែបៃតង។'] },
  { id: 'milk-wafer', type: 'crunch', color: '#d2e8fa', name: ['Milk Wafers', 'នំវ៉ាហ្វឺររសជាតិទឹកដោះគោ'], description: ['Light, crisp wafers with a milk flavor.', 'នំវ៉ាហ្វឺរស្រួយស្រាល រសជាតិទឹកដោះគោ។'] },
];

const byId = (id) => document.getElementById(id);
const featured = products.filter((product) => product.type === 'mochi');
const hero = document.querySelector('.hero');
const stage = byId('hero-stage');
const grid = byId('product-grid');
const swatches = byId('flavor-swatches');
const catalogPrevious = byId('catalog-previous');
const catalogNext = byId('catalog-next');
const details = byId('product-detail');
const leadDialog = byId('lead-dialog');
const productDialog = byId('product-dialog');
const form = byId('lead-form');
const productSelect = byId('product-select');
const isGitHubPages = location.hostname.endsWith('.github.io');
const productsWithBack = new Set(['original-peas', 'spicy-peas', 'crab-peas']);

let language = 'en';
try {
  if (localStorage.getItem('hachi-language') === 'km') language = 'km';
} catch {}
let featuredIndex = 0;
let category = 'mochi';
let leadType = 'find';
let activeProduct;
let activeView = 'packView';
let pending = false;
let failed = false;

const translate = (key) => copy[language][key];
const localized = (values) => values[language === 'km' ? 1 : 0];

function productImage(product, className, decorative = false) {
  const img = new Image();
  img.src = 'assets/' + product.id + '.webp';
  img.alt = decorative ? '' : localized(product.name) + ' · ' + translate('packSuffix');
  img.className = className;
  return img;
}

function renderFeatured(animate = false) {
  const product = featured[featuredIndex];
  byId('featured-name').textContent = localized(product.name);
  [...swatches.children].forEach((button, index) => {
    const label = localized(featured[index].name);
    button.setAttribute('aria-label', label);
    button.title = label;
    button.setAttribute('aria-pressed', String(index === featuredIndex));
  });
  if (!animate) return;

  const box = new Image();
  box.src = 'assets/' + product.id + '-box.webp';
  box.className = 'hero-box';
  box.alt = '';
  const pack = productImage(product, 'hero-pack', true);
  Promise.allSettled([box.decode(), pack.decode()]).then(() => {
    if (featured[featuredIndex] !== product) return;
    hero.dataset.feature = product.id;
    stage.replaceChildren(box, pack);
    stage.classList.remove('is-changing');
    void stage.offsetWidth;
    stage.classList.add('is-changing');
  });
}

function renderProducts() {
  const scrollLeft = grid.dataset.category === category ? grid.scrollLeft : 0;
  grid.dataset.category = category;
  grid.replaceChildren();
  for (const product of products.filter((item) => item.type === category)) {
    const card = document.createElement('button');
    card.type = 'button';
    card.className = 'product-card';
    card.style.setProperty('--product-color', product.color);
    const art = document.createElement('span');
    art.className = 'product-art';
    const pack = productImage(product, '', true);
    pack.loading = 'lazy';
    art.append(pack);
    const info = document.createElement('span');
    info.className = 'product-info';
    const name = document.createElement('b');
    name.textContent = localized(product.name);
    const arrow = document.createElement('span');
    arrow.className = 'icon-button';
    arrow.setAttribute('aria-hidden', 'true');
    arrow.textContent = '↗';
    info.append(name, arrow);
    card.append(art, info);
    card.addEventListener('click', () => {
      activeProduct = product;
      activeView = 'packView';
      renderDetails();
      productDialog.showModal();
    });
    grid.append(card);
  }
  grid.scrollLeft = scrollLeft;
  updateCatalogControls();
}

function updateCatalogControls() {
  catalogPrevious.disabled = grid.scrollLeft <= 3;
  catalogNext.disabled = grid.scrollLeft + grid.clientWidth >= grid.scrollWidth - 3;
}

function renderDetails() {
  if (!activeProduct) return;
  const name = localized(activeProduct.name);
  details.innerHTML = `
    <div class="detail-layout">
      <div class="detail-media">
        <div class="detail-art"><img alt=""></div>
        <div class="detail-views" role="group" hidden></div>
      </div>
      <div class="detail-copy">
        <div class="eyebrow section-eyebrow"></div>
        <h2 id="detail-name"></h2>
        <p></p>
        <button type="button" class="button button-dark"><span></span><span aria-hidden="true">↗</span></button>
        <a class="detail-image-link" target="_blank" rel="noopener"></a>
      </div>
    </div>`;
  details.style.setProperty('--product-color', activeProduct.color);
  details.querySelector('.section-eyebrow').textContent = translate(activeProduct.type);
  byId('detail-name').textContent = name;
  details.querySelector('p').textContent = localized(activeProduct.description);
  const findButton = details.querySelector('.detail-copy button');
  findButton.querySelector('span').textContent = translate('find');
  findButton.addEventListener('click', () => {
    productDialog.close();
    openLead('find', activeProduct.id);
  });
  const views = { packView: 'assets/' + activeProduct.id + '.webp' };
  if (activeProduct.type === 'mochi') views.boxView = 'assets/' + activeProduct.id + '-box.webp';
  if (productsWithBack.has(activeProduct.id)) views.backView = 'assets/' + activeProduct.id + '-back.png';
  const options = details.querySelector('.detail-views');
  const image = details.querySelector('.detail-art img');
  const link = details.querySelector('.detail-image-link');
  link.textContent = translate('openImage') + ' ↗';
  options.setAttribute('aria-label', translate('productViews'));
  options.hidden = Object.keys(views).length === 1;

  function showView(view) {
    activeView = view;
    image.src = views[view];
    image.alt = name + ' · ' + translate(view);
    link.href = views[view];
    [...options.children].forEach((button) => {
      button.setAttribute('aria-pressed', String(button.dataset.view === view));
    });
  }
  for (const view of Object.keys(views)) {
    const button = document.createElement('button');
    button.type = 'button';
    button.dataset.view = view;
    button.textContent = translate(view);
    button.addEventListener('click', () => showView(view));
    options.append(button);
  }
  showView(activeView);
}

function updateLeadText() {
  const stock = leadType === 'stock';
  byId('lead-heading').textContent = translate(stock ? 'stock' : 'findNear');
  byId('lead-description').textContent = translate(stock ? 'stockDescription' : 'findDescription');
  byId('send-label').textContent = translate(isGitHubPages ? 'openEmail' : pending ? 'sending' : 'send');
  form.querySelector('.form-note').textContent = translate(isGitHubPages ? 'emailDraftNote' : 'formNote');
  const selected = productSelect.value;
  productSelect.replaceChildren(new Option(translate('anyProduct'), ''));
  for (const product of products) productSelect.add(new Option(localized(product.name), product.id));
  productSelect.value = selected;
  renderFormStatus();
}

function inquiryEmail() {
  const values = new FormData(form);
  const fields = {
    name: 'yourName', email: 'yourEmail', business: 'business', location: 'location',
    product: 'interestedIn', message: 'extraDetails',
  };
  const lines = Object.entries(fields).flatMap(([key, label]) => {
    const value = key === 'product' ? productSelect.selectedOptions[0]?.textContent : values.get(key);
    return value ? [translate(label) + ': ' + value] : [];
  }).join('\n');
  return 'mailto:info@fafafood.com?subject=' + encodeURIComponent(byId('lead-heading').textContent)
    + '&body=' + encodeURIComponent(lines);
}

function renderFormStatus() {
  const status = byId('form-status');
  status.replaceChildren();
  if (!failed) return;
  const email = document.createElement('a');
  email.href = inquiryEmail();
  email.textContent = translate('emailUs');
  email.style.textDecoration = 'underline';
  status.append(translate('error') + ' ', email, language === 'km' ? '។' : '.');
}

function openLead(type, product = '') {
  if (pending) return;
  leadType = type;
  failed = false;
  form.reset();
  byId('lead-content').hidden = false;
  byId('lead-success').hidden = true;
  byId('business-field').hidden = type !== 'stock';
  form.elements.business.required = type === 'stock';
  leadDialog.setAttribute('aria-labelledby', 'lead-heading');
  updateLeadText();
  productSelect.value = product;
  leadDialog.showModal();
}

function setLanguage(nextLanguage) {
  language = nextLanguage;
  document.documentElement.lang = language;
  document.title = translate('title');
  try { localStorage.setItem('hachi-language', language); } catch {}
  document.querySelectorAll('[data-copy]').forEach((element) => {
    element.textContent = translate(element.dataset.copy);
  });
  document.querySelectorAll('[data-aria]').forEach((element) => {
    element.setAttribute('aria-label', translate(element.dataset.aria));
  });
  document.querySelectorAll('iframe[data-title]').forEach((frame) => {
    frame.title = translate(frame.dataset.title);
  });
  document.querySelectorAll('[data-lang]').forEach((button) => {
    button.setAttribute('aria-pressed', String(button.dataset.lang === language));
  });
  renderFeatured();
  renderProducts();
  renderDetails();
  updateLeadText();
}

document.querySelectorAll('[data-lang]').forEach((button) => {
  button.addEventListener('click', () => setLanguage(button.dataset.lang));
});
featured.forEach((product, index) => {
  const button = document.createElement('button');
  button.type = 'button';
  button.style.setProperty('--swatch', product.color);
  button.addEventListener('click', () => {
    if (featuredIndex === index) return;
    featuredIndex = index;
    renderFeatured(true);
  });
  swatches.append(button);
});
grid.addEventListener('scroll', updateCatalogControls, { passive: true });
new ResizeObserver(updateCatalogControls).observe(grid);
for (const [button, direction] of [[catalogPrevious, -1], [catalogNext, 1]]) {
  button.addEventListener('click', () => {
    const card = grid.firstElementChild;
    if (!card) return;
    const step = card.getBoundingClientRect().width + parseFloat(getComputedStyle(grid).columnGap);
    const behavior = matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth';
    grid.scrollBy({ left: direction * step, behavior });
  });
}
document.querySelectorAll('[data-category]').forEach((button) => {
  button.addEventListener('click', () => {
    category = button.dataset.category;
    document.querySelectorAll('.filter button').forEach((filter) => {
      filter.setAttribute('aria-pressed', String(filter.dataset.category === category));
    });
    renderProducts();
  });
});
for (const direction of [-1, 1]) {
  byId(direction === -1 ? 'previous-flavor' : 'next-flavor').addEventListener('click', () => {
    featuredIndex = (featuredIndex + direction + featured.length) % featured.length;
    renderFeatured(true);
  });
}
document.querySelectorAll('[data-lead]').forEach((button) => {
  button.addEventListener('click', () => openLead(button.dataset.lead));
});
for (const modal of [leadDialog, productDialog]) {
  modal.addEventListener('click', (event) => {
    if (event.target.closest('[data-close]')) modal.close();
    if (event.target !== modal) return;
    const bounds = modal.getBoundingClientRect();
    if (event.clientX < bounds.left || event.clientX > bounds.right
      || event.clientY < bounds.top || event.clientY > bounds.bottom) modal.close();
  });
}
form.addEventListener('input', () => {
  if (failed) renderFormStatus();
});
form.addEventListener('submit', async (event) => {
  event.preventDefault();
  if (isGitHubPages) {
    location.href = inquiryEmail();
    return;
  }
  if (pending) return;
  const submitButton = form.querySelector('[type="submit"]');
  pending = true;
  failed = false;
  submitButton.disabled = true;
  updateLeadText();
  const values = Object.fromEntries(new FormData(form));
  try {
    const response = await fetch('/api/leads', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ ...values, type: leadType, language }),
      signal: AbortSignal.timeout(10000),
    });
    if (response.status !== 201) throw new Error('Inquiry failed');
    form.reset();
    byId('lead-content').hidden = true;
    byId('lead-success').hidden = false;
    leadDialog.setAttribute('aria-labelledby', 'success-heading');
    if (leadDialog.open) byId('success-heading').focus();
  } catch {
    failed = true;
  } finally {
    pending = false;
    submitButton.disabled = false;
    updateLeadText();
  }
});

const japanesePatterns = {
  waves(ctx, width, height) {
    for (let row = -1; row <= height / 16 + 1; row++) {
      for (let column = -1; column <= width / 40 + 1; column++) {
        const x = column * 40 + (row % 2) * 20;
        const y = row * 16 + 8;
        ctx.save();
        ctx.globalCompositeOperation = 'destination-out';
        ctx.beginPath();
        ctx.arc(x, y, 20, Math.PI, 2 * Math.PI);
        ctx.fill();
        ctx.restore();
        for (const radius of [7, 13.5, 20]) {
          ctx.beginPath();
          ctx.arc(x, y, radius, Math.PI, 2 * Math.PI);
          ctx.stroke();
        }
      }
    }
  },
  sakura(ctx, width, height) {
    for (const [x, y, size, angle] of [
      [24, 22, 1, .15], [width - 32, height - 25, .84, .65], [84, 47, .48, .35],
    ]) {
      ctx.save();
      ctx.translate(x, y);
      ctx.scale(size, size);
      ctx.rotate(angle);
      for (let petal = 0; petal < 5; petal++) {
        ctx.rotate(2 * Math.PI / 5);
        ctx.beginPath();
        ctx.moveTo(0, -3);
        ctx.bezierCurveTo(-14, -8, -10, -24, -3, -22);
        ctx.lineTo(0, -18.5);
        ctx.lineTo(3, -22);
        ctx.bezierCurveTo(10, -24, 14, -8, 0, -3);
        ctx.stroke();
      }
      ctx.beginPath();
      ctx.arc(0, 0, 2, 0, 2 * Math.PI);
      ctx.fill();
      ctx.restore();
    }
    for (const [x, y, angle] of [[56, 15, .6], [42, 68, -.4], [126, 23, -.8]]) {
      ctx.beginPath();
      ctx.ellipse(x, y, 2.3, 5.1, angle, 0, 2 * Math.PI);
      ctx.stroke();
    }
  },
  asanoha(ctx, width, height) {
    const vertices = [[0, -24], [24, -12], [24, 12], [0, 24], [-24, 12], [-24, -12]];
    for (let row = -1; row <= height / 36 + 1; row++) {
      for (let column = -1; column <= width / 48 + 1; column++) {
        const x = column * 48 + (row % 2) * 24;
        const y = row * 36;
        ctx.save();
        ctx.translate(x, y);
        ctx.beginPath();
        ctx.moveTo(...vertices.at(-1));
        for (const [index, vertex] of vertices.entries()) {
          const previous = vertices.at(index - 1);
          ctx.lineTo(...vertex);
          ctx.moveTo(0, 0);
          ctx.lineTo(...vertex);
          ctx.moveTo(0, 0);
          ctx.lineTo((vertex[0] + previous[0]) / 2, (vertex[1] + previous[1]) / 2);
          ctx.moveTo(...vertex);
        }
        ctx.stroke();
        ctx.restore();
      }
    }
  },
};

function setTheme(theme) {
  const root = document.documentElement;
  const width = theme === 'asanoha' ? 96 : 160;
  const height = theme === 'asanoha' ? 72 : 96;
  const tile = document.createElement('canvas');
  tile.width = width * 2;
  tile.height = height * 2;
  const ctx = tile.getContext('2d');
  if (ctx) {
    ctx.scale(2, 2);
    ctx.strokeStyle = '#34214b';
    ctx.fillStyle = ctx.strokeStyle;
    ctx.lineWidth = theme === 'asanoha' ? 1 : 1.35;
    japanesePatterns[theme](ctx, width, height);
    root.style.setProperty('--theme-pattern', 'url("' + tile.toDataURL() + '")');
    root.style.setProperty('--theme-size', width + 'px ' + height + 'px');
  }
  root.dataset.theme = theme;
  document.querySelectorAll('[data-theme-option]').forEach((button) => {
    button.setAttribute('aria-pressed', String(button.dataset.themeOption === theme));
  });
  try { localStorage.setItem('hachi-theme', theme); } catch {}
}

let initialTheme = 'waves';
try {
  const savedTheme = localStorage.getItem('hachi-theme');
  if (Object.hasOwn(japanesePatterns, savedTheme)) initialTheme = savedTheme;
} catch {}
document.querySelectorAll('[data-theme-option]').forEach((button) => {
  button.addEventListener('click', () => setTheme(button.dataset.themeOption));
});
setTheme(initialTheme);

if (matchMedia('(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)').matches) {
  hero.addEventListener('pointermove', (event) => {
    const bounds = hero.getBoundingClientRect();
    const x = (event.clientX - bounds.left) / bounds.width - .5;
    const y = (event.clientY - bounds.top) / bounds.height - .5;
    hero.style.setProperty('--pattern-x', x * 21 + 'px');
    hero.style.setProperty('--pattern-y', y * 15 + 'px');
  });
  hero.addEventListener('pointerleave', () => {
    hero.style.removeProperty('--pattern-x');
    hero.style.removeProperty('--pattern-y');
  });
}

setLanguage(language);
