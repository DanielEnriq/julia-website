export default function ContactSection() {
  return (
    <>
      <h2 id="contact-title">Contact</h2>
      <dl className="contact-details">
        <div className="contact-line">
          <dt>Story Tips</dt>
          <dd><a href="mailto:jkim@nyunews.com">jkim@nyunews.com</a></dd>
        </div>
        <div className="contact-line">
          <dt>General Inquiries</dt>
          <dd><a href="mailto:jjk9916@nyu.edu">jjk9916@nyu.edu</a></dd>
        </div>
        <div className="contact-line">
          <dt>LinkedIn</dt>
          <dd>
            <a
              href="https://www.linkedin.com/in/julia-kim-700311214"
              target="_blank"
              rel="noopener noreferrer"
            >
              Julia Kim
            </a>
          </dd>
        </div>
      </dl>
    </>
  );
}
