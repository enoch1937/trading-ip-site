export async function onRequestPost(context) {
  const { request, env } = context;

  const json = (body, status = 200) =>
    new Response(JSON.stringify(body), {
      status,
      headers: {
        "content-type": "application/json; charset=utf-8",
        "cache-control": "no-store",
      },
    });

  const BROKERS = {
    Exness: {
      label: "Exness",
      check:
        "- [ ] Exness 后台 → Profile → Account → Client allocation check，用上面的邮箱查询",
    },
    "IC Markets": {
      label: "IC Markets",
      check:
        "- [ ] IC Markets 合作伙伴后台 → 客户列表，按注册邮箱 / MT5 账号核对归属（camp=98255）",
    },
  };

  const contentType = request.headers.get("content-type") || "";
  if (!contentType.includes("application/json")) {
    return json({ ok: false, error: "请求格式不正确" }, 415);
  }

  let data;
  try {
    data = await request.json();
  } catch {
    return json({ ok: false, error: "请求格式不正确" }, 400);
  }

  // Honeypot: real users never fill this hidden field.
  if (data.website) {
    return json({ ok: true });
  }

  const name = String(data.name || "").trim().slice(0, 80);
  const email = String(data.email || "").trim().slice(0, 120);
  const account = String(data.account || "").trim().slice(0, 40);
  const contact = String(data.contact || "").trim().slice(0, 120);
  const note = String(data.note || "").trim().slice(0, 1000);
  const broker = BROKERS[String(data.broker || "Exness").trim()];

  if (!broker) {
    return json({ ok: false, error: "请选择开户的经纪商" }, 400);
  }
  if (!name || !email || !account) {
    return json(
      { ok: false, error: "请填写称呼、注册邮箱和 MT5 账号" },
      400,
    );
  }
  if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) {
    return json({ ok: false, error: "邮箱格式不正确" }, 400);
  }
  if (!/^[0-9]{5,12}$/.test(account)) {
    return json({ ok: false, error: "MT5 账号格式不正确" }, 400);
  }

  const token = env.GITHUB_TOKEN;
  const repo = env.LEADS_REPO || "enoch1937/trading-ip-leads";
  if (!token) {
    return json({ ok: false, error: "服务未配置，请联系站长" }, 500);
  }

  const ua = request.headers.get("user-agent") || "unknown";
  const ip = request.headers.get("cf-connecting-ip") || "unknown";
  const body = [
    `**称呼**：${name}`,
    `**经纪商**：${broker.label}`,
    `**注册邮箱**：${email}`,
    `**MT5 账号**：${account}`,
    `**联系方式**：${contact || "-"}`,
    `**备注**：${note || "-"}`,
    "",
    "---",
    "",
    "**核对清单**",
    broker.check,
    "- [ ] 确认归属我的 IB / partnership",
    "- [ ] 运行 `python sign.py " + account + "` 签发授权码",
    "- [ ] 回复用户授权码（邮箱：" + email + "）",
    "",
    `提交时间：${new Date().toISOString()}`,
    `IP：${ip}`,
    `UA：${ua}`,
    "",
    "> 由 trading-ip.pages.dev 领取表单自动创建。",
  ].join("\n");

  const res = await fetch(`https://api.github.com/repos/${repo}/issues`, {
    method: "POST",
    headers: {
      authorization: `Bearer ${token}`,
      accept: "application/vnd.github+json",
      "content-type": "application/json",
      "user-agent": "trading-ip-site",
    },
    body: JSON.stringify({
      title: `[领取] ${name} - ${broker.label} - ${account}`,
      body,
    }),
  });

  if (!res.ok) {
    const text = await res.text();
    console.error("github issue create failed", res.status, text);
    return json({ ok: false, error: "提交失败，请稍后重试" }, 502);
  }

  return json({ ok: true });
}
