<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref } from 'vue';
import { useI18n } from 'vue-i18n';
import { ExternalLink, Play, Square } from 'lucide-vue-next';

const { t } = useI18n();

type Video = {
  id: string;
  title: string;
  channel: string;
  note: string;
};

type InterestGroup = {
  title: string;
  intro: string;
  videos: Video[];
};

/**
 * Each id is the part after watch?v= in the YouTube link.
 * The thumbnails come from i.ytimg.com, so no video loads until it is clicked.
 */
const groups: InterestGroup[] = [
  {
    title: 'Minecraft & Technoblade',
    intro: 'Videos from Technoblade that I keep watching again: the potato war, the Skyblock stories, and the goodbye.',
    videos: [
      {
        id: 'DPMluEVUqS0',
        title: 'so long nerds',
        channel: 'Technoblade',
        note: 'The last upload. Short, honest, and remembered by millions.',
      },
      {
        id: '5qjnDd1rsII',
        title: 'Skyblock: The Great Potato War',
        channel: 'Technoblade',
        note: 'The start of the potato farming saga, and the video that made me a fan.',
      },
      {
        id: '09CeBwGbCeg',
        title: 'Skyblock: Potato War 3 (FINALE)',
        channel: 'Technoblade',
        note: 'The last chapter of the war. Planning, grinding, and a big finish.',
      },
      {
        id: 'PPtJDKCkGs4',
        title: 'Technoblade VS 100 Minecraft YouTubers',
        channel: 'Technoblade',
        note: 'One player against a hundred. Fun to watch for the strategy.',
      },
      {
        id: 'R_fZjGm2OrM',
        title: 'Technoblade Never Dies',
        channel: 'YouTube',
        note: 'A short tribute to his channel and the community he built.',
      },
    ],
  },
  {
    title: 'Python',
    intro: 'Python is the language I use most for scripts, small tools, and AI training tasks.',
    videos: [
      {
        id: '_uQrJ0TkZlc',
        title: 'Python Full Course for Beginners',
        channel: 'Programming with Mosh',
        note: 'Good first course. Covers the basics in a clean order.',
      },
      {
        id: 'rfscVS0vtbw',
        title: 'Learn Python - Full Course for Beginners',
        channel: 'freeCodeCamp.org',
        note: 'Long course with many small examples. Good for practice.',
      },
      {
        id: 'eWRfhZUzrAc',
        title: 'Python for Beginners - Full Course',
        channel: 'freeCodeCamp.org',
        note: 'Two full programs built line by line. Useful after the basics.',
      },
    ],
  },
  {
    title: 'VLSI & Electronics',
    intro: 'Chip design is part of my ECE course. These lectures explain the flow from logic to layout.',
    videos: [
      {
        id: 'Y8FvvzcocT4',
        title: 'Lecture 1: Introduction to VLSI Design',
        channel: 'nptelhrd (IIT)',
        note: 'The first NPTEL lecture. A clear start on MOS and CMOS.',
      },
      {
        id: 'GIPhBfenqMc',
        title: 'Digital VLSI Design: Lecture 1a, Introduction',
        channel: 'Adi Teman (Bar-Ilan University)',
        note: 'A full course from RTL to GDS. Good slides and a steady pace.',
      },
      {
        id: 'H34hLpUU9PA',
        title: 'Lecture 01: Introduction to VLSI Design',
        channel: 'IIT Roorkee',
        note: 'Physical design and timing analysis, explained step by step.',
      },
      {
        id: 'oL8SKNxEaHs',
        title: 'CMOS Digital VLSI Design',
        channel: 'NPTEL, IIT Roorkee',
        note: 'CMOS circuits in more depth. Helpful for exam revision.',
      },
    ],
  },
  {
    title: 'AI, ML & AI Training',
    intro: 'This is where my current work sits: machine learning basics, large language models, and prompt based training.',
    videos: [
      {
        id: 'i_LwzRVP7bg',
        title: 'Machine Learning for Everybody - Full Course',
        channel: 'freeCodeCamp.org',
        note: 'A friendly tour of the main ML ideas, with Python code.',
      },
      {
        id: 'hDKCxebp88A',
        title: 'Machine Learning with Python and Scikit-Learn',
        channel: 'freeCodeCamp.org',
        note: 'Practical models with Scikit-Learn. A good next step.',
      },
      {
        id: 'zjkBMFhNj_g',
        title: 'Intro to Large Language Models',
        channel: 'Andrej Karpathy',
        note: 'How large language models work, in one sitting.',
      },
      {
        id: 'Gv9_4yMHFhI',
        title: 'A Gentle Introduction to Machine Learning',
        channel: 'StatQuest',
        note: 'Short and visual. Good when a topic feels unclear.',
      },
      {
        id: '8ib4Qnh2HFE',
        title: 'Full AI Prompting Course',
        channel: 'DeepLearning.AI',
        note: 'Prompting habits that help with AI training and evaluation work.',
      },
    ],
  },
];

