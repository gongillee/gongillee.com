import React, { useEffect, useRef, useState } from 'react';
import { PROJECTS_DATA } from './projects';

const photos = PROJECTS_DATA.filter(photo => photo.mediaType === 'image' && photo.src);

// Shuffle once per page load; navigation keeps the same order without repeats.
for (let i = photos.length - 1; i > 0; i--) {
  const j = Math.floor(Math.random() * (i + 1));
  [photos[i], photos[j]] = [photos[j], photos[i]];
}

const photoUrl = (index: number) => `/images/${photos[index].src}`;

const events = [
  {
    slug: '20261219-akuma-no-numa',
    date: '20261219',
    title: 'neomeo presents 悪魔の沼',
    description: [
      '悪魔の沼 (Compuma, Dr. Nishimura, Awano) / Zeemen / SUNA at vurt.',
      '12월 19일 토요일 밤 벌트에서 처음 선보이는 이벤트 시리즈 neomeo에서는 일본의 전설적인 B3B 트리오 悪魔の沼(Akuma No Numa)의 4시간 DJ 세트가 펼쳐집니다. 특정 장르에 얽매임 없이 오직 늪(沼)이라는 키워드 하나로 창조한 그들 고유의 세계관은 댄스플로어에 고스란히 투영되어 일본 열도를 열광시키고 있습니다.',
      '悪魔の沼의 세 멤버 Compuma, Dr. Nishimura, Awano는 각자 힙합, 이탈로 디스코, 테크노 등 여러 장르의 음악을 깊이 파고들어 온 디거(Digger)이자 오랜 경력의 DJ들입니다. 특히, Compuma와 Dr. Nishimura는 1990년대 초반부터 현재까지 도쿄/오사카의 여러 유명 레코드샵 바이어로 이름을 떨치고 있습니다. 이들 세 명은 2008년 도쿄 시모키타자와에 위치한 작은 클럽 ROOM "Heaven & Earth"에서 悪魔の沼를 결성했습니다. 초기엔 장르의 구분 없이 각자가 생각하는 늪(沼)의 이미지를 음악으로 30분씩 번갈아 플레이하는 방식을 취했지만 그 시간이 점차 짧아지다 결국 2013년 B3B의 형태로 전환하였습니다. 이후, 일본 BLACK SMOKER RECORDS에서 2013년과 2015년 각각 『涅槃（Nirva魔）』와 『薬 （Drugs）』라는 이름의 MIX CD 두 장을 발매하고 난 뒤 일본 전역의 애호가들 사이에서 그들의 정체가 입소문나기 시작합니다.',
      '그들이 다져온 방대한 음악적 아카이브과 더불어 45RPM 레코드를 33RPM으로 재생해 원곡의 템포와 피치를 왜곡시키는 스크류(Screw) 기법은 댄스플로어에서는 다소 낯설 수 있는 BPM 100 전후의 독특한 그루브를 일으킵니다. 사전에 멤버 간 플레이 순서만 정한 채, 여러 대의 턴테이블과 CDJ를 자유자재로 다루며 즉흥 라이브처럼 실시간으로 현장 바이브에 걸맞은 그루브를 구축해나가는 솜씨는 자극적이고 실험적이며 가히 충격적입니다.',
      '현재 시부야 WWW에서 자체 레귤러 파티를 주최하고 있으며 이외에도 Oppa-la, Precious Hall, Mitsuki, Vent, WOMB, O-East 등 일본 전역의 크고 작은 클럽과 rural, FUJI & SUN, FRUE, 森道市場, EDEN, SAWAGI 등 개성 넘치는 페스티벌에서 왕성하게 활동 중입니다. 2026년 9월엔 이탈리아 BUKA와 벨기에 Meakusma festival에서 팀 결성 이후 첫 해외 투어를 성공적으로 마쳤습니다. 그밖에도 2020년 일본 히피 문화에 뿌리를 둔 밴드 OGRE YOU ASSHOLE의 EP 『朝 morning after morning』의 Remix로 참여하여 DJ 외 영역으로도 활동 폭을 넓혀가고 있습니다.',
      '일본 외 지역에서는 전 세계 세 번째이자 아시아 최초로 선보이는 悪魔の沼의 독창적이고 예측 불가능한 4시간 DJ 세트가 서울에 찾아옵니다. 서울 언더그라운드 로컬 디제이 Zeemen과 벌트 레지던트 SUNA가 서포트 DJ로 함께하며, 이벤트는 12월 19일 토요일 밤 11시부터 익일 아침 8시까지 이어집니다. 경계 너머의 낯선 세계를 탐구하는 neomeo의 첫 번째 파티에 많은 관심과 기대 바랍니다.',
    ],
    images: [
      '/events/20261219_neomeo_main.JPG',
      '/events/20261219_neomeo_artist.JPG',
    ],
  },
];

