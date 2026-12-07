import { CONTACT } from "@/content/site";
import CopyLineButton from "./CopyLineButton";
import InquiryForm from "./InquiryForm";

export default function Contact() {
  return (
    <section className="band ct" id="contact">
      <h2 className="reveal">有想法？直接聊。</h2>
      <p className="lead reveal" style={{ marginInline: "auto" }}>還沒想清楚也沒關係，丟個大概，我幫你看能怎麼做、大概要多少。</p>
      <div className="chs">
        <div className="ch main reveal">
          <small>LINE（最快）</small>
          <strong>{CONTACT.line.id}</strong>
          <a className="go" href={CONTACT.line.url} target="_blank" rel="noopener">加好友詢問</a>
          <CopyLineButton />
        </div>
        <a className="ch reveal" href={CONTACT.instagram.url} target="_blank" rel="noopener">
          <small>Instagram</small>
          <strong>@{CONTACT.instagram.handle}</strong>
          <span className="go">看看我在忙什麼</span>
        </a>
        <a className="ch reveal" href={`mailto:${CONTACT.email}`}>
          <small>Email</small>
          <strong>{CONTACT.email}</strong>
          <span className="go">寄信給我</span>
        </a>
      </div>
      <div className="inq-wrap reveal">
        <h3>不知道怎麼開口？填這個就好</h3>
        <p>不用懂技術，選個大概、說說你的狀況，我會主動聯絡你。</p>
        <InquiryForm />
      </div>
    </section>
  );
}
