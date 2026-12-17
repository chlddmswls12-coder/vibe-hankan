// 홈카페로그 가상 상품 데이터 (실제 판매 정보 아님)
// image 는 public 폴더 기준 경로. 화면에서 쓸 때 import.meta.env.BASE_URL 을 앞에 붙인다.
const products = [
  {
    id: 1,
    name: '스톤웨어 머그컵',
    category: '그릇·식기류',
    price: 18000,
    image: 'images/temp/temp-mug.svg',
  },
  {
    id: 2,
    name: '유리 디저트 플레이트',
    category: '그릇·식기류',
    price: 14000,
    image: 'images/temp/temp-dessert-plate.svg',
  },
  {
    id: 3,
    name: '린넨 티매트',
    category: '패브릭',
    price: 12000,
    image: 'images/temp/temp-tea-mat.svg',
  },
  {
    id: 4,
    name: '코튼 바리스타 앞치마',
    category: '패브릭',
    price: 29000,
    image: 'images/temp/temp-apron.svg',
  },
  {
    id: 5,
    name: '핸드드립 커피 필터 100매',
    category: '주방 일회용품',
    price: 6500,
    image: 'images/temp/temp-coffee-filter.svg',
  },
  {
    id: 6,
    name: '세라믹 캔들 홀더',
    category: '데코류',
    price: 16000,
    image: 'images/temp/temp-candle-holder.svg',
  },
]

export default products
