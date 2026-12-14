import React, { useEffect, useRef, useState } from 'react';
import { createRoot } from 'react-dom/client';
import {
  ArrowUpRight,
  ArrowRight,
  Search,
  SlidersHorizontal,
  Heart,
  X,
  Check,
  Plus,
  Minus,
  Clock3,
  Wine,
  ChevronRight,
  Sparkles,
  Menu,
  Album,
  Dices,
  LockKeyhole,
  BookOpen,
  GlassWater,
} from 'lucide-react';
import { cocktails, allCocktails, missingIngredients, recommendIngredient, type Cocktail } from './data';
import './style.css';
import { editorsChoiceIds } from './editors-choice';
import { collectionFilters, spiritGroup, type CollectionFilter } from './catalog-filters';
import { IngredientPicker } from './IngredientPicker';
import { SipsMark } from './SipsMark';
import { MissingIngredients } from './MissingIngredients';
import { RecipeFlipCard } from './RecipeFlipCard';
import { MixStudio } from './MixStudio';
import { LanguageProvider, useI18n, recipeEnglish } from './i18n';

import { DrinkArt } from './DrinkArt';
import { cardNumber } from './pixel-art';
import { Collectible } from './Collectible';
import { TasteQuiz } from './TasteQuiz';
import './collection.css';

