export interface FrequentDataItem {
  id: string | number;
  title: string;
  cat: string;
  subCat: string;
  subset?: string;
  freq: string;
  unit: string;
  src: string;
  sData?: string;
  datatype: string;
  db?: string;
  table_name?: string;
  hierarchy?: string[];
  region?: string;
}

export interface TransformedDataItem {
  id: string | number;
  title: string;
  category: string;
  frequency: string;
  unit: string;
  source: string;
  coverage: string[];
}

export interface Categories {
  [category: string]: {
    [subCategory: string]: {
      [subset: string]: Record<string, unknown>;
    };
  };
}

export interface DataStructure {
  frequent: FrequentDataItem[];
  categories: Categories;
}

export interface NestedItem {
  name: string;
  hasSubItems: boolean;
  nestedItems: string[];
}

export interface SidebarItem {
  name: string;
  hasSubmenu: boolean;
  hasIcon?: boolean;
  subItems: NestedItem[];
}

export interface ExpandedState {
  [key: string]: boolean;
}
