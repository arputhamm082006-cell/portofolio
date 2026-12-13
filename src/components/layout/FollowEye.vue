<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref } from 'vue';

/**
 * An eye whose pupil follows the mouse pointer.
 * The pupil stays inside the eye and blinks now and then (CSS animation).
 */

const eye = ref<HTMLElement | null>(null);
const pupil = ref<HTMLElement | null>(null);

function onMove(event: PointerEvent) {
  const box = eye.value?.getBoundingClientRect();
  const dot = pupil.value;
  if (!box || !dot) return;

  const dx = event.clientX - (box.left + box.width / 2);
  const dy = event.clientY - (box.top + box.height / 2);
  const distance = Math.hypot(dx, dy);

  if (distance === 0) {
    dot.style.transform = 'translate(0px, 0px)';
    return;
  }

  // The farther the pointer, the farther the pupil goes, up to the eye rim.
  const reach = Math.min(1, distance / 240);
  const x = (dx / distance) * box.width * 0.28 * reach;
  const y = (dy / distance) * box.height * 0.24 * reach;

  dot.style.transform = `translate(${x}px, ${y}px)`;
}

onMounted(() => {
  window.addEventListener('pointermove', onMove, { passive: true });
});

onBeforeUnmount(() => {
  window.removeEventListener('pointermove', onMove);
});
</script>

<template>
  <div
    ref="eye"
    class="eye relative flex h-14 w-24 items-center justify-center"
    aria-hidden="true"
  >
    <span
      ref="pupil"
      class="eye-pupil flex h-8 w-8 items-center justify-center rounded-full transition-transform duration-100 ease-out"
    >
      <span class="h-3 w-3 rounded-full bg-base-content"></span>
    </span>
  </div>
</template>

<style scoped>
.eye {
  border-radius: 50% / 50%;
  background: #f7f7ff;
  box-shadow:
    inset 0 0 0 2px color-mix(in oklab, var(--color-base-content) 15%, transparent),
    0 0 18px color-mix(in oklab, var(--color-primary) 45%, transparent);
  animation: eye-blink 6s ease-in-out infinite;
}

.eye-pupil {
  background: var(--color-primary);
}

@keyframes eye-blink {
  0%,
  92%,
  100% {
    transform: scaleY(1);
  }
  95% {
    transform: scaleY(0.1);
  }
}
</style>
