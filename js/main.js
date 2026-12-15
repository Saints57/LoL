document.getElementById('playOverlay').addEventListener('click', function() {
  const wrapper = document.querySelector('.video-wrapper');
  const iframe = document.getElementById('myVideo');
  iframe.src = iframe.dataset.src;
  wrapper.classList.add('playing');
});