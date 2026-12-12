# ColorUI-X

[简体中文](README.md) · [English](README.en.md)

ColorUI-X is a frontend component library for **uni-app x**, written in `.uvue` and UTS. It requires no backend or database.

- Source repositories on [Gitee](https://gitee.com/jianweie/ColorUI-X) and [GitHub](https://github.com/jianweie/ColorUI-X)
- [Gitee release v0.2.2](https://gitee.com/jianweie/ColorUI-X/releases/tag/v0.2.2)
- [npm package v0.2.2](https://registry.npmjs.org/colorui-x/0.2.2)

## Features

- 91 components for layout, navigation, forms, data display, and feedback.
- 296 bundled icons backed by an icon font.
- Layered styles for layout, color, themes, and icons.
- A uni-app x demo project and development checks in the source repository.

## Installation

### Install from npm

With Node.js and npm available, run these commands in the root of your uni-app x project:

```bash
npm install colorui-x@0.2.2 --registry=https://registry.npmjs.org/
node -e "const fs = require('node:fs'); const target = 'uni_modules/colorui-x'; if (fs.existsSync(target)) throw new Error('uni_modules/colorui-x already exists'); fs.cpSync('node_modules/colorui-x', target, { recursive: true })"
```

npm downloads the package to `node_modules/colorui-x/`. HBuilderX loads the components from the copy in `uni_modules/colorui-x/`. The copy command stops if the destination already exists. To upgrade, back up the old copy, move it out of your project, then copy in the new version.

### Install from source

Download the [Gitee release](https://gitee.com/jianweie/ColorUI-X/releases/tag/v0.2.2) and copy the entire `colorui-x/uni_modules/colorui-x/` directory into your uni-app x project's `uni_modules/` directory.

### Load global styles

In the project root's `App.uvue`, load the styles in this order:

```html
<style lang="scss">
  @import './uni_modules/colorui-x/theme/base.css';
  @import './uni_modules/colorui-x/theme/layout.css';
  @import './uni_modules/colorui-x/theme/color.scss';
  @import './uni_modules/colorui-x/theme/theme.css';
  @import './uni_modules/colorui-x/theme/icon.css';
</style>
```

The default `easycom` configuration in `pages.json` discovers components under `uni_modules/`. If your project disables `autoscan`, enable it first.

## Quick start

```html
<template>
  <view>
    <cu-button type="primary">Button</cu-button>
    <cu-icon name="cuIcon-right"></cu-icon>
  </view>
</template>
```

Component names use the `cu-` prefix, and icon names use `cuIcon-`. See the [Chinese component list](README.md#组件清单), [package guide](colorui-x/uni_modules/colorui-x/README.md), and [known limitations](colorui-x/uni_modules/colorui-x/LIMITS.md).

## Demo source

Shop, order, lottery, and promotion pages are part of the demo project, not the npm package. See `colorui-x/pages/shop/`, `colorui-x/pages/shop-order/`, `colorui-x/pages/bingo/`, and `colorui-x/pages/promo/` in the source repository.

## Compatibility

- HBuilderX 5.26 or later is declared in the package; the source repository records testing with 5.33.
- Use a uni-app x project. The library is not intended for classic uni-app projects.
- The project documents testing on Android devices, WeChat Mini Program devices, and the web. iOS has not been tested.

## License

[MIT](colorui-x/uni_modules/colorui-x/LICENSE). See the [third-party notices](colorui-x/uni_modules/colorui-x/THIRD-PARTY-NOTICES.md) for icon and font attribution.
