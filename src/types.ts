export type Language = "ar" | "en";

export interface Source {
  title: string;
  url: string;
}

export interface Message {
  id: string;
  role: "user" | "assistant";
  content: string;
  timestamp: string;
  sources?: Source[];
  searchQueries?: string[];
  isError?: boolean;
}

export interface HeritageSite {
  id: string;
  nameAr: string;
  nameEn: string;
  titleTagAr: string;
  titleTagEn: string;
  descriptionAr: string;
  descriptionEn: string;
  locationAr: string;
  locationEn: string;
  unescoStatus: boolean;
  imageBg: string;
  image?: string;
  highlightsAr: string[];
  highlightsEn: string[];
  quickPromptAr: string;
  quickPromptEn: string;
}

export interface VisitorTip {
  icon: string;
  titleAr: string;
  titleEn: string;
  descAr: string;
  descEn: string;
}
