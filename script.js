(() => {
  'use strict';
  const $ = (s, root = document) => root.querySelector(s);
  const $$ = (s, root = document) => [...root.querySelectorAll(s)];
  const audio = $('#audio');
  const player = $('#player');
  const playButton = $('#playerPlay');
  const trackRow = $('#trackRow');
  const vinyl = $('#vinyl');
  const seek = $('#seek');
  const elapsed = $('#elapsed');
  const duration = $('#duration');
  const mobileTime = $('#mobileTime');
  const toast = $('#toast');
  let toastTimer;
  const fmt = seconds => {
    const s = Math.max(0, Math.floor(Number(seconds) || 0));
    return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
  };
  const notify = message => {
    toast.textContent = message;
    toast.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove('show'), 2600);
  };
  const setPlayVisual = () => {
    const playing = !audio.paused;
    player.classList.toggle('playing', playing);
    trackRow.classList.toggle('playing', playing);
    vinyl.classList.toggle('spinning', playing);
    playButton.setAttribute('aria-label', playing ? '일시정지' : '재생');
    $$('.button-play').forEach(b => b.textContent = playing ? 'Ⅱ' : '▶');
  };
  const togglePlay = async () => {
    if (audio.paused) {
      try { await audio.play(); } catch { notify('오디오를 재생할 수 없습니다. 다운로드 파일을 확인해 주세요.'); }
    } else { audio.pause(); }
    setPlayVisual();
  };
  audio.addEventListener('play', setPlayVisual);
  audio.addEventListener('pause', setPlayVisual);
  audio.addEventListener('ended', setPlayVisual);
  const updateTime = () => {
    const fraction = Number.isFinite(audio.duration) && audio.duration > 0 ? audio.currentTime / audio.duration : 0;
    const value = Math.round(fraction * 1000);
    seek.value = value;
    seek.style.setProperty('--value', `${(value / 10).toFixed(2)}%`);
    elapsed.textContent = fmt(audio.currentTime);
    mobileTime.textContent = fmt(audio.currentTime);
    if (Number.isFinite(audio.duration)) duration.textContent = fmt(audio.duration);
  };
  audio.addEventListener('timeupdate', updateTime);
  audio.addEventListener('loadedmetadata', updateTime);
  audio.addEventListener('durationchange', updateTime);
  seek.addEventListener('input', () => {
    seek.style.setProperty('--value', `${Number(seek.value) / 10}%`);
    if (Number.isFinite(audio.duration)) audio.currentTime = (Number(seek.value) / 1000) * audio.duration;
  });
  $$('#navPlay, #mobilePlay, #trackRow, #playerPlay, [data-play]').forEach(el => el.addEventListener('click', () => { togglePlay(); if(el.id === 'mobilePlay') closeMenu(); }));
  $('#loop').addEventListener('click', e => {
    audio.loop = !audio.loop;
    e.currentTarget.setAttribute('aria-pressed', String(audio.loop));
    notify(audio.loop ? '반복 재생 켜짐' : '반복 재생 꺼짐');
  });
  $('#volumeToggle').addEventListener('click', e => {
    audio.muted = !audio.muted;
    e.currentTarget.textContent = audio.muted ? '×' : '♫';
    notify(audio.muted ? '음소거' : '소리 켜짐');
  });
  $('#shareButton').addEventListener('click', async () => {
    try {
      if (navigator.share) await navigator.share({title:'고명지 — THE BLUE FALL',url:location.href});
      else if (navigator.clipboard) {await navigator.clipboard.writeText(location.href);notify('링크를 복사했어요');}
      else notify('주소창의 링크를 복사해 주세요');
    } catch (e) { if (e.name !== 'AbortError') notify('주소창의 링크를 복사해 주세요'); }
  });
  const menu = $('#mobileMenu');
  const menuToggle = $('#menuToggle');
  const closeMenu = () => { menu.classList.remove('open'); menuToggle.setAttribute('aria-expanded','false'); document.body.classList.remove('menu-open'); };
  menuToggle.addEventListener('click', () => {
    const open = menu.classList.toggle('open');
    menuToggle.setAttribute('aria-expanded', String(open));
    document.body.classList.toggle('menu-open', open);
  });
  $$('.mobile-menu a').forEach(a => a.addEventListener('click', closeMenu));
  const lightbox = $('#lightbox');
  const modal = $('#videoModal');
  const video = $('#originalVideo');
  const closeLightbox = () => { lightbox.classList.remove('open'); lightbox.setAttribute('aria-hidden','true'); document.body.classList.remove('overlay-open'); };
  const closeVideo = () => { modal.classList.remove('open'); modal.setAttribute('aria-hidden','true'); video.pause(); document.body.classList.remove('overlay-open'); };
  const openArtwork = index => {
    const labels = ['ORIGINAL ARTWORK / 001','THE FACE / 002','THE ENERGY / 003'];
    $('#lightboxLabel').textContent = labels[index] || labels[0];
    lightbox.classList.add('open'); lightbox.setAttribute('aria-hidden','false');
    document.body.classList.add('overlay-open');
    $('#lightboxClose').focus();
  };
  $$('[data-view]').forEach(b => b.addEventListener('click', () => openArtwork(Number(b.dataset.view))));
  $('#viewAll').addEventListener('click', () => openArtwork(0));
  $('#lightboxClose').addEventListener('click', closeLightbox);
  lightbox.addEventListener('click', e => { if (e.target === lightbox) closeLightbox(); });
  $('#openVideo').addEventListener('click', async () => {
    audio.pause();
    modal.classList.add('open'); modal.setAttribute('aria-hidden','false'); document.body.classList.add('overlay-open');
    try { await video.play(); } catch { notify('재생 버튼을 눌러 영상을 시작하세요'); }
    $('#videoClose').focus();
  });
  $('#videoClose').addEventListener('click', closeVideo);
  modal.addEventListener('click', e => { if (e.target === modal) closeVideo(); });
  window.addEventListener('keydown', e => {
    const tag = document.activeElement?.tagName;
    if (e.key === 'Escape') { closeLightbox();closeVideo();closeMenu(); }
    if (e.code === 'Space' && !['INPUT','BUTTON','TEXTAREA','VIDEO'].includes(tag) && !lightbox.classList.contains('open') && !modal.classList.contains('open')) { e.preventDefault();togglePlay(); }
  });
  $('#backTop').addEventListener('click', () => window.scrollTo({top:0,behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'}));
  const scrollProgress = $('#scrollProgress');
  const header = $('#siteHeader');
  let scheduled = false;
  const onScroll = () => {
    if(scheduled) return;
    scheduled = true;
    requestAnimationFrame(() => {
      const max = document.documentElement.scrollHeight - innerHeight;
      scrollProgress.style.width = `${max > 0 ? scrollY / max * 100 : 0}%`;
      header.classList.toggle('scrolled', scrollY > 35);
      scheduled = false;
    });
  };
  addEventListener('scroll', onScroll,{passive:true});
  addEventListener('resize', onScroll,{passive:true});
  onScroll();
  const observer = new IntersectionObserver(entries => {
    for(const entry of entries) if(entry.isIntersecting) {entry.target.classList.add('visible');observer.unobserve(entry.target);}
  }, {rootMargin:'0px 0px -50px 0px',threshold:.06});
  $$('.reveal').forEach(el => observer.observe(el));
  // Deliberately short intro; never holds the user on a fake loading screen.
  const hideIntro = () => $('#intro').classList.add('is-gone');
  if (document.readyState === 'complete') setTimeout(hideIntro, 450);
  else addEventListener('load', () => setTimeout(hideIntro, 450), {once:true});
  setTimeout(hideIntro, 2300);
})();