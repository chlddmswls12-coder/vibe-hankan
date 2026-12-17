import '../styles/Header.css'

// docs/brief.md 7번 GNB 기준. 아직 화면이 없어서 모든 메뉴는 눌러도 이동하지 않는 버튼이다.
const utilMenus = ['로그인', '회원가입', '마이페이지', '고객센터']
const categoryMenus = ['그릇·식기류', '패브릭', '주방 일회용품', '데코류']

function SearchIcon() {
  return (
    <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true">
      <circle cx="11" cy="11" r="6.5" fill="none" stroke="currentColor" strokeWidth="1.6" />
      <line x1="16" y1="16" x2="20.5" y2="20.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  )
}

function HeartIcon() {
  return (
    <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true">
      <path
        d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
    </svg>
  )
}

function CartIcon() {
  return (
    <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true">
      <path
        d="M5 8h14l-1.2 11.2a1 1 0 0 1-1 .8H7.2a1 1 0 0 1-1-.8L5 8z"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      <path d="M9 8V6.5a3 3 0 0 1 6 0V8" fill="none" stroke="currentColor" strokeWidth="1.6" />
    </svg>
  )
}

function Header() {
  return (
    <header className="header">
      <div className="header__util">
        <ul className="header__util-list">
          {utilMenus.map((menu) => (
            <li key={menu}>
              <button type="button" className="header__util-link">
                {menu}
              </button>
            </li>
          ))}
        </ul>
      </div>

      <div className="header__main">
        <button type="button" className="header__logo">
          홈카페로그
        </button>

        <nav className="header__nav" aria-label="카테고리">
          <ul className="header__nav-list">
            {categoryMenus.map((menu) => (
              <li key={menu}>
                <button type="button" className="header__nav-link">
                  {menu}
                </button>
              </li>
            ))}
          </ul>
        </nav>

        <div className="header__icons">
          <button type="button" className="header__icon" aria-label="검색">
            <SearchIcon />
          </button>
          <button type="button" className="header__icon" aria-label="찜 0개">
            <HeartIcon />
            <span className="header__badge">0</span>
          </button>
          <button type="button" className="header__icon" aria-label="장바구니 0개">
            <CartIcon />
            <span className="header__badge">0</span>
          </button>
        </div>
      </div>
    </header>
  )
}

export default Header
