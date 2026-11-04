import { useEffect, useState } from 'react'
import './WallpaperProject.css'
import './ChinaMobileProject.css'

const videos = [
  { title: '外骨骼模型仿真', file: 'model-preview.mp4', poster: 'model-preview.jpg', caption: '机械结构的运动仿真演示 · 前 8 秒节选' },
  { title: '步态轨迹可视化', file: 'demo-2.mp4', poster: 'poster-2.jpg', caption: '左右腿末端轨迹随时间变化' },
]

export default function ChinaMobileProject() {
  const [selected, setSelected] = useState(0)
  const [error, setError] = useState(false)
  const video = videos[selected]
  useEffect(() => {
    window.scrollTo(0, 0)
    const previous = document.title
    document.title = '中国移动 · 下肢外骨骼项目 · JyunLe'
    return () => {
      document.title = previous
      requestAnimationFrame(() => document.getElementById('experience')?.scrollIntoView())
    }
  }, [])

  return <main className="wallpaper-project mobile-project">
    <nav className="project-nav"><a href="#experience">← 返回个人主页</a><span>JyunLe / Selected work</span></nav>
    <header className="project-heading">
      <p className="project-eyebrow">中国移动杭州研究院 · 研发实习 · 2024.06 – 2024.09</p>
      <h1>下肢外骨骼<br />步态运动仿真</h1>
      <div className="project-subtitle"><span>工程实践</span><p>从传感器数据，到可视化运动。</p></div>
    </header>
    <section className="project-main" aria-label="项目介绍与成果视频">
      <div className="project-story">
        <article><span className="story-number">01 / 项目任务</span><h2>让传感器数据变成运动。</h2><p>解析 IMU 数据，建立下肢运动学模型，通过仿真呈现关节运动与步态轨迹。</p></article>
        <article><span className="story-number">02 / 我的贡献</span><h2>数据解析与运动学建模。</h2><p>负责 IMU 蓝牙数据解析与运动学建模，参与将传感器角度转换为模型可用的关节角度。</p></article>
        <article><span className="story-number">03 / 团队成果</span><h2>把模型与轨迹直观呈现。</h2><p>团队共同完成数据图形化、模型仿真与步态轨迹展示。右侧视频为项目共同产出。</p></article>
      </div>
      <div className="project-demo engineering-demo">
        <div className="engineering-switcher" aria-label="成果视频选择">{videos.map((item, index) => <button key={item.file} aria-pressed={selected === index} onClick={() => { setSelected(index); setError(false) }}>{item.title}</button>)}</div>
        <div className="engineering-window"><div className="engineering-window-bar"><span>● ● ●</span><span>{video.title}</span></div>
          <video key={video.file} controls playsInline preload="metadata" poster={`/demos/china-mobile/${video.poster}`} onError={() => setError(true)} aria-label={video.title} src={`/demos/china-mobile/${video.file}`}>当前浏览器不支持视频播放。</video>
        </div>
        <p className="demo-note">{video.caption}<span>实习项目成果录像 · 团队共同产出</span></p>
        {error && <p role="alert" className="demo-note">视频加载失败，请尝试下方原视频链接。</p>}
        <a className="engineering-source" href={`/demos/china-mobile/${video.file}`} target="_blank" rel="noreferrer">单独打开视频 ↗</a>
      </div>
    </section>
    <section className="project-outcomes" aria-label="工程成果">
      <div><span>数据解析</span><strong>3 类运动数据</strong><p>角度、角速度、线性加速度</p></div>
      <div><span>建模方案</span><strong>6 自由度</strong><p>单侧下肢运动学模型</p></div>
      <div><span>成果呈现</span><strong>模型 + 轨迹</strong><p>工程仿真验证 · 非量产效果</p></div>
    </section>
    <footer className="project-footer"><span>个人贡献与团队成果，共同构成这段实践。</span><a href="#experience">返回我的经历 ↗</a></footer>
  </main>
}
