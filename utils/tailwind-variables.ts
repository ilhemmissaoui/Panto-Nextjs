export const BUTTON_BASE = "text-sm flex items-center gap-1";
export const BUTTON_PRIMARY = "text-primary text-[#F6973F]";

//navbar

export const NAVBAR_HEADER =
  "fixed top-0 left-0 w-full z-50 transition duration-300 ease-in-out";
export const NAVBAR_SCROLLED = "bg-white shadow-md text-black";
export const NAVBAR_TRANSPARENT = "bg-transparent text-white";
export const NAV_CONTAINER =
  "max-w-screen-2xl container mx-auto py-6 px-4 flex justify-between items-center";

export const LOGO = "font-bold text-xl";

export const NAV_ITEMS_LIST =
  "flex flex-col md:flex-row items-center md:space-x-8 gap-8";
export const NAV_ITEMS_LINK = "hover:text-primary transition-colors";

export const MOBILE_MENU =
  "fixed top-0 left-0 w-full h-screen bg-black bg-opacity-80 flex flex-col items-center justify-center space-y-8 text-white transition-transform transform md:hidden";
export const MOBILE_MENU_CLOSE = "absolute top-4 right-4 cursor-pointer";

export const CART_ICON_CONTAINER = "hidden md:block relative cursor-pointer";
export const CART_COUNT_BADGE =
  "absolute top-0 -right-3 bg-[#E58411] text-white rounded-full w-5 h-5 flex items-center justify-center text-xs";

export const HAMBURGER_BUTTON = "md:hidden cursor-pointer";

//hero

export const HERO_SECTION = "relative h-screen text-white";
export const HERO_BG_CONTAINER = "absolute inset-0";
export const HERO_BG_IMAGE = "w-full h-full object-cover";
export const HERO_OVERLAY = "absolute inset-0 bg-black/25";
export const HERO_CONTENT =
  "relative md:pt-48 pt-28 px-4 text-center md:w-1/2 mx-auto space-y-8 z-10";
export const HERO_TITLE =
  "text-4xl lg:text-6xl lg:leading-tight leading-snug font-medium";
export const HERO_SUBTITLE = "text-xl lg:w-1/2 mx-auto";
export const HERO_INPUT_CONTAINER = "relative inline-block z-20";
export const HERO_INPUT =
  "w-full md:w-80 px-6 py-2 bg-white/25 rounded-full border border-gray-300 text-white focus:outline-none";
export const HERO_INPUT_BUTTON =
  "absolute right-3 top-1/2 transform -translate-y-1/2 p-2 bg-[#E58411] rounded-full";
export const HERO_INPUT_ICON = "w-4 h-4 text-white";
export const HERO_BOTTOM_GRADIENT =
  "absolute inset-x-0 -mb-2 bottom-0 h-3/4 bg-gradient-to-t from-white via-transparent to-transparent blur-sm";

// ChooseUs
export const CHOOSEUS_SECTION = "section-container";
export const CHOOSEUS_GRID =
  "my-24 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 items-center md:gap-12 gap-8 text-left";
export const CHOOSEUS_TITLE = "text-4xl font-bold";
export const CHOOSEUS_CARD_TITLE = "text-2xl font-semibold mb-3";
export const CHOOSEUS_CARD_TEXT = "text-base mb-2";

// Expricences
export const EXPR_SECTION =
  "my-24 section-container flex flex-col md:flex-row items-center justify-between md:gap-20 gap-8";
export const EXPR_IMAGE_WRAPPER = "md:w-1/2 md:h-[547px] w-full relative";
export const EXPR_SUBTITLE =
  "text-lg font-semibold text-primary mb-4 text-[#F6973F]";
export const EXPR_TITLE = "text-4xl font-bold mb-4 capitalize lg:w-1/2";
export const EXPR_TEXT = "text-secondary dark:text-white mb-5 lg:w-2/3";

// Products
export const PRODUCTS_SECTION = "bg-secondary-bg text-secondary";
export const PRODUCTS_CONTAINER = "section-container";
export const PRODUCTS_HEADLINE =
  "text-3xl sm:text-4xl font-bold text-center my-8";

export const PRODUCTS_CATEGORIES_WRAPPER =
  "bg-[#EEEEEE] max-w-md mx-auto rounded-full md:p-2.5 py-4 mb-12";
export const PRODUCTS_CATEGORIES_LIST =
  "flex flex-col sm:flex-row items-center md:justify-between justify-center gap-3 sm:gap-4";
export const PRODUCTS_CATEGORY_BUTTON =
  "py-1.5 sm:px-5 px-6 rounded-full text-sm sm:text-base hover:bg-primary hover:text-white transition-colors";
export const PRODUCTS_CATEGORY_SELECTED = "bg-white text-primary";
export const PRODUCTS_CATEGORY_DEFAULT = "text-secondary";

export const PRODUCTS_GRID =
  "grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6";

export const PRODUCTS_LOADMORE_WRAPPER =
  "flex justify-center items-center mt-8";
export const PRODUCTS_LOADMORE_BUTTON =
  "text-primary font-bold flex items-center px-4 py-2 rounded-full hover:text-white gap-2 hover:bg-secondary transition-colors";

// ProductCard
export const PRODUCT_CARD_WRAPPER =
  "bg-[#FAFAFA] rounded-lg overflow-hidden shadow-sm";
