export const HandgrowCompanySourcingLocators = {
  // Page header
  pageTitle: 'h1:has-text("Tìm kiếm nguồn cung")',
  pageSubtitle: 'p:has-text("Khám phá các nguồn nông sản chất lượng")',

  // Search & filter
  searchInput: 'input[placeholder="Tìm kiếm tên hợp tác xã"]',
  filterAllButton: 'button:has-text("Tất cả")',

  // Product listing
  productCardList: '.grid.grid-cols-1 > div.bg-white.rounded-2xl',
  productCardTitle: 'h3.font-semibold',
  productCardPrice: 'div.text-orange-600.font-bold',
  productCardCoopName: 'p.text-sm.text-neutral-500',
  productCount: 'p.text-sm.text-neutral-500:has-text("Tìm thấy")',
  contactButton: 'button:has-text("Liên hệ")',

  // Create purchase request button (header button)
  createRequestButton: 'button:has-text("Tạo yêu cầu mua")',

  // Modal
  modalTitle: 'h2:has-text("Tạo yêu cầu mua mới")',
  modalSubtitle: 'p:has-text("Điền thông tin chi tiết về yêu cầu của bạn")',
  closeModalButton: 'button:has(svg.lucide-x)',

  // Form fields
  productNameInput: 'input[placeholder="E.g: Arabica Coffee"]',
  quantityInput: 'input[placeholder="1000"]',
  unitSelect: 'select:has(option[value="kg"])',
  expectedPriceInput: 'input[placeholder="50000"]',
  deadlineInput: 'input[type="date"]',
  requirementsTextarea: 'textarea[placeholder*="Enter specific requirements"]',

  // Form buttons
  cancelButton: 'button:has-text("Cancel")',
  submitButton: 'button:has-text("Create Request")',
};
