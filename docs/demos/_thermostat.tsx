import { Text, UnstyledButton } from '@mantine/core';
import { useState } from 'react';
import classes from './_thermostat.module.css';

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
      style={{ '--share': `${share > 50 ? share * 2 - 100 : share * 2}%` } as React.CSSProperties}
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
              strokeDasharray={`${Math.max(0.01, share)} 200`}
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
          <i key={day} style={{ height: `${height}%` }} />
        ))}
      </div>
    </div>
  );
}
