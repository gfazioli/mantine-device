// The demo app as the docs show it: the text of `_thermostat.tsx` and of its style sheet.
export const THERMOSTAT_FILES = [
  {
    fileName: 'Thermostat.tsx',
    language: 'tsx',
    code: `
import { Text, UnstyledButton } from '@mantine/core';
import { useState } from 'react';
import classes from './Thermostat.module.css';

const ARC = 'M 20.3 79.7 A 42 42 0 1 1 79.7 79.7';
const WEEK = [52, 60, 48, 70, 82, 74];

export const MIN = 15;
export const MAX = 27;

/** The state of the home: put it above the frames, and every screen shows the same one. */
export function useHome() {
  const [room, setRoom] = useState('Living');
  const [rooms, setRooms] = useState({ Living: 20.5, Kitchen: 19, Study: 21.5 });
  const temperature = rooms[room as keyof typeof rooms];

  const setTemperature = (value: number) =>
    setRooms({ ...rooms, [room]: Math.min(MAX, Math.max(MIN, value)) });

  return { room, setRoom, rooms, temperature, setTemperature };
}

export function Thermostat({ home }: { home: ReturnType<typeof useHome> }) {
  const { room, setRoom, rooms, temperature, setTemperature } = home;
  const share = ((temperature - MIN) / (MAX - MIN)) * 100;
  const label = temperature > 21 ? 'Heating' : temperature < 18 ? 'Cooling' : 'Comfort';

  return (
    <div
      className={classes.app}
      data-hot={share > 50 || undefined}
      style={{ '--share': \`\${share > 50 ? share * 2 - 100 : share * 2}%\` } as React.CSSProperties}
    >
      <div className={classes.head}>
        <Text fz={26} fw={700} lh={1.3}>
          Home
        </Text>
        <Text fz={14} c="dimmed">
          3 rooms, all quiet
        </Text>
      </div>

      <div className={classes.rooms} role="group" aria-label="Room">
        {Object.entries(rooms).map(([name, degrees]) => (
          <UnstyledButton
            key={name}
            className={classes.room}
            aria-pressed={name === room}
            onClick={() => setRoom(name)}
          >
            {name}
            <span>{degrees.toFixed(1)}°</span>
          </UnstyledButton>
        ))}
      </div>

      <div className={classes.dial}>
        <div className={classes.face}>
          <svg viewBox="0 0 100 100" aria-hidden>
            <path className={classes.track} d={ARC} />
            <path
              className={classes.arc}
              d={ARC}
              pathLength={100}
              strokeDasharray={\`\${Math.max(0.01, share)} 200\`}
            />
          </svg>
          <div className={classes.value} role="status">
            {temperature.toFixed(1)}°<small>{label}</small>
          </div>
        </div>
        <div className={classes.buttons}>
          <UnstyledButton
            className={classes.button}
            aria-label="Cooler"
            onClick={() => setTemperature(temperature - 0.5)}
          >
            −
          </UnstyledButton>
          <UnstyledButton
            className={classes.button}
            aria-label="Warmer"
            onClick={() => setTemperature(temperature + 0.5)}
          >
            +
          </UnstyledButton>
        </div>
      </div>

      <div className={classes.week} aria-hidden>
        {[...WEEK, 24 + share * 0.72].map((height, day) => (
          <i key={day} style={{ height: \`\${height}%\` }} />
        ))}
      </div>
    </div>
  );
}
`,
  },
  {
    fileName: 'Thermostat.module.css',
    language: 'scss',
    code: `
/* One markup for every screen: \`device\` is the container of the frame it is on. */
.app {
  --dial: color-mix(in oklab, var(--warm) var(--share), var(--cold));
  --cold: #2f8cf0;
  --warm: #ff9d00;
  box-sizing: border-box;
  display: grid;
  grid-template: 'head' auto 'rooms' auto 'dial' 1fr 'week' auto / 1fr;
  gap: 20px;
  height: 100%;
  padding: 10px 22px 34px;
}

.app[data-hot] {
  --cold: #ff9d00;
  --warm: #f0432b;
}

.head {
  grid-area: head;
}

.rooms {
  display: flex;
  grid-area: rooms;
  gap: 8px;
}

.room {
  display: flex;
  flex: 1;
  flex-direction: column;
  min-width: 0;
  padding: 10px 12px;
  background: var(--mantine-color-default);
  border: 1px solid var(--mantine-color-default-border);
  border-radius: 12px;
  font-size: 14px;
  font-weight: 600;
}

.room[aria-pressed='true'] {
  background: var(--mantine-color-blue-8);
  border-color: var(--mantine-color-blue-8);
  color: var(--mantine-color-white);
}

.room span {
  font-variant-numeric: tabular-nums;
  font-weight: 500;
}

.dial {
  display: grid;
  grid-area: dial;
  gap: 14px;
  place-content: center;
  place-items: center;
  min-height: 0;
  container-type: size;
}

.face {
  position: relative;
  width: min(100cqw, 100cqh - 66px, 420px);
  aspect-ratio: 1;
}

.face svg {
  position: absolute;
  inset: 0;
  fill: none;
  stroke-linecap: round;
  stroke-width: 7px;
}

.track {
  stroke: currentColor;
  stroke-opacity: 0.12;
}

.arc {
  stroke: var(--dial);
}

.value {
  position: absolute;
  inset: 0;
  display: grid;
  place-content: center;
  font-size: 58px;
  font-variant-numeric: tabular-nums;
  font-weight: 700;
  letter-spacing: -0.04em;
  line-height: 1;
  text-align: center;
}

.value small {
  margin-top: 8px;
  font-size: 14px;
  letter-spacing: 0;
}

.buttons {
  position: relative;
  display: flex;
  gap: 14px;
}

.button {
  width: 76px;
  height: 48px;
  background: var(--mantine-color-default);
  border: 1px solid var(--mantine-color-default-border);
  border-radius: 24px;
  font-size: 24px;
  text-align: center;
}

.week {
  display: flex;
  grid-area: week;
  gap: 8px;
  align-items: flex-end;
  height: 74px;
}

.week i {
  flex: 1;
  background: color-mix(in srgb, var(--mantine-color-text) 14%, transparent);
  border-radius: 6px;
}

.week i:last-child {
  background: var(--dial);
}

@container device (min-width: 700px) and (max-aspect-ratio: 1/1) {
  .app {
    padding: 44px 48px;
  }

  .value {
    font-size: 92px;
  }

  .week {
    height: 170px;
  }
}

@container device (min-width: 700px) and (min-aspect-ratio: 5/4) {
  .app {
    grid-template: 'head dial' auto 'rooms dial' 1fr 'week dial' auto / 280px 1fr;
    gap: 24px 48px;
    padding: 36px 44px;
  }

  .rooms {
    flex-direction: column;
    justify-content: center;
  }

  .room {
    flex: none;
    flex-direction: row;
    justify-content: space-between;
    padding: 14px 16px;
    font-size: 16px;
  }

  .value {
    font-size: 84px;
  }
}

@container device (max-height: 460px) and (min-aspect-ratio: 5/4) {
  .app {
    grid-template: 'head dial' auto 'rooms dial' 1fr / 1fr 1fr;
    padding: 22px 16px;
  }

  .week {
    display: none;
  }

  .room {
    padding: 9px 14px;
  }

  .value {
    font-size: 58px;
  }
}

@container device (max-width: 260px) and (max-height: 320px) {
  .app {
    grid-template: 'dial' 1fr / 1fr;
    padding: 16px;
    background: #000;
    color: #fff;
  }

  .head,
  .rooms,
  .week {
    display: none;
  }

  .dial {
    gap: 0;
  }

  .face {
    width: 156px;
  }

  .value {
    font-size: 38px;
  }

  .value small {
    margin-top: 4px;
    font-size: 11px;
  }

  .buttons {
    gap: 34px;
    margin-top: -26px;
  }

  .button {
    width: 52px;
    height: 40px;
    background: #26272c;
    border: 0;
    font-size: 20px;
  }
}
`,
  },
] as const;
