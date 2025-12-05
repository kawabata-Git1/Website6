new Splide( '.splide', {
  type: "loop",
  padding: '4em',
  gap: '1em',
  pagination: false,
  perPage: 4,
  breakpoints:{768:{perPage:2,}},
} ).mount();