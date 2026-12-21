const STATIC_ASSET_RE =
  /\.(css|js|mjs|map|png|jpe?g|gif|webp|avif|svg|ico|woff2?|ttf|eot|pdf|xml|txt|json)$/i;

const BOT_UA_RE =
  /bot|crawl|spider|slurp|mediapartners|facebookexternalhit|linkedinbot|whatsapp\/|telegrambot|slackbot|discordbot|twitterbot|applebot|bingpreview|gptbot|oai-searchbot|claudebot|perplexitybot|google-extended|bytespider|ahrefs|semrush|lighthouse|headless|curl|wget|python-requests|httpx|axios|go-http-client|scrapy/i;

const ALLOWED_EVENT_TYPES = new Set(['pageview', 'outbound_click', 'quick_view', 'page_leave']);
const ALLOWED_ORIGINS = new Set(['https://limsz.com', 'https://www.limsz.com']);

function detectBot(ua) {
  if (!ua || !ua.trim()) return 1;
  return BOT_UA_RE.test(ua) ? 1 : 0;
}

function parseDeviceType(ua, secChUaMobile, isBot) {
  if (isBot) return 'Bot';
  if (/ipad|tablet|playbook|silk|(android(?!.*mobile))/i.test(ua)) return 'Tablet';
  if (secChUaMobile === '?1' || /mobile|iphone|ipod|android.*mobile|blackberry|iemobile|opera mini/i.test(ua)) {
    return 'Mobile';
  }
  if (/windows|macintosh|mac os x|linux|cros/i.test(ua)) return 'Desktop';
  return 'Unknown';
}

