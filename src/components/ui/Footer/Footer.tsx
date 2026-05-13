import { Fragment, type HTMLAttributes, type ReactNode } from "react";
import "./Footer.css";

export interface FooterLink {
  label: string;
  href?: string;
  onClick?: () => void;
}

export interface FooterProps extends HTMLAttributes<HTMLElement> {
  linkGroups?: FooterLink[][];
  companyInfo?: ReactNode;
  copyright?: string;
}

const DEFAULT_LINK_GROUPS: FooterLink[][] = [
  [
    { label: "이용약관" },
    { label: "개인정보처리방침" },
    { label: "청소년보호정책" },
    { label: "게임IP사용가이드" },
    { label: "게임시간선택제" },
    { label: "고객센터" },
    { label: "전체서비스" },
  ],
  [
    { label: "회사소개" },
    { label: "채용안내" },
    { label: "윤리경영" },
    { label: "넥슨브랜드가이드" },
    { label: "광고문의" },
    { label: "넥슨PC방" },
    { label: "넥슨에센셜" },
  ],
];

const DEFAULT_COMPANY_INFO: ReactNode = (
  <>
    <p className="ui-footer__company">
      ㈜넥슨코리아 대표이사 강대현·김정욱 경기도 성남시 분당구 판교로 256번길 7
      전화 : 1588-7701 팩스 : 0502-258-8322
    </p>
    <p className="ui-footer__company">
      E-mail : contact-us@nexon.co.kr 사업자등록번호 : 220-87-17483호 통신판매업
      신고번호 : 제2013-경기성남-1659호 사업자정보확인
    </p>
  </>
);

const DEFAULT_COPYRIGHT = "© NEXON Korea Corporation All Rights Reserved.";

function FooterLinkItem({ link }: { link: FooterLink }) {
  if (link.href) {
    return (
      <a className="ui-footer__link" href={link.href} onClick={link.onClick}>
        {link.label}
      </a>
    );
  }
  return (
    <button type="button" className="ui-footer__link" onClick={link.onClick}>
      {link.label}
    </button>
  );
}

export function Footer({
  linkGroups = DEFAULT_LINK_GROUPS,
  companyInfo = DEFAULT_COMPANY_INFO,
  copyright = DEFAULT_COPYRIGHT,
  className,
  ...rest
}: FooterProps) {
  const classes = ["ui-footer", className].filter(Boolean).join(" ");

  return (
    <footer className={classes} {...rest}>
      {linkGroups.map((group, gi) => (
        <ul key={gi} className="ui-footer__list">
          {group.map((link, li) => (
            <Fragment key={`${link.label}-${li}`}>
              <li className="ui-footer__item">
                <FooterLinkItem link={link} />
              </li>
              {li < group.length - 1 && (
                <li
                  className="ui-footer__divider"
                  role="separator"
                  aria-hidden="true"
                />
              )}
            </Fragment>
          ))}
        </ul>
      ))}
      <div>{companyInfo}</div>
      <p className="ui-footer__copyright">{copyright}</p>
    </footer>
  );
}