export const PRODUCT_CARD_IMAGE_WRAPPER =
  "relative w-[223px] h-[252px] sm:w-48 sm:h-56 md:w-52 md:h-60 lg:w-[223px] lg:h-[252px] mx-auto";
export const PRODUCT_CARD_IMAGE = "w-full h-full object-cover rounded";

export const PRODUCT_CARD_CONTENT = "p-4 sm:p-6 bg-white dark:bg-black";
export const PRODUCT_CARD_CATEGORY = "text-sm sm:text-base text-gray-500 mb-1";
export const PRODUCT_CARD_NAME = "font-semibold text-lg sm:text-xl mb-2";
export const PRODUCT_CARD_PRICE_WRAPPER =
  "mt-4 flex justify-between items-center";
export const PRODUCT_CARD_PRICE =
  "text-secondary dark:text-white font-bold text-base sm:text-lg";

export const PRODUCTS_VIEWALL_WRAPPER = "mt-8 flex justify-center";
export const PRODUCTS_VIEWALL_LINK =
  "block flex items-center justify-center space-x-3";
export const PRODUCTS_VIEWALL_TEXT = "text-[#E58411] font-semibold";
export const PRODUCTS_VIEWALL_ICON = "w-12 h-6";
export const PRODUCT_CARD_BUTTON = "bg-[#0D1B39] text-white rounded-full p-2 w-8 h-8 flex items-center justify-center";
export const PRODUCT_CARD_BUTTON_ICON = "-mt-1 w-5 h-5"; 

// Materials
export const MATERIALS_SECTION =
  "my-24 section-container flex flex-col md:flex-row items-center justify-between md:gap-20 gap-8";
export const MATERIALS_TEXT_WRAPPER = "md:w-1/2 mx-auto";
export const MATERIALS_SUBTITLE =
  "text-lg font-semibold text-primary mb-4 text-[#F6973F] ";
export const MATERIALS_TITLE = "text-4xl font-bold mb-4 capitalize lg:w-1/2";
export const MATERIALS_TEXT = "text-secondary dark:text-white mb-5 lg:w-2/3";

export const MATERIALS_IMAGES_WRAPPER =
  "md:w-1/2 grid grid-cols-2 md:grid-cols-3 md:items-end items-center gap-4";
export const MATERIALS_IMAGE_GROUP = "flex flex-col gap-4";
export const MATERIALS_IMAGE_LARGE =
  "md:col-span-2 col-span-1 relative w-full h-[547px]";
export const MATERIALS_IMAGE = "w-full h-auto";
//testimonial
export const TESTIMONIALS_SECTION = "section-container px-8";
export const TESTIMONIALS_HEADER_WRAPPER = "text-center mb-12";
export const TESTIMONIALS_SUBHEADING = "text-primary uppercase tracking-wide text-[#F6973F]";
export const TESTIMONIALS_HEADING = "text-4xl font-bold";

export const TESTIMONIALS_SLIDER_WRAPPER = "relative overflow-hidden";
export const TESTIMONIALS_SLIDES = "flex transition-transform duration-500 ease-in-out";
export const TESTIMONIALS_SLIDE = "w-full md:w-1/3 flex-shrink-0 px-4";

export const TESTIMONIALS_CARD_BG = "relative rounded-xl overflow-hidden md:h-[547px]";
export const TESTIMONIALS_CARD_CONTENT_WRAPPER = "flex justify-center items-center h-full";
export const TESTIMONIALS_CARD_CONTENT = "bg-white rounded-xl w-4/5 p-6 relative mt-16 text-center";
export const TESTIMONIALS_PROFILE_WRAPPER = "absolute -top-10 left-1/2 -translate-x-1/2 w-20 h-20 rounded-full ring-2 ring-primary overflow-hidden";
export const TESTIMONIALS_NAME = "mt-12 text-lg font-semibold";
export const TESTIMONIALS_VERIFIED = "mb-2";
export const TESTIMONIALS_REVIEW = "text-gray-500 mb-4";
export const TESTIMONIALS_RATING_WRAPPER = "flex justify-center";

export const TESTIMONIALS_BUTTON = "absolute top-1/2 -translate-y-1/2 px-4 py-2 rounded-full bg-white text-lg hover:bg-primary hover:text-white";
export const TESTIMONIALS_BUTTON_LEFT = "left-0";
export const TESTIMONIALS_BUTTON_RIGHT = "right-0";



// Footer
export const FOOTER_WRAPPER =
  "bg-[#F7F7F7] text-black dark:bg-gray-800 dark:text-white pt-20 mt-5 pb-5";
export const FOOTER_CONTAINER =
  "section-container grid grid-cols-1 sm:grid-cols-2 md:grid-cols-5 gap-8 px-8";
export const FOOTER_TITLE = "text-2xl font-bold mb-4";
export const FOOTER_SUBTITLE = "text-xl font-semibold mb-4 text-[#F6973F]";
export const FOOTER_LIST = "space-y-2";
export const FOOTER_LINK = "hover:text-primary transition";
export const FOOTER_SOCIAL_ICON = "w-5 h-5";
export const FOOTER_BOTTOM =
  "mt-12 section-container flex flex-col sm:flex-row sm:justify-between sm:items-center sm:text-center gap-4 text-left border-t border-gray-300 pt-4";
export const FOOTER_BOTTOM_LINKS = "flex gap-4";
