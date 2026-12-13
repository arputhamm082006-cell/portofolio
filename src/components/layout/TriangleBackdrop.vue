<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref } from 'vue';

/**
 * Background of the docs pages: a grid of triangles over a slow moving
 * gradient, and a soft glow that follows the mouse pointer.
 * The triangles are drawn in the page colour, so the gradient and the glow
 * only show in the thin gaps between them. Everything sits behind the content.
 */

const triangleBase = 48;

const columns = ref(12);
const rows = ref(8);

const glow = ref<HTMLElement | null>(null);

const cells = computed(() =>
  Array.from({ length: columns.value * rows.value }, (_, index) => ({
    key: index,
    // Shift every other row, so the triangles interlock
    offset: Math.floor(index / columns.value) % 2 === 0,
  })),
);

function measure() {
  columns.value = Math.ceil(window.innerWidth / (triangleBase * 2)) + 1;
  rows.value = Math.ceil(window.innerHeight / (triangleBase * 1.733)) + 1;
}

function onMove(event: PointerEvent) {
  if (!glow.value) return;
  glow.value.style.transform = `translate3d(${event.clientX}px, ${event.clientY}px, 0) translate(-50%, -50%)`;
}

let measureFrame = 0;

function onResize() {
  cancelAnimationFrame(measureFrame);
  measureFrame = requestAnimationFrame(measure);
}

onMounted(() => {
  measure();
  window.addEventListener('resize', onResize);
  window.addEventListener('pointermove', onMove, { passive: true });
});

onBeforeUnmount(() => {
  cancelAnimationFrame(measureFrame);
  window.removeEventListener('resize', onResize);
  window.removeEventListener('pointermove', onMove);
});
</script>

<template>
  <div
    class="tri-backdrop pointer-events-none fixed inset-0 z-0 overflow-hidden"
    :style="{ '--columns': columns }"
    aria-hidden="true"
  >
    <!-- Soft light that follows the pointer, under the triangles -->
    <div ref="glow" class="tri-glow">
      <span></span>
    </div>

    <!-- Triangles cut out of the gradient, so the light shows in the gaps -->
    <div class="triangle-container">
      <div
        v-for="cell in cells"
        :key="cell.key"
        class="triangle-set"
        :class="{ 'triangle-set--offset': cell.offset }"
      ></div>
    </div>
  </div>
</template>

<style scoped>
@property --glow-color {
  syntax: '<color>';
  inherits: false;
  initial-value: #adf5ff;
}

.tri-backdrop {
  --gap: 0.125rem;
  --triangle-base: 3rem;
  --triangle-base-height: calc(1.733 * var(--triangle-base));
  --triangle-width: calc(var(--triangle-base) - var(--gap));
  --triangle-height: calc(var(--triangle-base-height) - var(--gap));

  background: radial-gradient(
    140% 140% at 25% 15%,
    color-mix(in oklab, var(--color-primary) 20%, var(--color-base-200)),
    var(--color-base-200) 70%
  );
  background-size: 400% 400%;
  background-position: 100% 100%;
  animation: tri-bg 24s alternate infinite;
}

@keyframes tri-bg {
  from {
    background-position: 0% 0%;
  }
  to {
    background-position: 400% 400%;
  }
}

.triangle-container {
  display: grid;
  grid-template-columns: repeat(var(--columns, 12), calc(var(--triangle-base) * 2 + var(--gap)));
  width: 100%;
  height: 100%;
  overflow: hidden;
}

.triangle-set {
  display: inline-block;
  position: relative;
  width: calc(var(--triangle-base) * 2 + var(--gap));
  height: var(--triangle-base-height);

  &--offset {
    transform: translateX(calc(-1 * var(--triangle-base) - 0.5 * var(--gap)));
  }

  &::before,
  &::after {
    content: '';
    position: absolute;
    width: 0;
    height: 0;
    top: var(--gap);
    border-right: var(--triangle-width) solid transparent;
    border-left: var(--triangle-width) solid transparent;
  }

  &::before {
    left: calc(-1 * var(--triangle-base));
    border-bottom: var(--triangle-height) solid var(--color-base-200);
  }

  &::after {
    right: calc(var(--gap) * 2.5);
    border-top: var(--triangle-height) solid var(--color-base-200);
  }
}

.tri-glow {
  position: absolute;
  top: 0;
  left: 0;
  width: 52vmax;
  height: 52vmax;
  opacity: 0.85;
  will-change: transform;

  span {
    display: block;
    width: 100%;
    height: 100%;
    border-radius: 50%;
    background: radial-gradient(circle closest-side, var(--glow-color), transparent);
    animation: tri-glow 5.2s ease infinite alternate;
  }
}

@keyframes tri-glow {
  from {
    --glow-color: var(--color-primary);
    transform: scale(0.55) rotate(0deg);
  }
  to {
    --glow-color: var(--color-accent);
    transform: scale(1) rotate(90deg);
  }
}
</style>