function parseOS(ua, secChUaPlatform) {
  const platform = (secChUaPlatform || '').replace(/"/g, '').trim();
  if (platform && platform.toLowerCase() !== 'unknown') return platform;

  if (/iphone|ipad|ipod/i.test(ua)) return 'iOS';
  if (/android/i.test(ua)) return 'Android';
  if (/windows/i.test(ua)) return 'Windows';
  if (/macintosh|mac os x/i.test(ua)) return 'macOS';
  if (/cros/i.test(ua)) return 'ChromeOS';
  if (/linux/i.test(ua)) return 'Linux';
  return 'Unknown';
}

function parseBrowser(ua) {
  if (/LinkedInApp/i.test(ua)) return 'LinkedIn App';
  if (/SamsungBrowser/i.test(ua)) return 'Samsung Internet';
  if (/Edg\//i.test(ua)) return 'Edge';
  if (/OPR\/|Opera/i.test(ua)) return 'Opera';
  if (/Brave/i.test(ua)) return 'Brave';
  if (/Chrome\/|CriOS\//i.test(ua)) return 'Chrome';
  if (/Firefox\/|FxiOS\//i.test(ua)) return 'Firefox';
  if (/Safari\//i.test(ua) && !/Chrome|Chromium/i.test(ua)) return 'Safari';
  return 'Unknown';
}

function clampStr(v, max) {
  if (typeof v !== 'string') return '';
  return v.slice(0, max);
}

function clampInt(v, min, max) {
  const n = Number(v);
  if (!Number.isFinite(n)) return null;
  const i = Math.round(n);
  if (i < min || i > max) return null;
  return i;
}

function clampNum(v, min, max) {
  const n = Number(v);
  if (!Number.isFinite(n) || n < min || n > max) return null;
  return Math.round(n * 100) / 100;
}

function getRequestOrigin(request) {
  const origin = request.headers.get('Origin');
  if (origin) return origin;
  const referer = request.headers.get('Referer');
  if (!referer) return '';
  try {
    return new URL(referer).origin;
  } catch {
    return '';
  }
}

async function handleBeacon(request, env, ctx) {
  if (request.method !== 'POST') {
    return new Response(null, { status: 405 });
  }

  const origin = getRequestOrigin(request);
  if (!ALLOWED_ORIGINS.has(origin)) {
    return new Response(null, { status: 403 });
  }

  if (!env.DB) {
    return new Response(null, { status: 204 });
  }

  let raw = '';
  try {
    raw = await request.text();
  } catch {
    return new Response(null, { status: 400 });
  }

  if (raw.length > 2048) {
    return new Response(null, { status: 413 });
  }

  let data = null;
  try {
    data = JSON.parse(raw);
  } catch {
    return new Response(null, { status: 204 });
  }

  if (!data || typeof data !== 'object' || !ALLOWED_EVENT_TYPES.has(data.event_type)) {
    return new Response(null, { status: 204 });
  }

  const cf = request.cf || {};
  const eventTask = (async () => {
    try {
      await env.DB.prepare(
        `INSERT INTO visitor_events_table_limsz (
          timestamp, page_id, event_type, ip, path, country, city, ip_timezone,
          browser_tz, language, screen_w, screen_h, viewport_w, viewport_h, dpr,
          cpu_cores, device_memory, touch_points, color_scheme, connection_type,
          target, label, duration_ms, scroll_depth
        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`
      )
        .bind(
          new Date().toISOString(),
          clampStr(data.page_id, 32),
          data.event_type,
          request.headers.get('CF-Connecting-IP') || '',
          clampStr(data.path, 256),
          cf.country || '',
          cf.city || '',
          cf.timezone || '',
          clampStr(data.browser_tz, 64),
          clampStr(data.language, 32),
          clampInt(data.screen_w, 0, 16384),
          clampInt(data.screen_h, 0, 16384),
          clampInt(data.viewport_w, 0, 16384),
          clampInt(data.viewport_h, 0, 16384),
          clampNum(data.dpr, 0.25, 16),
          clampInt(data.cpu_cores, 0, 512),
          clampNum(data.device_memory, 0, 1024),
          clampInt(data.touch_points, 0, 64),
          clampStr(data.color_scheme, 16),
          clampStr(data.connection_type, 32),
          clampStr(data.target, 512),
          clampStr(data.label, 128),
          clampInt(data.duration_ms, 0, 86400000),
          clampInt(data.scroll_depth, 0, 100)
        )
        .run();
    } catch {
      // Never fail or delay beacon responses if D1 logging fails
    }
  })();

  ctx.waitUntil(eventTask);
  return new Response(null, { status: 204 });
}

export default {
  async fetch(request, env, ctx) {
    const url = new URL(request.url);

    if (url.pathname === '/api/beacon') {
      return handleBeacon(request, env, ctx);
    }

    if (request.method === 'GET' && env.DB && !STATIC_ASSET_RE.test(url.pathname)) {
      const cf = request.cf || {};
      const ua = request.headers.get('User-Agent') || '';
      const secChUaPlatform = request.headers.get('Sec-CH-UA-Platform') || '';
      const secChUaMobile = request.headers.get('Sec-CH-UA-Mobile') || '';
      const isBot = detectBot(ua);

      const logTask = (async () => {
        try {
          await env.DB.prepare(
            `INSERT INTO visitor_logs_table_limsz (
              timestamp, ip, method, host, path, query, referer, accept_language,
              http_protocol, tls_version, country, continent, region, city,
              postal_code, latitude, longitude, timezone, asn, isp, colo,
              device_type, os, browser, is_bot, sec_ch_ua_platform,
              sec_ch_ua_mobile, user_agent
            ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`
          )
            .bind(
              new Date().toISOString(),
              request.headers.get('CF-Connecting-IP') || '',
              request.method,
              url.host,
              url.pathname,
              url.search || '',
              request.headers.get('Referer') || '',
              request.headers.get('Accept-Language') || '',
              cf.httpProtocol || '',
              cf.tlsVersion || '',
              cf.country || '',
              cf.continent || '',
              cf.region || '',
              cf.city || '',
              cf.postalCode || '',
              cf.latitude != null ? String(cf.latitude) : '',
              cf.longitude != null ? String(cf.longitude) : '',
              cf.timezone || '',
              cf.asn != null ? String(cf.asn) : '',
              cf.asOrganization || '',
              cf.colo || '',
              parseDeviceType(ua, secChUaMobile, isBot),
              parseOS(ua, secChUaPlatform),
              parseBrowser(ua),
              isBot,
              secChUaPlatform.replace(/"/g, ''),
              secChUaMobile,
              ua
            )
            .run();
        } catch {
          // Never fail or delay page delivery if D1 logging fails
        }
      })();

      ctx.waitUntil(logTask);
    }

    if (!env.ASSETS) {
      return new Response('Static assets binding missing', { status: 500 });
    }

    return env.ASSETS.fetch(request);
  },
};
