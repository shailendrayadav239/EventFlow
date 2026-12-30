// names are typed by users, so stop them from sneaking HTML into our email
const escape = (s) =>
  String(s).replace(
    /[&<>"]/g,
    (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c],
  );

// email apps ignore CSS files, so every style has to be written inline
const layout = (content) => `
<div style="background:#f1f5f9;padding:32px 12px;font-family:Arial,sans-serif;color:#0f172a">
  <div style="max-width:520px;margin:auto;background:#ffffff;border-radius:16px;overflow:hidden">
    <div style="padding:24px;text-align:center;border-bottom:4px solid #0f766e">
      <img src="cid:logo" alt="EventFlow" width="180">
    </div>
    <div style="padding:32px;text-align:center;line-height:1.6">${content}</div>
    <div style="background:#0f766e;color:#ffffff;padding:16px;text-align:center;font-size:12px">
      EventFlow · Run events and join them in one place
    </div>
  </div>
</div>`;

export function welcomeEmail(name, role) {
  const link = `${process.env.CLIENT_URL || "http://localhost:5173"}/login`;
  const about =
    role === "organizer"
      ? "EventFlow is made to help you create events, manage registrations and check people in."
      : "EventFlow is made to help you find events, register and keep your tickets in one place.";

  return {
    subject: "Welcome to EventFlow 🎉",
    text: `Hi ${name},\n\nWelcome to EventFlow! ${about}\n\nLog in: ${link}`,
    html: layout(`
      <h1 style="margin:0 0 12px;font-family:Georgia,serif">Welcome, ${escape(name)}!</h1>
      <p>Your <b>${escape(role)}</b> account is ready.</p>
      <p>${about}</p>
      <a href="${link}" style="display:inline-block;margin-top:16px;background:#ea580c;color:#ffffff;padding:14px 32px;border-radius:12px;text-decoration:none;font-weight:bold">Log in to EventFlow</a>
    `),
  };
}

export function codeEmail(code) {
  return {
    subject: "Your EventFlow password code",
    text: `Your code is ${code}. It expires in 10 minutes.`,
    html: layout(`
      <h1 style="margin:0 0 12px;font-family:Georgia,serif">Reset your password</h1>
      <p>Enter this code in EventFlow:</p>
      <div style="margin:24px auto;display:inline-block;background:#f0fdfa;border:2px dashed #0f766e;border-radius:12px;padding:16px 28px;font-size:36px;font-weight:bold;letter-spacing:10px">${code}</div>
      <p style="font-size:13px;color:#64748b">It expires in 10 minutes. If you didn't ask for this, ignore this email.</p>
    `),
  };
}