const App: React.FC = () => {
  const [page, setPage] = useState(() => window.location.hash.slice(1));
  const [index, setIndex] = useState(0);
  const [failedImage, setFailedImage] = useState<string | null>(null);
  const touchStart = useRef<{ x: number; y: number } | null>(null);
  const move = (step: number) => setIndex(current => (current + step + photos.length) % photos.length);

  useEffect(() => {
    const onHashChange = () => setPage(window.location.hash.slice(1));
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  useEffect(() => {
    const event = page.startsWith('event/') ? events.find(item => item.slug === page.slice('event/'.length)) : undefined;
    document.title = page === 'photos' ? 'photos — gong il lee' : page === 'events' ? 'events — gong il lee' : event ? `${event.title} — gong il lee` : 'gong il lee';
    if (page !== 'photos' || !photos.length) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
      if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
        event.preventDefault();
        move(event.key === 'ArrowLeft' ? -1 : 1);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [page]);

  useEffect(() => {
    if (page !== 'photos' || photos.length < 2) return;
    const nextImage = new Image();
    nextImage.src = photoUrl((index + 1) % photos.length);
  }, [page, index]);

  const selectedEvent = page.startsWith('event/')
    ? events.find(event => event.slug === page.slice('event/'.length))
    : undefined;

  if (page !== 'photos' && page !== 'events' && !selectedEvent) {
    return (
      <main className="home">
        <h1>gong il lee</h1>
        <p>0 1 2</p>
        <a href="#photos">photos</a>
        <br />
        <a href="#events">events</a>
      </main>
    );
  }

  if (page === 'events') {
    return (
      <main>
        <header className="page-header">
          <a href="#">gong il lee</a>
          <nav aria-label="Main navigation">
            <a href="#photos">photos</a>
            <a href="#events" aria-current="page">events</a>
          </nav>
        </header>
        <h1>events</h1>
        <div>
          {events.map(event => (
            <React.Fragment key={event.slug}>
              <a href={`#event/${event.slug}`}>{event.date} — {event.title}</a>
              <br />
            </React.Fragment>
          ))}
        </div>
      </main>
    );
  }

  if (selectedEvent) {
    return (
      <main>
        <header className="page-header">
          <a href="#">gong il lee</a>
          <nav aria-label="Main navigation">
            <a href="#photos">photos</a>
            <a href="#events">events</a>
          </nav>
        </header>
        {/* <a href="#events">← events</a> */}
        <h1>{selectedEvent.title}</h1>
        <p>{selectedEvent.date}</p>
        <div className="event-description">
          {selectedEvent.description.map((paragraph, paragraphIndex) => (
            <p key={paragraphIndex}>{paragraph}</p>
          ))}
        </div>
        <p>
          <a href="https://ra.co/events/2590841" target="_blank" rel="noreferrer">RA</a>
        </p>
        <div className="event-images">
          {selectedEvent.images.map((image, imageIndex) => (
            <img key={image} src={image} alt={`${selectedEvent.title} — image ${imageIndex + 1}`} />
          ))}
        </div>
      </main>
    );
  }

  return (
    <main className="gallery">
      <header className="page-header">
        <a href="#">gong il lee</a>
        <nav aria-label="Main navigation">
          <a href="#photos" aria-current="page">photos</a>
          <a href="#events">events</a>
        </nav>
      </header>
      {photos.length ? <>
        <div
          className="photo-stage"
          onTouchStart={event => {
            const touch = event.touches[0];
            touchStart.current = event.touches.length === 1 ? { x: touch.clientX, y: touch.clientY } : null;
          }}
          onTouchCancel={() => { touchStart.current = null; }}
          onTouchEnd={event => {
            const start = touchStart.current;
            touchStart.current = null;
            if (!start) return;
            const touch = event.changedTouches[0];
            const dx = touch.clientX - start.x;
            const dy = touch.clientY - start.y;
            if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy) * 1.5) move(dx < 0 ? 1 : -1);
          }}
        >
          {failedImage === photoUrl(index) ? <p role="status">Unable to load this photo. Please try the next one.</p> :
            <img
              key={photoUrl(index)}
              src={photoUrl(index)}
              alt={`Photograph ${index + 1} by Gong Il Lee${photos[index].type ? `, ${photos[index].type}` : ''}${photos[index].year ? `, ${photos[index].year}` : ''}`}
              onError={() => setFailedImage(photoUrl(index))}
            />}
        </div>
        <nav className="photo-navigation" aria-label="Photo navigation">
          <button type="button" onClick={() => move(-1)}>previous</button>
          <span aria-live="polite" aria-atomic="true">{index + 1} / {photos.length}</span>
          <button type="button" onClick={() => move(1)}>next</button>
        </nav>
      </> : <p>No photos yet.</p>}
    </main>
  );
};

export default App;
