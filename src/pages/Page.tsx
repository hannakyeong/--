import { Banner } from "../components/ui/Banner";
import { Button } from "../components/ui/Button";
import { CardItem } from "../components/ui/CardItem";
import { Filter } from "../components/ui/Filter";
import { Footer } from "../components/ui/Footer";
import { GnbBar } from "../components/ui/GnbBar";
import { Icon } from "../components/ui/Icon";
import { RecommendItem } from "../components/ui/RecommendItem";
import { SearchBar } from "../components/ui/SearchBar";
import "./Page.css";

/*
 * Page (Figma node 7:1228)
 * 이미지 매핑:
 *   - public/images/showcase/recommend-thumbnail.png  -> Figma asset 68878bb4 (RecommendItem 썸네일, node 8:71)
 *   - public/images/showcase/card-thumbnail.png       -> Figma asset 2a73ce83 (CardItem 썸네일, node 9:419)
 *   - public/banner-mabinogi-wolfman.png              -> Banner (node 45:328) — 기존 자산 재사용
 *   - public/logo-nexon.png                           -> Logo (node 5:1916) — 기존 자산 재사용
 */

const RECOMMEND_IMG = "/images/showcase/recommend-thumbnail.png";
const CARD_IMG = "/images/showcase/card-thumbnail.png";

const RECOMMEND_ITEMS = [
  { id: "r1", name: "Game name" },
  { id: "r2", name: "Game name" },
  { id: "r3", name: "Game name" },
  { id: "r4", name: "Game name" },
  { id: "r5", name: "Game name" },
];

const FILTER_ROW_1 = [
  "#전체",
  "#얼리스테이지",
  "#Windows",
  "#macOS",
  "#Steam",
  "#EPIC",
  "#Android",
  "#iOS",
  "#PlayStation",
  "#XBOX",
  "#SWITCH",
  "#SWITCH2",
  "#SWITCH2",
  "#RPG",
];

const FILTER_ROW_2 = ["#액션 RPG", "#캐주얼", "#FPS", "#AOS/MOBA", "#이벤트"];

const CARD_ITEMS = Array.from({ length: 8 }, (_, i) => ({
  id: `c${i + 1}`,
  name: "game name",
  category: "game category",
}));

export function Page() {
  return (
    <div className="page">
      <GnbBar className="page__gnb" />

      <Banner className="page__banner" />

      <div className="page__container">
        <section className="page__section-1" aria-label="추천게임 및 로그인">
          <div className="page__recommend">
            <h2 className="page__h1">추천게임</h2>
            <p className="page__recommend-tag">#최근에 많이 검색된</p>
            <ul className="page__recommend-list">
              {RECOMMEND_ITEMS.map((item) => (
                <li key={item.id}>
                  <RecommendItem
                    image={{ src: RECOMMEND_IMG, alt: item.name }}
                    name={item.name}
                    badgeType="pick"
                  />
                </li>
              ))}
            </ul>
          </div>

          <div className="page__login" aria-label="로그인">
            <div className="page__login-buttons">
              <Button
                variant="primary"
                size="lg"
                className="page__login-primary"
              >
                NEXON ID 로그인
              </Button>
              <div className="page__login-secondary-row">
                <Button
                  variant="secondary"
                  size="md"
                  className="page__login-secondary"
                >
                  일회용 로그인
                </Button>
                <Button
                  variant="secondary"
                  size="md"
                  className="page__login-secondary"
                >
                  QR 로그인
                </Button>
              </div>
            </div>

            <div className="page__login-links">
              <div className="page__login-links-left">
                <a href="#" className="page__login-link">
                  넥슨 ID 찾기
                </a>
                <a href="#" className="page__login-link">
                  비밀번호 찾기
                </a>
              </div>
              <a href="#" className="page__login-link">
                회원가입
              </a>
            </div>
          </div>
        </section>

        <section className="page__section-games" aria-label="전체 게임">
          <div className="page__games-head">
            <div className="page__games-title">
              <h2 className="page__h1">전체 게임</h2>
              <a href="#" className="page__community-link">
                <span>모바일게임 커뮤니티 모아보기</span>
                <Icon
                  name="newpage"
                  size={24}
                  aria-label="새 페이지에서 열기"
                />
              </a>
            </div>
            <SearchBar className="page__search" />
          </div>

          <div className="page__filters">
            <div className="page__filter-row">
              {FILTER_ROW_1.map((label, i) => (
                <Filter key={`f1-${i}`} selected={i === 0}>
                  {label}
                </Filter>
              ))}
            </div>
            <div className="page__filter-row">
              {FILTER_ROW_2.map((label, i) => (
                <Filter key={`f2-${i}`}>{label}</Filter>
              ))}
            </div>
          </div>

          <ul className="page__card-list">
            {CARD_ITEMS.map((card) => (
              <li key={card.id}>
                <CardItem
                  layout="horizontal"
                  image={{ src: CARD_IMG, alt: card.name }}
                  name={card.name}
                  category={card.category}
                  showUpdateBadge
                  devices={["desktop", "mobile"]}
                />
              </li>
            ))}
          </ul>
        </section>
      </div>

      <Footer className="page__footer" />
    </div>
  );
}
