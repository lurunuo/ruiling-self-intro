Deno.serve(async (req) => {
  const functionName = 'send-contact-email';
  const requestId = crypto.randomUUID().slice(0, 8);

  // CORS 预检
  if (req.method === 'OPTIONS') {
    console.info(`[${functionName}] CORS preflight ${requestId}`);
    return new Response('ok', {
      headers: {
        'Access-Control-Allow-Origin': '*',
        'Access-Control-Allow-Methods': 'POST, OPTIONS',
        'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type, oneday-app-id',
      },
    });
  }

  const corsHeaders = {
    'Content-Type': 'application/json',
    'Access-Control-Allow-Origin': '*',
  };

  try {
    const body = await req.json();
    console.info(`[${functionName}] request ${requestId} name=${body.name} company=${body.company || ''}`);

    // 参数校验
    const { name, company, contact, message } = body;
    if (!name || !contact || !message) {
      return new Response(JSON.stringify({ error: '缺少必填字段：name、contact、message' }), {
        status: 400,
        headers: corsHeaders,
      });
    }

    // 构造邮件内容
    const subject = `${name}${company ? ` - ${company}` : ''}`;
    const textBody = `联系方式：${contact}\n\n留言内容：\n${message}`;

    // 使用 Meoo Cloud 内置邮件服务（通过环境变量配置）
    const mailApiKey = Deno.env.get('MAIL_API_KEY');
    const mailFrom = Deno.env.get('MAIL_FROM') || 'noreply@meoo.space';
    const mailTo = 'huang_0413@163.com';

    if (!mailApiKey) {
      console.error(`[${functionName}] missing MAIL_API_KEY ${requestId}`);
      return new Response(JSON.stringify({ error: '邮件服务未配置，请联系管理员设置 MAIL_API_KEY' }), {
        status: 500,
        headers: corsHeaders,
      });
    }

    // 调用邮件 API（使用阿里云 DirectMail 或类似服务）
    const mailResponse = await fetch('https://dm.aliyuncs.com/', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/x-www-form-urlencoded',
      },
      body: new URLSearchParams({
        Action: 'SingleSendMail',
        AccountName: mailFrom,
        ReplyToAddress: 'true',
        AddressType: '1',
        ToAddress: mailTo,
        Subject: subject,
        HtmlBody: `<p><strong>姓名：</strong>${escapeHtml(name)}</p><p><strong>公司：</strong>${escapeHtml(company || '未填写')}</p><p><strong>联系方式：</strong>${escapeHtml(contact)}</p><hr><p><strong>留言内容：</strong></p><p>${escapeHtml(message).replace(/\n/g, '<br>')}</p>`,
        TextBody: textBody,
      }).toString(),
    });

    if (!mailResponse.ok) {
      const errorText = await mailResponse.text();
      console.error(`[${functionName}] mail API failed ${requestId} status=${mailResponse.status}: ${errorText.slice(0, 300)}`);
      return new Response(JSON.stringify({ error: '邮件发送失败，请稍后重试' }), {
        status: 502,
        headers: corsHeaders,
      });
    }

    console.info(`[${functionName}] success ${requestId} to=${mailTo}`);
    return new Response(JSON.stringify({ success: true, message: '邮件已发送' }), {
      headers: corsHeaders,
    });
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Unknown error';
    console.error(`[${functionName}] failed ${requestId}: ${message}`);
    return new Response(JSON.stringify({ error: message }), {
      status: 400,
      headers: corsHeaders,
    });
  }
});

// HTML 转义防止 XSS
function escapeHtml(text: string): string {
  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');
}
