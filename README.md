# Oven Card

[![Release](https://img.shields.io/github/v/release/airox2001/oven-card)](https://github.com/airox2001/oven-card/releases)
[![License: MIT](https://img.shields.io/github/license/airox2001/oven-card)](LICENSE)

An animated Home Assistant card for an **electric oven on a smart plug**, in **four styles**:
futuristic, industrial, sport and retro.

It needs only the plug's **power sensor** (W). From the watts it works out whether the oven is
preheating, cooking or done, times the session and counts the energy it used.

![Oven Card in its four styles](images/styles.png)

*Italiano più sotto ⬇️*

## What it shows

- An **oven drawing** that comes alive: the light turns on, the heating elements glow while they heat, heat rises from the food
- The **phase**: off, standby, preheating, cooking, done
- A badge that says whether the **heating elements** are on or off right now (the oven thermostat switches them on and off)
- A big **timer**: time since the oven was switched on, the total time when it is done, the clock in standby
- Three steps, **Preheat → Cooking → Done**, ticked as they pass
- Three tiles:
  - **Power** now, in W
  - **Session**: kWh used so far and what it costs (after the session: **Last**, with kWh, duration and cost)
  - **Today**: kWh and cost of the whole day (with an energy sensor), or the start time of the session
- A **thermometer** on the drawing that rises during preheating (an estimate, the plug has no temperature probe)
- An optional button to **turn the plug on or off**, with a second tap to confirm
- Tap the oven or the name to open the usual Home Assistant details

## The phases

![The four phases in the futuristic style](images/phases.png)

| Phase | When |
|---|---|
| **Off** | The plug (`switch`) is off |
| **Standby** | The plug is on, the oven is not heating. The timer shows the clock |
| **Preheating** | The power went above `heating_above`: a session starts. It stays in preheating until the thermostat switches the elements off for the first time (for at least 10 s) |
| **Cooking** | After preheating. The badge shows when the elements are on and when they rest |
| **Done!** | The power stayed below `idle_below` for 90 s. The total time and energy stay on screen for 3 minutes, then the card goes back to standby and shows them in the **Last** tile |

If the oven heats again during *Done!*, a new session starts. Turning the plug off ends the session.

## The four styles

| `style` | Look |
|---|---|
| `futuristic` | Cyan neon, a fine grid and a scanning light, a digital display and an LED temperature bar, a pizza inside |
| `industrial` | Riveted steel, brass knobs, an amber display, a glass thermometer, yellow and black stripes during preheating and cooking |
| `sport` | Carbon fibre, red racing stripes, gauges, slanted tiles and button |
| `retro` | A cream 1950s cooker with chrome trim, a clock and a dial thermometer, a bundt cake inside |

## Installation

**Home Assistant Marketplace (2026.11 and newer):** Settings → Marketplace, search for *Oven Card* and install it.
If it is not in the catalog yet, use **Add from link** with `https://github.com/airox2001/oven-card` (type: Dashboard).

**HACS (2026.10 and older):** HACS → ⋮ → Custom repositories → `https://github.com/airox2001/oven-card`, category **Dashboard**, then install *Oven Card*.

**Manual:** copy `oven-card.js` to `/config/www/` and add the resource `/local/oven-card.js` (JavaScript module) in Settings → Dashboards → Resources.

## Configuration

The card is set up in YAML. In a dashboard: Add card → pick *Oven Card* (or Manual), then paste:

```yaml
type: custom:oven-card
entity: sensor.oven_plug_power
```

| Option | Default | Meaning |
|---|---|---|
| `entity` | required | Power sensor of the smart plug, in W (kW also works) |
| `switch` | none | The plug's switch. Adds the on/off button and the *Off* phase |
| `energy` | none | Energy sensor of the plug, in kWh (Wh also works). Gives exact session kWh and the **Today** tile |
| `price` | none | Price of energy per kWh: a number (`0.30`) or an entity with a number (`input_number.energy_price`). Shows the costs |
| `name` | the entity's name | Name shown on the card |
| `style` | `futuristic` | `futuristic`, `industrial`, `sport` or `retro` |
| `lang` | `it` | Language of the labels: `it` or `en` |
| `heating_above` | `500` | Watts above which the heating elements count as on. A session starts the first time the power goes above it |
| `idle_below` | `30` | Watts below which the oven counts as idle. 90 s below it and the session is done |

### Full example

```yaml
type: custom:oven-card
entity: sensor.oven_plug_power
switch: switch.oven_plug
energy: sensor.oven_plug_energy
price: input_number.energy_price   # or a number, e.g. 0.30
name: Oven
style: retro                       # futuristic, industrial, sport, retro
lang: en                           # it (default) or en
heating_above: 500
idle_below: 30
```

### Only a power sensor

```yaml
type: custom:oven-card
entity: sensor.oven_plug_power
style: industrial
lang: en
```

Without `switch` there is no button and no *Off* phase. Without `energy` the session kWh are worked out from the watts over time,
and the third tile shows the start time of the session instead of today's total.

## Good to know

- **Setting the thresholds.** Look at the plug's power with the oven in standby, with only the lamp or fan on, and while heating.
  `idle_below` must be above what the oven draws in standby (clock, display), `heating_above` below what it draws while the elements heat.
  The defaults (30 W and 500 W) suit most ovens.
- The **Today** tile reads the long-term statistics of the `energy` sensor, so it needs a sensor with a `state_class`
  (like the energy sensors of most smart plugs). It is refreshed every 5 minutes.
- The card keeps the session in the browser and, when it opens, rebuilds it from the last 6 hours of history of the power sensor.
  So the timer is right on every device and after a page reload.
- The button calls `turn_on` / `turn_off` on the `switch` entity. To avoid turning the oven off by mistake, the first tap only arms it
  (*Tap again to confirm*); a second tap within 3 seconds does it.
- The thermometer on the drawing is an estimate from the phase, not a real temperature.
- Costs are shown in euro (€).
- In a narrow column (less than about 470 px) the oven goes above the text. In a sections view the card takes the full width by default.
- It works with card-mod, and it stops its animations when the system asks for reduced motion.
- The fonts (Orbitron, Rajdhani and Righteous) come from Google Fonts. Without internet the card uses the system fonts.

---

## Italiano

Scheda animata per Home Assistant per il **forno elettrico su una presa smart**, in **quattro stili**:
futuristico, industriale, sport e retrò.

Le basta il **sensore di potenza** della presa (W): dai watt capisce se il forno è in preriscaldamento, in cottura o ha finito,
misura il tempo e conta l'energia usata.

**Cosa mostra**

- Il **disegno del forno** che si anima: luce accesa, resistenze che si arroventano quando scaldano, calore che sale dal cibo
- La **fase**: spento, standby, preriscaldamento, in cottura, finito
- Se le **resistenze** sono accese o spente in questo momento (le accende e spegne il termostato del forno)
- Il **tempo** dall'accensione, la durata totale quando ha finito, l'ora in standby
- I tre passi **Preriscaldo → Cottura → Finito**, spuntati man mano
- **Potenza** adesso, **Sessione** (kWh e costo, poi **Ultima** con kWh, durata e costo), **Oggi** (kWh e costo della giornata)
- Un pulsante facoltativo per **accendere o spegnere la presa**, con un secondo tocco di conferma

**Installazione:** Impostazioni → Marketplace, cerca *Oven Card* e installala.
Se non c'è ancora, aggiungila da link (**Add from link**) con `https://github.com/airox2001/oven-card` (tipo: Dashboard).
Con HACS (Home Assistant 2026.10 e precedenti): HACS → ⋮ → Repository personalizzati, stesso link, categoria **Dashboard**.

**Configurazione:** nella dashboard Aggiungi scheda → Manuale, poi incolla:

```yaml
type: custom:oven-card
entity: sensor.forno_potenza
switch: switch.forno                # facoltativo: pulsante e fase "Spento"
energy: sensor.forno_energia        # facoltativo: kWh esatti e riquadro "Oggi"
price: 0.30                         # facoltativo: €/kWh, numero o entità
name: Forno                         # facoltativo
style: futuristic                   # futuristic, industrial, sport, retro
```

Le scritte sono in italiano; con `lang: en` diventano in inglese.
Le soglie si cambiano con `heating_above` (resistenze accese sopra 500 W) e `idle_below` (forno fermo sotto 30 W, dopo 90 s la cottura è finita).

## License

MIT
