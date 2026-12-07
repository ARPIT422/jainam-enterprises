"use client";
import { useEffect, useRef, useState } from "react";

const KEY = "jainam-comment-author";

/* Static UI only (no backend yet). Name/email/website are remembered in this browser if the box is ticked. */
export default function CommentForm() {
  const form = useRef(null);
  const [done, setDone] = useState(false);

  useEffect(() => {
    try {
      const s = JSON.parse(localStorage.getItem(KEY));
      if (s && form.current) {
        form.current.author.value = s.author || "";
        form.current.email.value = s.email || "";
        form.current.url.value = s.url || "";
        form.current.save.checked = true;
      }
    } catch {}
  }, []);

  const submit = (e) => {
    e.preventDefault();
    const f = form.current;
    try {
      if (f.save.checked) localStorage.setItem(KEY, JSON.stringify({ author: f.author.value, email: f.email.value, url: f.url.value }));
      else localStorage.removeItem(KEY);
    } catch {}
    f.comment.value = "";
    setDone(true);
  };

  return (
    <section className="reply" aria-labelledby="reply-h">
      <h2 id="reply-h">Leave a Reply</h2>
      <p>Your email address will not be published. Required fields are marked <span aria-hidden="true">*</span></p>
      <form ref={form} onSubmit={submit} onChange={() => setDone(false)}>
        <label className="sr" htmlFor="c-comment">Comment</label>
        <textarea id="c-comment" name="comment" rows={5} placeholder="Enter your comment here..." required />
        <div className="reply-row">
          <div><label className="sr" htmlFor="c-name">Name</label><input id="c-name" name="author" placeholder="Name *" required autoComplete="name" /></div>
          <div><label className="sr" htmlFor="c-email">Email</label><input id="c-email" name="email" type="email" placeholder="Email *" required autoComplete="email" /></div>
          <div><label className="sr" htmlFor="c-url">Website</label><input id="c-url" name="url" type="url" placeholder="Website" autoComplete="url" /></div>
        </div>
        <label className="save"><input type="checkbox" name="save" /> Save my name, email, and website in this browser for the next time I comment.</label>
        <button type="submit" className="btn">Post Comment</button>
        {done && <p className="sent" role="status">Thank you! Comments will go live once the site is connected to its server.</p>}
      </form>
    </section>
  );
}
