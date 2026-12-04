/** LFA's dedicated editorial imagery. Illustrative scenes, not photographs of actual clients or employees. */
export const lfaPhotos = {
  hero: {src:"/images/lfa/family-hero.webp",alt:"A multigenerational family enjoying time together on a coastal terrace"},
  time: {src:"/images/lfa/nyc-park.webp",alt:"Illustrative view of a Manhattan park framed by city architecture"},
  investment: {src:"/images/lfa/investment-office.webp",alt:"A thoughtful discussion over investment documents at a walnut table"},
  private: {src:"/images/lfa/private-investments.webp",alt:"A contemporary manufacturing facility with natural light and geometric steel structure"},
  office: {src:"/images/lfa/nyc-investment-office.webp",alt:"Institutional investment office overlooking a Manhattan-inspired skyline"},
  estate: {src:"/images/lfa/nyc-stone.webp",alt:"Limestone and bronze details inspired by historic New York financial district architecture"},
  conversation: {src:"/images/lfa/nyc-approach.webp",alt:"Discreet professional meeting space in a New York-inspired commercial interior"},
  business: {src:"/images/lfa/business-legacy.webp",alt:"A business founder surveying an operating campus from an office window"},
  governance: {src:"/images/lfa/nyc-governance.webp",alt:"Formal institutional boardroom with tall windows and city views"},
} as const;

export const lfaDetailPhotos:Record<string,{src:string;alt:string}> = {
  "who-we-serve":lfaPhotos.time,
  "investment-office":lfaPhotos.investment,
  "private-investments":lfaPhotos.private,
  "family-office":lfaPhotos.office,
  "trust-estate":lfaPhotos.estate,
  "family-governance":lfaPhotos.governance,
  "how-we-work":lfaPhotos.conversation,
  "ecosystem":lfaPhotos.business,
};
