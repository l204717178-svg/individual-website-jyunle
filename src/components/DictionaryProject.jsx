import { useState } from 'react'
import { Volume2 } from 'lucide-react'
import './DictionaryProject.css'

const words = {
  english: { phonetic: '[ˈɪŋɡlɪʃ]', meaning: 'adj. 英文的；英国的；英国人的\nn. 英语；英文；英国人；英格兰人' },
  apple: { phonetic: '/ˈæpəl/', meaning: 'n. 苹果' },
  explore: { phonetic: '/ɪkˈsplɔːr/', meaning: 'v. 探索；探究' },
  beautiful: { phonetic: '/ˈbjuːtɪfəl/', meaning: 'adj. 美丽的；美好的' },
}

export default function DictionaryProject() {
  const [before, setBefore] = useState(false)
  const [input, setInput] = useState('english')
  const [query, setQuery] = useState('english')
  const [more, setMore] = useState(false)
  const [notice, setNotice] = useState('')
  const [detail, setDetail] = useState(false)
  const word = Object.hasOwn(words, query) ? words[query] : null
  const visible = word && (!before || more)
  function search(value) { setInput(value); setQuery(value); setNotice(''); setDetail(false) }
  function switchVersion(value) { setBefore(value); setMore(false); setNotice(''); setDetail(false) }

  return <>
    <section className="project-main" aria-label="词典优化介绍与演示">
      <div className="project-story">
        <article><span className="story-number">01 / 发现</span><h2>查一个词，不该绕远路。</h2><p>词典藏在「更多」里，英文词源缺少维护，发音入口失效，简单查词也有体验断点。</p></article>
        <article><span className="story-number">02 / 我的动作</span><h2>先清理失效入口，再重建查词体验。</h2><p>梳理词源与召回规则，移除失效发音及例句二级页，设计综合页首屏直出释义的方案。</p></article>
        <article><span className="story-number">03 / 取舍</span><h2>明确的查词意图，给直接的答案。</h2><p>标准单词精准匹配后展示词典，与 AI 搜索互斥。保留音标、词性和释义，减少干扰。</p></article>
      </div>
      <div className="project-demo">
        <div className="dictionary-version" aria-label="方案对比">
          <button onClick={() => switchVersion(true)} aria-pressed={before}>优化前</button>
          <button onClick={() => switchVersion(false)} aria-pressed={!before}>优化后</button>
        </div>
        <div className="dictionary-phone">
          <div className="dictionary-speaker" aria-hidden="true" /><div className="dictionary-camera" aria-hidden="true" />
          <div className="dictionary-screen">
          <div className="dictionary-status"><span>09:40</span><span className="dictionary-system-icons"><span>◔</span><i /></span></div>
          <form className="dictionary-search" onSubmit={e => { e.preventDefault(); search(input.trim()) }}><input aria-label="搜索英文单词" value={input} onChange={e => setInput(e.target.value)} /><button type="submit">搜索</button></form>
          <div className="dictionary-tabs"><button className={!more ? 'selected' : ''} onClick={() => setMore(false)}>综合</button><span>应用</span><span>网页</span><button className={more ? 'selected' : ''} onClick={() => setMore(true)}>更多</button></div>
          <div className="dictionary-results" aria-live="polite">
            {visible ? <article className="dictionary-card"><div className="dictionary-card-label">词典</div><h3>{query}</h3><div className="dictionary-phonetic">{['英', '美'].map(region => <span key={region}>{region} {word.phonetic}{before && <button aria-label={`体验旧版${region}式失效发音入口`} onClick={() => setNotice('旧版问题示意：音频链接失效，无法播放。')}><Volume2 size={13} /></button>}</span>)}</div><p>{word.meaning}</p></article> : <article className="dictionary-card"><div className="dictionary-card-label">搜索结果示意</div><h3 className="dictionary-fallback">{query || '请输入关键词'}</h3><p>{before && word ? '词典不在综合页，试着点击「更多」。' : '未命中示例词表，不展示词典卡片。'}</p></article>}
            {!before && word && <p className="dictionary-rule">词典已命中 · 不重复展示 AI 搜索</p>}
            {before && visible && <button className="dictionary-detail-button" onClick={() => setDetail(!detail)}>{detail ? '收起例句详情' : '查看例句详情 →'}</button>}
            {before && visible && detail && <p className="dictionary-rule">旧版二级详情示意：还需进入详情查看例句。优化方案取消此层级，保留核心词义。</p>}
            {!word && <p className="dictionary-rule">示例仅收录 english、apple、explore、beautiful；非词表查询不模拟真实搜索结果。</p>}
            {notice && <p className="dictionary-notice">{notice}</p>}
          </div>
          <div className="dictionary-examples"><span>试试不同搜索意图</span><div>{['english', 'apple', 'beautiful', 'apple watch'].map(value => <button key={value} onClick={() => search(value)}>{value}</button>)}</div></div>
          </div>
          <div className="dictionary-homebar" />
        </div>
        <p className="demo-note">切换前后版本，体验入口与召回变化<span>依据需求重绘 · 示例数据，非实机界面</span></p>
      </div>
    </section>
    <section className="project-outcomes" aria-label="词典方案目标">
      <div><span>内容建设目标</span><strong className="outcome-number">80<small>%+</small></strong><p>四六级词汇覆盖 · 需求目标，非实测</p></div>
      <div><span>路径优化方案</span><strong>综合页首屏</strong><p>从「更多」到直接展示释义</p></div>
      <div><span>体验治理方案</span><strong>移除失效发音</strong><p>保留音标与释义 · 上线效果待补充</p></div>
    </section>
  </>
}
