<script setup lang="ts">
import { computed } from 'vue'
import { useI18n } from '../i18n'

const props = defineProps<{
  kind: 'debt-war' | 'trade-ops' | 'balance' | 'markets' | 'cabinet' | 'navy'
}>()

const t = useI18n()
const d = computed(() => t.value.diagrams)
const cap = computed(() => {
  const key = props.kind === 'debt-war' ? 'debt_war' : props.kind === 'trade-ops' ? 'trade_ops' : props.kind
  return d.value[key].cap
})
</script>

<template>
  <figure class="ea-flow-wrap" :aria-label="cap">
    <!-- 1. Long-Term Extension, Debt Tiers & War Gates -->
    <div v-if="kind === 'debt-war'" class="ea-dg-stack">
      <div class="ea-dg-flow3">
        <div class="ea-dg-card is-green">
          <div class="ea-dg-tag">{{ d.debt_war.b1_tag }}</div>
          <div class="ea-dg-title">{{ d.debt_war.b1_title }}</div>
          <div class="ea-dg-lines">
            <span>{{ d.debt_war.b1_s1 }}</span>
            <span>{{ d.debt_war.b1_s2 }}</span>
            <span>{{ d.debt_war.b1_s3 }}</span>
          </div>
        </div>
        <div class="ea-dg-arrow" aria-hidden="true">→</div>
        <div class="ea-dg-card is-gold">
          <div class="ea-dg-tag">{{ d.debt_war.b2_tag }}</div>
          <div class="ea-dg-title">{{ d.debt_war.b2_title }}</div>
          <div class="ea-dg-lines">
            <span>{{ d.debt_war.b2_s1 }}</span>
            <span>{{ d.debt_war.b2_s2 }}</span>
            <span>{{ d.debt_war.b2_s3 }}</span>
          </div>
        </div>
        <div class="ea-dg-arrow" aria-hidden="true">→</div>
        <div class="ea-dg-card is-warn">
          <div class="ea-dg-tag">{{ d.debt_war.b3_tag }}</div>
          <div class="ea-dg-title">{{ d.debt_war.b3_title }}</div>
          <div class="ea-dg-lines">
            <span>{{ d.debt_war.b3_s1 }}</span>
            <span>{{ d.debt_war.b3_s2 }}</span>
            <span>{{ d.debt_war.b3_s3 }}</span>
          </div>
        </div>
      </div>
      <div class="ea-dg-card is-blue is-center">
        <div class="ea-dg-title">{{ d.debt_war.war_title }}</div>
        <div class="ea-dg-lines"><span>{{ d.debt_war.war_sub }}</span></div>
      </div>
    </div>

    <!-- 2. Trade, Tariffs & Building Operations Pipeline -->
    <div v-else-if="kind === 'trade-ops'" class="ea-dg-grid-2">
      <div class="ea-dg-card is-gold">
        <div class="ea-dg-tag">{{ d.trade_ops.b1_tag }}</div>
        <div class="ea-dg-title">{{ d.trade_ops.b1_title }}</div>
        <div class="ea-dg-lines">
          <span>{{ d.trade_ops.b1_l1 }}</span>
          <span>{{ d.trade_ops.b1_l2 }}</span>
          <span>{{ d.trade_ops.b1_l3 }}</span>
          <span>{{ d.trade_ops.b1_l4 }}</span>
        </div>
        <div class="ea-dg-num">{{ d.trade_ops.b1_num }}</div>
      </div>
      <div class="ea-dg-card is-blue">
        <div class="ea-dg-tag">{{ d.trade_ops.b2_tag }}</div>
        <div class="ea-dg-title">{{ d.trade_ops.b2_title }}</div>
        <div class="ea-dg-lines">
          <span>{{ d.trade_ops.b2_l1 }}</span>
          <span>{{ d.trade_ops.b2_l2 }}</span>
          <span>{{ d.trade_ops.b2_l3 }}</span>
          <span>{{ d.trade_ops.b2_l4 }}</span>
        </div>
        <div class="ea-dg-num">{{ d.trade_ops.b2_num }}</div>
      </div>
      <div class="ea-dg-card is-green">
        <div class="ea-dg-tag">{{ d.trade_ops.b3_tag }}</div>
        <div class="ea-dg-title">{{ d.trade_ops.b3_title }}</div>
        <div class="ea-dg-lines">
          <span>{{ d.trade_ops.b3_l1 }}</span>
          <span>{{ d.trade_ops.b3_l2 }}</span>
          <span>{{ d.trade_ops.b3_l3 }}</span>
          <span>{{ d.trade_ops.b3_l4 }}</span>
        </div>
        <div class="ea-dg-num">{{ d.trade_ops.b3_num }}</div>
      </div>
      <div class="ea-dg-card is-warn">
        <div class="ea-dg-tag">{{ d.trade_ops.b4_tag }}</div>
        <div class="ea-dg-title">{{ d.trade_ops.b4_title }}</div>
        <div class="ea-dg-lines">
          <span>{{ d.trade_ops.b4_l1 }}</span>
          <span>{{ d.trade_ops.b4_l2 }}</span>
          <span>{{ d.trade_ops.b4_l3 }}</span>
          <span>{{ d.trade_ops.b4_l4 }}</span>
        </div>
        <div class="ea-dg-num">{{ d.trade_ops.b4_num }}</div>
      </div>
    </div>

    <!-- 3. Overall Balance & Credit Control Panel -->
    <div v-else-if="kind === 'balance'" class="ea-dg-grid-auto">
      <div class="ea-dg-card is-gold">
        <div class="ea-dg-tag">{{ d.balance.b1_tag }}</div>
        <div class="ea-dg-title">{{ d.balance.b1_title }}</div>
        <div class="ea-dg-lines">
          <span>{{ d.balance.b1_l1 }}</span>
          <span>{{ d.balance.b1_l2 }}</span>
          <span>{{ d.balance.b1_l3 }}</span>
        </div>
        <div class="ea-dg-num">{{ d.balance.b1_num }}</div>
      </div>
      <div class="ea-dg-card is-blue">
        <div class="ea-dg-tag">{{ d.balance.b2_tag }}</div>
        <div class="ea-dg-title">{{ d.balance.b2_title }}</div>
        <div class="ea-dg-lines">
          <span>{{ d.balance.b2_l1 }}</span>
          <span>{{ d.balance.b2_l2 }}</span>
          <span>{{ d.balance.b2_l3 }}</span>
        </div>
        <div class="ea-dg-num">{{ d.balance.b2_num }}</div>
      </div>
      <div class="ea-dg-card">
        <div class="ea-dg-tag">{{ d.balance.b3_tag }}</div>
        <div class="ea-dg-title">{{ d.balance.b3_title }}</div>
        <div class="ea-dg-lines">
          <span>{{ d.balance.b3_l1 }}</span>
          <span>{{ d.balance.b3_l2 }}</span>
          <span>{{ d.balance.b3_l3 }}</span>
        </div>
        <div class="ea-dg-num">{{ d.balance.b3_num }}</div>
      </div>
      <div class="ea-dg-card is-warn">
        <div class="ea-dg-tag">{{ d.balance.b4_tag }}</div>
        <div class="ea-dg-title">{{ d.balance.b4_title }}</div>
        <div class="ea-dg-lines">
          <span>{{ d.balance.b4_l1 }}</span>
          <span>{{ d.balance.b4_l2 }}</span>
          <span>{{ d.balance.b4_l3 }}</span>
        </div>
        <div class="ea-dg-num">{{ d.balance.b4_num }}</div>
      </div>
      <div class="ea-dg-card is-green">
        <div class="ea-dg-tag">{{ d.balance.b5_tag }}</div>
        <div class="ea-dg-title">{{ d.balance.b5_title }}</div>
        <div class="ea-dg-lines">
          <span>{{ d.balance.b5_l1 }}</span>
          <span>{{ d.balance.b5_l2 }}</span>
          <span>{{ d.balance.b5_l3 }}</span>
        </div>
        <div class="ea-dg-num">{{ d.balance.b5_num }}</div>
      </div>
    </div>

    <!-- 4. Control, New Markets & Relocation Flow -->
    <div v-else-if="kind === 'markets'" class="ea-dg-markets">
      <div class="ea-dg-card is-green">
        <div class="ea-dg-tag">{{ d.markets.c_tag }}</div>
        <div class="ea-dg-title">{{ d.markets.c_title }}</div>
        <div class="ea-dg-lines">
          <span>{{ d.markets.c_s1 }}</span>
          <span>{{ d.markets.c_s2 }}</span>
          <span>{{ d.markets.c_s3 }}</span>
        </div>
        <div class="ea-dg-note">{{ d.markets.c_gov }}</div>
      </div>
      <div class="ea-dg-stack">
        <div class="ea-dg-grid-2">
          <div class="ea-dg-card is-gold">
            <div class="ea-dg-tag">{{ d.markets.m1_tag }}</div>
            <div class="ea-dg-title">{{ d.markets.m1_title }}</div>
            <div class="ea-dg-lines">
              <span>{{ d.markets.m1_s1 }}</span>
              <span>{{ d.markets.m1_s2 }}</span>
              <span>{{ d.markets.m1_s3 }}</span>
            </div>
          </div>
          <div class="ea-dg-card is-blue">
            <div class="ea-dg-tag">{{ d.markets.m2_tag }}</div>
            <div class="ea-dg-title">{{ d.markets.m2_title }}</div>
            <div class="ea-dg-lines">
              <span>{{ d.markets.m2_s1 }}</span>
              <span>{{ d.markets.m2_s2 }}</span>
              <span>{{ d.markets.m2_s3 }}</span>
            </div>
          </div>
        </div>
        <div class="ea-dg-down" aria-hidden="true">↓</div>
        <div class="ea-dg-card is-center">
          <div class="ea-dg-title">{{ d.markets.bot_title }}</div>
          <div class="ea-dg-lines"><span>{{ d.markets.bot_sub }}</span></div>
        </div>
      </div>
    </div>

    <!-- 5. Cabinet Seat Allocation Flow -->
    <div v-else-if="kind === 'cabinet'" class="ea-dg-stack">
      <div class="ea-dg-grid-2">
        <div class="ea-dg-card is-warn">
          <div class="ea-dg-tag">{{ d.cabinet.b1_tag }}</div>
          <div class="ea-dg-title">{{ d.cabinet.b1_title }}</div>
          <div class="ea-dg-lines">
            <span>{{ d.cabinet.b1_s1 }}</span>
            <span>{{ d.cabinet.b1_s2 }}</span>
          </div>
        </div>
        <div class="ea-dg-card is-gold">
          <div class="ea-dg-tag">{{ d.cabinet.b2_tag }}</div>
          <div class="ea-dg-title">{{ d.cabinet.b2_title }}</div>
          <div class="ea-dg-lines">
            <span>{{ d.cabinet.b2_s1 }}</span>
            <span>{{ d.cabinet.b2_s2 }}</span>
          </div>
        </div>
        <div class="ea-dg-card is-blue">
          <div class="ea-dg-tag">{{ d.cabinet.b3_tag }}</div>
          <div class="ea-dg-title">{{ d.cabinet.b3_title }}</div>
          <div class="ea-dg-lines">
            <span>{{ d.cabinet.b3_s1 }}</span>
            <span>{{ d.cabinet.b3_s2 }}</span>
          </div>
        </div>
        <div class="ea-dg-card is-green">
          <div class="ea-dg-tag">{{ d.cabinet.b4_tag }}</div>
          <div class="ea-dg-title">{{ d.cabinet.b4_title }}</div>
          <div class="ea-dg-lines">
            <span>{{ d.cabinet.b4_s1 }}</span>
            <span>{{ d.cabinet.b4_s2 }}</span>
          </div>
        </div>
      </div>
      <div class="ea-dg-card is-center">
        <div class="ea-dg-title">{{ d.cabinet.bot_title }}</div>
        <div class="ea-dg-lines"><span>{{ d.cabinet.bot_sub }}</span></div>
      </div>
    </div>

    <!-- 6. Maritime Presence Fleet Lifecycle -->
    <div v-else class="ea-dg-stack">
      <div class="ea-dg-grid-auto">
        <div class="ea-dg-card is-blue">
          <div class="ea-dg-tag">{{ d.navy.b1_tag }}</div>
          <div class="ea-dg-title">{{ d.navy.b1_title }}</div>
          <div class="ea-dg-lines">
            <span>{{ d.navy.b1_s1 }}</span>
            <span>{{ d.navy.b1_s2 }}</span>
          </div>
        </div>
        <div class="ea-dg-card is-green">
          <div class="ea-dg-tag">{{ d.navy.b2_tag }}</div>
          <div class="ea-dg-title">{{ d.navy.b2_title }}</div>
          <div class="ea-dg-lines">
            <span>{{ d.navy.b2_s1 }}</span>
            <span>{{ d.navy.b2_s2 }}</span>
          </div>
        </div>
        <div class="ea-dg-card is-gold">
          <div class="ea-dg-tag">{{ d.navy.b3_tag }}</div>
          <div class="ea-dg-title">{{ d.navy.b3_title }}</div>
          <div class="ea-dg-lines">
            <span>{{ d.navy.b3_s1 }}</span>
            <span>{{ d.navy.b3_s2 }}</span>
          </div>
        </div>
        <div class="ea-dg-card">
          <div class="ea-dg-tag">{{ d.navy.b4_tag }}</div>
          <div class="ea-dg-title">{{ d.navy.b4_title }}</div>
          <div class="ea-dg-lines">
            <span>{{ d.navy.b4_s1 }}</span>
            <span>{{ d.navy.b4_s2 }}</span>
          </div>
        </div>
        <div class="ea-dg-card is-gold">
          <div class="ea-dg-tag">{{ d.navy.b5_tag }}</div>
          <div class="ea-dg-title">{{ d.navy.b5_title }}</div>
          <div class="ea-dg-lines">
            <span>{{ d.navy.b5_s1 }}</span>
            <span>{{ d.navy.b5_s2 }}</span>
          </div>
        </div>
      </div>
      <div class="ea-dg-card is-warn is-center">
        <div class="ea-dg-title">{{ d.navy.bot_title }}</div>
        <div class="ea-dg-lines"><span>{{ d.navy.bot_sub }}</span></div>
      </div>
    </div>

    <figcaption class="ea-flow-cap">{{ cap }}</figcaption>
  </figure>
</template>
