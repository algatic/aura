/**
 * Aura Calendar - 邮件提醒后端服务
 * 功能: 每天定时通过 SMTP 发送心情日记提醒邮件
 * 运行: node index.js (或 npm start)
 */

const express = require('express');
const cors = require('cors');
const nodemailer = require('nodemailer');
const cron = require('node-cron');
const fs = require('fs');
const path = require('path');

// ──────────────────────────────────────────────
// 加载 .env 配置
// ──────────────────────────────────────────────
const ENV_PATH = path.join(__dirname, '.env');

function loadEnv() {
    if (!fs.existsSync(ENV_PATH)) {
        // 从 .env.example 复制初始模板
        const examplePath = path.join(__dirname, '.env.example');
        if (fs.existsSync(examplePath)) {
            fs.copyFileSync(examplePath, ENV_PATH);
        } else {
            fs.writeFileSync(ENV_PATH, '');
        }
    }
    const content = fs.readFileSync(ENV_PATH, 'utf-8');
    const config = {};
    content.split('\n').forEach(line => {
        const trimmed = line.trim();
        if (!trimmed || trimmed.startsWith('#')) return;
        const idx = trimmed.indexOf('=');
        if (idx === -1) return;
        const key = trimmed.slice(0, idx).trim();
        const val = trimmed.slice(idx + 1).trim();
        config[key] = val;
    });
    return config;
}

function saveEnv(updates) {
    let content = fs.existsSync(ENV_PATH) ? fs.readFileSync(ENV_PATH, 'utf-8') : '';
    Object.entries(updates).forEach(([key, value]) => {
        const regex = new RegExp(`^${key}=.*$`, 'm');
        if (regex.test(content)) {
            content = content.replace(regex, `${key}=${value}`);
        } else {
            content += `\n${key}=${value}`;
        }
    });
    fs.writeFileSync(ENV_PATH, content.trim() + '\n', 'utf-8');
}

// ──────────────────────────────────────────────
// Express 服务
// ──────────────────────────────────────────────
const app = express();
app.use(express.json());
app.use(cors({
    origin: (origin, callback) => callback(null, true), // 开发时允许所有来源
    credentials: true
}));

// 获取当前 SMTP 配置（脱敏后返回给前端）
app.get('/api/smtp-config', (req, res) => {
    const cfg = loadEnv();
    res.json({
        smtpHost: cfg.SMTP_HOST || '',
        smtpPort: cfg.SMTP_PORT || '465',
        smtpSecure: cfg.SMTP_SECURE !== 'false',
        smtpUser: cfg.SMTP_USER || '',
        smtpPassMasked: cfg.SMTP_PASS ? '••••••••' : '',
        smtpFrom: cfg.SMTP_FROM || '',
        reminderTo: cfg.REMINDER_TO || '',
        reminderTime: cfg.REMINDER_TIME || '20:00',
        configured: !!(cfg.SMTP_HOST && cfg.SMTP_USER && cfg.SMTP_PASS && cfg.REMINDER_TO)
    });
});

// 保存 SMTP 配置
app.post('/api/smtp-config', (req, res) => {
    const { smtpHost, smtpPort, smtpSecure, smtpUser, smtpPass, smtpFrom, reminderTo, reminderTime } = req.body;

    if (!smtpHost || !smtpUser || !smtpPass || !reminderTo) {
        return res.status(400).json({ success: false, message: '必填项不能为空' });
    }

    const updates = {
        SMTP_HOST: smtpHost,
        SMTP_PORT: smtpPort || '465',
        SMTP_SECURE: smtpSecure ? 'true' : 'false',
        SMTP_USER: smtpUser,
        SMTP_PASS: smtpPass,
        SMTP_FROM: smtpFrom || smtpUser,
        REMINDER_TO: reminderTo,
        REMINDER_TIME: reminderTime || '20:00'
    };
    saveEnv(updates);

    // 重新注册 cron 任务
    setupCron();

    res.json({ success: true, message: '配置已保存，定时任务已更新' });
});

// 立即测试发送一封邮件
app.post('/api/test-email', async (req, res) => {
    const cfg = loadEnv();
    if (!cfg.SMTP_HOST || !cfg.SMTP_USER || !cfg.SMTP_PASS || !cfg.REMINDER_TO) {
        return res.status(400).json({ success: false, message: '请先完整配置 SMTP 信息' });
    }
    try {
        await sendReminderEmail(cfg, true);
        res.json({ success: true, message: `测试邮件已发送至 ${cfg.REMINDER_TO}` });
    } catch (err) {
        res.status(500).json({ success: false, message: `发送失败: ${err.message}` });
    }
});

