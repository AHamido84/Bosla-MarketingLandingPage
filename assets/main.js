// يمرّر بيانات الحملة (utm و ttclid وغيرها) من رابط الإعلان إلى صفحة التسجيل
const incoming = new URLSearchParams(location.search);
document.querySelectorAll('[data-cta]').forEach((link) => {
  const url = new URL(link.href);
  incoming.forEach((value, key) => {
    if (!url.searchParams.has(key)) url.searchParams.set(key, value);
  });
  link.href = url;
});

// تدريج قرص البوصلة
const dial = document.getElementById('dial');
const svg = (name, attrs) => {
  const el = document.createElementNS('http://www.w3.org/2000/svg', name);
  for (const key in attrs) el.setAttribute(key, attrs[key]);
  dial.append(el);
};
svg('circle', { r: 498 });
svg('circle', { r: 440 });
for (let deg = 0; deg < 360; deg += 3) {
  const major = deg % 30 === 0;
  svg('line', {
    y1: -490,
    y2: major ? -452 : -474,
    transform: `rotate(${deg})`,
    class: major ? 'major' : '',
  });
}

// الفيديو: يُحمَّل فقط عند الضغط، فيشتغل بالصوت وتبقى الصفحة سريعة
const screen = document.getElementById('screen');
const source = screen.dataset.video.trim();

function createPlayer(src) {
  const youtube = src.match(/(?:youtu\.be\/|youtube(?:-nocookie)?\.com\/(?:watch\?(?:.*&)?v=|embed\/|shorts\/))([\w-]{11})/);
  const vimeo = src.match(/vimeo\.com\/(?:video\/)?(\d+)(?:\/(\w+)|.*[?&]h=(\w+))?/);

  if (!youtube && !vimeo) {
    const video = document.createElement('video');
    video.src = src;
    video.controls = true;
    video.autoplay = true;
    video.playsInline = true;
    return video;
  }

  const frame = document.createElement('iframe');
  if (youtube) {
    frame.src = `https://www.youtube-nocookie.com/embed/${youtube[1]}?autoplay=1&rel=0&playsinline=1`;
  } else {
    const hash = vimeo[2] || vimeo[3];
    frame.src = `https://player.vimeo.com/video/${vimeo[1]}?autoplay=1${hash ? `&h=${hash}` : ''}`;
  }
  frame.allow = 'autoplay; fullscreen; picture-in-picture; encrypted-media';
  frame.allowFullscreen = true;
  frame.title = 'فيديو الأستاذ خالد الغامدي';
  return frame;
}

if (source) {
  const play = screen.querySelector('.play');
  play.hidden = false;
  screen.querySelector('.soon').hidden = true;
  play.addEventListener('click', () => {
    const player = createPlayer(source);
    screen.replaceChildren(player);
    player.focus();
    // بعض متصفحات الجوال تتجاهل autoplay، فنشغّله صراحةً من نفس الضغطة
    if (player instanceof HTMLVideoElement) player.play().catch(() => {});
  });
}
