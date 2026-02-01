document.addEventListener("DOMContentLoaded", () => {
    const links = document.querySelectorAll("nav li");
    links.forEach(link => {
        if (link.classList.contains("active")) {
            link.scrollIntoView({ inline: "center" });
        }
    });
});
document.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', e => {
    if (link.href.includes(window.location.origin)) {
      e.preventDefault()
      document.body.classList.add('fade-out')
      setTimeout(() => window.location.href = link.href, 300)
    }
  })
})
const gallery = document.querySelector('.gallery')
if (gallery) {
  const images = [
    'alwination-1.png','minegensS3-1.png','minegensS4-1.png','minegensS4-3.png','minegensS4-5.png','minegensS4-6.png'
  ]
  images.forEach(img => {
    const el = document.createElement('img')
    el.src = `assets/images/gallery/${img}`
    gallery.appendChild(el)
  })
}
