<script setup lang="ts">
import { computed } from 'vue'
import { useData, withBase } from 'vitepress'
import { data } from './backlinks.data'
import { toKey } from './toKey'

const { page } = useData()
const links = computed(() => data[toKey('/' + page.value.relativePath)] ?? [])
</script>

<template>
  <section v-if="links.length" class="backlinks">
    <h2>Links hertil</h2>
    <ul>
      <li v-for="l in links" :key="l.url">
        <a :href="withBase(l.url)">{{ l.title }}</a>
      </li>
    </ul>
  </section>
</template>

<style scoped>
.backlinks {
  margin-top: 3rem;
  padding-top: 1.5rem;
  border-top: 1px solid var(--vp-c-divider);
}
.backlinks h2 { font-size: 1rem; font-weight: 600; margin-bottom: .5rem; }
.backlinks ul { padding-left: 1.2rem; }
</style>
