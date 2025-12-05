let lampuHidup = false;

const video = document.getElementById("video");
const canvas = document.getElementById("canvas");
const ctx = canvas.getContext("2d");

const lamp = document.getElementById("lamp");
const statusText = document.getElementById("status");

function updateLamp() {
    if (lampuHidup) {
        lamp.className = "lamp-on";
        statusText.innerText = "Lampu Hidup";
    } else {
        lamp.className = "lamp-off";
        statusText.innerText = "Lampu Mati";
    }
}

// Hitung jari
function hitungJari(landmarks) {
    let count = 0;

    if (landmarks[4][0] < landmarks[3][0]) count++;      // Jempol
    if (landmarks[8][1] < landmarks[6][1]) count++;      // Telunjuk
    if (landmarks[12][1] < landmarks[10][1]) count++;    // Tengah
    if (landmarks[16][1] < landmarks[14][1]) count++;    // Manis
    if (landmarks[20][1] < landmarks[18][1]) count++;    // Kelingking

    return count;
}

async function start() {
    // Minta izin kamera
    const stream = await navigator.mediaDevices.getUserMedia({ video: true });
    video.srcObject = stream;

    // Load Handpose
    const model = await handpose.load();
    console.log("Handpose siap");

    async function deteksi() {
        const prediksi = await model.estimateHands(video);

        ctx.drawImage(video, 0, 0, 480, 360);

        if (prediksi.length > 0) {
            const landmarks = prediksi[0].landmarks;

            const jari = hitungJari(landmarks);
            console.log("Jari:", jari);

            if (jari === 1) lampuHidup = true;
            if (jari === 5) lampuHidup = false;

            updateLamp();
        }

        requestAnimationFrame(deteksi);
    }

    deteksi();
}

start();
