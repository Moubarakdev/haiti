export interface Source {
  title: string;
  url: string;
}

export interface NarrationSource extends Source {
  domain?: string;
}

export interface NavItem {
  id: string;
  label: string;
}

export interface QuizTheme {
  value: string;
  label: string;
}

export interface GalleryImage {
  src: string;
  alt: string;
  title: string;
}
