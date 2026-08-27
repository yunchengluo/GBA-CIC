<script setup lang="ts">
import {
  PhBuildings as Buildings,
  PhDatabase as Database,
  PhFileText as FileText,
  PhMapPinArea as MapPinArea,
  PhShieldCheck as ShieldCheck,
} from '@phosphor-icons/vue'
</script>

<template>
  <main id="main-content" class="info-page">
    <section class="info-hero source-hero">
      <img
        src="/gba-digital-twin.webp"
        alt="跨区域基础设施与城市建设场景"
        width="1672"
        height="936"
        decoding="async"
      />
      <div class="info-hero-scrim" aria-hidden="true"></div>
      <div class="info-hero-content">
        <p class="eyebrow">数据来源</p>
        <h1>以可信资料支撑模型与判断</h1>
        <p>整理公开机构资料，为区域建筑业研究提供可追溯基础。</p>
      </div>
    </section>

    <section class="content-section source-layout" aria-labelledby="source-title">
      <div class="source-intro">
        <Database :size="28" />
        <h2 id="source-title">来源目录</h2>
        <p>当前页面沿用现有平台已标注的数据来源，后续可在此接入真实目录、更新时间与授权说明。</p>
      </div>

      <div class="source-groups">
        <article class="source-featured">
          <div class="source-icon"><ShieldCheck :size="26" /></div>
          <div>
            <span class="detail-label">国家级机构</span>
            <h3>中国海关总署</h3>
            <p>国家层面的海关统计与公开资料来源。</p>
          </div>
        </article>

        <article class="source-row">
          <MapPinArea :size="24" />
          <div>
            <span class="detail-label">区域管理机构</span>
            <h3>中国海关总署广东分署</h3>
          </div>
        </article>

        <article class="source-row source-list-row">
          <Buildings :size="24" />
          <div>
            <span class="detail-label">直属海关</span>
            <ul>
              <li>广州海关</li>
              <li>黄埔海关</li>
              <li>江门海关</li>
              <li>东莞海关</li>
            </ul>
          </div>
        </article>
      </div>
    </section>

    <section class="copyright-section" aria-labelledby="copyright-title">
      <FileText :size="28" />
      <div>
        <h2 id="copyright-title">版权声明</h2>
        <p>
          转载或引用本网站内容时，请注明“转自（或引自）大湾区建筑业跨区域合作智能仿真平台”，并标明网站地址。
        </p>
      </div>
    </section>
  </main>
</template>
