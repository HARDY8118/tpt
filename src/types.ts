import { Options } from "figlet";

export interface contentLine {
  type: string;
  width: number;
  style: string;
}

export interface contentList {
  type: string;
  items: string[];
  style: string;
  margin: 0;
  heading: string;
}

export interface contentFiglet {
  type: string;
  text: string;
  options?: Options;
}

export interface contentText {
  type: string;
  text: string;
  align: string;
  style?: {
    textColor?: string;
    backgroundColor?: string;
    styles?: string[];
  };
}

export interface presentation {
  meta: any;
  config: any;
  slides: any;
}

export interface contentTable {
  type: "table";
  headers?: string[];
  items: (string | number)[][];
}

export interface contentHchart {
  type: string;
  items: (string | number)[][];
  showValues: boolean;
  style: string;
}

export interface contentHtree {
  type: string;
  name: string;
  items: any;
  style: {
    spaces: number;
    itemMid: string;
    itemLast: string;
    extender: string;
  };
}

export interface contentCode {
  type: string;
  lang: string;
  code: Array<string>;
}
