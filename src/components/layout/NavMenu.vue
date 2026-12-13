<script setup lang="ts">
import { useI18n } from 'vue-i18n';

const { t } = useI18n();
const emit = defineEmits(['link-clicked'])
</script>

<template>
  <ul class="menu w-60">
    <li>
      <h2 class="menu-title">{{ t("common.started") }}</h2>
      <ul>
        <li>
          <router-link to="/docs/about" exact-active-class="menu-active" @click="emit('link-clicked')">
            {{ t("domain.about-me") }}
          </router-link>
        </li>
        <li>
          <router-link to="/docs/contact" exact-active-class="menu-active" @click="emit('link-clicked')">
            {{ t("domain.contact") }}
          </router-link>
        </li>
        <li>
          <router-link to="/docs/work" exact-active-class="menu-active" @click="emit('link-clicked')">
            {{ t("domain.work-experience") }}
          </router-link>
        </li>
        <li>
          <router-link to="/docs/skills" exact-active-class="menu-active" @click="emit('link-clicked')">
            {{ t("domain.skills") }}
          </router-link>
        </li>
        <li>
          <router-link to="/docs/projects" exact-active-class="menu-active" @click="emit('link-clicked')">
            {{ t("domain.projects") }}
          </router-link>
        </li>
        <li>
          <router-link to="/docs/interests" exact-active-class="menu-active" @click="emit('link-clicked')">
            {{ t("domain.interests") }}
          </router-link>
        </li>
        <li>
          <router-link to="/docs/cv" exact-active-class="menu-active" @click="emit('link-clicked')">
            {{ t("domain.cv") }}
          </router-link>
        </li>
      </ul>
    </li>
  </ul>
</template>

<style scoped>
/* Slide the title to the right and grow it a little on hover, like the cards */
li > a {
  transition:
    transform 0.3s ease,
    background-color 0.3s ease,
    color 0.3s ease;
}

li > a:hover {
  transform: translateX(0.4rem) scale(1.04);
}

li > a:active {
  transform: translateX(0.2rem) scale(0.99);
}

li > a:focus-visible {
  outline: 2px solid var(--color-primary);
  outline-offset: 2px;
}
</style>
