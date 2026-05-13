import { Button } from "../Button";
import { Icon } from "../Icon";
import { Logo } from "../Logo";
import "./GnbBar.css";

export interface GnbBarProps {
  onMenuClick?: () => void;
  onCardClick?: () => void;
  onLocationClick?: () => void;
  onSignUpClick?: () => void;
  onLoginClick?: () => void;
  className?: string;
}

export function GnbBar({
  onMenuClick,
  onCardClick,
  onLocationClick,
  onSignUpClick,
  onLoginClick,
  className,
}: GnbBarProps) {
  const classes = ["gnb-bar", className].filter(Boolean).join(" ");

  return (
    <header className={classes}>
      <div className="gnb-bar__left">
        <button
          type="button"
          className="gnb-bar__menu-button"
          onClick={onMenuClick}
          aria-label="메뉴 열기"
        >
          <Icon name="menu" />
          <span className="gnb-bar__menu-text">메뉴</span>
        </button>
      </div>

      <Logo />

      <div className="gnb-bar__right">
        <button
          type="button"
          className="gnb-bar__icon-button"
          onClick={onCardClick}
          aria-label="결제 수단"
        >
          <Icon name="card" />
        </button>
        <button
          type="button"
          className="gnb-bar__icon-button"
          onClick={onLocationClick}
          aria-label="위치 선택"
        >
          <Icon name="location" />
        </button>
        <button
          type="button"
          className="gnb-bar__text-button"
          onClick={onSignUpClick}
        >
          <span className="gnb-bar__signup-text">회원가입</span>
        </button>
        <Button variant="outline" size="md" onClick={onLoginClick}>
          로그인
        </Button>
      </div>
    </header>
  );
}
