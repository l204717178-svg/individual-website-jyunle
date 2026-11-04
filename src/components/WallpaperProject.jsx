import { useEffect } from 'react'
import './WallpaperProject.css'
import DictionaryProject from './DictionaryProject'

export default function WallpaperProject({ dictionary = false }) {
  useEffect(() => {
    window.scrollTo(0, 0)
    const previous = document.title
    document.title = 'vivo 项目实践 · JyunLe'
    return () => {
      document.title = previous
      requestAnimationFrame(() => document.getElementById('experience')?.scrollIntoView())
    }
  }, [])

  return (
    <main className="wallpaper-project">
      <nav className="project-nav"><a href="#experience">← 返回个人主页</a><span>JyunLe / Selected work</span></nav>
      <header className="project-heading">
        <p className="project-eyebrow">OS 搜索产品实习</p>
        <h1><span className="vivo-brand">vivo</span> 项目实践</h1>
        <nav className="project-switcher" aria-label="vivo 项目选择">
          <a href="#/projects/wallpaper" aria-current={!dictionary ? 'page' : undefined}>壁纸搜索</a>
          <a href="#/projects/dictionary" aria-current={dictionary ? 'page' : undefined}>词典优化</a>
          <button disabled>应用搜索与应用商店 <small>待补充</small></button>
        </nav>
      </header>
      {dictionary ? <DictionaryProject /> : <>
      <section className="project-main" aria-label="壁纸项目介绍与演示">
        <div className="project-story">
          <article><span className="story-number">01 / 发现</span><h2>有需求，却少了一个入口。</h2><p>原 i 主题垂类下线后，用户的壁纸搜索需求缺少承接。用独立壁纸 Tab，让搜索重新连接内容。</p></article>
          <article><span className="story-number">02 / 我的动作</span><h2>把搜索、浏览和设置连起来。</h2><p>设计核心搜索链路，推进跨团队协作与体验验收，从双列结果走向沉浸式浏览。</p></article>
          <article><span className="story-number">03 / 取舍</span><h2>复用能力，分步落地。</h2><p>复用搜索中台与双列组件，先完成核心链路，再打通阅图入口，降低跨版本联调成本。</p></article>
        </div>
        <div className="project-demo">
          <div className="demo-caption"><span className="demo-dot" />可交互原型<span>试着搜索「大海」</span></div>
          <iframe src="/demos/wallpaper/index.html" title="壁纸搜索交互演示" />
          <p className="demo-note">搜索 → 浏览 → 设为壁纸 <span>本地示例，非线上服务</span></p>
        </div>
      </section>
      <section className="project-outcomes" aria-label="项目成果">
        <div><span>交付成果</span><strong>核心链路上线</strong><p>壁纸 Tab 首页与结果页</p></div>
        <div><span>场景连接</span><strong>阅图入口打通</strong><p>连接搜索与内容消费</p></div>
        <div><span>预期收益</span><strong className="outcome-number">+5<small>%</small></strong><p>全搜整体搜次 · 预估，非实测</p></div>
      </section>
      </>}
      <footer className="project-footer"><span>从需求洞察，到可体验的产品。</span><a href="#experience">返回我的经历 ↗</a></footer>
    </main>
  )
}
