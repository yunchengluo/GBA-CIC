<script setup lang="ts">
import { computed, onBeforeUnmount, ref } from 'vue'
import {
  PhArrowRight as ArrowRight,
  PhChartLineUp as ChartLineUp,
  PhChatCenteredText as ChatCenteredText,
  PhDatabase as Database,
  PhEye as Eye,
  PhEyeSlash as EyeSlash,
  PhLockKey as LockKey,
  PhUser as User,
} from '@phosphor-icons/vue'

const passwordVisible = ref(false)
const activeFeature = ref<'simulation' | 'data' | 'ai'>('simulation')
const demoMessage = ref(false)
const username = ref('')
const password = ref('')
const usernameError = ref('')
const passwordError = ref('')
const isSubmitting = ref(false)
let demoTimer: number | undefined

const featureContent = computed(() => {
  const content = {
    simulation: {
      title: '情景仿真',
      description: '配置主体、规则与参数，观察不同协作情景下的行为演化。',
    },
    data: {
      title: '我的数据',
      description: '集中管理政策、案例与项目资料，为仿真任务建立数据基础。',
    },
    ai: {
      title: 'AI 问询',
      description: '从仿真结果与资料中快速提炼问题线索和研究方向。',
    },
  }
  return content[activeFeature.value]
})

const submitDemo = () => {
  usernameError.value = username.value.trim() ? '' : '请输入用户名'
  passwordError.value = password.value ? '' : '请输入密码'
  demoMessage.value = false

  if (usernameError.value || passwordError.value) return

  isSubmitting.value = true
  demoTimer = window.setTimeout(() => {
    isSubmitting.value = false
    demoMessage.value = true
  }, 650)
}

onBeforeUnmount(() => {
  if (demoTimer) window.clearTimeout(demoTimer)
})
</script>

<template>
  <main id="main-content" class="login-page">
    <section class="login-layout" aria-label="平台登录">
      <div class="auth-panel">
        <div class="auth-panel-inner">
          <div class="auth-heading">
            <p class="eyebrow">跨区域协作智能仿真</p>
            <h1>欢迎回来</h1>
            <p>登录平台，继续管理您的仿真项目与研究数据。</p>
          </div>

          <form class="login-form" novalidate @submit.prevent="submitDemo">
            <div class="field-group">
              <label for="username">用户名</label>
              <div class="input-shell" :class="{ 'has-error': usernameError }">
                <User :size="20" aria-hidden="true" />
                <input
                  id="username"
                  v-model="username"
                  name="username"
                  type="text"
                  autocomplete="username"
                  placeholder="请输入用户名"
                  :aria-invalid="Boolean(usernameError)"
                  aria-describedby="username-help username-error"
                  @input="usernameError = ''"
                />
              </div>
              <p id="username-help" class="helper-text">使用平台管理员分配的账号</p>
              <p v-if="usernameError" id="username-error" class="error-text">{{ usernameError }}</p>
            </div>

            <div class="field-group">
              <label for="password">密码</label>
              <div class="input-shell" :class="{ 'has-error': passwordError }">
                <LockKey :size="20" aria-hidden="true" />
                <input
                  id="password"
                  v-model="password"
                  name="password"
                  :type="passwordVisible ? 'text' : 'password'"
                  autocomplete="current-password"
                  placeholder="请输入密码"
                  :aria-invalid="Boolean(passwordError)"
                  aria-describedby="password-error"
                  @input="passwordError = ''"
                />
                <button
                  class="password-toggle"
                  type="button"
                  :aria-label="passwordVisible ? '隐藏密码' : '显示密码'"
                  @click="passwordVisible = !passwordVisible"
                >
                  <EyeSlash v-if="passwordVisible" :size="20" />
                  <Eye v-else :size="20" />
                </button>
              </div>
              <p v-if="passwordError" id="password-error" class="error-text">{{ passwordError }}</p>
            </div>

            <div class="form-options">
              <label class="checkbox-label">
                <input type="checkbox" name="remember" />
                <span>记住账号</span>
              </label>
              <button class="text-button" type="button">忘记密码</button>
            </div>

            <button class="primary-button" type="submit" :disabled="isSubmitting">
              <span>{{ isSubmitting ? '正在进入' : '登录平台' }}</span>
              <ArrowRight :size="20" weight="bold" />
            </button>

            <p v-if="demoMessage" class="form-notice" role="status">
              当前为 UI 演示版本，登录服务尚未接入。
            </p>
          </form>

          <div class="account-note">
            <span>需要平台账号？</span>
            <span>请联系项目管理员</span>
          </div>
        </div>

        <p class="legal-copy">仅供获授权的研究与项目成员使用</p>
      </div>

      <div class="visual-panel">
        <img
          class="visual-image"
          src="/gba-digital-twin.webp"
          alt="大湾区城市、桥梁与建筑工地构成的区域数字孪生场景"
          width="1672"
          height="936"
          decoding="async"
        />
        <div class="visual-scrim" aria-hidden="true"></div>

        <div class="visual-content">
          <p class="visual-kicker">GBA-CIC</p>
          <h2>让区域协作，在同一模型里发生</h2>
          <p>{{ featureContent.description }}</p>

          <div class="feature-switcher" aria-label="平台能力预览">
            <button
              type="button"
              aria-label="预览情景仿真能力"
              :class="{ 'is-active': activeFeature === 'simulation' }"
              @click="activeFeature = 'simulation'"
            >
              <ChartLineUp :size="22" />
              <span>情景仿真</span>
            </button>
            <button
              type="button"
              aria-label="预览我的数据能力"
              :class="{ 'is-active': activeFeature === 'data' }"
              @click="activeFeature = 'data'"
            >
              <Database :size="22" />
              <span>我的数据</span>
            </button>
            <button
              type="button"
              aria-label="预览 AI 问询能力"
              :class="{ 'is-active': activeFeature === 'ai' }"
              @click="activeFeature = 'ai'"
            >
              <ChatCenteredText :size="22" />
              <span>AI 问询</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  </main>
</template>
