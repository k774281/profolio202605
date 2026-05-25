export default function About() {
  return (
    <section id="about" className="mt-section-gap px-margin-desktop pb-section-gap">
      <div className="grid grid-cols-1 md:grid-cols-12 gap-gutter">
        <div className="md:col-span-5">
          <h2 className="font-display-lg text-headline-lg uppercase tracking-widest text-primary-container mb-stack-md">
            I CAN
          </h2>
            <p className="font-body-lg text-body-lg text-secondary mb-8">我是 Raina，製作 Workflow 開發與 MCP架構實作。擅長SEO 策略與內容行銷拆解為 AI 可執行的自動化，成功利用 n8n 與OpenAI/Gemini整合，實現『趨勢抓取至自動發布』流程，節省 80% 營運人力。具備英文讀寫能力，能與跨部門與專家協作。我致力於透過技術性 SEO 與數據剖析（GA4/GSC），將 AI 方案轉化為實質商業價值，曾達成 25.53% CTR 與 14.6% 轉換率 的卓越成效。</p>          
          <h2 className="font-display-lg text-headline-lg uppercase tracking-widest text-primary-container mb-stack-md">
            LET&apos;S TALK
          </h2>
          <p className="font-body-lg text-body-lg text-secondary mb-8">
            無論是新的專案合作或是單純的交流，我們都隨時歡迎您的訊息。讓我們一起打造具備設計美學與商業價值的品牌體驗。
          </p>
          {/* <div className="mt-stack-lg space-y-4">
            <div className="flex items-center gap-4 cursor-pointer">
              <span className="text-primary">✉</span>
              <span className="font-label-caps text-label-caps text-on-surface relative reveal-underline">
                k774281@gmail.com
              </span>
            </div>
            <div className="flex items-center gap-4 cursor-pointer">
              <svg className="w-6 h-6 text-primary fill-current" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path d="M24 10.304c0-5.369-5.383-9.738-12-9.738-6.616 0-12 4.369-12 9.738 0 4.814 4.269 8.846 10.036 9.608.391.084.922.258 1.057.592.121.303.079.778.039 1.085l-.171 1.027c-.053.303-.242 1.186 1.039.647 1.281-.54 6.911-4.069 9.432-6.966 1.741-1.928 2.548-3.921 2.548-6.093zm-17.653 3.633h-1.636c-.237 0-.429-.193-.429-.431V9.083c0-.238.192-.431.429-.431h1.636c.237 0 .429.193.429.431v4.423c0 .238-.192.431-.429.431zm3.805 0h-1.636c-.237 0-.429-.193-.429-.431V9.083c0-.238.192-.431.429-.431h.334c.237 0 .429.193.429.431v3.561h.873c.237 0 .428.194.428.431v.423c0 .239-.192.432-.428.432zm1.693-.431c0 .238.192.431.429.431h.334c.237 0 .429-.193.429-.431V9.083c0-.238-.192-.431-.429-.431h-.334c-.237 0-.429.193-.429.431v4.423zm5.409 0c0 .148-.074.283-.198.362-.07.045-.152.069-.234.069-.071 0-.142-.017-.206-.051l-1.621-1.121-.365.342v.399c0 .238-.192.431-.429.431h-.334c-.237 0-.429-.193-.429-.431V9.083c0-.238.192-.431.429-.431h.334c.237 0 .429.193.429.431v1.644l1.666-1.564a.434.434 0 01.303-.127h.391c.148 0 .285.076.365.199.078.125.078.281.002.404l-1.422 1.458 1.634 1.13c.129.088.206.236.206.393zm4.127-2.148c0 .238-.192.431-.429.431h-1.14v.852h1.14c.237 0 .429.193.429.431v.423c0 .238-.192.431-.429.431h-1.636c-.237 0-.429-.193-.429-.431V9.083c0-.238.192-.431.429-.431h1.636c.237 0 .429.193.429.431v.423c0 .238-.192.431-.429.431h-1.14v.784h1.14c.237 0 .429.193.429.431v.423z" />
              </svg>
              <span className="font-label-caps text-label-caps text-on-surface relative reveal-underline">
                Line
              </span>
            </div>
          </div> */}
        </div>

        <div className="md:col-start-7 md:col-span-6 mt-12 md:mt-0">
          {/* <form className="space-y-stack-lg">
            {[
              { label: '姓名', type: 'text', placeholder: 'YOUR NAME' },
              { label: '電子郵件', type: 'email', placeholder: 'EMAIL ADDRESS' },
            ].map(({ label, type, placeholder }) => (
              <div key={label} className="relative">
                <label className="font-label-caps text-label-caps text-secondary block mb-2 uppercase">{label}</label>
                <input
                  type={type}
                  placeholder={placeholder}
                  className="w-full bg-transparent border-0 border-b border-on-surface/20 focus:border-primary-container focus:ring-0 px-0 py-3 transition-colors duration-300 font-body-md text-body-md placeholder:text-on-surface/10 uppercase outline-none"
                />
              </div>
            ))}
            <div className="relative">
              <label className="font-label-caps text-label-caps text-secondary block mb-2 uppercase">訊息內容</label>
              <textarea
                placeholder="TELL US ABOUT YOUR PROJECT"
                rows={4}
                className="w-full bg-transparent border-0 border-b border-on-surface/20 focus:border-primary-container focus:ring-0 px-0 py-3 transition-colors duration-300 font-body-md text-body-md placeholder:text-on-surface/10 uppercase resize-none outline-none"
              />
            </div>
            <button
              type="submit"
              className="bg-on-surface text-surface px-margin-tablet py-4 font-label-caps text-label-caps uppercase tracking-widest hover:bg-primary-container transition-colors duration-300 w-full md:w-auto"
            >
              SEND MESSAGE
            </button>
          </form> */}
          <h2 className="font-display-lg text-headline-lg uppercase tracking-widest text-primary-container mb-stack-md">
            Work experience
          </h2>
          <p className="font-body-lg text-body-lg text-secondary mb-8">
            wordpress engineer <br />
            at 洛芙瀾科技股份有限公司, 2026-2026.
          </p>
          <p className="font-body-lg text-body-lg text-secondary mb-8">
            網頁與視覺設計師 <br />
            at 冠諭科技股份有限公司, 2025-2025.
          </p>
          <p className="font-body-lg text-body-lg text-secondary mb-8">
            網頁與視覺設計師 <br />
            at 耀網科技有限公司, 2021-2022.
          </p>
          <p className="font-body-lg text-body-lg text-secondary mb-8">
            設計助理 <br />
            at 捨得企業, 2016-2017.
          </p>
        </div>
      </div>
    </section>
  )
}
