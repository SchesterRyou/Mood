const notes={
happy:["☀️","So happy for you, Mita!","Hai Mita! Senang sekali kalau hari ini ada hal yang membuatmu tersenyum. Nikmati momen kecil ini, rayakan hal-hal baik yang datang, dan jangan lupa bangga pada dirimu sendiri. Semoga alasan untuk tersenyum terus bertambah, ya. You deserve beautiful days. 🤎"],
sad:["🌧️","It's okay to feel this way","Hai Mita. Kalau hari ini terasa berat, kamu boleh istirahat sebentar. Kamu nggak harus selalu terlihat kuat atau menyelesaikan semuanya hari ini. Perasaanmu valid, dan satu hari yang sulit tidak menentukan seluruh ceritamu. Semoga pesan kecil ini membuat hatimu sedikit lebih hangat. Pelan-pelan saja, ya. 🤎"],
tired:["☕","Take your time, Mita","Sepertinya kamu sudah melewati banyak hal hari ini. Sekarang, izinkan dirimu berhenti sebentar. Minum air, cari posisi paling nyaman, dan istirahat tanpa merasa bersalah.Kamu tidak harus produktif setiap waktu. Beristirahat juga bagian dari menjaga diri. 🤎"],
loved:["🤎","A little reminder for you","Mita, kamu berharga apa adanya. Kamu tidak perlu menjadi sempurna untuk pantas disayangi, dihargai, dan didengarkan.Semoga kamu selalu dikelilingi orang-orang yang memperlakukanmu dengan lembut. Dan jangan lupa memberikan kelembutan yang sama kepada dirimu sendiri. 🤎"],
anxious:["🍂","One thing at a time","Hai Mita. Kalau pikiranmu sedang ramai, coba beri dirimu jeda. Tidak semua hal harus dipikirkan atau diselesaikan sekarang. Pilih satu hal kecil yang bisa kamu lakukan, lalu lanjutkan perlahan.Kamu boleh belum punya semua jawabannya. Take it one step at a time. 🤎"],
excited:["🌷","Let yourself enjoy it!","Wah, ada sesuatu yang bikin kamu bersemangat! Simpan rasa senang itu dan nikmati proses menunggunya. Semoga yang kamu harapkan berjalan dengan baik.Apa pun hasilnya nanti, semoga kamu tetap bangga karena sudah berani berharap dan mencoba. Have a lovely day, Mita! 🤎"]
};
const modal=document.getElementById("modal");
function closeModal(){modal.classList.remove("show");modal.setAttribute("aria-hidden","true")}
document.querySelectorAll("[data-mood]").forEach(button=>button.addEventListener("click",()=>{
 const note=notes[button.dataset.mood];
 document.getElementById("emoji").textContent=note[0];
 document.getElementById("title").textContent=note[1];
 document.getElementById("text").textContent=note[2];
 modal.classList.add("show");modal.setAttribute("aria-hidden","false");
}));
document.getElementById("x").addEventListener("click",closeModal);
document.getElementById("done").addEventListener("click",closeModal);
modal.addEventListener("click",e=>{if(e.target.dataset.close)closeModal()});
document.addEventListener("keydown",e=>{if(e.key==="Escape")closeModal()});


/* Background music */
const backgroundMusic = document.getElementById("backgroundMusic");
const musicToggle = document.getElementById("musicToggle");
const musicLabel = document.getElementById("musicLabel");

musicToggle.addEventListener("click", async () => {
  if (backgroundMusic.paused) {
    try {
      await backgroundMusic.play();
      musicToggle.classList.add("is-playing");
      musicToggle.setAttribute("aria-pressed", "true");
      musicToggle.setAttribute("aria-label", "Jeda musik");
      musicLabel.textContent = "Jeda musik";
    } catch (error) {
      musicLabel.textContent = "Musik tidak dapat diputar";
    }
  } else {
    backgroundMusic.pause();
    musicToggle.classList.remove("is-playing");
    musicToggle.setAttribute("aria-pressed", "false");
    musicToggle.setAttribute("aria-label", "Putar musik");
    musicLabel.textContent = "Putar musik";
  }
});

backgroundMusic.addEventListener("ended", () => {
  musicToggle.classList.remove("is-playing");
  musicToggle.setAttribute("aria-pressed", "false");
  musicLabel.textContent = "Putar musik";
});


/* Photo album: add images from the visitor's device and view them in a lightbox. */
const photoUpload = document.getElementById("photoUpload");
const photoGrid = document.getElementById("photoGrid");
const albumEmpty = document.getElementById("albumEmpty");
const photoLightbox = document.getElementById("photoLightbox");
const lightboxImage = document.getElementById("lightboxImage");
const photoPrev = document.getElementById("photoPrev");
const photoNext = document.getElementById("photoNext");
const lightboxClose = document.getElementById("lightboxClose");
let albumPhotos = [];
let activePhotoIndex = 0;

function renderAlbum() {
  photoGrid.querySelectorAll(".photo-card").forEach(card => card.remove());
  albumEmpty.hidden = albumPhotos.length > 0;

  albumPhotos.forEach((photo, index) => {
    const card = document.createElement("div");
    card.className = "photo-card";
    const image = document.createElement("img");
    image.src = photo.url;
    image.alt = photo.name || `Foto ${index + 1}`;
    image.loading = "lazy";
    image.addEventListener("click", () => openPhoto(index));

    const remove = document.createElement("button");
    remove.className = "photo-remove";
    remove.type = "button";
    remove.textContent = "×";
    remove.setAttribute("aria-label", "Hapus foto");
    remove.addEventListener("click", event => {
      event.stopPropagation();
      URL.revokeObjectURL(photo.url);
      albumPhotos.splice(index, 1);
      renderAlbum();
    });

    card.append(image, remove);
    photoGrid.appendChild(card);
  });
}

photoUpload.addEventListener("change", event => {
  const files = Array.from(event.target.files || []).filter(file => file.type.startsWith("image/"));
  files.forEach(file => albumPhotos.push({ url: URL.createObjectURL(file), name: file.name }));
  renderAlbum();
  photoUpload.value = "";
});

function openPhoto(index) {
  if (!albumPhotos.length) return;
  activePhotoIndex = index;
  updateLightbox();
  photoLightbox.classList.add("show");
  photoLightbox.setAttribute("aria-hidden", "false");
}
function updateLightbox() {
  lightboxImage.src = albumPhotos[activePhotoIndex].url;
  lightboxImage.alt = albumPhotos[activePhotoIndex].name || "Foto album";
}
function closePhoto() {
  photoLightbox.classList.remove("show");
  photoLightbox.setAttribute("aria-hidden", "true");
  lightboxImage.removeAttribute("src");
}
function movePhoto(direction) {
  if (!albumPhotos.length) return;
  activePhotoIndex = (activePhotoIndex + direction + albumPhotos.length) % albumPhotos.length;
  updateLightbox();
}
lightboxClose.addEventListener("click", closePhoto);
photoPrev.addEventListener("click", () => movePhoto(-1));
photoNext.addEventListener("click", () => movePhoto(1));
photoLightbox.addEventListener("click", event => {
  if (event.target === photoLightbox) closePhoto();
});
document.addEventListener("keydown", event => {
  if (!photoLightbox.classList.contains("show")) return;
  if (event.key === "Escape") closePhoto();
  if (event.key === "ArrowLeft") movePhoto(-1);
  if (event.key === "ArrowRight") movePhoto(1);
});
