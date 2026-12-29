# Mantine Device

<img alt="Mantine Device" src="https://mantine-extensions.vercel.app/images/mantine-device.jpeg" />

<div align="center">

  [![NPM version](https://img.shields.io/npm/v/%40gfazioli%2Fmantine-device?style=for-the-badge)](https://www.npmjs.com/package/@gfazioli/mantine-device)
  [![NPM Downloads](https://img.shields.io/npm/dm/%40gfazioli%2Fmantine-device?style=for-the-badge)](https://www.npmjs.com/package/@gfazioli/mantine-device)
  [![NPM Downloads](https://img.shields.io/npm/dy/%40gfazioli%2Fmantine-device?style=for-the-badge&label=%20&color=f90)](https://www.npmjs.com/package/@gfazioli/mantine-device)
  ![NPM License](https://img.shields.io/npm/l/%40gfazioli%2Fmantine-device?style=for-the-badge)

---

[<kbd> <br/> ❤️ If this component has been useful to you or your team, please consider becoming a sponsor <br/> </kbd>](https://github.com/sponsors/gfazioli?o=esc)  

</div>

<div align="center">
  <p><img src="https://raw.githubusercontent.com/gfazioli/gfazioli/master/glancecard/mantine-device.svg" width="880" alt="mantine-device at a glance, refreshed daily: commits, releases, stars, issues and pull requests, a year of commit activity, the weekly rhythm, languages, latest commits and releases, contributors" /><br>
  <sub>Made with <a href="https://github.com/gfazioli/glancecard">glancecard</a> · refreshed daily</sub></p>
</div>

## Overview

This component is created on top of the [Mantine](https://mantine.dev/) library.
It requires **Mantine 9.x** and **React 19**.

[Mantine Device](https://gfazioli.github.io/mantine-device/) draws a phone, a tablet, a laptop, a watch, a browser or a window around your own interface, live and not a screenshot. The frames are pure CSS, so there is no image to load and they are sharp at any size.

> [!note]
>
> → [Demo and Documentation](https://gfazioli.github.io/mantine-device/) → [More Mantine Components](https://mantine-extensions.vercel.app/)

## Features

- 📱 **Six frames**: `Device.Phone`, `Device.Tablet`, `Device.Laptop`, `Device.Watch`, `Device.Browser` and `Device.Window`, or `Device` with a `type`
- 🖼️ **Live content**: any component goes on the screen, and stays clickable while the frame leans
- 🔍 **A real layout on a small screen**: `Device.Screen` lays its children out 390 px wide on a phone, or as wide as you say, then scales them to the glass
- 💻 **A lid that opens and shuts**, and a shut screen that nobody can reach by mistake
- 🔄 **Portrait and landscape**: the device turns, and its content is laid out again
- 🎯 **Tilt**: the frame leans towards the pointer, on a spring
- ⌚ **A crown that works**: on the watch it can be a slider, for the pointer and the keyboard
- 📷 **Island, notch or hole**, with a safe area for your content
- 🎨 **Graphite, silver, sand**, or a metal of any color of your theme
- 📐 **Responsive**: `size`, `ratio` and `width` as CSS media queries, with no re-render
- ♿ **Accessible**: the drawing is hidden from screen readers, and the content keeps its meaning
- 🐢 **Reduced motion**: no tilt, and the lid and the turn go straight to their end
- 🧩 **Styles API** and **TypeScript** support, like every Mantine component

## Video tutorial

[![Show your app in a device frame | Mantine Extensions Tutorial 34](https://i.ytimg.com/vi/DgZYFEXJBHY/maxresdefault.jpg)](https://www.youtube.com/watch?v=DgZYFEXJBHY)

**Show your app in a device frame** (2:30): install Device, put a small thermostat app on a laptop and press its buttons, give the same app a phone, a tablet and a watch with a layout for each, open and close the lid, pick a color, make the frame lean towards the pointer, turn the phone on its side, then make the crown of the watch a control you can drag. More in the [Mantine Extensions Tutorials](https://www.youtube.com/playlist?list=PLdYqZHmBU1Bk) playlist.

## Installation

```sh
npm install @gfazioli/mantine-device
```
or 

```sh
yarn add @gfazioli/mantine-device
```

After installation import package styles at the root of your application:

```tsx
import '@gfazioli/mantine-device/styles.css';
```

## Usage

```tsx
import { Device } from '@gfazioli/mantine-device';

function Demo() {
  return (
    <Device.Phone size={300} tilt>
      <Device.Screen>
        <YourApp />
      </Device.Screen>
    </Device.Phone>
  );
}
```

A laptop opens when you say so:

```tsx
<Device.Laptop open={open} color="silver">
  <Device.Screen>
    <YourApp />
  </Device.Screen>
</Device.Laptop>
```

## Sponsor

<div align="center">

[<kbd> <br/> ❤️ If this component has been useful to you or your team, please consider becoming a sponsor <br/> </kbd>](https://github.com/sponsors/gfazioli?o=esc)

</div>

Your support helps me:

- Keep the project actively maintained with timely bug fixes and security updates	
- Add new features, improve performance, and refine the developer experience	
- Expand test coverage and documentation for smoother adoption	
- Ensure long‑term sustainability without relying on ad hoc free time	
- Prioritize community requests and roadmap items that matter most

Open source thrives when those who benefit can give back—even a small monthly contribution makes a real difference. Sponsorships help cover maintenance time, infrastructure, and the countless invisible tasks that keep a project healthy.

Your help truly matters.

💚 [Become a sponsor](https://github.com/sponsors/gfazioli?o=esc) today and help me keep this project reliable, up‑to‑date, and growing for everyone.
