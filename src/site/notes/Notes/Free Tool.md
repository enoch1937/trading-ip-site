---
title: 免费领取 Price Action Draw Tool
dg-publish: true
permalink: /free-tool/
dgShowInlineTitle: false
tags:
  - free-tool
---

# 免费领取精简版

通过我的 Exness 邀请链接注册并完成账户验证，我会免费发你一个可独立使用的 **Price Action Draw Tool 精简版 .ex5**。

## 领取步骤

1. **注册 Exness**：使用我的邀请链接 [注册 Exness](https://one.exnessonelink.com/a/sact7a2kzs)
2. **完成身份验证**：按 Exness 要求完成 KYC
3. **开设 MT5 账户**：标准账户或零点账户均可
4. **提交下面的表单**：填写你的 MT5 账号和联系方式
5. **人工核对**：我确认 IB 归属后，把 .ex5 发给你（通常 1 个工作日内）

> [!info] 不需要先入金
> 提交申请不需要先入金；是否入金、入金多少由你根据自身风险承受能力决定。

## 免费版包含什么

- `Q` 结构线 / `W` 缺口线 / `V` 趋势线
- `E` 删除最后一条 / `Z` 清空
- 同品种跨周期同步
- 完整版另含：穿越声音报警、延迟复盘提醒、更多可配置项

## 领取表单

<form id="claim-form" class="claim-form">
  <label>称呼
    <input name="name" required maxlength="80" placeholder="怎么称呼你" autocomplete="name">
  </label>
  <label>Exness MT5 账号
    <input name="account" required inputmode="numeric" pattern="[0-9]{5,12}" placeholder="例如 12345678" autocomplete="off">
  </label>
  <label>联系方式
    <input name="contact" required maxlength="120" placeholder="邮箱 / Telegram / 微信号" autocomplete="off">
  </label>
  <label>备注（可选）
    <textarea name="note" maxlength="1000" rows="3" placeholder="账户类型、遇到的问题等"></textarea>
  </label>
  <input type="text" name="website" class="hp" tabindex="-1" autocomplete="off" aria-hidden="true">
  <button type="submit">提交领取申请</button>
  <p id="claim-status" class="claim-status" role="status"></p>
</form>

<script>
(function () {
  var form = document.getElementById("claim-form");
  if (!form) return;
  var status = document.getElementById("claim-status");
  var btn = form.querySelector("button[type=submit]");
  form.addEventListener("submit", async function (e) {
    e.preventDefault();
    var data = Object.fromEntries(new FormData(form).entries());
    status.textContent = "提交中…";
    status.className = "claim-status";
    btn.disabled = true;
    try {
      var res = await fetch("/api/claim", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data)
      });
      var json = await res.json().catch(function () { return {}; });
      if (res.ok && json.ok) {
        form.reset();
        status.textContent = "提交成功 ✅ 我会在 1 个工作日内核对并联系你。";
        status.className = "claim-status success";
      } else {
        status.textContent = json.error || "提交失败，请稍后重试。";
        status.className = "claim-status error";
      }
    } catch (err) {
      status.textContent = "网络错误，请稍后重试。";
      status.className = "claim-status error";
    } finally {
      btn.disabled = false;
    }
  });
})();
</script>

## 常见问题

**Q：多久能收到？**

A：通常 1 个工作日内。人工核对，请耐心等待。

**Q：可以只要源码吗？**

A：源码版在 [MQL5 Market](https://www.mql5.com/en/market/product/215243) 购买；免费领取的是编译版 .ex5。

**Q：一定要入金吗？**

A：提交申请不需要入金；但只有真实交易才会产生 IB 返佣，这也是我持续更新的动力。

**Q：可以用其他经纪商吗？**

A：免费领取目前只支持通过我的 Exness 链接注册的账号；其他情况可以直接购买完整版。

> [!warning] 风险提示
> 交易有风险，可能损失全部本金。免费工具不构成收益承诺。
