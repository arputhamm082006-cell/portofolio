<script setup lang="ts">
import { ref, computed } from "vue";
import { Check, X } from "lucide-vue-next";
import SkillLevel from "../html/SkillLevel.vue";
import { useI18n } from 'vue-i18n';

const { t } = useI18n();

interface Skill {
  title: string;
  src: string;
  usedProffessionally: boolean;
  value: number;
}

// Skills Data Arrays
const frameworks = ref<Skill[]>([
  {
    title: "React",
    src: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/react/react-original.svg",
    usedProffessionally: true,
    value: 85,
  },
  {
    title: "Vue.js",
    src: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/vuejs/vuejs-original.svg",
    usedProffessionally: true,
    value: 80,
  },
  {
    title: "Node.js",
    src: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/nodejs/nodejs-original.svg",
    usedProffessionally: false,
    value: 70,
  },
  {
    title: "TensorFlow",
    src: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/tensorflow/tensorflow-original.svg",
    usedProffessionally: false,
    value: 65,
  },
]);

const languages = ref<Skill[]>([
  {
    title: "HTML5",
    src: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/html5/html5-original.svg",
    usedProffessionally: true,
    value: 95,
  },
  {
    title: "JavaScript",
    src: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/javascript/javascript-original.svg",
    usedProffessionally: true,
    value: 85,
  },
  {
    title: "Python",
    src: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/python/python-original.svg",
    usedProffessionally: false,
    value: 80,
  },
  {
    title: "C",
    src: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/c/c-original.svg",
    usedProffessionally: false,
    value: 80,
  },
  {
    title: "C++",
    src: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/cplusplus/cplusplus-original.svg",
    usedProffessionally: false,
    value: 70,
  },
  {
    title: "Java",
    src: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/java/java-original.svg",
    usedProffessionally: false,
    value: 65,
  },
]);

const designStyling = ref<Skill[]>([
  {
    title: "CSS3",
    src: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/css3/css3-original.svg",
    usedProffessionally: true,
    value: 90,
  },
  {
    title: "Tailwind CSS",
    src: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/tailwindcss/tailwindcss-original.svg",
    usedProffessionally: true,
    value: 85,
  },
  {
    title: "Bootstrap",
    src: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/bootstrap/bootstrap-original.svg",
    usedProffessionally: true,
    value: 75,
  },
  {
    title: "Figma",
    src: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/figma/figma-original.svg",
    usedProffessionally: true,
    value: 70,
  },
]);

const testingAndDocumentation = ref<Skill[]>([
  {
    title: "Git",
    src: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/git/git-original.svg",
    usedProffessionally: true,
    value: 85,
  },
  {
    title: "GitHub",
    src: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/github/github-original.svg",
    usedProffessionally: true,
    value: 85,
  },
]);

const toolChains = ref<Skill[]>([
  {
    title: "Vite",
    src: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/vitejs/vitejs-original.svg",
    usedProffessionally: true,
    value: 85,
  },
  {
    title: "NPM",
    src: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/npm/npm-original-wordmark.svg",
    usedProffessionally: true,
    value: 85,
  },
  {
    title: "VS Code",
    src: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/vscode/vscode-original.svg",
    usedProffessionally: true,
    value: 90,
  },
  {
    title: "Arduino",
    src: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/arduino/arduino-original.svg",
    usedProffessionally: false,
    value: 80,
  },
]);

const cloudAndInfra = ref<Skill[]>([
  {
    title: "Linux",
    src: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/linux/linux-original.svg",
    usedProffessionally: false,
    value: 70,
  },
  {
    title: "Vercel",
    src: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/vercel/vercel-original.svg",
    usedProffessionally: true,
    value: 75,
  },
]);

// Filter option: default is empty string (shows all)
const filterOption = ref<string>("");

