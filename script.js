var observer = new IntersectionObserver(function(entries) {

  entries.forEach(function(entry) {

    var video = entry.target;

  if (entry.isIntersecting) {

 

  video.play();

} else {

  video.pause();

}

  });

}, {
  threshold: 0.5
});

var posts = document.querySelectorAll(".post");
var globalSound = false;


posts.forEach(function(post) {

  var button = post.querySelector(".sound-toggle");
  var video = post.querySelector("video");

  if (button && video) {
	  
	  observer.observe(video);

    button.addEventListener("click", function() {

  globalSound = !globalSound;

  document.querySelectorAll(".post video").forEach(function(v) {
    v.muted = !globalSound;
  });

  document.querySelectorAll(".sound-toggle").forEach(function(b) {
    b.textContent = globalSound ? "mute" : "sound";
  });

});

  }

});



const audioButtons = document.querySelectorAll('.audio-player');

audioButtons.forEach(audio => {

  const post = audio.closest('.post');

  const button = post.querySelector('.sound-toggle');

  button.addEventListener('click', () => {

    if (audio.paused) {

      audio.play();
      button.textContent = 'mute';

    } else {

      audio.pause();
      button.textContent = 'sound';

    }

  });

});




var siteTitle = document.querySelector(".site-title");
var popup = document.getElementById("aboutPopup");

siteTitle.addEventListener("click", function() {

  if (popup.style.display === "block") {

    popup.style.display = "none";

  } else {

    popup.style.display = "block";

  }

});

const notesButtons = document.querySelectorAll('.notes-toggle');

notesButtons.forEach(button => {

  button.addEventListener('click', () => {

    const post = button.closest('.post');

    const popup = post.querySelector('.notes-popup');

    popup.classList.toggle('active');

  });

});

const closeButtons = document.querySelectorAll('.notes-close');

closeButtons.forEach(button => {

	button.addEventListener('click', () => {

		const popup = button.closest('.notes-popup');

		popup.classList.remove('active');

	});

});

var closePopup = document.querySelector(".popup-close");

closePopup.addEventListener("click", function() {

	popup.style.display = "none";

});