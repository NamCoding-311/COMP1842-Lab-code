<template>
  <div class="flashcard-wrapper" @click="flipCard">
    <div class="flashcard" :class="{ flipped: isFlipped }">

      <!-- ======= MẶT TRƯỚC (ENGLISH) ======= -->
      <div class="side front">
        <div class="header">

          <!-- Nhãn ngôn ngữ + hình cờ tiếng Anh -->
          <div class="lang-pill">
            <img src="https://flagcdn.com/gb.svg" class="flag" />
            <span class="lang-label">English</span>
          </div>

        </div>

        <div class="body">
          <!-- Từ tiếng Anh -->
          <div class="word">{{ front }}</div>
        </div>

        <div class="footer">Click để lật 👆</div>
      </div>

      <!-- ======= MẶT SAU (GERMAN) ======= -->
      <div class="side back">
        <div class="header">

          <!-- Nhãn ngôn ngữ + hình cờ tiếng Đức -->
          <div class="lang-pill">
            <img src="https://flagcdn.com/de.svg" class="flag" />
            <span class="lang-label">German</span>
          </div>

        </div>

        <div class="body">
          <!-- Từ tiếng Đức -->
          <div class="word">{{ back }}</div>
        </div>

        <div class="footer">Mặt sau</div>
      </div>

    </div>
  </div>
</template>

<script setup>
// =========================================
// 💬 Script xử lý logic của flashcard
// =========================================

import { ref, watch } from "vue";

// Nhận dữ liệu từ component cha
const props = defineProps({
  front: String,      // Từ tiếng Anh
  back: String,       // Từ tiếng Đức
  autoFlipKey: Number // Dùng để reset trạng thái lật khi chuyển card
});

// Trạng thái card có đang bị lật không
const isFlipped = ref(false);

// Khi đổi từ card → tự reset về mặt trước
watch(() => props.autoFlipKey, () => {
  isFlipped.value = false;
});

// Hàm lật card khi click
function flipCard() {
  isFlipped.value = !isFlipped.value;
}
</script>

<style scoped>
/* =========================================
CSS phần UI thẻ Flashcard
   ========================================= */

.flashcard-wrapper {
  width: 700px;
  max-width: 92%;
  margin: 20px auto;
  perspective: 1200px; /* Tạo hiệu ứng 3D */
  cursor: pointer;
}

.flashcard {
  width: 100%;
  height: 360px;
  border-radius: 14px;
  position: relative;
  transform-style: preserve-3d; /* Cho phép lật 3D */
  transition: 0.6s ease; /* Animation lật */
}

.flashcard.flipped {
  transform: rotateY(180deg); /* Lật card */
}

.side {
  position: absolute;
  inset: 0;
  backface-visibility: hidden; /* Ẩn mặt sau khi chưa lật */
  border-radius: 14px;
  overflow: hidden;
  background: #f7f9fc;
  display: flex;
  flex-direction: column;
  box-shadow: 0 18px 40px rgba(0,0,0,0.1);
}

.back {
  transform: rotateY(180deg); /* Lật mặt sau */
}

/* ===== Header chứa cờ ===== */
.header {
  height: 70px;
  background: linear-gradient(135deg, #4ca1ff, #1c4ed8);
  display: flex;
  justify-content: center;
  align-items: center;
}

/* Hộp chứa cờ + tên ngôn ngữ */
.lang-pill {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 6px 14px;
  background: white;
  border-radius: 20px;
  font-weight: 700;
  color: #1c4ed8;
  box-shadow: 0 4px 10px rgba(0,0,0,0.15);
}

/* Hình lá cờ */
.flag {
  width: 22px;
  border-radius: 3px;
}

/* ===== Phần nội dung chính ===== */
.body {
  flex: 1;
  display: flex;
  justify-content: center;
  align-items: center;
}

/* Từ vựng */
.word {
  font-size: 42px;
  font-weight: 700;
  color: #1b2330;
  text-align: center;
  padding: 0 12px;
}

/* ===== Phần footer ===== */
.footer {
  height: 50px;
  background: #222;
  color: white;
  font-size: 13px;
  display: flex;
  justify-content: center;
  align-items: center;
  letter-spacing: 0.5px;
}

/* ===== Responsive trên điện thoại ===== */
@media (max-width: 600px) {
  .flashcard-wrapper {
    width: 95%;
  }
  .word {
    font-size: 30px;
  }
  .flashcard {
    height: 300px;
  }
}
</style>
