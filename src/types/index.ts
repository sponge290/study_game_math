export interface Exercise {
  id: string;
  title: string;
  answer?: string;
}

export interface Subsection {
  id: string;
  title: string;
  content?: string;
  exercises?: Exercise[];
}

export interface Section {
  id: string;
  title: string;
  subsections: Subsection[];
}

export interface Chapter {
  id: string;
  title: string;
  sections: Section[];
}
