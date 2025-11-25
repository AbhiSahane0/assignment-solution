import { useState, useMemo } from "react";
import data from "@/app/_data/response1.json";
import data2 from "@/app/_data/response2.json";
import {
  TransformedDataItem,
  DataStructure,
  SidebarItem,
  ExpandedState,
} from "@/app/_types/dataTypes";
import { transformData, generateSidebarItems } from "@/app/_utils/helper";
import { ROWSPERPAGE as rowsPerPage } from "@/app/_utils/constants";

export const useEconomicMonitor = () => {
  // UI State
  const [selectedItems] = useState<number>(0);
  const [sidebarOpen, setSidebarOpen] = useState<boolean>(false);
  const [dropdownOpen, setDropdownOpen] = useState<boolean>(false);

  // Category State
  const [expandedCategories, setExpandedCategories] = useState<ExpandedState>(
    {}
  );
  const [expandedSubCategories, setExpandedSubCategories] =
    useState<ExpandedState>({});
  const [selectedCategory, setSelectedCategory] =
    useState<string>("India & States");

  // Pagination State
  const [currentPage, setCurrentPage] = useState<number>(1);

  // Data Processing
  const activeData = useMemo<DataStructure>(() => {
    return selectedCategory === "IMF" ? data2 : data;
  }, [selectedCategory]);

  const displayData = useMemo<TransformedDataItem[]>(() => {
    return transformData(activeData.frequent);
  }, [activeData]);

  const sidebarItems = useMemo<SidebarItem[]>(() => {
    return generateSidebarItems(activeData.categories);
  }, [activeData]);

  // Pagination Logic
  const indexOfLastRow = currentPage * rowsPerPage;
  const indexOfFirstRow = indexOfLastRow - rowsPerPage;
  const currentRows = displayData.slice(indexOfFirstRow, indexOfLastRow);
  const totalPages = Math.ceil(displayData.length / rowsPerPage);

  // Handlers
  const toggleCategory = (categoryName: string): void => {
    setExpandedCategories((prev) => ({
      ...prev,
      [categoryName]: !prev[categoryName],
    }));
  };

  const toggleSubCategory = (key: string): void => {
    setExpandedSubCategories((prev) => ({
      ...prev,
      [key]: !prev[key],
    }));
  };

  const handleCategoryChange = (category: string): void => {
    setSelectedCategory(category);
    setCurrentPage(1);
    setDropdownOpen(false);
  };

  const getCoverageColor = (letter: string): string => {
    const colors: Record<string, string> = {
      S: "bg-pink-100 text-pink-600",
      R: "bg-orange-100 text-orange-600",
      N: "bg-blue-100 text-blue-600",
      D: "bg-red-100 text-red-600",
    };
    return colors[letter] || "bg-gray-100 text-gray-600";
  };

  return {
    // States
    selectedItems,
    sidebarOpen,
    setSidebarOpen,
    dropdownOpen,
    setDropdownOpen,
    expandedCategories,
    expandedSubCategories,
    selectedCategory,
    currentPage,
    setCurrentPage,

    // Computed Values
    currentRows,
    totalPages,
    sidebarItems,

    // Handlers
    toggleCategory,
    toggleSubCategory,
    handleCategoryChange,
    getCoverageColor,
  };
};