// ──────────────────────────────────────────────
// 邮件发送
// ──────────────────────────────────────────────
async function sendReminderEmail(cfg, isTest = false) {
    const transporter = nodemailer.createTransport({
        host: cfg.SMTP_HOST,
        port: parseInt(cfg.SMTP_PORT || '465'),
        secure: cfg.SMTP_SECURE !== 'false',
        auth: {
            user: cfg.SMTP_USER,
            pass: cfg.SMTP_PASS
        }
    });

    const today = new Date().toLocaleDateString('zh-CN', {
        year: 'numeric', month: 'long', day: 'numeric', weekday: 'long'
    });

    const subject = isTest
        ? `[测试] Aura Calendar 邮件提醒`
        : `🌙 Aura | 今天，记录一下你的心情吧`;

    const html = `
<!DOCTYPE html>
<html>
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<style>
  * { margin: 0; padding: 0; box-sizing: border-box; }
  body { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif; background: #0f0e17; color: #fffffe; }
  .wrapper { max-width: 560px; margin: 0 auto; padding: 40px 20px; }
  .card { background: linear-gradient(135deg, rgba(99, 102, 241, 0.15), rgba(236, 72, 153, 0.08)); border: 1px solid rgba(255,255,255,0.12); border-radius: 20px; padding: 40px 36px; }
  .logo { font-size: 2rem; font-weight: 800; background: linear-gradient(135deg, #6366f1, #ec4899); -webkit-background-clip: text; -webkit-text-fill-color: transparent; background-clip: text; margin-bottom: 6px; }
  .tagline { color: rgba(255,255,255,0.5); font-size: 0.9rem; margin-bottom: 32px; }
  .date { color: rgba(255,255,255,0.7); font-size: 1rem; margin-bottom: 24px; padding: 12px 20px; background: rgba(255,255,255,0.06); border-radius: 10px; }
  h1 { font-size: 1.6rem; font-weight: 700; margin-bottom: 16px; line-height: 1.3; }
  p { color: rgba(255,255,255,0.75); line-height: 1.7; margin-bottom: 12px; font-size: 0.97rem; }
  .prompts { margin: 28px 0; display: flex; flex-direction: column; gap: 12px; }
  .prompt-item { background: rgba(255,255,255,0.05); border: 1px solid rgba(255,255,255,0.08); border-radius: 12px; padding: 14px 18px; display: flex; align-items: center; gap: 12px; }
  .prompt-emoji { font-size: 1.4rem; }
  .prompt-text { color: rgba(255,255,255,0.8); font-size: 0.9rem; }
  .cta { display: inline-block; margin-top: 28px; padding: 14px 36px; background: linear-gradient(135deg, #6366f1, #8b5cf6); border-radius: 50px; color: #fff !important; font-weight: 600; font-size: 1rem; text-decoration: none; }
  .footer { margin-top: 28px; font-size: 0.8rem; color: rgba(255,255,255,0.3); text-align: center; line-height: 1.6; }
  ${isTest ? '.test-banner { background: rgba(234, 179, 8, 0.15); border: 1px solid rgba(234, 179, 8, 0.3); border-radius: 10px; padding: 10px 16px; margin-bottom: 24px; color: #eab308; font-size: 0.88rem; }' : ''}
</style>
</head>
<body>
  <div class="wrapper">
    <div class="card">
      ${isTest ? '<div class="test-banner">🧪 这是一封测试邮件，用于验证您的 SMTP 配置是否正常。</div>' : ''}
      <div class="logo">Aura</div>
      <div class="tagline">您的专属心灵日历</div>
      <div class="date">📅 ${today}</div>
      <h1>嗨，今天过得怎么样？</h1>
      <p>不管今天发生了什么，都值得被记录下来。打开 Aura，用几分钟为今天画上一个完整的句号吧。</p>
      <div class="prompts">
        <div class="prompt-item">
          <span class="prompt-emoji">🌟</span>
          <span class="prompt-text">今天有什么值得表扬自己的事？</span>
        </div>
        <div class="prompt-item">
          <span class="prompt-emoji">🌱</span>
          <span class="prompt-text">有哪些地方还可以更好？</span>
        </div>
        <div class="prompt-item">
          <span class="prompt-emoji">💡</span>
          <span class="prompt-text">今天学到了什么新东西？</span>
        </div>
      </div>
      <p>每一天的记录，都在悄悄塑造更好的你。</p>
    </div>
    <div class="footer">
      您收到此邮件是因为您在 Aura Calendar 中开启了每日提醒功能。<br/>
      如需取消，请前往应用设置中关闭邮件提醒。
    </div>
  </div>
</body>
</html>`;

    await transporter.sendMail({
        from: `"Aura Calendar" <${cfg.SMTP_FROM || cfg.SMTP_USER}>`,
        to: cfg.REMINDER_TO,
        subject,
        html
    });

    console.log(`[${new Date().toLocaleString('zh-CN')}] ✅ 提醒邮件已成功发送至 ${cfg.REMINDER_TO}`);
}

// ──────────────────────────────────────────────
// cron 定时任务管理
// ──────────────────────────────────────────────
let cronJob = null;

function setupCron() {
    const cfg = loadEnv();
    const reminderTime = cfg.REMINDER_TIME || '20:00';
    const [hour, minute] = reminderTime.split(':').map(Number);

    if (cronJob) {
        cronJob.stop();
        cronJob = null;
    }

    if (!cfg.SMTP_HOST || !cfg.SMTP_USER || !cfg.SMTP_PASS || !cfg.REMINDER_TO) {
        console.log('⚠️  SMTP 未配置，定时任务未启动。请通过网页设置页完成配置。');
        return;
    }

    const cronExpression = `${minute} ${hour} * * *`;
    cronJob = cron.schedule(cronExpression, async () => {
        console.log(`[${new Date().toLocaleString('zh-CN')}] ⏰ 触发每日提醒任务...`);
        const latestCfg = loadEnv(); // 每次从文件重新读取最新配置
        try {
            await sendReminderEmail(latestCfg);
        } catch (err) {
            console.error(`[${new Date().toLocaleString('zh-CN')}] ❌ 邮件发送失败:`, err.message);
        }
    }, { timezone: 'Asia/Shanghai' });

    console.log(`✅ 定时任务已启动：每天 ${reminderTime} (上海时区) 发送提醒至 ${cfg.REMINDER_TO}`);
}

// ──────────────────────────────────────────────
// 启动
// ──────────────────────────────────────────────
const PORT = loadEnv().PORT || 3456;
app.listen(PORT, () => {
    console.log(`\n🌟 Aura 邮件提醒服务已启动`);
    console.log(`   接口地址: http://localhost:${PORT}`);
    console.log(`   配置页面: 打开 Aura 前端 → 设置 → 邮件提醒\n`);
    setupCron();
});
