document.getElementById("playBtn").addEventListener("click", function() {
    const audio = document.getElementById("bgAudio");
    if (audio.paused) {
        audio.play();
        this.textContent = "⏸ Pause";
    } else {
        audio.pause();
        this.textContent = "▶ Play";
    }
});
