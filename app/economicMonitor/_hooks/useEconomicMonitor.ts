"use no memo";

import { useState, useMemo, useRef } from "react";
import { useVirtualizer } from "@tanstack/react-virtual";
import data from "@/app/_data/response1.json";
import data2 from "@/app/_data/response2.json";
import {
  TransformedDataItem,
  DataStructure,
  SidebarItem,
  ExpandedState,
} from "@/app/_types/dataTypes";
import { transformData, generateSidebarItems } from "@/app/_utils/helper";

export const useEconomicMonitor = () => {
  // UI State
  const [selectedItems] = useState<number>(0);
  const [sidebarOpen, setSidebarOpen] = useState<boolean>(false);
  const [dropdownOpen, setDropdownOpen] = useState<boolean>(false);
  const [isLoading, setIsLoading] = useState<boolean>(false); // NEW

  // Category State
  const [expandedCategories, setExpandedCategories] = useState<ExpandedState>(
    {}
  );
  const [expandedSubCategories, setExpandedSubCategories] =
    useState<ExpandedState>({});
  const [selectedCategory, setSelectedCategory] =
    useState<string>("India & States");

  // Ref for virtual scrolling
  const parentRef = useRef<HTMLDivElement>(null);

  // Data Processing
  const activeData = useMemo<DataStructure>(() => {
    return selectedCategory === "IMF" ? data2 : data;
  }, [selectedCategory]);

  const displayData = useMemo<TransformedDataItem[]>(() => {
    setIsLoading(true);
    const transformed = transformData(activeData.frequent);
    // Simulate processing time for large datasets
    setTimeout(() => setIsLoading(false), 100);
    return transformed;
  }, [activeData]);

  const sidebarItems = useMemo<SidebarItem[]>(() => {
    return generateSidebarItems(activeData.categories);
  }, [activeData]);

  // Virtual Scrolling Setup
  const rowVirtualizer = useVirtualizer({
    count: displayData.length,
    getScrollElement: () => parentRef.current,
    estimateSize: () => 73,
    overscan: 10,
  });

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
    setIsLoading(true);
    setSelectedCategory(category);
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
    isLoading,

    // Virtual Scrolling
    parentRef,
    rowVirtualizer,

    // Computed Values
    displayData,
    sidebarItems,

    // Handlers
    toggleCategory,
    toggleSubCategory,
    handleCategoryChange,
    getCoverageColor,
  };
};
