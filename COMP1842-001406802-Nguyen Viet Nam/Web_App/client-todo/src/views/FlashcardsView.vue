<template>
  <div class="page">
    <h1>Flashcards</h1>

    <!-- Nút Shuffle + Play Audio -->
    <div class="controls">
      <button class="btn" @click="shuffleCards">🔀 Shuffle</button>
      <button class="btn" @click="playAudio">🔊 Play</button>
    </div>

    <!-- HIỂN THỊ FLASHCARD (phải có dấu /> để đóng thẻ) -->
    <FlashcardBox
      v-if="cards.length"
      :front="displayFront"
      :back="displayBack"
      :autoFlipKey="currentIndex"
      @flip="isFlipped = $event"
    />

    <!-- Text loading khi API chưa trả dữ liệu -->
    <div v-else class="loading">Loading words...</div>

    <!-- Nút chuyển card Prev / Next -->
    <div class="nav" v-if="cards.length">
      <button class="nav-btn" @click="prevCard">‹</button>
      <span>{{ currentIndex + 1 }} / {{ cards.length }}</span>
      <button class="nav-btn" @click="nextCard">›</button>
    </div>
  </div>
</template>

<script setup>
// ========================================
// 📌 Import và khai báo biến
// ========================================
import { ref, computed, onMounted } from "vue";
import FlashcardBox from "@/components/FlashcardBox.vue";

// Danh sách flashcards lấy từ API backend
const cards = ref([]);

// Chỉ số card đang hiển thị
const currentIndex = ref(0);

// Trạng thái lật thẻ (false = mặt trước đang hiển thị)
const isFlipped = ref(false);

// ========================================
// 📌 Lấy dữ liệu từ API server NodeJS
// ========================================
async function loadWords() {
  try {
    const res = await fetch("http://localhost:3000/api/vocabs");
    const data = await res.json();

    // Chuẩn hoá dữ liệu theo EN - DE
    cards.value = data.map(w => ({
      id: w._id,
      en: w.english, // mặt trước
      de: w.german   // mặt sau
    }));
  } catch (err) {
    console.error("Lỗi tải API:", err);
  }
}

onMounted(loadWords);

// ========================================
// 📌 Card hiện tại (Front và Back)
// ========================================
const currentCard = computed(() => cards.value[currentIndex.value] || {});

const displayFront = computed(() => currentCard.value.en || "");
const displayBack = computed(() => currentCard.value.de || "");

// ========================================
// 📌 Chuyển card
// ========================================
function nextCard() {
  isFlipped.value = false; // Reset về mặt trước
  currentIndex.value = (currentIndex.value + 1) % cards.value.length;
}

function prevCard() {
  isFlipped.value = false;
  currentIndex.value =
    (currentIndex.value - 1 + cards.value.length) % cards.value.length;
}

function shuffleCards() {
  cards.value.sort(() => Math.random() - 0.5);
  currentIndex.value = 0;
  isFlipped.value = false;
}

// ========================================
// 🔊 AUDIO — Tự chọn tiếng Anh / tiếng Đức
// ========================================
function playAudio() {
  // Nếu chưa có dữ liệu thì dừng
  if (!cards.value.length) return;

  // Nếu mặt trước → đọc tiếng Anh, nếu mặt sau → đọc tiếng Đức
  const text = isFlipped.value ? displayBack.value : displayFront.value;

  if (!text) return;

  const utter = new SpeechSynthesisUtterance(text);

  // Giọng đọc theo ngôn ngữ
  utter.lang = isFlipped.value ? "de-DE" : "en-US";

  speechSynthesis.cancel(); // Ngăn overlap
  speechSynthesis.speak(utter);
}
</script>

<style scoped>
.page {
  max-width: 900px;
  margin: auto;
  text-align: center;
  padding: 20px;
}

.controls {
  display: flex;
  gap: 12px;
  justify-content: center;
  margin-bottom: 15px;
}

.btn {
  background: #4a90e2;
  border: none;
  padding: 10px 18px;
  color: white;
  border-radius: 8px;
  cursor: pointer;
}

.nav {
  margin-top: 20px;
  display: flex;
  justify-content: center;
  gap: 20px;
  align-items: center;
}

.nav-btn {
  width: 40px;
  height: 40px;
  border-radius: 50%;
  border: 2px solid #4a90e2;
  background: white;
  color: #4a90e2;
  cursor: pointer;
}

.loading {
  margin-top: 40px;
  color: #666;
}
</style>