// Computed filtering for each category
const filteredFrameworks = computed(() => {
  if (filterOption.value === "Intermediate") {
    return frameworks.value.filter(skill => skill.value <= 50);
  } else if (filterOption.value === "Proficient") {
    return frameworks.value.filter(skill => skill.value > 50);
  } else if (filterOption.value === "WorkPlace") {
    return frameworks.value.filter(skill => skill.usedProffessionally);
  }
  return frameworks.value;
});

const filteredLanguages = computed(() => {
  if (filterOption.value === "Intermediate") {
    return languages.value.filter(skill => skill.value <= 50);
  } else if (filterOption.value === "Proficient") {
    return languages.value.filter(skill => skill.value > 50);
  } else if (filterOption.value === "WorkPlace") {
    return languages.value.filter(skill => skill.usedProffessionally);
  }
  return languages.value;
});

const filteredDesignStyling = computed(() => {
  if (filterOption.value === "Intermediate") {
    return designStyling.value.filter(skill => skill.value <= 50);
  } else if (filterOption.value === "Proficient") {
    return designStyling.value.filter(skill => skill.value > 50);
  } else if (filterOption.value === "WorkPlace") {
    return designStyling.value.filter(skill => skill.usedProffessionally);
  }
  return designStyling.value;
});

const filteredToolChains = computed(() => {
  if (filterOption.value === "Intermediate") {
    return toolChains.value.filter(skill => skill.value <= 50);
  } else if (filterOption.value === "Proficient") {
    return toolChains.value.filter(skill => skill.value > 50);
  } else if (filterOption.value === "WorkPlace") {
    return toolChains.value.filter(skill => skill.usedProffessionally);
  }
  return toolChains.value;
});

const filteredTestingAndDocumentation = computed(() => {
  if (filterOption.value === "Intermediate") {
    return testingAndDocumentation.value.filter(skill => skill.value <= 50);
  } else if (filterOption.value === "Proficient") {
    return testingAndDocumentation.value.filter(skill => skill.value > 50);
  } else if (filterOption.value === "WorkPlace") {
    return testingAndDocumentation.value.filter(skill => skill.usedProffessionally);
  }
  return testingAndDocumentation.value;
});

const filteredCloudAndInfra = computed(() => {
  if (filterOption.value === "Intermediate") {
    return cloudAndInfra.value.filter(skill => skill.value <= 50);
  } else if (filterOption.value === "Proficient") {
    return cloudAndInfra.value.filter(skill => skill.value > 50);
  } else if (filterOption.value === "WorkPlace") {
    return cloudAndInfra.value.filter(skill => skill.usedProffessionally);
  }
  return cloudAndInfra.value;
});
</script>

