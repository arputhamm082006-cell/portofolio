<script setup lang="ts">
import { ref, onMounted, computed } from 'vue';
import { GithubStats } from './_types/stats';
import { TrendingDown, TrendingUp } from 'lucide-vue-next';
import { Octokit } from '@octokit/rest';
import { useI18n } from 'vue-i18n';

const { t } = useI18n();
const { isMobile } = defineProps<{ isMobile?: boolean }>();

const githubLoading = ref<boolean>(true);
const githubError = ref<UIError>('');
const githubData = ref<GithubStats>({
  publicRepos: 0,
  followers: 0,
  following: 0,
  publicGists: 0,
  avatar: '',
  name: '',
  bio: '',
});
const currentYearContributions = ref<number>(0);
const allTimeContributions = ref<number>(0);
const loadingContributions = ref<boolean>(false);
const errorContributions = ref<UIError>('');
const lastYearContributions = ref<number>(0);

// Public contribution counts. No token is needed, so no secret reaches the browser.
const CONTRIBUTIONS_API = 'https://github-contributions-api.jogruber.de/v4/arputhamm082006-cell';
const CACHE_DURATION = 2 * 60 * 60 * 1000;

const difference = computed(() => Math.abs(currentYearContributions.value - lastYearContributions.value));
const percentageChange = computed(() => {
  if (lastYearContributions.value === 0) return 0;

  const percentage = ((currentYearContributions.value - lastYearContributions.value) / lastYearContributions.value) * 100;
  return parseFloat(percentage.toFixed(1));
});

/**
 * Fetch public GitHub stats for a user
 */
const fetchPublicStats = async() => {
  try {
    githubLoading.value = true;

    const octokit = new Octokit();
    const { data } = await octokit.request('GET /users/{username}', {
      username: 'arputhamm082006-cell',
    });

    githubData.value = {
      publicRepos: data.public_repos,
      followers: data.followers,
      following: data.following,
      publicGists: data.public_gists,
      avatar: data.avatar_url,
      name: data.name,
      bio: data.bio,
    };
  } catch (error: unknown) {
    githubError.value = error as UIError;
  } finally {
    githubLoading.value = false;
  }
}

/**
 * Fetch the total contributions for the rolling last 365 days
 */
const fetchRollingYearContributions = async(): Promise<number> => {
  const response = await fetch(`${CONTRIBUTIONS_API}?y=last`);
  if (!response.ok) {
    throw new Error(`Contribution request failed: ${response.status}`);
  }
  const data = await response.json();
  return Number(data?.total?.lastYear ?? 0);
}

/**
 * Fetch the total contributions for every year
 */
const fetchYearlyTotals = async(): Promise<Record<string, number>> => {
  const response = await fetch(`${CONTRIBUTIONS_API}?y=all`);
  if (!response.ok) {
    throw new Error(`Contribution request failed: ${response.status}`);
  }
  const data = await response.json();
  return (data?.total ?? {}) as Record<string, number>;
}

/**
 * Fetch all the relevant GitHub contributions and stats
 */
const fetchContributions = async() => {
  try {
    loadingContributions.value = true;
    errorContributions.value = '';

    const [rollingYear, yearlyTotals] = await Promise.all([
      fetchRollingYearContributions(),
      fetchYearlyTotals(),
    ]);

    const currentYear = new Date().getFullYear();
    currentYearContributions.value = rollingYear;
    lastYearContributions.value = Number(yearlyTotals[String(currentYear - 1)] ?? 0);
    allTimeContributions.value = Object.values(yearlyTotals).reduce(
      (sum, count) => sum + Number(count || 0),
      0
    );
  } catch (error: unknown) {
    errorContributions.value = error as UIError;
  } finally {
    loadingContributions.value = false;
  }
}

/**
 * Load stored data from localStorage and check if it's still valid
 */
const loadStoredData = (): boolean => {
  const storedTimestamp = localStorage.getItem('githubDataTimestamp');
  // Check if timestamp exists and is a valid number
  if (storedTimestamp) {
    const timestamp = parseInt(storedTimestamp, 10);
    // Check if data is less than CACHE_DURATION old
    if (Date.now() - timestamp < CACHE_DURATION) {
      const storedGithubData = localStorage.getItem('githubData');
      const storedCurrentYear = localStorage.getItem('currentYearContributions');
      const storedLastYear = localStorage.getItem('lastYearContributions');
      const storedAllTime = localStorage.getItem('allTimeContributions');
      // Check if all required data exists
      if (storedGithubData && storedCurrentYear && storedLastYear && storedAllTime) {
        githubData.value = JSON.parse(storedGithubData);
        currentYearContributions.value = Number(storedCurrentYear);
        lastYearContributions.value = Number(storedLastYear);
        allTimeContributions.value = Number(storedAllTime);

        return true;
      }
    }
  }

  return false;
};

onMounted(async () => {
  // Only call APIs if no stored data is found
  const dataLoadedFromStorage = loadStoredData();
  if (!dataLoadedFromStorage) {
    await Promise.all([fetchPublicStats(), fetchContributions()]);
    // Store the result only when both requests worked, so an error is not cached.
    if (githubError.value || errorContributions.value) return;
    localStorage.setItem('githubData', JSON.stringify(githubData.value));
    localStorage.setItem(
      'currentYearContributions',
      currentYearContributions.value.toString()
    );
    localStorage.setItem(
      'lastYearContributions',
      lastYearContributions.value.toString()
    );
    localStorage.setItem(
      'allTimeContributions',
      allTimeContributions.value.toString()
    );
    localStorage.setItem('githubDataTimestamp', Date.now().toString());
  }
});
</script>

<template>
  <aside class="w-64 bg-base-200 p-4">
    <div class="stats stats-vertical shadow">
      <div class="stat">
        <div class="stat-figure text-secondary">
          <div class="avatar online">
            <div class="w-16 rounded-full">
              <img :src="githubData.avatar" />
            </div>
          </div>
        </div>
        <div class="stat-title">{{ t("stats.total") }}</div>
        <div class="stat-value text-primary" :class="{ 'text-sm': isMobile }">
          {{ githubData.publicRepos }}
        </div>
        <div class="stat-title">
          <i18n-t keypath="stats.github-name">
            <template #name>{{ githubData.name }}</template>
          </i18n-t>
        </div>
        <div class="stat-desc">
          <i18n-t keypath="stats.github-bio">
            <template #bio>{{ githubData.bio }}</template>
          </i18n-t>
        </div>
      </div>
      <div class="stat">
        <div class="stat-title">{{ t("stats.total-contributions") }}</div>
        <div class="stat-value text-primary" :class="{ 'text-sm': isMobile }">
          {{ allTimeContributions }}
        </div>
        <div class="stat-desc">{{ t("stats.start-date") }} &mdash; {{ t("common.now") }}</div>
      </div>
      <div class="stat">
        <div class="stat-title">{{ t("stats.last-year") }}</div>
        <div class="stat-value text-primary" :class="{ 'text-sm': isMobile }">
          {{ currentYearContributions }}
        </div>
        <div class="stat-desc flex items-center space-x-2">
          <TrendingUp class="mr-2" v-if="percentageChange > 0" :size="16" color="#00FF00" />
          <TrendingDown class="mr-2" v-else :size="16" color="#FF0000" />
          {{ difference }} ({{ percentageChange }}%)
        </div>
      </div>
    </div>
  </aside>
</template>