function useSaved<T>(key: string, initial: T) {
  const [value, setValue] = useState<T>(() => {
    try {
      const v = JSON.parse(localStorage.getItem(key) || 'null');
      return Array.isArray(v) && v.every((x) => typeof x === 'string') ? (v as T) : initial;
    } catch {
      return initial;
    }
  });
  useEffect(() => {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch {
      /* Private mode and full storage remain usable. */
    }
  }, [key, value]);
  return [value, setValue] as const;
}
function App() {
  const { language, setLanguage, t } = useI18n();
  const en = language === 'en';
  const [tab, setTab] = useState('discover');
  const [query, setQuery] = useState('');
  const [base, setBase] = useState<CollectionFilter>('全部');
  const [flavor, setFlavor] = useState('全部');
  const [showFilters, setShowFilters] = useState(false);
  const [mobileMenu, setMobileMenu] = useState(false);
  const [favorites, setFavorites] = useSaved<string[]>('sips-favorites', []);
  const [cabinet, setCabinet] = useSaved<string[]>('sips-cabinet', []);
  const [selected, setSelected] = useState<Cocktail | null>(null);
  const [servings, setServings] = useState(1);
  const [step, setStep] = useState(-1);
  const [storyFlipped, setStoryFlipped] = useState(false);
  const [onlyReady, setOnlyReady] = useState(false);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [quiz, setQuiz] = useState(false);
  const [unlocked, setUnlocked] = useSaved<string[]>('sips-unlocked', []);
  const [albumFilter, setAlbumFilter] = useState('全部酒卡');
  const album = tab === 'album';
  const collected = cocktails.filter((c) => unlocked.includes(c.id));
  const count = collected.length;
  const toggle = (v: string, list: string[], set: React.Dispatch<React.SetStateAction<string[]>>) =>
    set(list.includes(v) ? list.filter((x) => x !== v) : [...list, v]);
  const navigate = (next: string) => {
    setAlbumFilter('全部酒卡');
    setTab(next);
    setMobileMenu(false);
    setQuery('');
    setBase('全部');
    setFlavor('全部');
    setOnlyReady(false);
    document.getElementById('collection')?.scrollIntoView({ behavior: 'instant', block: 'start' });
  };
  const open = (c: Cocktail) => {
    setSelected(c);
    setServings(1);
    setStep(-1);
    setStoryFlipped(false);
    dialogRef.current?.showModal();
    dialogRef.current?.scrollTo(0, 0);
  };
  const catalog = tab === 'favorites' ? allCocktails : cocktails;
  const inAlbumFilter = (c: Cocktail) => {
    if (!album || albumFilter === '全部酒卡') return true;
    if (albumFilter === '只看收藏') return favorites.includes(c.id);
    return unlocked.includes(c.id) === (albumFilter === '已解锁');
  };
  const visible = catalog.filter(
    (c) =>
      inAlbumFilter(c) &&
      (tab !== 'favorites' || favorites.includes(c.id)) &&
      (base === '全部' || (base === '编辑之选' ? editorsChoiceIds.has(c.id) : spiritGroup(c) === base)) &&
      (flavor === '全部' || c.flavor === flavor) &&
      (!onlyReady || missingIngredients(c, cabinet).length === 0) &&
      `${c.name} ${c.zh} ${c.base} ${t(c.base)} ${t(c.flavor)} ${c.ingredients.map((i) => `${i.name} ${t(i.name)}`).join(' ')}`
        .toLowerCase()
        .includes(query.toLowerCase()),
  );
  const recommendation = tab === 'cabinet' ? recommendIngredient(cabinet) : undefined;
  const ready = cocktails.filter((c) => missingIngredients(c, cabinet).length === 0).length;
  return (
    <>
      <header className="site-header">
        <a className="brand" href="#" aria-label={t('SIPS 首页')}>
          sips
          <span aria-hidden="true">
            <SipsMark />
          </span>
          <small>{t('微醺手册')}</small>
        </a>
        <nav className={mobileMenu ? 'nav open' : 'nav'} aria-label={t('主导航')}>
          <button className={tab === 'discover' ? 'current' : ''} onClick={() => navigate('discover')}>
            <BookOpen size={16} />
            {t('探索配方')}
          </button>
          <button className={tab === 'cabinet' ? 'current' : ''} onClick={() => navigate('cabinet')}>
            <GlassWater size={16} />
            {t('我的酒柜')}
            <span className="nav-count">{cabinet.length}</span>
          </button>
          <button className={tab === 'favorites' ? 'current' : ''} onClick={() => navigate('favorites')}>
            <Heart size={16} />
            {t('收藏夹')}
            {favorites.length > 0 && <span className="nav-count">{favorites.length}</span>}
          </button>
        </nav>
        <button
          className="language-switch"
          type="button"
          aria-label={en ? 'Switch to Chinese' : '切换为英文'}
          onClick={() => setLanguage(en ? 'zh' : 'en')}
        >
          {en ? '中文' : 'EN'}
        </button>
        <button className="header-cta" onClick={() => navigate('album')}>
          <Album size={17} /> {t('收藏图鉴')}{' '}
          <span>
            {count}/{cocktails.length}
          </span>
        </button>
        <button
          className="mobile-menu icon-button"
          aria-label={t('切换导航')}
          aria-expanded={mobileMenu}
          onClick={() => setMobileMenu(!mobileMenu)}
        >
          <Menu />
        </button>
      </header>
      <main>
        <section className="hero">
          <div className="hero-copy">
            <div className="eyebrow">
              <span /> THE COCKTAIL HANDBOOK
            </div>
            <h1>
              {en ? 'What’s your' : '今晚，'}
              <br />
              <em>{en ? 'sip tonight?' : '喝点什么？'}</em>
              <i className="pixel-spark" aria-hidden="true" />
            </h1>
            <p>
              {en
                ? 'Explore 102 classic cocktails, one pixel at a time.'
                : '探索 102 款经典鸡尾酒，收集你的微醺图鉴。'}
            </p>
            <div className="hero-actions">
              <button className="primary-button" onClick={() => setQuiz(true)}>
                <Dices size={20} />
                {t('今晚口味小测试')}
                <ArrowUpRight size={16} />
              </button>
              <button
                className="bar-action"
                aria-label={t('看看我的酒柜能调什么')}
                onClick={() => navigate('cabinet')}
              >
                <GlassWater size={18} />
                {t('我的酒柜')}
              </button>
            </div>
            <button className="album-link" onClick={() => navigate('album')}>
              <span aria-hidden="true">
                {(count
                  ? collected.slice(0, 3)
                  : cocktails.filter((c) => ['negroni', 'mojito', 'clover-club'].includes(c.id))
                ).map((c) => (
                  <DrinkArt key={c.id} drink={c} />
                ))}
              </span>
              {t('已解锁')}{' '}
              <b>
                {count} / {cocktails.length}
              </b>
              <i />
              {t('查看图鉴')}
              <ChevronRight size={14} />
            </button>
          </div>
          <MixStudio cabinet={cabinet} onOpen={open} onManageBar={() => navigate('cabinet')} />
        </section>
        <section className="collection" id="collection">
          <div className="section-top">
            <div>
              <h2>
                {t(
                  album
                    ? '我的酒卡图鉴'
                    : tab === 'cabinet'
                      ? '你的酒柜，无限可能'
                      : tab === 'favorites'
                        ? '留给下一次的灵感'
                        : '探索酒单',
                )}
                <span aria-hidden="true">
                  <SipsMark />
                </span>
              </h2>
              <p>
                {t(
                  album
                    ? '在配方中解锁酒卡，点亮你的像素图鉴。'
                    : tab === 'cabinet'
                      ? '勾选手头的材料，看看今晚能调什么。'
                      : tab === 'favorites'
                        ? '喜欢的味道，值得再调一杯。'
                        : '从一杯经典开始，找到属于你的味道。',
                )}
              </p>
            </div>
            <span className="collection-count">
              {album
                ? en
                  ? `${visible.length} cards`
                  : `${visible.length} 张酒卡`
                : tab === 'cabinet'
                  ? en
                    ? `${ready} ready to mix`
                    : `${ready} 款现在能调`
                  : en
                    ? `${visible.length} curated recipes`
                    : `${visible.length} 款精选配方`}{' '}
              <ArrowUpRight size={17} />
            </span>
          </div>
          {tab === 'cabinet' && (
            <div className="cabinet-panel">
              <IngredientPicker
                selected={cabinet}
                onToggle={(name) => toggle(name, cabinet, setCabinet)}
                onClear={() => setCabinet([])}
              />
              <div className="cabinet-bottom">
                <label>
                  <input
                    type="checkbox"
                    checked={onlyReady}
                    onChange={(e) => setOnlyReady(e.target.checked)}
                  />{' '}
                  {t('只看现在能调的配方')}
                </label>
                {recommendation && (
                  <p>
                    <Sparkles size={15} />{' '}
                    {en
                      ? `Add ${t(recommendation.name)} to unlock ${recommendation.count} more ${recommendation.count === 1 ? 'recipe' : 'recipes'}`
                      : `添一份「${recommendation.name}」，还能解锁 ${recommendation.count} 款配方`}
                  </p>
                )}
              </div>
            </div>
          )}
          {album && (
            <div className="album-tools">
              <strong>
                {t('已解锁')} {count} / {cocktails.length}
              </strong>
              <div className="album-meter">
                <i style={{ width: (count / cocktails.length) * 100 + '%' }} />
              </div>
              {['全部酒卡', '已解锁', '未解锁', '只看收藏'].map((f) => (
                <button key={f} aria-pressed={albumFilter === f} onClick={() => setAlbumFilter(f)}>
                  {t(f)}
                </button>
              ))}
            </div>
          )}
          <div className="toolbar">
            <div className="base-tabs" role="group" aria-label={t('配方分类')}>
              {collectionFilters.map((b) => (
                <button
                  key={b}
                  aria-pressed={base === b}
                  className={`${base === b ? 'active' : ''} ${b === '编辑之选' ? 'editors-filter' : ''}`}
                  onClick={() => setBase(b)}
                >
                  {b === '编辑之选' && <Sparkles size={13} aria-hidden="true" />}
                  {t(b === '全部' ? '全部配方' : b)}
                </button>
              ))}
            </div>
            <div className="search-tools">
              <label className="search">
                <Search size={17} />
                <input
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder={t('寻找一杯酒…')}
                  aria-label={t('搜索配方或材料')}
                />
              </label>
              <button
                className={`filter-button ${showFilters ? 'active' : ''}`}
                onClick={() => setShowFilters(!showFilters)}
                aria-expanded={showFilters}
              >
                <SlidersHorizontal size={16} /> {t('筛选')}
              </button>
            </div>
          </div>
          {showFilters && (
            <div className="extra-filters">
              <span>{t('风味偏好')}</span>
              {['全部', ...new Set(cocktails.map((c) => c.flavor))].map((f) => (
                <button
                  key={f}
                  className={flavor === f ? 'selected' : ''}
                  aria-pressed={flavor === f}
                  onClick={() => setFlavor(f)}
                >
                  {t(f)}
                </button>
              ))}
            </div>
          )}
          <div className={album ? 'cocktail-grid album-grid' : 'cocktail-grid'}>
            {visible.map((c) => (
              <article
                className={album && !unlocked.includes(c.id) ? 'cocktail-card locked' : 'cocktail-card'}
                key={c.id}
              >
                <div className={`card-art art-${c.id}`}>
                  <button
                    className="art-open"
                    onClick={() => open(c)}
                    aria-label={en ? `View ${c.name} recipe` : `查看${c.zh}配方`}
                  >
                    <DrinkArt drink={c} />
                  </button>
                  <span className="card-number">NO. {cardNumber(c)}</span>
                  <button
                    className={`favorite-button ${favorites.includes(c.id) ? 'saved' : ''}`}
                    aria-label={
                      en
                        ? `${t(favorites.includes(c.id) ? '取消收藏' : '收藏')}${c.name}`
                        : `${favorites.includes(c.id) ? '取消收藏' : '收藏'}${c.zh}`
                    }
                    aria-pressed={favorites.includes(c.id)}
                    onClick={() => toggle(c.id, favorites, setFavorites)}
                  >
                    <Heart size={18} fill={favorites.includes(c.id) ? 'currentColor' : 'none'} />
                  </button>
                  <span className="art-caption">
                    {' '}
                    {tab !== 'cabinet' && unlocked.includes(c.id) ? (
                      <>
                        <Check size={13} />
                        {t('已解锁')}
                      </>
                    ) : album ? (
                      <>
                        <LockKeyhole size={13} />
                        {t('未解锁')}
                      </>
                    ) : null}
                  </span>
                  {tab === 'cabinet' && <MissingIngredients drink={c} cabinet={cabinet} />}
                </div>
                <button className="card-info" onClick={() => open(c)}>
                  <div className="card-title">
                    <h3>{c.name}</h3>
                    <ArrowUpRight size={20} />
                  </div>
                  <div className="card-sub">
                    <span>{en ? t(c.base) : c.zh}</span>
                    <span>
                      {t(c.difficulty)}
                      <i /> {c.minutes} {t('分钟')}
                    </span>
                  </div>
                  <div className="card-tags">
                    <span>{t(c.base)}</span>
                    <span>{t(c.flavor)}</span>
                    {editorsChoiceIds.has(c.id) && <span className="editors">{t('编辑之选')}</span>}
                  </div>
                </button>
              </article>
            ))}
          </div>
          {visible.length === 0 && (
            <div className="empty-state">
              <Wine size={36} />
              <h3>
                {t(
                  album && albumFilter === '已解锁' && !count
                    ? '还没有解锁的酒卡'
                    : tab === 'favorites' && favorites.length === 0
                      ? '还没有收藏的配方'
                      : '暂时没有匹配的配方',
                )}
              </h3>
              <p>
                {t(
                  album && albumFilter === '已解锁' && !count
                    ? '打开任意配方，点击「解锁卡面」。'
                    : tab === 'favorites' && favorites.length === 0
                      ? '点击配方右上角的爱心，把喜欢的味道留下。'
                      : '试试其他关键词，或调整材料和筛选条件。',
                )}
              </p>
              <button className="text-button" onClick={() => navigate('discover')}>
                {t('浏览全部配方')} <ArrowRight size={15} />
              </button>
            </div>
          )}
        </section>
        <section className="bottom-banner">
          <span className="banner-star" aria-hidden="true">
            <SipsMark />
          </span>
          <div>
            <div className="eyebrow">YOUR BAR, YOUR RULES.</div>
            <h2>{t('好酒不必复杂，好奇就有可能。')}</h2>
          </div>
          <button onClick={() => navigate('cabinet')}>
            {t('从整理酒柜开始')} <ArrowUpRight size={18} />
          </button>
        </section>
      </main>
      <footer>
        <a className="brand" href="#">
          sips
          <span aria-hidden="true">
            <SipsMark />
          </span>
        </a>
        <p>{t('为每一个想亲手调一杯的你。')}</p>
        <small>{t('享受风味，适量饮酒 · 仅限成年人')}</small>
        <span>MADE WITH GOOD SPIRITS ↗</span>
      </footer>
      {quiz && <TasteQuiz onClose={() => setQuiz(false)} onOpen={open} />}
      <dialog
        ref={dialogRef}
        aria-label={t('鸡尾酒配方与调制教学')}
        className="recipe-dialog"
        onClick={(e) => {
          if (e.target === e.currentTarget) dialogRef.current?.close();
        }}
      >
        <button
          className="close-dialog icon-button"
          aria-label={t('关闭配方')}
          onClick={() => dialogRef.current?.close()}
        >
          <X />
        </button>
        {selected && (
          <div className="recipe-layout">
            <RecipeFlipCard
              key={selected.id}
              drink={selected}
              art={<DrinkArt drink={selected} />}
              flipped={storyFlipped}
              onFlip={() => setStoryFlipped(true)}
              onBack={() => setStoryFlipped(false)}
            />
            <div className="recipe-content">
              <div className="eyebrow">SIPS CLASSICS</div>
              <h2>{selected.name}</h2>
              <h3>{en ? t(selected.base) : selected.zh}</h3>
              <Collectible
                key={selected.id}
                drink={selected}
                unlocked={!selected.iba || unlocked.includes(selected.id)}
                onUnlock={() =>
                  setUnlocked((ids) => (ids.includes(selected.id) ? ids : [...ids, selected.id]))
                }
                onAlbum={() => {
                  dialogRef.current?.close();
                  navigate('album');
                }}
              />
              <p className="recipe-description">
                {en ? recipeEnglish[selected.id].description : selected.description}
              </p>
              <div className="recipe-meta">
                <span>
                  <Clock3 size={15} />
                  {selected.minutes} {t('分钟')}
                </span>
                <span>{t(selected.difficulty)}</span>
                <button className="text-button" onClick={() => toggle(selected.id, favorites, setFavorites)}>
                  <Heart size={15} fill={favorites.includes(selected.id) ? 'currentColor' : 'none'} />
                  {t(favorites.includes(selected.id) ? '已收藏' : '收藏配方')}
                </button>
              </div>
              <div className="recipe-section-head">
                <h4>{t('准备材料')}</h4>
                <div className="servings">
                  <button
                    aria-label={t('减少份数')}
                    disabled={servings === 1}
                    onClick={() => setServings((s) => s - 1)}
                  >
                    <Minus size={13} />
                  </button>
                  <span>
                    {servings} {en ? (servings === 1 ? 'glass' : 'glasses') : '杯'}
                  </span>
                  <button
                    aria-label={t('增加份数')}
                    disabled={servings === 8}
                    onClick={() => setServings((s) => s + 1)}
                  >
                    <Plus size={13} />
                  </button>
                </div>
              </div>
              <ul className="recipe-ingredients">
                {selected.ingredients.map((i) => (
                  <li key={i.name}>
                    <span>
                      {t(i.name)}
                      {i.optional && <small className="optional-label">{t('可选')}</small>}
                      {cabinet.includes(i.name) && <Check size={13} />}
                    </span>
                    <strong>
                      {i.amount === null ? (
                        t(i.unit)
                      ) : (
                        <>
                          {Number((i.amount * servings).toFixed(2))}
                          {i.amountMax !== undefined &&
                            `–${Number((i.amountMax * servings).toFixed(2))}`}{' '}
                          <small>{t(i.unit)}</small>
                        </>
                      )}
                    </strong>
                  </li>
                ))}
              </ul>
              <p className="recipe-note">
                {t('装饰材料见步骤；不参与酒柜匹配。')} {t('可选材料不影响配方匹配。')}
              </p>
              <div className="recipe-notes">
                {selected.notes?.[language].map((note) => (
                  <p className="recipe-note" key={note}>
                    {note}
                  </p>
                ))}
              </div>
              <p className="tools">
                <Wine size={15} />
                {en
                  ? `${recipeEnglish[selected.id].tool} · Ice as needed`
                  : `${selected.tool} · 冰块按需准备`}
              </p>
              <div className="recipe-section-head">
                <h4>{t('调制步骤')}</h4>
                {step < 0 ? (
                  <button className="text-button" onClick={() => setStep(0)}>
                    {t('开始分步教学')} <ChevronRight size={15} />
                  </button>
                ) : (
                  <button className="text-button" onClick={() => setStep(-1)}>
                    {t('查看全部步骤')}
                  </button>
                )}
              </div>
              <ol className="steps">
                {(en ? recipeEnglish[selected.id].steps : selected.steps).map(
                  (s, n) =>
                    (step < 0 || step === n) && (
                      <li key={s}>
                        <span>{String(n + 1).padStart(2, '0')}</span>
                        <p>{s}</p>
                      </li>
                    ),
                )}
              </ol>
              {step >= 0 && (
                <div className="step-actions">
                  <button className="text-button" disabled={step === 0} onClick={() => setStep((s) => s - 1)}>
                    {t('上一步')}
                  </button>
                  <span>
                    {step + 1} / {selected.steps.length}
                  </span>
                  <button
                    className="primary-button"
                    onClick={() => (step === selected.steps.length - 1 ? setStep(-1) : setStep((s) => s + 1))}
                  >
                    {t(step === selected.steps.length - 1 ? '完成，Cheers!' : '下一步')}{' '}
                    <ArrowRight size={15} />
                  </button>
                </div>
              )}
              <p className="recipe-source">
                {selected.iba ? <>{t(selected.iba.category)} · </> : <>{t('历史配方')} · </>}
                {t('配方来源')}{' '}
                <a href={selected.source.url} target="_blank" rel="noopener noreferrer">
                  {selected.source.name} <ArrowUpRight size={12} />
                </a>
              </p>
            </div>
          </div>
        )}
      </dialog>
    </>
  );
}
createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <LanguageProvider>
      <App />
    </LanguageProvider>
  </React.StrictMode>,
);
