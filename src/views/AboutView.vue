<script setup lang="ts">
import {
  PhArrowRight as ArrowRight,
  PhEnvelopeSimple as EnvelopeSimple,
  PhNetwork as Network,
  PhPath as Path,
  PhUsersThree as UsersThree,
} from '@phosphor-icons/vue'
</script>

<template>
  <main id="main-content" class="info-page">
    <section class="info-hero about-hero">
      <img
        src="/gba-digital-twin.webp"
        alt="大湾区建筑与基础设施数字孪生场景"
        width="1672"
        height="936"
        decoding="async"
      />
      <div class="info-hero-scrim" aria-hidden="true"></div>
      <div class="info-hero-content">
        <p class="eyebrow">关于我们</p>
        <h1>研究建筑业跨区域协作的复杂机制</h1>
        <p>以多主体智能仿真连接行为、制度与合作绩效。</p>
      </div>
    </section>

    <section class="content-section about-grid" aria-labelledby="project-background">
      <div class="long-copy">
        <h2 id="project-background">项目背景</h2>
        <p>
          本部分主要通过搭建大湾区建筑业多主体跨区域合作智能仿真平台，揭示合作主体行为的交互规律以及行为交互对合作绩效的影响机制。建筑业跨区域合作系统中各主体的相互影响不是简单的、被动的、单向的因果关系，而是复杂的、主动的、互动的关系，系统的复杂性和关联性日益凸显。同时，创新的想法、隐性知识的转移都寓于合作主体间的交互之中，揭示主体间行为交互机制对提升合作方自身能力和提高合作团体抗风险能力和适应性发挥着重要作用。通过智能仿真平台模拟合作主体行为交互对最终合作绩效的影响，分析不同合作模式取得的成果和存在的问题，有助于制定科学的合作策略，实现建筑业整体绩效的提升。因此，本部分在探究合作主体行为的交互规律的基础上，构建多元利益主体、多种合作模式、多重制度环境下的自适应复杂系统模型，并基于所构建的智能仿真平台进行主体间交互仿真研究，以揭示合作主体行为交互对合作绩效的影响机制。
        </p>
      </div>

      <aside class="research-focus" aria-label="研究重点">
        <h3>研究重点</h3>
        <div class="focus-item">
          <UsersThree :size="24" />
          <div>
            <strong>多主体交互</strong>
            <span>刻画参与方在不同情境下的行为选择</span>
          </div>
        </div>
        <div class="focus-item">
          <Network :size="24" />
          <div>
            <strong>复杂适应系统</strong>
            <span>连接制度、知识转移与协作关系</span>
          </div>
        </div>
        <div class="focus-item">
          <Path :size="24" />
          <div>
            <strong>合作绩效</strong>
            <span>比较不同合作路径的影响机制</span>
          </div>
        </div>
      </aside>
    </section>

    <section class="team-section" aria-labelledby="team-title">
      <div class="team-intro">
        <h2 id="team-title">研究团队</h2>
        <p>项目由香港大学团队开展，结合建设管理、协作智能与复杂系统研究。</p>
      </div>

      <div class="team-detail">
        <div>
          <span class="detail-label">课题负责人</span>
          <strong>李骁 助理教授</strong>
          <span>香港大学</span>
        </div>
        <div>
          <span class="detail-label">博士团队</span>
          <strong>王娟、朱文韬</strong>
          <span>C³Lab</span>
        </div>
        <div>
          <span class="detail-label">科研助理</span>
          <strong>熊明天、马嗣茜</strong>
          <span>C³Lab</span>
        </div>
        <a class="contact-link" href="mailto:shell.x.li@hku.hk">
          <EnvelopeSimple :size="22" />
          <span>shell.x.li@hku.hk</span>
          <ArrowRight :size="18" />
        </a>
      </div>
    </section>
  </main>
</template>
