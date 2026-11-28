import React, { useState } from 'react';

const SendEmailPage: React.FC = () => {
  const [from, setFrom] = useState('');
  const [to, setTo] = useState('');
  const [subject, setSubject] = useState('');
  const [text, setText] = useState('');
  const [msg, setMsg] = useState('');

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setMsg('发送中...');
    try {
      const res = await fetch('/api/send-email', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ from, to, subject, text }),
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
      <form onSubmit={submit} className="space-y-3">
        <input className="w-full border rounded p-2" placeholder="发件人 (已验证)" value={from} onChange={e=>setFrom(e.target.value)} />
        <input className="w-full border rounded p-2" placeholder="收件人" value={to} onChange={e=>setTo(e.target.value)} />
        <input className="w-full border rounded p-2" placeholder="主题" value={subject} onChange={e=>setSubject(e.target.value)} />
        <textarea className="w-full border rounded p-2" rows={6} placeholder="正文" value={text} onChange={e=>setText(e.target.value)} />
        <button className="px-4 py-2 bg-primary text-primary-foreground rounded" type="submit">发送</button>
      </form>
      {msg && <p className="mt-3 text-sm">{msg}</p>}
    </div>
  );
};

export default SendEmailPage;
