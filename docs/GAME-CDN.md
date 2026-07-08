# Game CDN — games.loot-lair.com

站点展示层在 **`https://loot-lair.com`**，游戏运行层在 **`https://games.loot-lair.com`**（由 `VITE_GAME_EMBED_BASE` 控制）。

`data/games.js` 里的 `src`（如 `/ttt`）不变；iframe 加载：

```text
https://games.loot-lair.com/ttt/index.html
```

图标、预览视频等同理，例如 `https://games.loot-lair.com/ttt/icon_520.png`。

## 为什么用自有子域名

| 对比 | 说明 |
|------|------|
| **games.loot-lair.com（推荐）** | 游戏可玩、域名在你名下，AdSense 审核体验完整 |
| loot-lair.com 同源 + 全量打包 | 也可过审，但部署包 ~275MB，更新慢 |
| games.hhxzhd.xyz | 仅作迁移过渡，非自有品牌域 |
| iframe 指本站但 pack 删掉游戏目录 | **当前线上问题** — 游戏与图片 404 |

主站 `npm run pack:deploy` 会**剔除**游戏 slug 目录（约 130 个），只保留 ~25MB 门户静态页；游戏必须托管在 `games.loot-lair.com`。

---

## 配置

| 文件 | 变量 |
|------|------|
| `.env.production` | `VITE_GAME_EMBED_BASE=https://games.loot-lair.com` |
| `src/config/site.js` | `GAME_EMBED_DEFAULT`（空 = 同源，**生产勿用**） |

改域名后执行 `npm run build:deploy` 并重新上传主站包。

---

## 一次性：搭建 games.loot-lair.com

### 1. 从 legacy CDN 同步游戏包到本地

```bash
# 全量（约 100+ 款，需较长时间）
SOURCE=https://games.hhxzhd.xyz OUT=release/game-cdn node scripts/sync-game-embeds.mjs

# 先试 5 款
SOURCE=https://games.hhxzhd.xyz OUT=release/game-cdn node scripts/sync-game-embeds.mjs --sample 5
```

输出目录 `release/game-cdn/` 结构须与 `games.js` 的 `src` 一致：

```text
release/game-cdn/
  ttt/index.html
  ttt/c2runtime.js
  ttt/icon_520.png
  FarmLnvaders/index.html
  …
```

> `OUT` 默认是 `public/`（本地同源开发用）。上传到 OSS 时请显式指定 `OUT=release/game-cdn`。

### 2. 上传到 OSS 并绑定子域名

**推荐：游戏与主站分桶**

| 桶 | 域名 | 内容 |
|----|------|------|
| 主站桶 | `loot-lair.com` | `release/staging/`（`npm run pack:deploy` 产物） |
| 游戏桶 | `games.loot-lair.com` | `release/game-cdn/` **根目录**全部文件 |

**阿里云 OSS 步骤（概要）：**

1. 创建游戏桶（如 `loot-lair-games-cdn`），开启静态网站托管，默认首页 `index.html`（可选）。
2. 将 `release/game-cdn/` 内所有文件夹上传到桶**根路径**（不是 `game-cdn/` 子目录）。
3. 绑定自定义域名 `games.loot-lair.com`（CNAME 指向 OSS 外网 endpoint）。
4. 配置 HTTPS（OSS 证书或 Cloudflare 代理）。

**Cloudflare DNS（若 loot-lair.com 已在 CF）：**

```text
games   CNAME   <你的 OSS 外网域名>   （Proxied 或 DNS only 均可，需 HTTPS）
```

### 3. 校验游戏 CDN

```bash
# 游戏桶上线后
GAME_EMBED_BASE=https://games.loot-lair.com npm run verify:game-cdn

# 抽样
GAME_EMBED_BASE=https://games.loot-lair.com node scripts/verify-game-cdn.mjs --sample 10
```

全部 `OK` 后再部署主站。

### 4. 部署主站 loot-lair.com

```bash
cp .env.production.example .env.production   # 首次
npm run build:deploy
npm run verify:deploy:live
```

上传 `release/site-*.tar.gz` 到主站 OSS 桶根目录并解压（或 `ossutil cp -r release/staging/ oss://主站桶/ --update`）。

### 5. 线上验收清单

- [ ] 首页游戏缩略图正常显示（URL 为 `https://games.loot-lair.com/.../icon_*.png`）
- [ ] 任意游戏点 Play，iframe 加载 `games.loot-lair.com/{slug}/index.html`
- [ ] `GAME_EMBED_BASE=https://games.loot-lair.com npm run verify:game-cdn` 全绿
- [ ] About / Privacy / Terms 可访问（AdSense 必查）

---

## 图标（可选）

本地开发或重建 `public/` 图标缓存：

```bash
# 从自有 CDN 拉
SOURCE=https://games.loot-lair.com npm run fetch:icons

# 迁移阶段仍从旧源拉
SOURCE=https://games.hhxzhd.xyz npm run fetch:icons
```

生产环境图标走 `VITE_GAME_EMBED_BASE`，无需把图标打进主站包。

---

## Cloudflare / OSS 注意

- **iframe 嵌入**：游戏桶不要设置 `X-Frame-Options: DENY`。主站 `_headers` 里的 `X-Frame-Options: SAMEORIGIN` 只限制主站自身被嵌入，不影响 iframe 加载外部游戏。
- **CORS**：游戏资源一般不需要对 loot-lair.com 开 CORS（iframe 与 `<img>` 跨域加载不受同源策略限制）。
- **缓存**：游戏 JS/图片可设较长 `Cache-Control`；主站 HTML 建议较短或带 hash 的 `/assets/*` 长缓存。
- **403 on `/`**：若 OSS 根路径 `/` 返回 403，确保存在 `index.html` 或配置默认首页；`/games/index.html` 预渲染页应返回 200。

---

## 迁移路径

```text
当前线上（iframe 同源 + 游戏被 pack 剔除）→ 404
        ↓
临时：VITE_GAME_EMBED_BASE=https://games.hhxzhd.xyz（快速恢复可玩）
        ↓
目标：VITE_GAME_EMBED_BASE=https://games.loot-lair.com（AdSense + 品牌）
```

`.env.production` 已指向 `games.loot-lair.com`。在游戏桶未上线前，可临时改回 `games.hhxzhd.xyz` 应急，上线后立即切回并重新 `build:deploy`。
