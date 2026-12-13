<script setup lang="ts">
import { computed, ref } from 'vue';
import { ExternalLink } from 'lucide-vue-next';
import { useI18n } from 'vue-i18n';

const { t } = useI18n();

interface Project {
  url: string;
  title: string;
  category: string;
  imgSrc: string;
  summaryKey: string;
  descriptionKeys: string[];
  tags: string[];
  links: { label: string; href: string }[];
  type: 'professional' | 'personal';
}

const activeTab = ref<'all' | 'professional' | 'personal'>('all');

const projects: Project[] = [
  {
    url: 'https://github.com/arputhamm082006-cell',
    title: 'Coffee Shop Full Website',
    category: 'Web Development',
    imgSrc: '/img/projects/coffee-shop.jpg',
    summaryKey: 'projects.coffee-shop-summary',
    descriptionKeys: [
      'projects.coffee-shop-desc',
      'projects.coffee-shop-desc-2',
    ],
    tags: ['HTML5', 'CSS3', 'JavaScript', 'Frontend Design', 'Responsive UI'],
    links: [
      { label: 'GitHub', href: 'https://github.com/arputhamm082006-cell' },
    ],
    type: 'professional',
  },
  {
    url: 'https://github.com/arputhamm082006-cell',
    title: 'Doppler Radar System',
    category: 'ECE & Embedded Systems',
    imgSrc: '/img/projects/doppler-radar.jpg',
    summaryKey: 'projects.doppler-radar-summary',
    descriptionKeys: [
      'projects.doppler-radar-desc',
      'projects.doppler-radar-desc-2',
    ],
    tags: ['Electronics', 'Doppler Sensor', 'Signal Processing', 'Embedded Systems'],
    links: [
      { label: 'GitHub', href: 'https://github.com/arputhamm082006-cell' },
    ],
    type: 'personal',
  },
  {
    url: 'https://github.com/arputhamm082006-cell',
    title: 'Automatic Light System',
    category: 'Automation & IoT',
    imgSrc: '/img/projects/automatic-light.jpg',
    summaryKey: 'projects.automatic-light-summary',
    descriptionKeys: [
      'projects.automatic-light-desc',
      'projects.automatic-light-desc-2',
    ],
    tags: ['Automation', 'Sensors', 'Microcontroller', 'Energy Efficiency'],
    links: [
      { label: 'GitHub', href: 'https://github.com/arputhamm082006-cell' },
    ],
    type: 'personal',
  },
  {
    url: 'https://github.com/arputhamm082006-cell',
    title: 'Smart Lock System',
    category: 'Embedded Security',
    imgSrc: '/img/projects/smart-lock.jpg',
    summaryKey: 'projects.smart-lock-summary',
    descriptionKeys: [
      'projects.smart-lock-desc',
      'projects.smart-lock-desc-2',
    ],
    tags: ['Smart Security', 'Embedded C', 'Access Control', 'Hardware'],
    links: [
      { label: 'GitHub', href: 'https://github.com/arputhamm082006-cell' },
    ],
    type: 'personal',
  },
  {
    url: 'https://github.com/arputhamm082006-cell',
    title: 'Cyber Security Attack Detection System',
    category: 'AI & Cybersecurity',
    imgSrc: '/img/projects/cyber-security.jpg',
    summaryKey: 'projects.cyber-security-summary',
    descriptionKeys: [
      'projects.cyber-security-desc',
      'projects.cyber-security-desc-2',
    ],
    tags: ['Cybersecurity', 'AI / ML', 'Anomaly Detection', 'Network Security'],
    links: [
      { label: 'GitHub', href: 'https://github.com/arputhamm082006-cell' },
    ],
    type: 'personal',
  },
];

const filteredProjects = computed(() => {
  if (activeTab.value === 'all') return projects;
  return projects.filter((p) => p.type === activeTab.value);
});
</script>

<template>
  <div class="container mx-auto p-4 space-y-8">
    <h1 class="text-4xl font-bold">{{ t("domain.projects") }}</h1>

    <!-- Tabs -->
    <div class="join">
      <button
        class="btn btn-soft btn-primary btn-sm sm:btn-md"
        :class="{ 'btn-active': activeTab === 'all' }"
        @click="activeTab = 'all'"
      >
        {{ t("common.all") }}
      </button>
      <button
        class="btn btn-soft btn-primary btn-sm sm:btn-md"
        :class="{ 'btn-active': activeTab === 'professional' }"
        @click="activeTab = 'professional'"
      >
        {{ t("common.professional") }}
      </button>
      <button
        class="btn btn-soft btn-primary btn-sm sm:btn-md"
        :class="{ 'btn-active': activeTab === 'personal' }"
        @click="activeTab = 'personal'"
      >
        {{ t("common.personal") }}
      </button>
    </div>

    <!-- Project list -->
    <div class="space-y-8">
      <template v-for="project in filteredProjects" :key="project.title">
        <div class="card bg-base-100 border border-base-300 shadow-sm">
          <div class="grid grid-cols-1 lg:grid-cols-3 gap-0">

            <!-- Left: mockup with project preview image -->
            <div class="mockup-browser bg-base-200 lg:col-span-2 rounded-b-none lg:rounded-r-none lg:rounded-bl-2xl">
              <div class="mockup-browser-toolbar">
                <div class="input text-xs truncate">{{ project.url }}</div>
              </div>

              <div class="relative h-[320px] sm:h-[420px] overflow-hidden bg-base-300">
                <img
                  :src="project.imgSrc"
                  :alt="project.title"
                  class="w-full h-full object-cover object-center"
                />
                <span class="badge badge-secondary absolute top-3 left-3 shadow">
                  {{ project.category }}
                </span>
              </div>
            </div>

            <!-- Right: description panel -->
            <div class="flex flex-col gap-4 p-6 h-full lg:h-[468px]">
              <div class="shrink-0">
                <h3 class="text-2xl font-bold mb-3">{{ project.title }}</h3>
                <div class="flex flex-wrap gap-2">
                  <a
                    v-for="link in project.links"
                    :key="link.label"
                    :href="link.href"
                    target="_blank"
                    class="btn btn-primary btn-sm"
                  >
                    {{ link.label }}
                    <ExternalLink :size="14" />
                  </a>
                </div>
              </div>

              <div class="overflow-y-auto flex-1 space-y-3 pr-1">
                <p
                  v-for="key in project.descriptionKeys"
                  :key="key"
                  class="text-base-content/70 text-sm leading-relaxed"
                >
                  {{ t(key) }}
                </p>
              </div>

              <div class="shrink-0 flex flex-wrap gap-2 pt-2 border-t border-base-300">
                <span v-for="tag in project.tags" :key="tag" class="badge badge-outline badge-sm">
                  {{ tag }}
                </span>
              </div>
            </div>

          </div>
        </div>
      </template>
    </div>
  </div>
</template>
