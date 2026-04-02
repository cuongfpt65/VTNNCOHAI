/**
 * Chuẩn hóa tên file từ định dạng "ram-do.jpg" thành "ram do"
 * Loại bỏ đuôi file và thay thế dấu gạch ngang bằng khoảng trắng
 */
export const normalizeImageName = (filename: string): string => {
    // Loại bỏ đuôi file
    const nameWithoutExt = filename.split('.').slice(0, -1).join('.');
    
    // Thay thế dấu gạch ngang bằng khoảng trắng
    return nameWithoutExt.replace(/-/g, ' ');
};

/**
 * Chuẩn hóa chuỗi tìm kiếm (xóa khoảng trắng thừa, chuyển thành chữ thường)
 */
export const normalizeSearchQuery = (query: string): string => {
    return query.trim().toLowerCase();
};
