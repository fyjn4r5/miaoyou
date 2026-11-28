import React, { useContext, useState } from 'react';
import { MailboxContext } from '../contexts/MailboxContext';

const SendEmailPage: React.FC = () => {
  const { mailbox } = useContext(MailboxContext);
  const [from] = useState(mailbox?.address || '');
  const [to, setTo] = useState('');
  const [subject, setSubject] = useState('');
  const [text, setText] = useState('');
  const [file, setFile] = useState<File | null>(null);
  const [msg, setMsg] = useState('');

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setMsg('发送中...');
    let attachments: any[] = [];
    if (file) {
      const buf = await file.arrayBuffer();
      const b64 = btoa(String.fromCharCode(...new Uint8Array(buf)));
      attachments = [{ filename: file.name, content: b64, encoding: 'base64', contentType: file.type }];
    }
    try {
      const res = await fetch('/api/send-email', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ from, to, subject, text, attachments }),
      });
      const data = await res.json();
      setMsg(data.success ? '发送成功' : `失败：${data.error}`);
    } catch (err) {
      setMsg('请求失败');
    }
  };

  return (
    <div className="max-w-xl mx-auto p-6">
      <h1 className="text-2xl font-bold mb-4">发送邮件</h1>
      <div className="mb-4 text-sm text-muted-foreground space-y-1">
        <p>• 发件人必须是 Cloudflare 已验证的地址。</p>
        <p>• 收件箱地址需管理员在 Cloudflare 中验证后才能收到信。</p>
        <p>• 附件建议 ≤ 10MB。</p>
      </div>
      <form onSubmit={submit} className="space-y-3">
        <input className="w-full border rounded p-2 bg-muted" value={from} readOnly placeholder="发件人 (当前账号)" />
        <input className="w-full border rounded p-2" placeholder="收件人" value={to} onChange={e=>setTo(e.target.value)} />
        <input className="w-full border rounded p-2" placeholder="主题" value={subject} onChange={e=>setSubject(e.target.value)} />
        <textarea className="w-full border rounded p-2" rows={6} placeholder="正文" value={text} onChange={e=>setText(e.target.value)} />
        <input type="file" className="w-full" onChange={e=>setFile(e.target.files?.[0] || null)} />
        <button className="px-4 py-2 bg-primary text-primary-foreground rounded" type="submit">发送</button>
      </form>
      {msg && <p className="mt-3 text-sm">{msg}</p>}
    </div>
  );
};

export default SendEmailPage;