// Only one video plays at a time, and only after a click.
const playing = ref<string | null>(null);

// Stop the player when it scrolls out of view, so no video runs in the background.
function stopWhenOffScreen() {
  const player = playing.value ? document.getElementById(`player-${playing.value}`) : null;
  if (!player) return;

  const box = player.getBoundingClientRect();
  if (box.bottom <= 0 || box.top >= window.innerHeight) playing.value = null;
}

onMounted(() => {
  window.addEventListener('scroll', stopWhenOffScreen, { passive: true });
});

onBeforeUnmount(() => {
  window.removeEventListener('scroll', stopWhenOffScreen);
});
</script>

<template>
  <div class="container mx-auto p-4">
    <h1 class="text-4xl font-bold mb-2">{{ t('domain.interests') }}</h1>
    <p class="mb-8 max-w-3xl text-sm sm:text-base">{{ t('domain.interests-intro') }}</p>

    <section
      v-for="group in groups"
      :key="group.title"
      class="mb-12"
    >
      <h2 class="text-2xl font-bold mb-1">{{ group.title }}</h2>
      <p class="mb-4 max-w-3xl text-sm text-gray-500">{{ group.intro }}</p>

      <div class="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
        <div
          v-for="video in group.videos"
          :key="video.id"
          class="card bg-base-100 shadow-md overflow-hidden"
        >
          <figure class="relative aspect-video w-full bg-black">
            <iframe
              v-if="playing === video.id"
              :id="`player-${video.id}`"
              class="w-full h-full"
              :src="`https://www.youtube-nocookie.com/embed/${video.id}?autoplay=1&rel=0`"
              :title="video.title"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowfullscreen
            ></iframe>
            <button
              v-else
              type="button"
              class="group w-full h-full block cursor-pointer"
              :aria-label="`Play ${video.title}`"
              @click="playing = video.id"
            >
              <img
                class="w-full h-full object-cover"
                :src="`https://i.ytimg.com/vi/${video.id}/hqdefault.jpg`"
                :alt="video.title"
                loading="lazy"
              />
              <span
                class="absolute inset-0 flex items-center justify-center bg-black/30 group-hover:bg-black/50 transition-colors"
              >
                <span class="btn btn-circle btn-sm sm:btn-md">
                  <Play :size="20" />
                </span>
              </span>
            </button>
          </figure>

          <div class="card-body">
            <h3 class="card-title text-sm sm:text-base">{{ video.title }}</h3>
            <p class="text-xs text-gray-500">{{ video.channel }}</p>
            <p class="text-xs sm:text-sm">{{ video.note }}</p>
            <div class="card-actions justify-end">
              <button
                v-if="playing === video.id"
                type="button"
                class="btn btn-ghost btn-xs"
                @click="playing = null"
              >
                {{ t('common.stop') }}
                <Square :size="12" />
              </button>
              <a
                :href="`https://www.youtube.com/watch?v=${video.id}`"
                target="_blank"
                rel="noopener"
                class="btn btn-ghost btn-xs"
              >
                YouTube
                <ExternalLink :size="14" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>
