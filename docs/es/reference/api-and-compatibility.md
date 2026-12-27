---
sidebar: false
aside: false
pageClass: "ea-book ea-ch-ref-api"
chapterGroup: "Referencia técnica"
chapterCode: "R3"
chapterLead: "Compatibilidad y API (v5)"
---

# Compatibilidad entre mods y API externa (v5)

<div class="ea-glance">
  <span class="ea-badge is-cadence">bp_api_version = 5</span>
  <span class="ea-badge is-on">Lectura dinámica de reglas</span>
  <span class="ea-badge is-on">Integración con Corte</span>
</div>

## 1. Compatibilidad con reglas dinámicas y mods grandes

Automatización de la economía evita fijar números de equilibrio en duro siempre que el motor los expone:

- **Defines en vivo**: el mantenimiento de capacidad comercial, el umbral de satisfacción de levas, la resistencia máxima intrínseca a enfermedades, el factor de inflación por acuñación, el modificador de habilidad del gabinete, las reglas de distancia y atractivo de mercado, el escalado de costes de las ORR, los umbrales de desgaste/reparación naval y el máximo de marineros se leen dinámicamente mediante valores `define:`.
- **Efectos dinámicos de edificios**: los tipos de edificio añadidos por mods y los efectos modificados del juego se inspeccionan en ejecución (`bp_fx_*`, `bp_wt_*`) para clasificar automáticamente educación, comida, almacenamiento, salud, fe, fortalezas, presencia marítima y control.
- **Umbrales de rango**: si otro mod reduce por debajo de `30,000` la población necesaria para ascender un Pueblo a Ciudad, el mod se adapta dinámicamente en cuanto lo observa.
- **Limitación conocida**: evita combinarlo con otros mods de **construcción automática** que compitan por la misma Tesorería y casillas de obra. Los mods que modifican el panel **Objetivos** pueden chocar con la creación automática de patrullas (puedes crear patrullas a mano y las flotas delegadas se unirán a ellas).

## 2. Integración con Automatización de la corte

Cuando el mod complementario **Automatización de la corte** está activo:

- La decisión abre una ventana combinada (**Automatización de la economía y la corte: ajustes**) con una página adicional **Corte**.
- Se añade una cuenta dedicada **Corte** (por defecto **`15%`**, rango `0–30%`) junto a Infraestructura básica, Educación, Comida, Salud y Fe, sujeta al `Tope de las cuentas` compartido (`60%`).
- La cuenta Corte solo ahorra mientras Automatización de la corte pide fondos (`cau_api_court_want`) y solo paga para ese mod mediante `bp_api_court_budget`.

## 3. Referencia de API externa (`bp_api_version = 5`)

Se garantiza que los nombres `bp_api_*` publicados no se renombran ni eliminan sin aviso entre versiones. Los símbolos `bp_` no listados son internos y pueden cambiar sin previo aviso.

### Trigger

| Nombre | Ámbito | Significado |
| --- | --- | --- |
| `bp_api_is_active` | `country` | Verdadero cuando Automatización de la economía está activo para un país jugador (`bp_api_enabled` establecido) |

### Variables de salida de solo lectura (`country`)

| Variable | Significado |
| --- | --- |
| `bp_api_version` *(script value)* | Versión actual de la API (`5`) |
| `bp_api_last_built` | Construcciones iniciadas en la última revisión |
| `bp_api_last_spent` | Ducados gastados en la última revisión (incluidas cuentas básica y públicas) |
| `bp_api_court_on` | `1` cuando la cuenta Corte está activa |
| `bp_api_court_bank` | Saldo actual guardado en la cuenta Corte |
| `bp_api_court_budget` | Cantidad que Automatización de la corte puede gastar ahora mismo (`0` en deuda o escasez) |

### Variables principales de configuración (`country`)

| Variable | Inicio | Significado |
| --- | --- | --- |
| `bp_api_enabled` | Sin fijar (OFF) | Interruptor principal (su presencia activa el mod) |
| `bp_api_marked_only` | Sin fijar (OFF) | Modo `Marcado` de ampliación automática |
| `bp_api_cadence_mode` | `1` (Diaria) | `0` mensual, `1` diaria días 1–20, `2` al finalizar |
| `bp_api_max_payback_months` | `60` | Límite base de amortización en meses (`12–240`) |
| `bp_api_reserve_months` | `1` | Meses de ingresos conservados en Tesorería (`0–24`) |
| `bp_api_reserve_min` | `50` | Mínimo de oro de reserva en ducados |
| `bp_api_non_treasury_weight` | `1` | Peso de beneficios fuera de la Tesorería (`0–1`, solo orden) |
| `bp_api_base_share` | `0.2` | Proporción mensual guardada en infraestructura básica |
| `bp_api_edu_share` / `_food_` / `_health_` / `_faith_` | `0.05` | Cuotas de las cuentas públicas (`0–0.3`) |
| `bp_api_frame_cap` | `0.6` | Tope conjunto de cuentas no orientadas a beneficio (`0.3–0.9`) |
| `bp_api_stock_months` | `12` | Meses de existencias que eximen de escasez |
| `bp_api_debt_build` | Sin fijar (OFF) | Construir normalmente aunque haya deudas |
| `bp_api_war_prep` | Sin fijar (OFF) | Prioridad a bienes bélicos + mantenimiento de guerra + mejoras de castillo |
| `bp_api_respect_building_limit` | Sin fijar (OFF) | Respetar los niveles de edificios permitidos |
| `bp_api_market_enabled` / `bp_api_market_move_enabled` | Sin fijar (OFF) | `2` = solo recomendar, otro valor = automático |
| `bp_api_cab_enabled` | Sin fijar (OFF) | Activar automatización del gabinete |
| `bp_api_navy_enabled` | Sin fijar (OFF) | Activar módulo de presencia marítima |

### Listas de clasificación dinámica de efectos (`bp_fx_*`)

Se rellenan cuando `bp_fx_have = 1`: `bp_fx_read`, `bp_fx_differs`, `bp_fx_unknown`, `bp_fx_edu`, `bp_fx_food`, `bp_fx_store`, `bp_fx_health`, `bp_fx_life`, `bp_fx_pest`, `bp_fx_faith`, `bp_fx_fort`, `bp_fx_shore`, `bp_fx_lifts`, `bp_fx_control`, `bp_fx_boost`, `bp_fx_hand` y `bp_fx_idle`.