<template>
  <div class="container mx-auto p-0 sm:p-6">
    <!-- DaisyUI Filter Buttons -->
    <div class="join ml-4 mb-6 w-full">
      <button
        class="btn btn-soft btn-primary btn-sm sm:btn-md"
        :class="{ 'btn-active': filterOption === '' }"
        @click="filterOption = ''"
      >
        {{ t("common.all") }}
      </button>
      <button
        class="btn btn-soft btn-primary btn-sm sm:btn-md"
        :class="{ 'btn-active': filterOption === 'Intermediate' }"
        @click="filterOption = 'Intermediate'"
      >
        {{ t("skills.intermediate") }}
      </button>
      <button
        class="btn btn-soft btn-primary btn-sm sm:btn-md"
        :class="{ 'btn-active': filterOption === 'Proficient' }"
        @click="filterOption = 'Proficient'"
      >
      {{ t("skills.proficient") }}
      </button>
      <button
        class="btn btn-soft btn-primary btn-sm sm:btn-md"
        :class="{ 'btn-active': filterOption === 'WorkPlace' }"
        @click="filterOption = 'WorkPlace'"
      >
      {{ t("skills.work-place") }}
      </button>
    </div>

    <!-- Frameworks -->
    <h1 class="text font-bold ml-4 mb-4">{{ t("skills.frameworks") }}:</h1>
    <transition-group
      name="fade"
      tag="div"
      class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 ml-4 mb-4"
    >
      <div
        v-for="framework in filteredFrameworks"
        :key="framework.title"
        class="stats bg-base-100 border border-base-400 ml-4 mb-4"
      >
        <div class="stat">
          <div class="stat-title font-bold">{{ framework.title }}</div>
          <div class="stat-value">
            <img width="100px" :src="framework.src" alt="" />
          </div>
          <div class="stat-actions">
            <div
              class="badge badge-sm"
              :class="framework.usedProffessionally ? 'badge-success' : 'badge-error'"
            >
            {{ t("skills.pro") }}
              <Check v-if="framework.usedProffessionally" :size="16" />
              <X v-else :size="16" />
            </div>
          </div>
        </div>
        <div class="stat">
          <div class="stat-title font-bold">{{ t("skills.proficiency") }}</div>
          <div class="stat-value">
            <div class="w-full w-56">
              <input
                type="range"
                min="0"
                max="100"
                :value="framework.value"
                class="range range-sm range-success pointer-events-none"
                step="25"
              />
              <skill-level />
            </div>
          </div>
        </div>
      </div>
    </transition-group>

    <!-- Languages -->
    <h1 class="text font-bold ml-4 mb-4">{{ t("skills.languages") }}:</h1>
    <transition-group
      name="fade"
      tag="div"
      class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 ml-4 mb-4"
    >
      <div
        v-for="language in filteredLanguages"
        :key="language.title"
        class="stats bg-base-100 border border-base-400 ml-4 mb-4"
      >
        <div class="stat">
          <div class="stat-title font-bold">{{ language.title }}</div>
          <div class="stat-value">
            <img width="100px" :src="language.src" alt="" />
          </div>
          <div class="stat-actions">
            <div
              class="badge badge-sm"
              :class="language.usedProffessionally ? 'badge-success' : 'badge-error'"
            >
              {{ t("skills.pro") }}
              <Check v-if="language.usedProffessionally" :size="16" />
              <X v-else :size="16" />
            </div>
          </div>
        </div>
        <div class="stat">
          <div class="stat-title font-bold">{{ t("skills.proficiency") }}</div>
          <div class="stat-value">
            <div class="w-full w-56">
              <input
                type="range"
                min="0"
                max="100"
                :value="language.value"
                class="range range-sm range-success pointer-events-none"
                step="25"
              />
              <skill-level />
            </div>
          </div>
        </div>
      </div>
    </transition-group>

    <!-- Design & Styling -->
    <h1 class="text font-bold ml-4 mb-4">{{ t("skills.design-styling") }}:</h1>
    <transition-group
      name="fade"
      tag="div"
      class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 ml-4 mb-4"
    >
      <div
        v-for="style in filteredDesignStyling"
        :key="style.title"
        class="stats bg-base-100 border border-base-400 ml-4 mb-4"
      >
        <div class="stat">
          <div class="stat-title font-bold">{{ style.title }}</div>
          <div class="stat-value">
            <img width="100px" :src="style.src" alt="" />
          </div>
          <div class="stat-actions">
            <div
              class="badge badge-sm"
              :class="style.usedProffessionally ? 'badge-success' : 'badge-error'"
            >
              {{ t("skills.pro") }}
              <Check v-if="style.usedProffessionally" :size="16" />
              <X v-else :size="16" />
            </div>
          </div>
        </div>
        <div class="stat">
          <div class="stat-title font-bold">{{ t("skills.proficiency") }}</div>
          <div class="stat-value">
            <div class="w-full w-56">
              <input
                type="range"
                min="0"
                max="100"
                :value="style.value"
                class="range range-sm range-success pointer-events-none"
                step="25"
              />
              <skill-level />
            </div>
          </div>
        </div>
      </div>
    </transition-group>

    <!-- Development Toolchain -->
    <h1 class="text font-bold ml-4 mb-4">{{ t("skills.development-toolchain") }}:</h1>
    <transition-group
      name="fade"
      tag="div"
      class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 ml-4 mb-4"
    >
      <div
        v-for="tool in filteredToolChains"
        :key="tool.title"
        class="stats bg-base-100 border border-base-400 ml-4 mb-4"
      >
        <div class="stat">
          <div class="stat-title font-bold">{{ tool.title }}</div>
          <div class="stat-value">
            <img width="100px" :src="tool.src" alt="" />
          </div>
          <div class="stat-actions">
            <div
              class="badge badge-sm"
              :class="tool.usedProffessionally ? 'badge-success' : 'badge-error'"
            >
              {{ t("skills.pro") }}
              <Check v-if="tool.usedProffessionally" :size="16" />
              <X v-else :size="16" />
            </div>
          </div>
        </div>
        <div class="stat">
          <div class="stat-title font-bold">{{ t("skills.proficiency") }}</div>
          <div class="stat-value">
            <div class="w-full w-56">
              <input
                type="range"
                min="0"
                max="100"
                :value="tool.value"
                class="range range-sm range-success pointer-events-none"
                step="25"
              />
              <skill-level />
            </div>
          </div>
        </div>
      </div>
    </transition-group>

    <!-- Testing & Documentation -->
    <h1 class="text font-bold ml-4 mb-4">{{ t("skills.testing-docs") }}:</h1>
    <transition-group
      name="fade"
      tag="div"
      class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 ml-4 mb-4"
    >
      <div
        v-for="tool in filteredTestingAndDocumentation"
        :key="tool.title"
        class="stats bg-base-100 border border-base-400 ml-4 mb-4"
      >
        <div class="stat">
          <div class="stat-title font-bold">{{ tool.title }}</div>
          <div class="stat-value">
            <img width="100px" :src="tool.src" alt="" />
          </div>
          <div class="stat-actions">
            <div
              class="badge badge-sm"
              :class="tool.usedProffessionally ? 'badge-success' : 'badge-error'"
            >
              {{ t("skills.pro") }}
              <Check v-if="tool.usedProffessionally" :size="16" />
              <X v-else :size="16" />
            </div>
          </div>
        </div>
        <div class="stat">
          <div class="stat-title font-bold">{{ t("skills.proficiency") }}</div>
          <div class="stat-value">
            <div class="w-full w-56">
              <input
                type="range"
                min="0"
                max="100"
                :value="tool.value"
                class="range range-sm range-success pointer-events-none"
                step="25"
              />
              <skill-level />
            </div>
          </div>
        </div>
      </div>
    </transition-group>

    <!-- Cloud & Infrastructure -->
    <h1 class="text font-bold ml-4 mb-4">{{ t("skills.cloud-infrastructure") }}:</h1>
    <transition-group
      name="fade"
      tag="div"
      class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 ml-4 mb-4"
    >
      <div
        v-for="tool in filteredCloudAndInfra"
        :key="tool.title"
        class="stats bg-base-100 border border-base-400 ml-4 mb-4"
      >
        <div class="stat">
          <div class="stat-title font-bold">{{ tool.title }}</div>
          <div class="stat-value">
            <img width="100px" :src="tool.src" alt="" />
          </div>
          <div class="stat-actions">
            <div
              class="badge badge-sm"
              :class="tool.usedProffessionally ? 'badge-success' : 'badge-error'"
            >
              {{ t("skills.pro") }}
              <Check v-if="tool.usedProffessionally" :size="16" />
              <X v-else :size="16" />
            </div>
          </div>
        </div>
        <div class="stat">
          <div class="stat-title font-bold">{{ t("skills.proficiency") }}</div>
          <div class="stat-value">
            <div class="w-full w-56">
              <input
                type="range"
                min="0"
                max="100"
                :value="tool.value"
                class="range range-sm range-success pointer-events-none"
                step="25"
              />
              <skill-level />
            </div>
          </div>
        </div>
      </div>
    </transition-group>
  </div>
</template>

<style scoped>
/* Transition for fade-in/out of elements */
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.5s, transform 0.5s;
}
.fade-enter-from,
.fade-leave-to {
  opacity: 0;
  transform: translateY(20px);
}
</style>