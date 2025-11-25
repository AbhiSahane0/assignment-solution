"use client";
import {
  Search,
  Database,
  Calendar,
  HelpCircle,
  ChevronLeft,
  ChevronDown,
  Bookmark,
  Share2,
  Filter,
  ShoppingCart,
  LineChart,
  MoreVertical,
  Download,
  BarChart3,
  Menu,
  X,
  CircleUser,
} from "lucide-react";
import { categoriesDropdownValues } from "@/app/_data/dropdownData";
import { useEconomicMonitor } from "@/app/economicMonitor/_hooks/useEconomicMonitor";

export default function EconomicMonitor() {
  const {
    selectedItems,
    sidebarOpen,
    setSidebarOpen,
    dropdownOpen,
    setDropdownOpen,
    expandedCategories,
    expandedSubCategories,
    selectedCategory,
    isLoading,
    parentRef,
    rowVirtualizer,
    displayData,
    sidebarItems,
    toggleCategory,
    toggleSubCategory,
    handleCategoryChange,
    getCoverageColor,
  } = useEconomicMonitor();

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Navigation Bar */}
      <nav className="bg-indigo-950 px-4 sm:px-6 py-3">
        <div className="max-w-full mx-auto flex items-center justify-between">
          {/* Logo */}
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-white rounded flex items-center justify-center">
              <Database className="w-5 h-5 text-indigo-950" />
            </div>
            <div className="text-white">
              <div className="font-bold text-lg">IndiaDataHub</div>
              <div className="text-xs text-gray-300 hidden sm:block">
                Data | Analytics | Intelligence
              </div>
            </div>
          </div>

          {/* Search Bar */}
          <div className="flex-1 max-w-md mx-4 sm:mx-8">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
              <input
                type="text"
                placeholder="Search records..."
                className="w-full pl-10 pr-4 py-2 rounded bg-white text-gray-800 focus:outline-none focus:ring-2 focus:ring-indigo-500"
              />
              <button className="absolute right-2 top-1/2 transform -translate-y-1/2 px-3 py-1 text-sm text-indigo-300 hover:text-indigo-500 cursor-pointer">
                Search
              </button>
            </div>
          </div>

          {/* Navigation Links */}
          <div className="flex items-center space-x-4 lg:space-x-6 text-white text-sm">
            <button className="flex items-center space-x-1 hover:text-gray-300 cursor-pointer">
              <span>Database</span>
              <ChevronDown className="w-3 h-3" />
            </button>
            <button className="hidden md:flex items-center space-x-1 hover:text-gray-300 cursor-pointer">
              <Calendar className="w-4 h-4" />
              <span>Calendar</span>
            </button>
            <button className="hidden md:flex items-center space-x-1 hover:text-gray-300 cursor-pointer">
              <HelpCircle className="w-4 h-4" />
              <span>Help</span>
            </button>
            <div className="w-8 h-8 bg-gray-300 rounded-full flex items-center justify-center cursor-pointer">
              <div className="w-6 h-6 bg-indigo-200 rounded-full">
                <CircleUser className="text-purple-500" />
              </div>
            </div>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <div className="flex relative h-[calc(100vh-64px)] overflow-hidden">
        {/* Mobile Sidebar Overlay */}
        {sidebarOpen && (
          <div
            className="fixed inset-0 bg-black bg-opacity-50 z-40 lg:hidden"
            onClick={() => setSidebarOpen(false)}
          ></div>
        )}

        {/* Sidebar */}
        <aside
          className={`
          fixed lg:static inset-y-0 left-0 z-50
          w-72 bg-white border-r border-gray-200 flex flex-col
          transform transition-transform duration-300 ease-in-out
          ${
            sidebarOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"
          }
        `}
        >
          {/* Close button for mobile */}
          <button
            className="lg:hidden absolute top-4 right-4 p-2 hover:bg-gray-100 rounded z-10"
            onClick={() => setSidebarOpen(false)}
          >
            <X className="w-5 h-5" />
          </button>

          {/* Category Dropdown - Fixed at top */}
          <div className="p-4 border-b border-gray-200 shrink-0">
            <div className="bg-blue-100 rounded-lg p-3 cursor-pointer">
              <div className="text-xs text-gray-600 mb-1">Category:</div>
              <div className="relative">
                <div
                  className="flex items-center justify-between cursor-pointer"
                  onClick={() => setDropdownOpen(!dropdownOpen)}
                >
                  <span className="font-semibold text-indigo-950">
                    {selectedCategory}
                  </span>
                  <ChevronDown className="w-4 h-4 text-indigo-950" />
                </div>

                {dropdownOpen && (
                  <div className="absolute mt-2 w-full bg-white border rounded shadow-2xl z-50 border-gray-300">
                    {categoriesDropdownValues.map((item) => (
                      <div
                        key={item}
                        className="px-3 py-2 text-sm hover:bg-gray-100 cursor-pointer"
                        onClick={() => handleCategoryChange(item)}
                      >
                        {item}
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Sidebar Menu - Scrollable */}
          <div className="flex-1 overflow-y-auto p-4">
            <div className="space-y-1">
              {sidebarItems.map((item, index) => (
                <div key={index}>
                  {/* Main Category */}
                  <div
                    className={`flex items-center justify-between px-3 py-2.5 rounded cursor-pointer hover:bg-gray-50 ${
                      item.name === "Homepage" ? "font-semibold" : ""
                    }`}
                    onClick={() => item.hasSubmenu && toggleCategory(item.name)}
                  >
                    <div className="flex items-center space-x-2 flex-1">
                      {item.hasSubmenu && (
                        <ChevronLeft
                          className={`w-4 h-4 text-gray-400 transition-transform ${
                            expandedCategories[item.name]
                              ? "rotate-90"
                              : "rotate-180"
                          }`}
                        />
                      )}
                      <span className="text-sm text-gray-700">{item.name}</span>
                    </div>
                    {item.hasIcon && (
                      <BarChart3 className="w-4 h-4 text-indigo-600" />
                    )}
                  </div>

                  {/* SubCategories */}
                  {item.hasSubmenu && expandedCategories[item.name] && (
                    <div className="ml-6 mt-1 space-y-1">
                      {item.subItems.map((subItem, subIndex) => (
                        <div key={subIndex}>
                          {/* SubCategory */}
                          <div
                            className="flex items-center justify-between px-3 py-2 rounded cursor-pointer hover:bg-gray-50"
                            onClick={() =>
                              subItem.hasSubItems &&
                              toggleSubCategory(`${item.name}-${subItem.name}`)
                            }
                          >
                            <div className="flex items-center space-x-2 flex-1">
                              {subItem.hasSubItems && (
                                <ChevronLeft
                                  className={`w-3 h-3 text-gray-400 transition-transform ${
                                    expandedSubCategories[
                                      `${item.name}-${subItem.name}`
                                    ]
                                      ? "rotate-90"
                                      : "rotate-180"
                                  }`}
                                />
                              )}
                              <span className="text-xs text-gray-600">
                                {subItem.name}
                              </span>
                            </div>
                          </div>

                          {/* Nested Items */}
                          {subItem.hasSubItems &&
                            expandedSubCategories[
                              `${item.name}-${subItem.name}`
                            ] && (
                              <div className="ml-6 mt-1 space-y-1">
                                {subItem.nestedItems.map(
                                  (nestedItem, nestedIndex) => (
                                    <div
                                      key={nestedIndex}
                                      className="px-3 py-1.5 rounded cursor-pointer hover:bg-gray-50"
                                    >
                                      <span className="text-xs text-gray-500">
                                        {nestedItem}
                                      </span>
                                    </div>
                                  )
                                )}
                              </div>
                            )}
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </aside>

        {/* Main Content Area */}
        <main className="flex-1 p-3 sm:p-4 lg:p-6 overflow-y-auto">
          {/* Header */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-4 sm:mb-6 space-y-3 sm:space-y-0">
            <div className="flex items-center space-x-2 sm:space-x-3">
              <button
                className="lg:hidden p-2 hover:bg-gray-100 rounded"
                onClick={() => setSidebarOpen(true)}
              >
                <Menu className="w-5 h-5" />
              </button>
              <button className="hidden sm:block p-2 hover:bg-gray-100 rounded">
                <ChevronLeft className="w-5 h-5 cursor-pointer" />
              </button>
              <h1 className="text-xl sm:text-2xl font-bold text-gray-800">
                Economic Monitor
              </h1>
            </div>

            <div className="flex items-center space-x-1 sm:space-x-2 overflow-x-auto pb-2 sm:pb-0">
              <button className="p-2 hover:bg-gray-100 rounded shrink-0">
                <Search className="w-4 h-4 sm:w-5 sm:h-5 text-gray-600 cursor-pointer" />
              </button>
              <button className="p-2 hover:bg-gray-100 rounded shrink-0">
                <Bookmark className="w-4 h-4 sm:w-5 sm:h-5 text-gray-600 cursor-pointer" />
              </button>
              <button className="p-2 hover:bg-gray-100 rounded shrink-0">
                <Filter className="w-4 h-4 sm:w-5 sm:h-5 text-gray-600 cursor-pointer" />
              </button>
              <div className="px-2 sm:px-3 py-1.5 sm:py-2 bg-gray-100 rounded text-xs sm:text-sm shrink-0">
                Selected ({selectedItems})
              </div>
              <button className="p-2 hover:bg-gray-100 rounded shrink-0">
                <ShoppingCart className="w-4 h-4 sm:w-5 sm:h-5 text-gray-600 cursor-pointer" />
              </button>
              <button className="hidden sm:block p-2 hover:bg-gray-100 rounded shrink-0">
                <Share2 className="w-4 h-4 sm:w-5 sm:h-5 text-gray-600 cursor-pointer" />
              </button>
              <button className="px-3 sm:px-4 py-1.5 sm:py-2 bg-indigo-950 text-white rounded flex items-center space-x-1 sm:space-x-2 text-xs sm:text-sm hover:bg-indigo-900 shrink-0">
                <LineChart className="w-3 h-3 sm:w-4 sm:h-4 cursor-pointer" />
                <span className="hidden sm:inline cursor-pointer">
                  View Graph
                </span>
                <span className="sm:hidden cursor-pointer">Graph</span>
              </button>
            </div>
          </div>

          {/* Loading State */}
          {isLoading && (
            <div className="flex justify-center items-center py-8">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-950"></div>
            </div>
          )}

          {/* Virtualized Table */}
          {!isLoading && (
            <div className="bg-white rounded-lg shadow overflow-hidden">
              <div className="overflow-x-auto">
                {/* Table Header */}
                <div className="bg-gray-50 border-b border-gray-200">
                  <div className="flex min-w-[640px]">
                    <div className="flex-1 px-3 sm:px-4 py-2 sm:py-3">
                      <div className="font-semibold text-xs sm:text-sm text-gray-700">
                        New Releases{" "}
                        <span className="text-indigo-600">
                          ({displayData.length})
                        </span>
                      </div>
                    </div>
                    <div className="w-24 px-3 sm:px-4 py-2 sm:py-3 text-xs sm:text-sm font-semibold text-gray-700">
                      Frequency
                    </div>
                    <div className="w-24 px-3 sm:px-4 py-2 sm:py-3 text-xs sm:text-sm font-semibold text-gray-700">
                      Unit
                    </div>
                    <div className="w-32 px-3 sm:px-4 py-2 sm:py-3 text-xs sm:text-sm font-semibold text-gray-700">
                      Source
                    </div>
                    <div className="w-32 px-3 sm:px-4 py-2 sm:py-3 text-xs sm:text-sm font-semibold text-gray-700">
                      Coverage
                    </div>
                    <div className="w-32 px-3 sm:px-4 py-2 sm:py-3 text-xs sm:text-sm font-semibold text-gray-700">
                      Actions
                    </div>
                  </div>
                </div>

                {/* Virtual Scrolling Container */}
                <div
                  ref={parentRef}
                  className="overflow-auto"
                  style={{ height: "600px" }}
                >
                  <div
                    style={{
                      height: `${rowVirtualizer.getTotalSize()}px`,
                      width: "100%",
                      position: "relative",
                    }}
                  >
                    {rowVirtualizer.getVirtualItems().map((virtualRow) => {
                      const item = displayData[virtualRow.index];
                      return (
                        <div
                          key={virtualRow.key}
                          data-index={virtualRow.index}
                          ref={rowVirtualizer.measureElement}
                          className="absolute top-0 left-0 w-full border-b border-gray-200 hover:bg-gray-50"
                          style={{
                            transform: `translateY(${virtualRow.start}px)`,
                          }}
                        >
                          <div className="flex min-w-[640px]">
                            <div className="flex-1 px-3 sm:px-4 py-3 sm:py-4">
                              <div className="font-medium text-xs sm:text-sm text-gray-800 mb-1">
                                {item.title}
                              </div>
                              <div className="text-xs text-blue-600">
                                {item.category}
                              </div>
                            </div>
                            <div className="w-24 px-3 sm:px-4 py-3 sm:py-4">
                              <div className="text-xs sm:text-sm text-gray-700">
                                {item.frequency}
                              </div>
                            </div>
                            <div className="w-24 px-3 sm:px-4 py-3 sm:py-4">
                              <div className="text-xs sm:text-sm text-gray-700">
                                {item.unit}
                              </div>
                            </div>
                            <div className="w-32 px-3 sm:px-4 py-3 sm:py-4">
                              <div className="text-xs sm:text-sm text-gray-700">
                                {item.source}
                              </div>
                            </div>
                            <div className="w-32 px-3 sm:px-4 py-3 sm:py-4">
                              <div className="flex flex-wrap gap-1">
                                {item.coverage.map((letter, idx) => (
                                  <span
                                    key={idx}
                                    className={`px-1.5 sm:px-2 py-0.5 sm:py-1 rounded text-xs font-medium ${getCoverageColor(
                                      letter
                                    )}`}
                                  >
                                    {letter}
                                  </span>
                                ))}
                              </div>
                            </div>
                            <div className="w-32 px-3 sm:px-4 py-3 sm:py-4">
                              <div className="flex items-center space-x-1 sm:space-x-2">
                                <button className="p-1 sm:p-1.5 hover:bg-gray-100 rounded">
                                  <Bookmark className="w-3 h-3 sm:w-4 sm:h-4 text-gray-400 cursor-pointer" />
                                </button>
                                <button className="p-1 sm:p-1.5 hover:bg-gray-100 rounded">
                                  <Download className="w-3 h-3 sm:w-4 sm:h-4 text-indigo-600 cursor-pointer" />
                                </button>
                                <button className="hidden sm:block p-1.5 hover:bg-gray-100 rounded">
                                  <Share2 className="w-4 h-4 text-gray-400 cursor-pointer" />
                                </button>
                                <button className="p-1 sm:p-1.5 hover:bg-gray-100 rounded">
                                  <MoreVertical className="w-3 h-3 sm:w-4 sm:h-4 text-gray-400 cursor-pointer" />
                                </button>
                              </div>
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>
            </div>
          )}
        </main>
      </div>
    </div>
  );
}
