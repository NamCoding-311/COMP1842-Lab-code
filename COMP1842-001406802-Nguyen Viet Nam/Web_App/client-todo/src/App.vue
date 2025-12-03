<template>
  <div id="app">

    <!-- ================= HEADER ================= -->
    <header class="site-header">
      <div class="container header-inner">

        <!-- Brand -->
        <router-link to="/words" class="brand-link">
          Vocabulary Builder
        </router-link>

        <!-- NAVBAR -->
        <nav class="navbar" :class="{ 'mobile-open': mobileOpen }">

          <!-- CRUD -->
          <router-link to="/words" class="nav-item" exact-active-class="active">
            📄 Words
          </router-link>

          <router-link to="/words/new" class="nav-item" exact-active-class="active">
            ➕ New
          </router-link>

          <!-- Learning -->
          <router-link to="/flashcards" class="nav-item" exact-active-class="active">
            🃏 Flashcards
          </router-link>

          <router-link to="/test" class="nav-item" exact-active-class="active">
            📝 Test
          </router-link>

          <router-link to="/quiz" class="nav-item" exact-active-class="active">
            ❓ Quiz
          </router-link>

        </nav>

        <!-- MOBILE MENU BUTTON -->
        <button class="mobile-toggle" @click="toggleMobile" aria-label="Toggle menu">
          ☰
        </button>

      </div>
    </header>

    <!-- =============== MAIN CONTENT ================= -->
    <main class="container main-content">
      <router-view />
    </main>

    <!-- ================= FOOTER ================= -->
    <footer class="site-footer">
      <div class="container">
        © {{ year }} — Vocabulary Builder
      </div>
    </footer>

  </div>
</template>


<script>
export default {
  name: 'App',
  data() {
    return {
      year: new Date().getFullYear(),
      mobileOpen: false
    }
  },
  methods: {
    toggleMobile() {
      this.mobileOpen = !this.mobileOpen
    }
  }
}
</script>


<style>
/* ================= GLOBAL ================= */

:root {
  --header-bg: #111;
  --header-text: #fff;
  --accent: #2d6cdf;
  --muted: #888;
}

* {
  box-sizing: border-box;
}

body {
  margin: 0;
  background: #fafafa;
  font-family: "Inter", sans-serif;
}

.container {
  max-width: 1100px;
  margin: 0 auto;
  padding: 0 18px;
}


/* ================= HEADER ================= */

.site-header {
  background: var(--header-bg);
  color: var(--header-text);
  padding: 14px 0;
  position: sticky;
  top: 0;
  z-index: 100;
  box-shadow: 0 1px 0 rgba(255,255,255,0.03) inset;
}

.header-inner {
  display: flex;
  align-items: center;
  justify-content: space-between;
}


/* ================= BRAND ================= */

.brand-link {
  color: white;
  font-weight: 700;
  font-size: 20px;
  text-decoration: none;
  padding: 6px 0;
}

.brand-link:hover {
  color: var(--accent);
  transition: 0.2s;
}


/* ================= NAVBAR ================= */

.navbar {
  display: flex;
  gap: 18px;
  align-items: center;
}

.nav-item {
  color: var(--header-text);
  text-decoration: none;
  padding: 8px 14px;
  border-radius: 8px;
  font-weight: 500;
  transition: background .12s, color .12s, transform .08s;
}

.nav-item:hover {
  background: rgba(255,255,255,0.05);
  transform: translateY(-1px);
}


/* ACTIVE LINK */
.nav-item.active,
.nav-item.router-link-active {
  background: var(--accent);
  color: white;
  box-shadow: 0 4px 14px rgba(45,108,223,0.25);
}


/* ================= MOBILE BUTTON ================= */

.mobile-toggle {
  display: none;
  background: transparent;
  color: white;
  font-size: 22px;
  border: none;
  cursor: pointer;
}


/* ================= MAIN CONTENT ================= */

.main-content {
  padding: 40px 0 100px;
  min-height: calc(100vh - 160px);
}


/* ================= FOOTER ================= */

.site-footer {
  background: white;
  border-top: 1px solid #eee;
  padding: 20px 0;
  text-align: center;
  color: var(--muted);
  font-size: 14px;
}


/* ================= RESPONSIVE ================= */

@media (max-width: 900px) {

  .mobile-toggle {
    display: block;
  }

  .navbar {
    position: absolute;
    left: 0;
    right: 0;
    top: 56px;
    background: var(--header-bg);
    flex-direction: column;
    align-items: stretch;
    padding: 14px;
    gap: 10px;
    display: none;
  }

  .navbar.mobile-open {
    display: flex;
  }

  .nav-item {
    padding: 12px;
    text-align: center;
  }

  .header-inner {
    justify-content: space-between;
  }
}
</style>
