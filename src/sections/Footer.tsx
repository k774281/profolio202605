export default function Footer() {
  return (
    <footer className="w-full bg-surface border-t border-on-surface/5 flex flex-col md:flex-row justify-between items-center px-margin-desktop py-stack-lg">
      <div className="font-label-caps text-label-caps tracking-widest text-on-surface mb-6 md:mb-0">
        RAINA PORTFOLIO
      </div>
      {/* <div className="font-body-md text-body-md text-secondary text-center md:text-left mb-6 md:mb-0">
        © 2026 RAINA PORTFOLIO. 版權所有。
      </div> */}
      <div className="flex gap-gutter items-center">
        {/* {['Instagram', 'Cake', 'Behance'].map((link) => (
          <a key={link} href="#" className="font-body-md text-body-md text-secondary hover:text-primary transition-colors">
            {link}
          </a>
        ))} */}
        © 2026 RAINA PORTFOLIO. 版權所有。
      </div>
    </footer>
  )
}
