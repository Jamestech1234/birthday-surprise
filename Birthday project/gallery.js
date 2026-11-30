
const photos = [
    {
        image: "photos1",
        title: "Exhibit A",
        caption: "Another day, another questionable fashion decision."
    },
    {
        image: "photos2",
        title: "Exhibit B",
        caption: "Confidence: 100. Self-awareness: 0."
    },
    {
        image: "photos3",
        title: "Exhibit C",
        caption: "The camera deserves compensation for this."
    },
    {
        image: "photos4",
        title: "Exhibit D",
        caption: "A rare sighting of Preojit behaving normally."
    },
    {
        image: "photos5",
        title: "Exhibit E",
        caption: "Bro really thought he ate."
    },
    {
        image: "photos6",
        title: "Exhibit F",
        caption: "The evidence is getting harder to defend."
    },
    {
        image: "photos7",
        title: "Exhibit G",
        caption: "Main character energy. Background character decisions."
    },
    {
        image: "photos8",
        title: "Exhibit H",
        caption: "We need to talk about this one."
    },
    {
        image: "photos9",
        title: "Exhibit I",
        caption: "Some things should have stayed in the camera roll."
    },
    {
        image: "photos10",
        title: "Exhibit J",
        caption: "No explanation. Just disappointment."
    },
    {
        image: "photos11",
        title: "Exhibit K",
        caption: "Bro's confidence needs its own investigation."
    },
    {
        image: "photos12",
        title: "Exhibit L",
        caption: "The audacity to pose like this."
    },
    {
        image: "photos13",
        title: "Exhibit M",
        caption: "We are running out of excuses."
    },
    {
        image: "photos14",
        title: "Exhibit N",
        caption: "A birthday miracle that this man survived another year."
    },
    {
        image: "photos15",
        title: "Exhibit O",
        caption: "And somehow, we still call him our friend."
    }
];

// Shuffle photos
for (let i = photos.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [photos[i], photos[j]] = [photos[j], photos[i]];
}

let currentIndex = 0;

const photo = document.getElementById("evidence-photo");
const number = document.getElementById("evidence-number");
const title = document.getElementById("roast-title");
const caption = document.getElementById("roast-caption");

function showPhoto() {
    const current = photos[currentIndex];

    photo.src = `images/${current.image}.jpeg`;
    number.textContent = `EVIDENCE ${String(currentIndex + 1).padStart(2, "0")} / ${photos.length}`;
    title.textContent = current.title;
    caption.textContent = current.caption;
}

document.getElementById("prevBtn").addEventListener("click", () => {
    currentIndex = (currentIndex - 1 + photos.length) % photos.length;
    showPhoto();
});

document.getElementById("nextBtn").addEventListener("click", () => {
    if (currentIndex === photos.length - 1) {
        window.location.href = "verdict.html";
        return;
    }

    currentIndex++;
    showPhoto();
});

showPhoto();
