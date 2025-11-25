import {
  Categories,
  FrequentDataItem,
  NestedItem,
  SidebarItem,
  TransformedDataItem,
} from "../_types/dataTypes";

// Function to Transform data
export const transformData = (
  frequentData: FrequentDataItem[]
): TransformedDataItem[] => {
  return frequentData.map((item) => ({
    id: item.id,
    title: item.title,
    category: `${item.cat} / ${item.subCat}${
      item.subset ? " / " + item.subset : ""
    }`,
    frequency: item.freq,
    unit: item.unit,
    source: item.src,
    coverage: [
      item.sData === "Y" ? "S" : "N",
      item.datatype === "N" ? "D" : "R",
    ],
  }));
};

// Function to transform sidebar data
export const generateSidebarItems = (categories: Categories): SidebarItem[] => {
  const items: SidebarItem[] = [
    { name: "Homepage", hasSubmenu: false, subItems: [] },
  ];

  Object.keys(categories).forEach((category) => {
    const subCategories = categories[category];
    const subItems: NestedItem[] = Object.keys(subCategories).map((subCat) => ({
      name: subCat,
      hasSubItems: Object.keys(subCategories[subCat]).length > 0,
      nestedItems: Object.keys(subCategories[subCat]),
    }));

    items.push({
      name: category,
      hasSubmenu: subItems.length > 0,
      hasIcon: ["External Sector", "Foreign Trade"].includes(category),
      subItems: subItems,
    });
  });

  return items;
};
