/** LFA's dedicated editorial imagery. Illustrative scenes, not photographs of actual clients or employees. */
export const lfaPhotos = {
  hero: {src:"/images/lfa/family-hero.webp",alt:"A multigenerational family enjoying time together on a coastal terrace"},
  time: {src:"/images/lfa/time-back.webp",alt:"A family walking through coastal dunes toward the water"},
  investment: {src:"/images/lfa/investment-office.webp",alt:"A thoughtful discussion over investment documents at a walnut table"},
  private: {src:"/images/lfa/private-investments.webp",alt:"A contemporary manufacturing facility with natural light and geometric steel structure"},
  office: {src:"/images/lfa/family-office.webp",alt:"A quiet reading room overlooking a mature garden"},
  estate: {src:"/images/lfa/legacy.webp",alt:"An older person opening a family photograph album"},
  conversation: {src:"/images/lfa/private-conversation.webp",alt:"A discreet meeting table with coffee and a notebook in soft daylight"},
  business: {src:"/images/lfa/business-legacy.webp",alt:"A business founder surveying an operating campus from an office window"},
  governance: {src:"/images/lfa/family-governance.webp",alt:"Three generations sharing a conversation around a family table"},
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
