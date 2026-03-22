export const HandgrowCoopPostLocators = {
  pageTitle: 'h2:has-text("Bảng tin HTX")',
  marketplaceButton: 'button:has-text("Marketplace")',
  
  // Filter buttons - Scoped to the filter area
  filterAll: '.flex.gap-2.bg-white >> button:has-text("Tất cả")',
  filterAnnouncements: '.flex.gap-2.bg-white >> button:has-text("Thông báo")',
  filterCollections: '.flex.gap-2.bg-white >> button:has-text("Thu gom")',
  
  // Post creation
  whatsOnYourMindButton: 'button:has-text("Bạn đang nghĩ gì?")',
  createPostButton: 'button:has(svg.lucide-circle-plus)',
  
  // States
  loadingIndicator: 'text=Đang tải bảng tin...',
  
  // Stats
  totalPostsStat: '//p[text()="Tổng bài"]/preceding-sibling::p',
  collectionsStat: '//p[text()="Thu gom"]/preceding-sibling::p',
  notificationsStat: '//p[text()="Thông báo"]/preceding-sibling::p',
  
  // Sidebar
  upcomingCollectionsTitle: 'h3:has-text("Thu gom sắp tới")',
  noUpcomingCollectionsText: 'text=Chưa có đợt thu gom',

  // Create Post Modal - Scoped to the modal content
  modalTitle: 'h2:has-text("FEED.CREATE_POST")',
  closeModalButton: 'button:has(svg.lucide-x)',
  
  typeAnnouncementButton: '.grid.grid-cols-2 >> button:has-text("Thông báo")',
  typeCollectionButton: '.grid.grid-cols-2 >> button:has-text("Thu gom")',
  
  titleInput: 'input[placeholder="Nhập tiêu đề bài đăng..."]',
  productSelect: 'select',
  expectedDateInput: 'input[type="date"]',
  contentTextarea: 'textarea[placeholder="Nhập nội dung bài đăng..."]',
  
  addImageButton: 'button:has-text("Thêm ảnh")',
  fileInput: 'input[type="file"]',
  
  cancelButton: 'button:has-text("CANCEL")',
  submitButton: 'button:has-text("Đăng bài")',
};
