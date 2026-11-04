import { useEffect, useState } from 'react'
import './WallpaperProject.css'
import './VivixProject.css'

// First-place rates transcribed from selected Arena reports on PDF page 6.
const reports = [
  { name: 'Ray', people: 14, entries: 5, votes: 69, overall: [33.3, 92.8], dimensions: [[43.5, 89.9], [20.3, 98.6], [63.8, 63.8], [58, 97.1]], note: '相似性改善最明显，指令遵循持平，稳定性同步提升。' },
  { name: 'Taylor', people: 8, entries: 10, votes: 65, overall: [52.3, 76.9], dimensions: [[52.3, 84.6], [47.7, 75.4], [84.6, 86.2], [95.4, 78.5]], note: '神态与外貌更接近角色，但画面稳定性下降，仍需继续优化。' },
]
const dimensions = ['动态相似性', '静态相似性', '指令遵循', '画面稳定性']
const explanations = ['神态、动作是否像本人', '面部外貌是否保持一致', '动作是否符合提示词', '画面、肢体与背景是否稳定']
const format = value => Number(value.toFixed(1))

function Bars({ values }) {
  return <div className="vivix-bars">{values.map((value, index) => <div className="vivix-bar-row" key={index}>
    <span>{index ? 'Turbo + LoRA' : 'Turbo'}</span><div className="vivix-track"><div className={index ? 'lora-fill' : 'base-fill'} style={{ width: `${value}%` }} /></div><strong>{value}%</strong>
  </div>)}</div>
}

export default function VivixProject() {
  const [selected, setSelected] = useState(0)
  const [dimension, setDimension] = useState(0)
  const report = reports[selected]
  const delta = format(report.overall[1] - report.overall[0])
  useEffect(() => {
    window.scrollTo(0, 0)
    const previous = document.title
    document.title = 'Vivix · LoRA 实验结果 · JyunLe'
    return () => { document.title = previous; requestAnimationFrame(() => document.getElementById('experience')?.scrollIntoView()) }
  }, [])
  return <main className="wallpaper-project vivix-project">
    <nav className="project-nav"><a href="#experience">← 返回个人主页</a><span>JyunLe / Selected work</span></nav>
    <header className="project-heading"><p className="project-eyebrow">VIVIX 灵动科技 · 产品运营实习 · 2026.01 – 2026.04</p><h1>数字人 LoRA<br />用评测看见迭代效果</h1><div className="project-subtitle"><span>实验结果</span><p>从角色的“形似”，走向神态与动作的还原。</p></div></header>
    <section className="project-main">
      <div className="project-story">
        <article><span className="story-number">01 / 为什么做</span><h2>像一张脸，也要像一个人。</h2><p>基座模型能够生成接近的外貌，但难以还原特定人物的神态和标志性动作，探索以少量视频进行角色适配。</p></article>
        <article><span className="story-number">02 / 我的工作</span><h2>把模糊的“像”，变成可比较的结果。</h2><p>围绕素材采集、标注优化、测试题设计与结果评测推进验证，沉淀可复用的训练流程与数据标准。</p></article>
        <article><span className="story-number">03 / 关键取舍</span><h2>还原度与稳定性，一起看。</h2><p>固定首帧图与提示词，对比基座模型和 LoRA。保留持平与退步的维度，让后续优化有据可循。</p></article>
      </div>
      <div className="project-demo vivix-dashboard">
        <div className="vivix-dashboard-top"><span>ARENA / 角色评测</span><span>1000 steps</span></div>
        <div className="vivix-tabs" aria-label="选择评测角色">{reports.map((item, index) => <button key={item.name} aria-pressed={selected === index} onClick={() => setSelected(index)}>{item.name}</button>)}</div>
        <div className="vivix-sample"><span>{report.people} 位评测员</span><span>{report.entries} 道测试题</span><span>{report.votes} 次投票</span></div>
        <div className="vivix-overall"><div><span>整体第一率差值</span><strong className={delta < 0 ? 'vivix-negative' : ''}>{delta > 0 ? '+' : ''}{delta}<small> 个百分点</small></strong></div><span className="vivix-badge">{report.name}</span></div>
        <Bars values={report.overall} />
        <div className="vivix-dimension-tabs" aria-label="选择评测维度">{dimensions.map((name, index) => <button key={name} aria-pressed={dimension === index} onClick={() => setDimension(index)}>{name}</button>)}</div>
        <div className="vivix-detail"><div className="vivix-detail-heading"><h2>{dimensions[dimension]}</h2><span>{explanations[dimension]}</span></div><Bars values={report.dimensions[dimension]} /></div>
        <p className="vivix-insight" aria-live="polite">{report.note}</p>
        <p className="vivix-method">第一率 = 获评第一的次数 / 投票数，允许并列，两个模型比例之和可能超过 100%。数据来自 2025.12.22 Arena 报告；为该轮样本结果。</p>
      </div>
    </section>
    <section className="vivix-matrix" aria-label="跨角色维度对比"><div className="vivix-section-title"><h2>提升发生在哪里？</h2><p>LoRA 相对 Turbo 的第一率差值 · 单位：百分点</p></div><div className="vivix-table-scroll"><table><thead><tr><th scope="col">角色</th>{dimensions.map(name => <th key={name} scope="col">{name}</th>)}</tr></thead><tbody>{reports.map((item, index) => <tr key={item.name} className={selected === index ? 'vivix-active-row' : ''}><th scope="row"><button onClick={() => setSelected(index)} aria-label={`查看 ${item.name} 评测`}>{item.name}</button></th>{item.dimensions.map((pair, i) => { const value = format(pair[1] - pair[0]); return <td key={i}><span className={value > 0 ? 'vivix-positive' : value < 0 ? 'vivix-negative' : 'vivix-neutral'}>{value > 0 ? '+' : ''}{value.toFixed(1)}</span></td> })}</tr>)}</tbody></table></div><p className="vivix-matrix-note">所选两个角色为独立评测批次，样本量不同，不合并为总体胜率。</p></section>
    <section className="project-outcomes"><div><span>验证覆盖</span><strong>6 个角色</strong><p>完整流程验证 · 本页精选展示 2 份评测报告</p></div><div><span>单角色素材方案</span><strong>约 20 条视频</strong><p>覆盖说话、聆听反应与肢体表达</p></div><div><span>轻量适配</span><strong>约 0.6% 参数</strong><p>方案记录中的微调参数比例</p></div></section>
    <footer className="project-footer"><span>实验配置与评测结果，来自项目过程记录。</span><a href="#experience">返回我的经历 ↗</a></footer>
  </main>
}
