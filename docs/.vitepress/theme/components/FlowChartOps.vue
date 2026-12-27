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
  <figure class="ea-flow-wrap">
    <!-- 1. Long-Term Extension, Debt Tiers & War Gates -->
    <svg
      v-if="kind === 'debt-war'"
      viewBox="0 0 880 236"
      class="ea-flow-svg"
      role="img"
      :aria-label="d.debt_war.cap"
    >
      <defs>
        <marker id="ea-arr-dw" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" class="ea-arrow" />
        </marker>
      </defs>

      <rect x="18" y="20" width="268" height="122" rx="12" class="ea-box ea-box-green" />
      <text x="152" y="46" text-anchor="middle" class="ea-svg-tag">{{ d.debt_war.b1_tag }}</text>
      <text x="152" y="70" text-anchor="middle" class="ea-svg-title">{{ d.debt_war.b1_title }}</text>
      <text x="152" y="92" text-anchor="middle" class="ea-svg-sub">{{ d.debt_war.b1_s1 }}</text>
      <text x="152" y="110" text-anchor="middle" class="ea-svg-sub">{{ d.debt_war.b1_s2 }}</text>
      <text x="152" y="128" text-anchor="middle" class="ea-svg-sub">{{ d.debt_war.b1_s3 }}</text>

      <rect x="306" y="20" width="268" height="122" rx="12" class="ea-box ea-box-gold" />
      <text x="440" y="46" text-anchor="middle" class="ea-svg-tag">{{ d.debt_war.b2_tag }}</text>
      <text x="440" y="70" text-anchor="middle" class="ea-svg-title">{{ d.debt_war.b2_title }}</text>
      <text x="440" y="92" text-anchor="middle" class="ea-svg-sub">{{ d.debt_war.b2_s1 }}</text>
      <text x="440" y="110" text-anchor="middle" class="ea-svg-sub">{{ d.debt_war.b2_s2 }}</text>
      <text x="440" y="128" text-anchor="middle" class="ea-svg-sub">{{ d.debt_war.b2_s3 }}</text>

      <rect x="594" y="20" width="268" height="122" rx="12" class="ea-box ea-box-warn" />
      <text x="728" y="46" text-anchor="middle" class="ea-svg-tag">{{ d.debt_war.b3_tag }}</text>
      <text x="728" y="70" text-anchor="middle" class="ea-svg-title">{{ d.debt_war.b3_title }}</text>
      <text x="728" y="92" text-anchor="middle" class="ea-svg-sub">{{ d.debt_war.b3_s1 }}</text>
      <text x="728" y="110" text-anchor="middle" class="ea-svg-sub">{{ d.debt_war.b3_s2 }}</text>
      <text x="728" y="128" text-anchor="middle" class="ea-svg-sub">{{ d.debt_war.b3_s3 }}</text>

      <line x1="286" y1="81" x2="302" y2="81" class="ea-line" marker-end="url(#ea-arr-dw)" />
      <line x1="574" y1="81" x2="590" y2="81" class="ea-line" marker-end="url(#ea-arr-dw)" />

      <rect x="18" y="162" width="844" height="58" rx="10" class="ea-box ea-box-blue" />
      <text x="440" y="186" text-anchor="middle" class="ea-svg-title">{{ d.debt_war.war_title }}</text>
      <text x="440" y="205" text-anchor="middle" class="ea-svg-sub">{{ d.debt_war.war_sub }}</text>
    </svg>

    <!-- 2. Trade, Tariffs & Building Operations Pipeline -->
    <svg
      v-else-if="kind === 'trade-ops'"
      viewBox="0 0 880 218"
      class="ea-flow-svg"
      role="img"
      :aria-label="d.trade_ops.cap"
    >
      <defs>
        <marker id="ea-arr-to" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" class="ea-arrow" />
        </marker>
      </defs>

      <rect x="16" y="22" width="198" height="172" rx="12" class="ea-box ea-box-gold" />
      <text x="115" y="48" text-anchor="middle" class="ea-svg-tag">{{ d.trade_ops.b1_tag }}</text>
      <text x="115" y="72" text-anchor="middle" class="ea-svg-title">{{ d.trade_ops.b1_title }}</text>
      <text x="115" y="98" text-anchor="middle" class="ea-svg-sub">{{ d.trade_ops.b1_l1 }}</text>
      <text x="115" y="118" text-anchor="middle" class="ea-svg-sub">{{ d.trade_ops.b1_l2 }}</text>
      <text x="115" y="138" text-anchor="middle" class="ea-svg-sub">{{ d.trade_ops.b1_l3 }}</text>
      <text x="115" y="158" text-anchor="middle" class="ea-svg-sub">{{ d.trade_ops.b1_l4 }}</text>
      <text x="115" y="180" text-anchor="middle" class="ea-svg-num">{{ d.trade_ops.b1_num }}</text>

      <rect x="232" y="22" width="198" height="172" rx="12" class="ea-box ea-box-blue" />
      <text x="331" y="48" text-anchor="middle" class="ea-svg-tag">{{ d.trade_ops.b2_tag }}</text>
      <text x="331" y="72" text-anchor="middle" class="ea-svg-title">{{ d.trade_ops.b2_title }}</text>
      <text x="331" y="98" text-anchor="middle" class="ea-svg-sub">{{ d.trade_ops.b2_l1 }}</text>
      <text x="331" y="118" text-anchor="middle" class="ea-svg-sub">{{ d.trade_ops.b2_l2 }}</text>
      <text x="331" y="138" text-anchor="middle" class="ea-svg-sub">{{ d.trade_ops.b2_l3 }}</text>
      <text x="331" y="158" text-anchor="middle" class="ea-svg-sub">{{ d.trade_ops.b2_l4 }}</text>
      <text x="331" y="180" text-anchor="middle" class="ea-svg-num">{{ d.trade_ops.b2_num }}</text>

      <rect x="448" y="22" width="198" height="172" rx="12" class="ea-box ea-box-green" />
      <text x="547" y="48" text-anchor="middle" class="ea-svg-tag">{{ d.trade_ops.b3_tag }}</text>
      <text x="547" y="72" text-anchor="middle" class="ea-svg-title">{{ d.trade_ops.b3_title }}</text>
      <text x="547" y="98" text-anchor="middle" class="ea-svg-sub">{{ d.trade_ops.b3_l1 }}</text>
      <text x="547" y="118" text-anchor="middle" class="ea-svg-sub">{{ d.trade_ops.b3_l2 }}</text>
      <text x="547" y="138" text-anchor="middle" class="ea-svg-sub">{{ d.trade_ops.b3_l3 }}</text>
      <text x="547" y="158" text-anchor="middle" class="ea-svg-sub">{{ d.trade_ops.b3_l4 }}</text>
      <text x="547" y="180" text-anchor="middle" class="ea-svg-num">{{ d.trade_ops.b3_num }}</text>

      <rect x="664" y="22" width="200" height="172" rx="12" class="ea-box ea-box-warn" />
      <text x="764" y="48" text-anchor="middle" class="ea-svg-tag">{{ d.trade_ops.b4_tag }}</text>
      <text x="764" y="72" text-anchor="middle" class="ea-svg-title">{{ d.trade_ops.b4_title }}</text>
      <text x="764" y="98" text-anchor="middle" class="ea-svg-sub">{{ d.trade_ops.b4_l1 }}</text>
      <text x="764" y="118" text-anchor="middle" class="ea-svg-sub">{{ d.trade_ops.b4_l2 }}</text>
      <text x="764" y="138" text-anchor="middle" class="ea-svg-sub">{{ d.trade_ops.b4_l3 }}</text>
      <text x="764" y="158" text-anchor="middle" class="ea-svg-sub">{{ d.trade_ops.b4_l4 }}</text>
      <text x="764" y="180" text-anchor="middle" class="ea-svg-num">{{ d.trade_ops.b4_num }}</text>

      <line x1="214" y1="108" x2="228" y2="108" class="ea-line" marker-end="url(#ea-arr-to)" />
      <line x1="430" y1="108" x2="444" y2="108" class="ea-line" marker-end="url(#ea-arr-to)" />
      <line x1="646" y1="108" x2="660" y2="108" class="ea-line" marker-end="url(#ea-arr-to)" />
    </svg>

    <!-- 3. Overall Balance & Credit Control Panel -->
    <svg
      v-else-if="kind === 'balance'"
      viewBox="0 0 880 198"
      class="ea-flow-svg"
      role="img"
      :aria-label="d.balance.cap"
    >
      <defs>
        <marker id="ea-arr-bal" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" class="ea-arrow" />
        </marker>
      </defs>

      <rect x="14" y="22" width="160" height="152" rx="12" class="ea-box ea-box-gold" />
      <text x="94" y="48" text-anchor="middle" class="ea-svg-tag">{{ d.balance.b1_tag }}</text>
      <text x="94" y="72" text-anchor="middle" class="ea-svg-title">{{ d.balance.b1_title }}</text>
      <text x="94" y="96" text-anchor="middle" class="ea-svg-sub">{{ d.balance.b1_l1 }}</text>
      <text x="94" y="116" text-anchor="middle" class="ea-svg-sub">{{ d.balance.b1_l2 }}</text>
      <text x="94" y="138" text-anchor="middle" class="ea-svg-sub">{{ d.balance.b1_l3 }}</text>
      <text x="94" y="158" text-anchor="middle" class="ea-svg-num">{{ d.balance.b1_num }}</text>

      <rect x="187" y="22" width="160" height="152" rx="12" class="ea-box ea-box-blue" />
      <text x="267" y="48" text-anchor="middle" class="ea-svg-tag">{{ d.balance.b2_tag }}</text>
      <text x="267" y="72" text-anchor="middle" class="ea-svg-title">{{ d.balance.b2_title }}</text>
      <text x="267" y="96" text-anchor="middle" class="ea-svg-sub">{{ d.balance.b2_l1 }}</text>
      <text x="267" y="116" text-anchor="middle" class="ea-svg-sub">{{ d.balance.b2_l2 }}</text>
      <text x="267" y="138" text-anchor="middle" class="ea-svg-sub">{{ d.balance.b2_l3 }}</text>
      <text x="267" y="158" text-anchor="middle" class="ea-svg-num">{{ d.balance.b2_num }}</text>

      <rect x="360" y="22" width="160" height="152" rx="12" class="ea-box" />
      <text x="440" y="48" text-anchor="middle" class="ea-svg-tag">{{ d.balance.b3_tag }}</text>
      <text x="440" y="72" text-anchor="middle" class="ea-svg-title">{{ d.balance.b3_title }}</text>
      <text x="440" y="96" text-anchor="middle" class="ea-svg-sub">{{ d.balance.b3_l1 }}</text>
      <text x="440" y="116" text-anchor="middle" class="ea-svg-sub">{{ d.balance.b3_l2 }}</text>
      <text x="440" y="138" text-anchor="middle" class="ea-svg-sub">{{ d.balance.b3_l3 }}</text>
      <text x="440" y="158" text-anchor="middle" class="ea-svg-num">{{ d.balance.b3_num }}</text>

      <rect x="533" y="22" width="160" height="152" rx="12" class="ea-box ea-box-warn" />
      <text x="613" y="48" text-anchor="middle" class="ea-svg-tag">{{ d.balance.b4_tag }}</text>
      <text x="613" y="72" text-anchor="middle" class="ea-svg-title">{{ d.balance.b4_title }}</text>
      <text x="613" y="96" text-anchor="middle" class="ea-svg-sub">{{ d.balance.b4_l1 }}</text>
      <text x="613" y="116" text-anchor="middle" class="ea-svg-sub">{{ d.balance.b4_l2 }}</text>
      <text x="613" y="138" text-anchor="middle" class="ea-svg-sub">{{ d.balance.b4_l3 }}</text>
      <text x="613" y="158" text-anchor="middle" class="ea-svg-num">{{ d.balance.b4_num }}</text>

      <rect x="706" y="22" width="160" height="152" rx="12" class="ea-box ea-box-green" />
      <text x="786" y="48" text-anchor="middle" class="ea-svg-tag">{{ d.balance.b5_tag }}</text>
      <text x="786" y="72" text-anchor="middle" class="ea-svg-title">{{ d.balance.b5_title }}</text>
      <text x="786" y="96" text-anchor="middle" class="ea-svg-sub">{{ d.balance.b5_l1 }}</text>
      <text x="786" y="116" text-anchor="middle" class="ea-svg-sub">{{ d.balance.b5_l2 }}</text>
      <text x="786" y="138" text-anchor="middle" class="ea-svg-sub">{{ d.balance.b5_l3 }}</text>
      <text x="786" y="158" text-anchor="middle" class="ea-svg-num">{{ d.balance.b5_num }}</text>
    </svg>

    <!-- 4. Control, New Markets & Relocation Flow -->
    <svg
      v-else-if="kind === 'markets'"
      viewBox="0 0 880 232"
      class="ea-flow-svg"
      role="img"
      :aria-label="d.markets.cap"
    >
      <defs>
        <marker id="ea-arr-mkt" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" class="ea-arrow" />
        </marker>
      </defs>

      <rect x="18" y="20" width="268" height="190" rx="12" class="ea-box ea-box-green" />
      <text x="152" y="48" text-anchor="middle" class="ea-svg-tag">{{ d.markets.c_tag }}</text>
      <text x="152" y="72" text-anchor="middle" class="ea-svg-title">{{ d.markets.c_title }}</text>
      <text x="152" y="98" text-anchor="middle" class="ea-svg-sub">{{ d.markets.c_s1 }}</text>
      <text x="152" y="118" text-anchor="middle" class="ea-svg-sub">{{ d.markets.c_s2 }}</text>
      <text x="152" y="138" text-anchor="middle" class="ea-svg-sub">{{ d.markets.c_s3 }}</text>
      <rect x="42" y="156" width="220" height="36" rx="8" class="ea-box ea-box-warn" />
      <text x="152" y="179" text-anchor="middle" class="ea-svg-sub">{{ d.markets.c_gov }}</text>

      <rect x="316" y="20" width="264" height="114" rx="12" class="ea-box ea-box-gold" />
      <text x="448" y="44" text-anchor="middle" class="ea-svg-tag">{{ d.markets.m1_tag }}</text>
      <text x="448" y="66" text-anchor="middle" class="ea-svg-title">{{ d.markets.m1_title }}</text>
      <text x="448" y="88" text-anchor="middle" class="ea-svg-sub">{{ d.markets.m1_s1 }}</text>
      <text x="448" y="106" text-anchor="middle" class="ea-svg-sub">{{ d.markets.m1_s2 }}</text>
      <text x="448" y="124" text-anchor="middle" class="ea-svg-sub">{{ d.markets.m1_s3 }}</text>

      <rect x="602" y="20" width="260" height="114" rx="12" class="ea-box ea-box-blue" />
      <text x="732" y="44" text-anchor="middle" class="ea-svg-tag">{{ d.markets.m2_tag }}</text>
      <text x="732" y="66" text-anchor="middle" class="ea-svg-title">{{ d.markets.m2_title }}</text>
      <text x="732" y="88" text-anchor="middle" class="ea-svg-sub">{{ d.markets.m2_s1 }}</text>
      <text x="732" y="106" text-anchor="middle" class="ea-svg-sub">{{ d.markets.m2_s2 }}</text>
      <text x="732" y="124" text-anchor="middle" class="ea-svg-sub">{{ d.markets.m2_s3 }}</text>

      <line x1="448" y1="134" x2="448" y2="152" class="ea-line" marker-end="url(#ea-arr-mkt)" />
      <line x1="732" y1="134" x2="732" y2="152" class="ea-line" marker-end="url(#ea-arr-mkt)" />
      <rect x="316" y="156" width="546" height="54" rx="10" class="ea-box" />
      <text x="589" y="179" text-anchor="middle" class="ea-svg-title">{{ d.markets.bot_title }}</text>
      <text x="589" y="197" text-anchor="middle" class="ea-svg-sub">{{ d.markets.bot_sub }}</text>
    </svg>

    <!-- 5. Cabinet Seat Allocation Flow -->
    <svg
      v-else-if="kind === 'cabinet'"
      viewBox="0 0 880 218"
      class="ea-flow-svg"
      role="img"
      :aria-label="d.cabinet.cap"
    >
      <defs>
        <marker id="ea-arr-cab" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" class="ea-arrow" />
        </marker>
      </defs>

      <rect x="16" y="26" width="186" height="96" rx="12" class="ea-box ea-box-warn" />
      <text x="109" y="52" text-anchor="middle" class="ea-svg-tag">{{ d.cabinet.b1_tag }}</text>
      <text x="109" y="74" text-anchor="middle" class="ea-svg-title">{{ d.cabinet.b1_title }}</text>
      <text x="109" y="96" text-anchor="middle" class="ea-svg-sub">{{ d.cabinet.b1_s1 }}</text>
      <text x="109" y="112" text-anchor="middle" class="ea-svg-sub">{{ d.cabinet.b1_s2 }}</text>

      <rect x="234" y="26" width="204" height="96" rx="12" class="ea-box ea-box-gold" />
      <text x="336" y="52" text-anchor="middle" class="ea-svg-tag">{{ d.cabinet.b2_tag }}</text>
      <text x="336" y="74" text-anchor="middle" class="ea-svg-title">{{ d.cabinet.b2_title }}</text>
      <text x="336" y="96" text-anchor="middle" class="ea-svg-sub">{{ d.cabinet.b2_s1 }}</text>
      <text x="336" y="112" text-anchor="middle" class="ea-svg-sub">{{ d.cabinet.b2_s2 }}</text>

      <rect x="470" y="26" width="186" height="96" rx="12" class="ea-box ea-box-blue" />
      <text x="563" y="52" text-anchor="middle" class="ea-svg-tag">{{ d.cabinet.b3_tag }}</text>
      <text x="563" y="74" text-anchor="middle" class="ea-svg-title">{{ d.cabinet.b3_title }}</text>
      <text x="563" y="96" text-anchor="middle" class="ea-svg-sub">{{ d.cabinet.b3_s1 }}</text>
      <text x="563" y="112" text-anchor="middle" class="ea-svg-sub">{{ d.cabinet.b3_s2 }}</text>

      <rect x="688" y="26" width="176" height="96" rx="12" class="ea-box ea-box-green" />
      <text x="776" y="52" text-anchor="middle" class="ea-svg-tag">{{ d.cabinet.b4_tag }}</text>
      <text x="776" y="74" text-anchor="middle" class="ea-svg-title">{{ d.cabinet.b4_title }}</text>
      <text x="776" y="96" text-anchor="middle" class="ea-svg-sub">{{ d.cabinet.b4_s1 }}</text>
      <text x="776" y="112" text-anchor="middle" class="ea-svg-sub">{{ d.cabinet.b4_s2 }}</text>

      <line x1="202" y1="74" x2="230" y2="74" class="ea-line" marker-end="url(#ea-arr-cab)" />
      <line x1="438" y1="74" x2="466" y2="74" class="ea-line" marker-end="url(#ea-arr-cab)" />
      <line x1="656" y1="74" x2="684" y2="74" class="ea-line" marker-end="url(#ea-arr-cab)" />

      <rect x="16" y="148" width="848" height="52" rx="10" class="ea-box" />
      <text x="440" y="171" text-anchor="middle" class="ea-svg-title">{{ d.cabinet.bot_title }}</text>
      <text x="440" y="189" text-anchor="middle" class="ea-svg-sub">{{ d.cabinet.bot_sub }}</text>
    </svg>

    <!-- 6. Maritime Presence Fleet Lifecycle -->
    <svg
      v-else
      viewBox="0 0 880 222"
      class="ea-flow-svg"
      role="img"
      :aria-label="d.navy.cap"
    >
      <defs>
        <marker id="ea-arr-nav" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" class="ea-arrow" />
        </marker>
      </defs>

      <rect x="16" y="24" width="152" height="96" rx="12" class="ea-box ea-box-blue" />
      <text x="92" y="48" text-anchor="middle" class="ea-svg-tag">{{ d.navy.b1_tag }}</text>
      <text x="92" y="70" text-anchor="middle" class="ea-svg-title">{{ d.navy.b1_title }}</text>
      <text x="92" y="92" text-anchor="middle" class="ea-svg-sub">{{ d.navy.b1_s1 }}</text>
      <text x="92" y="108" text-anchor="middle" class="ea-svg-sub">{{ d.navy.b1_s2 }}</text>

      <rect x="190" y="24" width="152" height="96" rx="12" class="ea-box ea-box-green" />
      <text x="266" y="48" text-anchor="middle" class="ea-svg-tag">{{ d.navy.b2_tag }}</text>
      <text x="266" y="70" text-anchor="middle" class="ea-svg-title">{{ d.navy.b2_title }}</text>
      <text x="266" y="92" text-anchor="middle" class="ea-svg-sub">{{ d.navy.b2_s1 }}</text>
      <text x="266" y="108" text-anchor="middle" class="ea-svg-sub">{{ d.navy.b2_s2 }}</text>

      <rect x="364" y="24" width="152" height="96" rx="12" class="ea-box ea-box-gold" />
      <text x="440" y="48" text-anchor="middle" class="ea-svg-tag">{{ d.navy.b3_tag }}</text>
      <text x="440" y="70" text-anchor="middle" class="ea-svg-title">{{ d.navy.b3_title }}</text>
      <text x="440" y="92" text-anchor="middle" class="ea-svg-sub">{{ d.navy.b3_s1 }}</text>
      <text x="440" y="108" text-anchor="middle" class="ea-svg-sub">{{ d.navy.b3_s2 }}</text>

      <rect x="538" y="24" width="152" height="96" rx="12" class="ea-box" />
      <text x="614" y="48" text-anchor="middle" class="ea-svg-tag">{{ d.navy.b4_tag }}</text>
      <text x="614" y="70" text-anchor="middle" class="ea-svg-title">{{ d.navy.b4_title }}</text>
      <text x="614" y="92" text-anchor="middle" class="ea-svg-sub">{{ d.navy.b4_s1 }}</text>
      <text x="614" y="108" text-anchor="middle" class="ea-svg-sub">{{ d.navy.b4_s2 }}</text>

      <rect x="712" y="24" width="152" height="96" rx="12" class="ea-box ea-box-gold" />
      <text x="788" y="48" text-anchor="middle" class="ea-svg-tag">{{ d.navy.b5_tag }}</text>
      <text x="788" y="70" text-anchor="middle" class="ea-svg-title">{{ d.navy.b5_title }}</text>
      <text x="788" y="92" text-anchor="middle" class="ea-svg-sub">{{ d.navy.b5_s1 }}</text>
      <text x="788" y="108" text-anchor="middle" class="ea-svg-sub">{{ d.navy.b5_s2 }}</text>

      <line x1="168" y1="72" x2="186" y2="72" class="ea-line" marker-end="url(#ea-arr-nav)" />
      <line x1="342" y1="72" x2="360" y2="72" class="ea-line" marker-end="url(#ea-arr-nav)" />
      <line x1="516" y1="72" x2="534" y2="72" class="ea-line" marker-end="url(#ea-arr-nav)" />
      <line x1="690" y1="72" x2="708" y2="72" class="ea-line" marker-end="url(#ea-arr-nav)" />

      <rect x="16" y="146" width="848" height="58" rx="10" class="ea-box ea-box-warn" />
      <text x="440" y="170" text-anchor="middle" class="ea-svg-title">{{ d.navy.bot_title }}</text>
      <text x="440" y="189" text-anchor="middle" class="ea-svg-sub">{{ d.navy.bot_sub }}</text>
    </svg>

    <figcaption class="ea-flow-cap">{{ cap }}</figcaption>
  </figure>
