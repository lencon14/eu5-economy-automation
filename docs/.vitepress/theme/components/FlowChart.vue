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
  <figure class="ea-flow-wrap">
    <!-- 1. Master Architecture Map -->
    <svg
      v-if="kind === 'architecture'"
      viewBox="0 0 880 300"
      class="ea-flow-svg"
      role="img"
      :aria-label="d.architecture.cap"
    >
      <defs>
        <marker id="ea-arr-arch" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" class="ea-arrow" />
        </marker>
      </defs>

      <rect x="240" y="16" width="400" height="58" rx="12" class="ea-box ea-box-gold" />
      <text x="440" y="40" text-anchor="middle" class="ea-svg-tag">{{ d.architecture.top_tag }}</text>
      <text x="440" y="61" text-anchor="middle" class="ea-svg-title">{{ d.architecture.top_title }}</text>

      <line x1="340" y1="74" x2="112" y2="112" class="ea-line" marker-end="url(#ea-arr-arch)" />
      <line x1="405" y1="74" x2="330" y2="112" class="ea-line" marker-end="url(#ea-arr-arch)" />
      <line x1="475" y1="74" x2="550" y2="112" class="ea-line" marker-end="url(#ea-arr-arch)" />
      <line x1="540" y1="74" x2="768" y2="112" class="ea-line" marker-end="url(#ea-arr-arch)" />

      <rect x="16" y="116" width="194" height="104" rx="12" class="ea-box ea-box-green" />
      <text x="113" y="140" text-anchor="middle" class="ea-svg-tag">{{ d.architecture.p1_tag }}</text>
      <text x="113" y="162" text-anchor="middle" class="ea-svg-title">{{ d.architecture.p1_title }}</text>
      <text x="113" y="183" text-anchor="middle" class="ea-svg-sub">{{ d.architecture.p1_s1 }}</text>
      <text x="113" y="201" text-anchor="middle" class="ea-svg-sub">{{ d.architecture.p1_s2 }}</text>

      <rect x="232" y="116" width="196" height="104" rx="12" class="ea-box ea-box-blue" />
      <text x="330" y="140" text-anchor="middle" class="ea-svg-tag">{{ d.architecture.p2_tag }}</text>
      <text x="330" y="162" text-anchor="middle" class="ea-svg-title">{{ d.architecture.p2_title }}</text>
      <text x="330" y="183" text-anchor="middle" class="ea-svg-sub">{{ d.architecture.p2_s1 }}</text>
      <text x="330" y="201" text-anchor="middle" class="ea-svg-sub">{{ d.architecture.p2_s2 }}</text>

      <rect x="450" y="116" width="198" height="104" rx="12" class="ea-box ea-box-gold" />
      <text x="549" y="140" text-anchor="middle" class="ea-svg-tag">{{ d.architecture.p3_tag }}</text>
      <text x="549" y="162" text-anchor="middle" class="ea-svg-title">{{ d.architecture.p3_title }}</text>
      <text x="549" y="183" text-anchor="middle" class="ea-svg-sub">{{ d.architecture.p3_s1 }}</text>
      <text x="549" y="201" text-anchor="middle" class="ea-svg-sub">{{ d.architecture.p3_s2 }}</text>

      <rect x="670" y="116" width="194" height="104" rx="12" class="ea-box ea-box-warn" />
      <text x="767" y="140" text-anchor="middle" class="ea-svg-tag">{{ d.architecture.p4_tag }}</text>
      <text x="767" y="162" text-anchor="middle" class="ea-svg-title">{{ d.architecture.p4_title }}</text>
      <text x="767" y="183" text-anchor="middle" class="ea-svg-sub">{{ d.architecture.p4_s1 }}</text>
      <text x="767" y="201" text-anchor="middle" class="ea-svg-sub">{{ d.architecture.p4_s2 }}</text>

      <line x1="113" y1="220" x2="200" y2="244" class="ea-line" marker-end="url(#ea-arr-arch)" />
      <line x1="330" y1="220" x2="360" y2="244" class="ea-line" marker-end="url(#ea-arr-arch)" />
      <line x1="549" y1="220" x2="520" y2="244" class="ea-line" marker-end="url(#ea-arr-arch)" />
      <line x1="767" y1="220" x2="680" y2="244" class="ea-line" marker-end="url(#ea-arr-arch)" />

      <rect x="16" y="246" width="848" height="44" rx="10" class="ea-box" />
      <text x="440" y="273" text-anchor="middle" class="ea-svg-sub">{{ d.architecture.bottom }}</text>
    </svg>

    <!-- 2. Execution Cadence Diagram -->
    <svg
      v-else-if="kind === 'loop'"
      viewBox="0 0 880 225"
      class="ea-flow-svg"
      role="img"
      :aria-label="d.loop.cap"
    >
      <defs>
        <marker id="ea-arr-loop" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" class="ea-arrow" />
        </marker>
      </defs>

      <rect x="18" y="22" width="248" height="100" rx="12" class="ea-box ea-box-gold" />
      <text x="142" y="50" text-anchor="middle" class="ea-svg-tag">{{ d.loop.b1_tag }}</text>
      <text x="142" y="75" text-anchor="middle" class="ea-svg-title">{{ d.loop.b1_title }}</text>
      <text x="142" y="96" text-anchor="middle" class="ea-svg-sub">{{ d.loop.b1_s1 }}</text>
      <text x="142" y="112" text-anchor="middle" class="ea-svg-sub">{{ d.loop.b1_s2 }}</text>

      <rect x="316" y="22" width="248" height="100" rx="12" class="ea-box ea-box-green" />
      <text x="440" y="50" text-anchor="middle" class="ea-svg-tag">{{ d.loop.b2_tag }}</text>
      <text x="440" y="75" text-anchor="middle" class="ea-svg-title">{{ d.loop.b2_title }}</text>
      <text x="440" y="96" text-anchor="middle" class="ea-svg-sub">{{ d.loop.b2_s1 }}</text>
      <text x="440" y="112" text-anchor="middle" class="ea-svg-sub">{{ d.loop.b2_s2 }}</text>

      <rect x="614" y="22" width="248" height="100" rx="12" class="ea-box ea-box-blue" />
      <text x="738" y="50" text-anchor="middle" class="ea-svg-tag">{{ d.loop.b3_tag }}</text>
      <text x="738" y="75" text-anchor="middle" class="ea-svg-title">{{ d.loop.b3_title }}</text>
      <text x="738" y="96" text-anchor="middle" class="ea-svg-sub">{{ d.loop.b3_s1 }}</text>
      <text x="738" y="112" text-anchor="middle" class="ea-svg-sub">{{ d.loop.b3_s2 }}</text>

      <line x1="266" y1="72" x2="312" y2="72" class="ea-line" marker-end="url(#ea-arr-loop)" />
      <line x1="564" y1="72" x2="610" y2="72" class="ea-line" marker-end="url(#ea-arr-loop)" />

      <rect x="18" y="148" width="844" height="58" rx="10" class="ea-box ea-box-warn" />
      <text x="440" y="173" text-anchor="middle" class="ea-svg-title">{{ d.loop.bot_title }}</text>
      <text x="440" y="193" text-anchor="middle" class="ea-svg-sub">{{ d.loop.bot_sub }}</text>
    </svg>

    <!-- 3. Production Methods Decision Tree -->
    <svg
      v-else-if="kind === 'pm'"
      viewBox="0 0 880 230"
      class="ea-flow-svg"
      role="img"
      :aria-label="d.pm.cap"
    >
      <defs>
        <marker id="ea-arr-pm" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" class="ea-arrow" />
        </marker>
      </defs>

      <rect x="16" y="34" width="182" height="92" rx="12" class="ea-box" />
      <text x="107" y="60" text-anchor="middle" class="ea-svg-tag">{{ d.pm.b1_tag }}</text>
      <text x="107" y="83" text-anchor="middle" class="ea-svg-title">{{ d.pm.b1_title }}</text>
      <text x="107" y="105" text-anchor="middle" class="ea-svg-sub">{{ d.pm.b1_sub }}</text>

      <rect x="234" y="34" width="204" height="92" rx="12" class="ea-box ea-box-gold" />
      <text x="336" y="60" text-anchor="middle" class="ea-svg-tag">{{ d.pm.b2_tag }}</text>
      <text x="336" y="83" text-anchor="middle" class="ea-svg-title">{{ d.pm.b2_title }}</text>
      <text x="336" y="105" text-anchor="middle" class="ea-svg-sub">{{ d.pm.b2_sub }}</text>

      <rect x="474" y="34" width="200" height="92" rx="12" class="ea-box ea-box-blue" />
      <text x="574" y="60" text-anchor="middle" class="ea-svg-tag">{{ d.pm.b3_tag }}</text>
      <text x="574" y="83" text-anchor="middle" class="ea-svg-title">{{ d.pm.b3_title }}</text>
      <text x="574" y="105" text-anchor="middle" class="ea-svg-sub">{{ d.pm.b3_sub }}</text>

      <rect x="710" y="34" width="154" height="92" rx="12" class="ea-box ea-box-green" />
      <text x="787" y="60" text-anchor="middle" class="ea-svg-tag">{{ d.pm.b4_tag }}</text>
      <text x="787" y="85" text-anchor="middle" class="ea-svg-title">{{ d.pm.b4_title }}</text>
      <text x="787" y="106" text-anchor="middle" class="ea-svg-sub">{{ d.pm.b4_sub }}</text>

      <line x1="198" y1="80" x2="230" y2="80" class="ea-line" marker-end="url(#ea-arr-pm)" />
      <line x1="438" y1="80" x2="470" y2="80" class="ea-line" marker-end="url(#ea-arr-pm)" />
      <line x1="674" y1="80" x2="706" y2="80" class="ea-line" marker-end="url(#ea-arr-pm)" />

      <rect x="16" y="154" width="182" height="54" rx="10" class="ea-box" />
      <text x="107" y="177" text-anchor="middle" class="ea-svg-sub">{{ d.pm.e1_s1 }}</text>
      <text x="107" y="195" text-anchor="middle" class="ea-svg-sub">{{ d.pm.e1_s2 }}</text>
      <line x1="107" y1="126" x2="107" y2="150" class="ea-line-muted" />

      <rect x="234" y="154" width="204" height="54" rx="10" class="ea-box ea-box-warn" />
      <text x="336" y="177" text-anchor="middle" class="ea-svg-sub">{{ d.pm.e2_s1 }}</text>
      <text x="336" y="195" text-anchor="middle" class="ea-svg-sub">{{ d.pm.e2_s2 }}</text>
      <line x1="336" y1="126" x2="336" y2="150" class="ea-line-muted" />

      <rect x="474" y="154" width="390" height="54" rx="10" class="ea-box" />
      <text x="669" y="177" text-anchor="middle" class="ea-svg-sub">{{ d.pm.e3_s1 }}</text>
      <text x="669" y="195" text-anchor="middle" class="ea-svg-sub">{{ d.pm.e3_s2 }}</text>
    </svg>

    <!-- 4. Building Candidate Pipeline -->
    <svg
      v-else-if="kind === 'buildings'"
      viewBox="0 0 880 218"
      class="ea-flow-svg"
      role="img"
      :aria-label="d.buildings.cap"
    >
      <defs>
        <marker id="ea-arr-bld" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" class="ea-arrow" />
        </marker>
      </defs>

      <rect x="18" y="24" width="220" height="170" rx="12" class="ea-box" />
      <text x="128" y="52" text-anchor="middle" class="ea-svg-tag">{{ d.buildings.b1_tag }}</text>
      <text x="128" y="76" text-anchor="middle" class="ea-svg-title">{{ d.buildings.b1_title }}</text>
      <text x="128" y="102" text-anchor="middle" class="ea-svg-sub">{{ d.buildings.b1_l1 }}</text>
      <text x="128" y="123" text-anchor="middle" class="ea-svg-sub">{{ d.buildings.b1_l2 }}</text>
      <text x="128" y="144" text-anchor="middle" class="ea-svg-sub">{{ d.buildings.b1_l3 }}</text>
      <text x="128" y="165" text-anchor="middle" class="ea-svg-sub">{{ d.buildings.b1_l4 }}</text>
      <text x="128" y="183" text-anchor="middle" class="ea-svg-sub">{{ d.buildings.b1_l5 }}</text>

      <rect x="282" y="24" width="276" height="170" rx="12" class="ea-box ea-box-gold" />
      <text x="420" y="52" text-anchor="middle" class="ea-svg-tag">{{ d.buildings.b2_tag }}</text>
      <text x="420" y="76" text-anchor="middle" class="ea-svg-title">{{ d.buildings.b2_title }}</text>
      <text x="420" y="102" text-anchor="middle" class="ea-svg-sub">{{ d.buildings.b2_l1 }}</text>
      <text x="420" y="123" text-anchor="middle" class="ea-svg-sub">{{ d.buildings.b2_l2 }}</text>
      <text x="420" y="144" text-anchor="middle" class="ea-svg-sub">{{ d.buildings.b2_l3 }}</text>
      <text x="420" y="165" text-anchor="middle" class="ea-svg-sub">{{ d.buildings.b2_l4 }}</text>
      <text x="420" y="183" text-anchor="middle" class="ea-svg-sub">{{ d.buildings.b2_l5 }}</text>

      <rect x="602" y="24" width="260" height="170" rx="12" class="ea-box ea-box-green" />
      <text x="732" y="52" text-anchor="middle" class="ea-svg-tag">{{ d.buildings.b3_tag }}</text>
      <text x="732" y="76" text-anchor="middle" class="ea-svg-title">{{ d.buildings.b3_title }}</text>
      <text x="732" y="102" text-anchor="middle" class="ea-svg-sub">{{ d.buildings.b3_l1 }}</text>
      <text x="732" y="123" text-anchor="middle" class="ea-svg-sub">{{ d.buildings.b3_l2 }}</text>
      <text x="732" y="144" text-anchor="middle" class="ea-svg-sub">{{ d.buildings.b3_l3 }}</text>
      <text x="732" y="165" text-anchor="middle" class="ea-svg-sub">{{ d.buildings.b3_l4 }}</text>
      <text x="732" y="183" text-anchor="middle" class="ea-svg-sub">{{ d.buildings.b3_l5 }}</text>

      <line x1="238" y1="109" x2="278" y2="109" class="ea-line" marker-end="url(#ea-arr-bld)" />
      <line x1="558" y1="109" x2="598" y2="109" class="ea-line" marker-end="url(#ea-arr-bld)" />
    </svg>

    <!-- 5. Urbanization Ladder & Road Topography Cost -->
    <svg
      v-else-if="kind === 'urban'"
      viewBox="0 0 880 250"
      class="ea-flow-svg"
      role="img"
      :aria-label="d.urban.cap"
    >
      <defs>
        <marker id="ea-arr-urb" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" class="ea-arrow" />
        </marker>
      </defs>

      <rect x="18" y="22" width="174" height="88" rx="12" class="ea-box" />
      <text x="105" y="48" text-anchor="middle" class="ea-svg-tag">{{ d.urban.s1_tag }}</text>
      <text x="105" y="72" text-anchor="middle" class="ea-svg-title">{{ d.urban.s1_title }}</text>
      <text x="105" y="93" text-anchor="middle" class="ea-svg-sub">{{ d.urban.s1_sub }}</text>

      <rect x="234" y="22" width="184" height="88" rx="12" class="ea-box ea-box-gold" />
      <text x="326" y="48" text-anchor="middle" class="ea-svg-tag">{{ d.urban.s2_tag }}</text>
      <text x="326" y="72" text-anchor="middle" class="ea-svg-title">{{ d.urban.s2_title }}</text>
      <text x="326" y="93" text-anchor="middle" class="ea-svg-sub">{{ d.urban.s2_sub }}</text>

      <rect x="460" y="22" width="184" height="88" rx="12" class="ea-box ea-box-blue" />
      <text x="552" y="48" text-anchor="middle" class="ea-svg-tag">{{ d.urban.s3_tag }}</text>
      <text x="552" y="72" text-anchor="middle" class="ea-svg-title">{{ d.urban.s3_title }}</text>
      <text x="552" y="93" text-anchor="middle" class="ea-svg-sub">{{ d.urban.s3_sub }}</text>

      <rect x="686" y="22" width="176" height="88" rx="12" class="ea-box ea-box-green" />
      <text x="774" y="48" text-anchor="middle" class="ea-svg-tag">{{ d.urban.s4_tag }}</text>
      <text x="774" y="72" text-anchor="middle" class="ea-svg-title">{{ d.urban.s4_title }}</text>
      <text x="774" y="93" text-anchor="middle" class="ea-svg-sub">{{ d.urban.s4_sub }}</text>

      <line x1="192" y1="66" x2="230" y2="66" class="ea-line" marker-end="url(#ea-arr-urb)" />
      <line x1="418" y1="66" x2="456" y2="66" class="ea-line" marker-end="url(#ea-arr-urb)" />
      <line x1="644" y1="66" x2="682" y2="66" class="ea-line" marker-end="url(#ea-arr-urb)" />

      <rect x="18" y="134" width="844" height="100" rx="12" class="ea-box" />
      <text x="40" y="158" class="ea-svg-tag">{{ d.urban.bar_tag }}</text>

      <text x="40" y="182" class="ea-svg-sub">{{ d.urban.bar1 }}</text>
      <rect x="225" y="170" width="205" height="14" rx="4" class="ea-bar-good" />
      <text x="440" y="182" class="ea-svg-num">16.0</text>

      <text x="40" y="202" class="ea-svg-sub">{{ d.urban.bar2 }}</text>
      <rect x="225" y="190" width="235" height="14" rx="4" class="ea-bar-mid" />
      <text x="470" y="202" class="ea-svg-num">18.3</text>

      <text x="40" y="222" class="ea-svg-sub">{{ d.urban.bar3 }}</text>
      <rect x="225" y="210" width="275" height="14" rx="4" class="ea-bar-warn" />
      <text x="510" y="222" class="ea-svg-num">21.3</text>

      <text x="570" y="182" class="ea-svg-sub">{{ d.urban.bar4 }}</text>
      <rect x="570" y="192" width="265" height="16" rx="4" class="ea-bar-high" />
      <text x="835" y="222" text-anchor="end" class="ea-svg-num">{{ d.urban.bar4_num }}</text>
    </svg>

    <!-- 6. Treasury & Purpose Account Allocation -->
    <svg
      v-else
      viewBox="0 0 880 232"
      class="ea-flow-svg"
      role="img"
      :aria-label="d.budget.cap"
    >
      <defs>
        <marker id="ea-arr-bud" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" class="ea-arrow" />
        </marker>
      </defs>

      <rect x="18" y="72" width="178" height="88" rx="12" class="ea-box ea-box-gold" />
      <text x="107" y="102" text-anchor="middle" class="ea-svg-tag">{{ d.budget.src_tag }}</text>
      <text x="107" y="126" text-anchor="middle" class="ea-svg-title">{{ d.budget.src_title }}</text>
      <text x="107" y="146" text-anchor="middle" class="ea-svg-sub">{{ d.budget.src_sub }}</text>

      <rect x="246" y="18" width="232" height="58" rx="10" class="ea-box ea-box-warn" />
      <text x="362" y="42" text-anchor="middle" class="ea-svg-title">{{ d.budget.keep_title }}</text>
      <text x="362" y="61" text-anchor="middle" class="ea-svg-sub">{{ d.budget.keep_sub }}</text>

      <rect x="246" y="96" width="232" height="118" rx="12" class="ea-box" />
      <text x="362" y="125" text-anchor="middle" class="ea-svg-tag">{{ d.budget.pool_tag }}</text>
      <text x="362" y="149" text-anchor="middle" class="ea-svg-title">{{ d.budget.pool_title }}</text>
      <text x="362" y="171" text-anchor="middle" class="ea-svg-sub">{{ d.budget.pool_s1 }}</text>
      <text x="362" y="191" text-anchor="middle" class="ea-svg-sub">{{ d.budget.pool_s2 }}</text>

      <rect x="536" y="16" width="326" height="58" rx="10" class="ea-box ea-box-gold" />
      <text x="699" y="40" text-anchor="middle" class="ea-svg-title">{{ d.budget.base_title }}</text>
      <text x="699" y="59" text-anchor="middle" class="ea-svg-sub">{{ d.budget.base_sub }}</text>

      <rect x="536" y="88" width="326" height="58" rx="10" class="ea-box ea-box-blue" />
      <text x="699" y="112" text-anchor="middle" class="ea-svg-title">{{ d.budget.pub_title }}</text>
      <text x="699" y="131" text-anchor="middle" class="ea-svg-sub">{{ d.budget.pub_sub }}</text>

      <rect x="536" y="160" width="326" height="54" rx="10" class="ea-box ea-box-green" />
      <text x="699" y="183" text-anchor="middle" class="ea-svg-title">{{ d.budget.prof_title }}</text>
      <text x="699" y="201" text-anchor="middle" class="ea-svg-sub">{{ d.budget.prof_sub }}</text>

      <line x1="196" y1="98" x2="242" y2="50" class="ea-line" marker-end="url(#ea-arr-bud)" />
      <line x1="196" y1="126" x2="242" y2="148" class="ea-line" marker-end="url(#ea-arr-bud)" />
      <line x1="478" y1="128" x2="532" y2="46" class="ea-line" marker-end="url(#ea-arr-bud)" />
      <line x1="478" y1="150" x2="532" y2="116" class="ea-line" marker-end="url(#ea-arr-bud)" />
      <line x1="478" y1="172" x2="532" y2="186" class="ea-line" marker-end="url(#ea-arr-bud)" />
    </svg>

    <figcaption class="ea-flow-cap">{{ d[kind].cap }}</figcaption>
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

.ea-line-muted {
  stroke: var(--ea-border-strong);
  stroke-width: 1.5;
  stroke-dasharray: 4 3;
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
  fill: var(--vp-c-text-1);
  font-variant-numeric: tabular-nums;
}

.ea-bar-good {
  fill: var(--ea-on-fg);
  opacity: 0.8;
}

.ea-bar-mid {
  fill: var(--ea-blue-fg);
  opacity: 0.8;
}

.ea-bar-warn {
  fill: var(--ea-gold);
  opacity: 0.85;
}

.ea-bar-high {
  fill: var(--ea-manual-fg);
  opacity: 0.82;
}

.ea-flow-cap {
  margin-top: 0.55rem;
  text-align: center;
  font-size: 0.88rem;
  color: var(--vp-c-text-2);
}
</style>
