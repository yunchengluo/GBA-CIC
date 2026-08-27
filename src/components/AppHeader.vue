<script setup lang="ts">
import { ref, watch } from 'vue'
import { useRoute } from 'vue-router'
import {
  PhList as List,
  PhMoon as Moon,
  PhSun as Sun,
  PhX as X,
} from '@phosphor-icons/vue'

defineProps<{ theme: 'light' | 'dark' }>()
defineEmits<{ (event: 'toggle-theme'): void }>()

const route = useRoute()
const menuOpen = ref(false)

watch(
  () => route.path,
  () => {
    menuOpen.value = false
  },
)
</script>

<template>
  <header class="site-header">
    <RouterLink class="brand" to="/login" aria-label="返回登录页">
      <img
        src="/gba-cic-logo.png"
        alt="大湾区建筑业跨区域合作智能仿真平台"
        width="1005"
        height="150"
        decoding="async"
        fetchpriority="high"
      />
    </RouterLink>

    <nav id="primary-nav" class="primary-nav" :class="{ 'is-open': menuOpen }" aria-label="主导航">
      <RouterLink to="/login">登录</RouterLink>
      <RouterLink to="/about">关于我们</RouterLink>
      <RouterLink to="/source">数据来源</RouterLink>
    </nav>

    <div class="header-actions">
      <button
        class="icon-button"
        type="button"
        :aria-label="theme === 'dark' ? '切换到浅色模式' : '切换到深色模式'"
        @click="$emit('toggle-theme')"
      >
        <Sun v-if="theme === 'dark'" :size="19" weight="regular" />
        <Moon v-else :size="19" weight="regular" />
      </button>
      <button
        class="icon-button mobile-menu-button"
        type="button"
        :aria-expanded="menuOpen"
        aria-controls="primary-nav"
        :aria-label="menuOpen ? '关闭导航' : '打开导航'"
        @click="menuOpen = !menuOpen"
      >
        <X v-if="menuOpen" :size="21" />
        <List v-else :size="21" />
      </button>
    </div>
  </header>
</template>