</template>

<style scoped>
.ea-flow-wrap {
  margin: 1.5rem 0;
  padding: 1rem;
  border-radius: 14px;
  background: var(--ea-surface-soft);
  border: 1px solid var(--ea-border);
  box-shadow: var(--ea-shadow);
}

.ea-flow-svg {
  display: block;
  width: 100%;
  height: auto;
}

.ea-box {
  fill: var(--ea-surface);
  stroke: var(--ea-border);
  stroke-width: 1.5;
}

.ea-box-gold {
  stroke: var(--ea-gold);
  stroke-width: 1.85;
}

.ea-box-green {
  stroke: var(--ea-on-bd);
  stroke-width: 1.85;
}

.ea-box-blue {
  stroke: var(--ea-blue-bd);
  stroke-width: 1.85;
}

.ea-box-warn {
  stroke: var(--ea-manual-bd);
  stroke-width: 1.7;
}

.ea-line {
  stroke: var(--ea-gold);
  stroke-width: 2;
  fill: none;
}

.ea-arrow {
  fill: var(--ea-gold);
}

.ea-svg-tag {
  font-size: 10.5px;
  font-weight: 700;
  letter-spacing: 0.04em;
  fill: var(--ea-gold);
}

.ea-svg-title {
  font-size: 13.8px;
  font-weight: 700;
  fill: var(--vp-c-text-1);
}

.ea-svg-sub {
  font-size: 11.6px;
  fill: var(--vp-c-text-1);
  opacity: 0.85;
}

.ea-svg-num {
  font-size: 11.8px;
  font-weight: 700;
  fill: var(--ea-gold);
}

.ea-flow-cap {
  margin-top: 0.55rem;
  text-align: center;
  font-size: 0.88rem;
  color: var(--vp-c-text-2);
}
</style>
