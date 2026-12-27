<script setup lang="ts">
import { computed } from 'vue'
import { useI18n } from '../i18n'

defineProps<{
  kind: 'architecture' | 'loop' | 'pm' | 'buildings' | 'urban' | 'budget'
}>()

const t = useI18n()
const d = computed(() => t.value.diagrams)
</script>

<template>
  <figure class="ea-flow-wrap" :aria-label="d[kind].cap">
    <!-- 1. Master Architecture Map -->
    <div v-if="kind === 'architecture'" class="ea-dg-stack">
      <div class="ea-dg-card is-gold is-center">
        <div class="ea-dg-tag">{{ d.architecture.top_tag }}</div>
        <div class="ea-dg-title">{{ d.architecture.top_title }}</div>
      </div>
      <div class="ea-dg-down" aria-hidden="true">↓</div>
      <div class="ea-dg-grid-4">
        <div class="ea-dg-card is-green is-center">
          <div class="ea-dg-tag">{{ d.architecture.p1_tag }}</div>
          <div class="ea-dg-title">{{ d.architecture.p1_title }}</div>
          <div class="ea-dg-lines">
            <span>{{ d.architecture.p1_s1 }}</span>
            <span>{{ d.architecture.p1_s2 }}</span>
          </div>
        </div>
        <div class="ea-dg-card is-blue is-center">
          <div class="ea-dg-tag">{{ d.architecture.p2_tag }}</div>
          <div class="ea-dg-title">{{ d.architecture.p2_title }}</div>
          <div class="ea-dg-lines">
            <span>{{ d.architecture.p2_s1 }}</span>
            <span>{{ d.architecture.p2_s2 }}</span>
          </div>
        </div>
        <div class="ea-dg-card is-gold is-center">
          <div class="ea-dg-tag">{{ d.architecture.p3_tag }}</div>
          <div class="ea-dg-title">{{ d.architecture.p3_title }}</div>
          <div class="ea-dg-lines">
            <span>{{ d.architecture.p3_s1 }}</span>
            <span>{{ d.architecture.p3_s2 }}</span>
          </div>
        </div>
        <div class="ea-dg-card is-warn is-center">
          <div class="ea-dg-tag">{{ d.architecture.p4_tag }}</div>
          <div class="ea-dg-title">{{ d.architecture.p4_title }}</div>
          <div class="ea-dg-lines">
            <span>{{ d.architecture.p4_s1 }}</span>
            <span>{{ d.architecture.p4_s2 }}</span>
          </div>
        </div>
      </div>
      <div class="ea-dg-down" aria-hidden="true">↓</div>
      <div class="ea-dg-card is-center">
        <div class="ea-dg-lines">
          <span>{{ d.architecture.bottom }}</span>
        </div>
      </div>
    </div>

    <!-- 2. Execution Cadence Diagram -->
    <div v-else-if="kind === 'loop'" class="ea-dg-stack">
      <div class="ea-dg-flow3">
        <div class="ea-dg-card is-gold is-center">
          <div class="ea-dg-tag">{{ d.loop.b1_tag }}</div>
          <div class="ea-dg-title">{{ d.loop.b1_title }}</div>
          <div class="ea-dg-lines">
            <span>{{ d.loop.b1_s1 }}</span>
            <span>{{ d.loop.b1_s2 }}</span>
          </div>
        </div>
        <div class="ea-dg-arrow" aria-hidden="true">→</div>
        <div class="ea-dg-card is-green is-center">
          <div class="ea-dg-tag">{{ d.loop.b2_tag }}</div>
          <div class="ea-dg-title">{{ d.loop.b2_title }}</div>
          <div class="ea-dg-lines">
            <span>{{ d.loop.b2_s1 }}</span>
            <span>{{ d.loop.b2_s2 }}</span>
          </div>
        </div>
        <div class="ea-dg-arrow" aria-hidden="true">→</div>
        <div class="ea-dg-card is-blue is-center">
          <div class="ea-dg-tag">{{ d.loop.b3_tag }}</div>
          <div class="ea-dg-title">{{ d.loop.b3_title }}</div>
          <div class="ea-dg-lines">
            <span>{{ d.loop.b3_s1 }}</span>
            <span>{{ d.loop.b3_s2 }}</span>
          </div>
        </div>
      </div>
      <div class="ea-dg-card is-warn is-center">
        <div class="ea-dg-title">{{ d.loop.bot_title }}</div>
        <div class="ea-dg-lines">
          <span>{{ d.loop.bot_sub }}</span>
        </div>
      </div>
    </div>

    <!-- 3. Production Methods Decision Tree -->
    <div v-else-if="kind === 'pm'" class="ea-dg-stack">
      <div class="ea-dg-grid-2">
        <div class="ea-dg-card">
          <div class="ea-dg-tag">{{ d.pm.b1_tag }}</div>
          <div class="ea-dg-title">{{ d.pm.b1_title }}</div>
          <div class="ea-dg-lines"><span>{{ d.pm.b1_sub }}</span></div>
        </div>
        <div class="ea-dg-card is-gold">
          <div class="ea-dg-tag">{{ d.pm.b2_tag }}</div>
          <div class="ea-dg-title">{{ d.pm.b2_title }}</div>
          <div class="ea-dg-lines"><span>{{ d.pm.b2_sub }}</span></div>
        </div>
        <div class="ea-dg-card is-blue">
          <div class="ea-dg-tag">{{ d.pm.b3_tag }}</div>
          <div class="ea-dg-title">{{ d.pm.b3_title }}</div>
          <div class="ea-dg-lines"><span>{{ d.pm.b3_sub }}</span></div>
        </div>
        <div class="ea-dg-card is-green">
          <div class="ea-dg-tag">{{ d.pm.b4_tag }}</div>
          <div class="ea-dg-title">{{ d.pm.b4_title }}</div>
          <div class="ea-dg-lines"><span>{{ d.pm.b4_sub }}</span></div>
        </div>
      </div>
      <div class="ea-dg-down" aria-hidden="true">↓</div>
      <div class="ea-dg-grid-3">
        <div class="ea-dg-card is-center">
          <div class="ea-dg-lines">
            <span>{{ d.pm.e1_s1 }}</span>
            <span>{{ d.pm.e1_s2 }}</span>
          </div>
        </div>
        <div class="ea-dg-card is-warn is-center">
          <div class="ea-dg-lines">
            <span>{{ d.pm.e2_s1 }}</span>
            <span>{{ d.pm.e2_s2 }}</span>
          </div>
        </div>
        <div class="ea-dg-card is-center">
          <div class="ea-dg-lines">
            <span>{{ d.pm.e3_s1 }}</span>
            <span>{{ d.pm.e3_s2 }}</span>
          </div>
        </div>
      </div>
    </div>

    <!-- 4. Building Candidate Pipeline -->
    <div v-else-if="kind === 'buildings'" class="ea-dg-flow3">
      <div class="ea-dg-card">
        <div class="ea-dg-tag">{{ d.buildings.b1_tag }}</div>
        <div class="ea-dg-title">{{ d.buildings.b1_title }}</div>
        <div class="ea-dg-lines">
          <span>{{ d.buildings.b1_l1 }}</span>
          <span>{{ d.buildings.b1_l2 }}</span>
          <span>{{ d.buildings.b1_l3 }}</span>
          <span>{{ d.buildings.b1_l4 }}</span>
          <span>{{ d.buildings.b1_l5 }}</span>
        </div>
      </div>
      <div class="ea-dg-arrow" aria-hidden="true">→</div>
      <div class="ea-dg-card is-gold">
        <div class="ea-dg-tag">{{ d.buildings.b2_tag }}</div>
        <div class="ea-dg-title">{{ d.buildings.b2_title }}</div>
        <div class="ea-dg-lines">
          <span>{{ d.buildings.b2_l1 }}</span>
          <span>{{ d.buildings.b2_l2 }}</span>
          <span>{{ d.buildings.b2_l3 }}</span>
          <span>{{ d.buildings.b2_l4 }}</span>
          <span>{{ d.buildings.b2_l5 }}</span>
        </div>
      </div>
      <div class="ea-dg-arrow" aria-hidden="true">→</div>
      <div class="ea-dg-card is-green">
        <div class="ea-dg-tag">{{ d.buildings.b3_tag }}</div>
        <div class="ea-dg-title">{{ d.buildings.b3_title }}</div>
        <div class="ea-dg-lines">
          <span>{{ d.buildings.b3_l1 }}</span>
          <span>{{ d.buildings.b3_l2 }}</span>
          <span>{{ d.buildings.b3_l3 }}</span>
          <span>{{ d.buildings.b3_l4 }}</span>
          <span>{{ d.buildings.b3_l5 }}</span>
        </div>
      </div>
    </div>

    <!-- 5. Urbanization Ladder & Road Topography Cost -->
    <div v-else-if="kind === 'urban'" class="ea-dg-stack">
      <div class="ea-dg-flow4">
        <div class="ea-dg-card is-center">
          <div class="ea-dg-tag">{{ d.urban.s1_tag }}</div>
          <div class="ea-dg-title">{{ d.urban.s1_title }}</div>
          <div class="ea-dg-lines"><span>{{ d.urban.s1_sub }}</span></div>
        </div>
        <div class="ea-dg-arrow" aria-hidden="true">→</div>
        <div class="ea-dg-card is-gold is-center">
          <div class="ea-dg-tag">{{ d.urban.s2_tag }}</div>
          <div class="ea-dg-title">{{ d.urban.s2_title }}</div>
          <div class="ea-dg-lines"><span>{{ d.urban.s2_sub }}</span></div>
        </div>
        <div class="ea-dg-arrow" aria-hidden="true">→</div>
        <div class="ea-dg-card is-blue is-center">
          <div class="ea-dg-tag">{{ d.urban.s3_tag }}</div>
          <div class="ea-dg-title">{{ d.urban.s3_title }}</div>
          <div class="ea-dg-lines"><span>{{ d.urban.s3_sub }}</span></div>
        </div>
        <div class="ea-dg-arrow" aria-hidden="true">→</div>
        <div class="ea-dg-card is-green is-center">
          <div class="ea-dg-tag">{{ d.urban.s4_tag }}</div>
          <div class="ea-dg-title">{{ d.urban.s4_title }}</div>
          <div class="ea-dg-lines"><span>{{ d.urban.s4_sub }}</span></div>
        </div>
      </div>
      <div class="ea-dg-card">
        <div class="ea-dg-tag">{{ d.urban.bar_tag }}</div>
        <div class="ea-dg-bars">
          <div class="ea-dg-bar-row">
            <span class="ea-dg-bar-label">{{ d.urban.bar1 }}</span>
            <div class="ea-dg-bar-track"><div class="ea-dg-bar-fill is-good" style="width: 50%" /></div>
            <span class="ea-dg-bar-val">16.0</span>
          </div>
          <div class="ea-dg-bar-row">
            <span class="ea-dg-bar-label">{{ d.urban.bar2 }}</span>
            <div class="ea-dg-bar-track"><div class="ea-dg-bar-fill is-mid" style="width: 57.2%" /></div>
            <span class="ea-dg-bar-val">18.3</span>
          </div>
          <div class="ea-dg-bar-row">
            <span class="ea-dg-bar-label">{{ d.urban.bar3 }}</span>
            <div class="ea-dg-bar-track"><div class="ea-dg-bar-fill is-warn" style="width: 66.6%" /></div>
            <span class="ea-dg-bar-val">21.3</span>
          </div>
          <div class="ea-dg-bar-row">
            <span class="ea-dg-bar-label">{{ d.urban.bar4 }}</span>
            <div class="ea-dg-bar-track"><div class="ea-dg-bar-fill is-high" style="width: 100%" /></div>
            <span class="ea-dg-bar-val">{{ d.urban.bar4_num }}</span>
          </div>
        </div>
      </div>
    </div>

    <!-- 6. Treasury & Purpose Account Allocation -->
    <div v-else class="ea-dg-budget">
      <div class="ea-dg-card is-gold is-center">
        <div class="ea-dg-tag">{{ d.budget.src_tag }}</div>
        <div class="ea-dg-title">{{ d.budget.src_title }}</div>
        <div class="ea-dg-lines"><span>{{ d.budget.src_sub }}</span></div>
      </div>
      <div class="ea-dg-arrow" aria-hidden="true">→</div>
      <div class="ea-dg-col">
        <div class="ea-dg-card is-warn">
          <div class="ea-dg-title">{{ d.budget.keep_title }}</div>
          <div class="ea-dg-lines"><span>{{ d.budget.keep_sub }}</span></div>
        </div>
        <div class="ea-dg-card">
          <div class="ea-dg-tag">{{ d.budget.pool_tag }}</div>
          <div class="ea-dg-title">{{ d.budget.pool_title }}</div>
          <div class="ea-dg-lines">
            <span>{{ d.budget.pool_s1 }}</span>
            <span>{{ d.budget.pool_s2 }}</span>
          </div>
        </div>
      </div>
      <div class="ea-dg-arrow" aria-hidden="true">→</div>
      <div class="ea-dg-col">
        <div class="ea-dg-card is-gold">
          <div class="ea-dg-title">{{ d.budget.base_title }}</div>
          <div class="ea-dg-lines"><span>{{ d.budget.base_sub }}</span></div>
        </div>
        <div class="ea-dg-card is-blue">
          <div class="ea-dg-title">{{ d.budget.pub_title }}</div>
          <div class="ea-dg-lines"><span>{{ d.budget.pub_sub }}</span></div>
        </div>
        <div class="ea-dg-card is-green">
          <div class="ea-dg-title">{{ d.budget.prof_title }}</div>
          <div class="ea-dg-lines"><span>{{ d.budget.prof_sub }}</span></div>
        </div>
      </div>
    </div>

    <figcaption class="ea-flow-cap">{{ d[kind].cap }}</figcaption>
  </figure>
</template>
