import { useEffect, useRef, useState } from 'react'
import './Hobbies.css'

const photo = (id, alt) => ({ src: `/images/hobbies/photo-${id}.jpg?v=2`, alt })
const albums = [
  { title: '足球', english: 'ON THE PITCH', description: '从校园到赛场，享受并肩作战的每一刻。', position: '65% 45%', photos: [photo(1, '身穿蓝色球衣站在足球场上'), photo(2, '和球队伙伴在操场上的合影')] },
  { title: '旅行 / 户外', english: 'OUT IN THE WORLD', description: '把脚步交给山野，把好奇留给沿途。', position: '50% 58%', photos: [photo(3, '雪地与日落中的旅行留影'), photo(4, '穿着蓝色雨衣在雨雾中徒步'), photo(5, '星空下的剪影')] },
  { title: '摄影 / 摄像', english: 'BEHIND THE LENS', description: '把日常拍成值得回看的记忆。', position: '50% 60%', photos: [photo(6, '在湖边手持相机拍摄'), photo(7, '夜色中与相机和三脚架的合影')] },
  { title: '健身 / 攀岩', english: 'ONE MORE TRY', description: '在一次次尝试中，感受身体的进步。', position: '65% 55%', photos: [photo(8, '在室内岩壁上攀爬')] },
  { title: '美食', english: 'A TASTE OF LIFE', description: '走到哪里，都想尝尝当地的味道。', position: '50% 65%', photos: [photo(9, '咖啡与巧克力甜点'), photo(10, '煎鱼与拌面'), photo(11, '热辣的围炉锅'), photo(12, '撒着芝麻与葱花的米粉'), photo(13, '海鲜汤面'), photo(14, '一桌家常菜'), photo(15, '芭蕉叶上的烤串和蔬菜'), photo(16, '青花盘中的特色菜肴'), photo(17, '九宫格火锅'), photo(18, '铺满辣椒的热辣菜肴')] },
]

export default function Hobbies() {
  const [active, setActive] = useState(null)
  const [index, setIndex] = useState(0)
  const dialog = useRef(null)
  const album = active === null ? null : albums[active]
  useEffect(() => {
    if (active === null) return
    const previous = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    dialog.current.showModal()
    return () => { document.body.style.overflow = previous }
  }, [active])
  const move = step => setIndex(current => (current + step + album.photos.length) % album.photos.length)
  return <section id="hobbies" className="section-padding container hobbies-section" aria-labelledby="hobbies-title">
    <header className="hobbies-heading"><div><span>LIFE OUTSIDE WORK</span><h2 id="hobbies-title">生活的其他切面</h2></div><p>热爱具体而微小，<br />藏在每一个认真生活的瞬间。</p></header>
    <div className="hobbies-grid">{albums.map((item, i) => <button className={`hobby-card hobby-card-${i}`} key={item.title} onClick={() => { setIndex(0); setActive(i) }} aria-label={`查看${item.title}相册，${item.photos.length}张照片`}>
      <img src={item.photos[0].src} alt={item.photos[0].alt} loading="lazy" style={{ objectPosition: item.position }} />
      <span className="hobby-number">0{i + 1} / {item.english}</span><span className="hobby-copy"><span className="hobby-title">{item.title}<span aria-hidden="true">↗</span></span><span className="hobby-description">{item.description}</span></span><span className="hobby-count">{item.photos.length} 张照片</span>
    </button>)}</div>
    {album && <dialog ref={dialog} className="hobby-dialog" aria-labelledby="album-title" onClose={() => setActive(null)} onClick={event => { if (event.target === event.currentTarget) dialog.current.close() }} onKeyDown={event => { if (event.key === 'ArrowRight') { event.preventDefault(); move(1) } if (event.key === 'ArrowLeft') { event.preventDefault(); move(-1) } }}>
      <div className="hobby-album"><header><div><span>{album.english}</span><h2 id="album-title">{album.title}</h2></div><button aria-label="关闭相册" onClick={() => dialog.current.close()}>关闭 ×</button></header>
        <figure><img key={album.photos[index].src} src={album.photos[index].src} alt={album.photos[index].alt} /><figcaption aria-live="polite">{album.photos[index].alt}<span>{index + 1} / {album.photos.length}</span></figcaption></figure>
        {album.photos.length > 1 && <div className="hobby-album-controls"><button onClick={() => move(-1)} aria-label="上一张照片">← 上一张</button><span>左右方向键也可切换</span><button onClick={() => move(1)} aria-label="下一张照片">下一张 →</button></div>}
      </div>
    </dialog>}
  </section>
}
