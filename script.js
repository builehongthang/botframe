let rowCount = 0;

function addInputRow(type) {
    rowCount++;
    const container = document.getElementById('input-container');
    const display = document.getElementById('chat-display');

    // Tạo Input bên trái
    const rowId = `row-${rowCount}`;
    const row = document.createElement('div');
    row.className = 'input-row';
    row.id = rowId;
    row.innerHTML = `
        <label>${type === 'bot' ? '🤖 BOT' : '👤 NGƯỜI DÙNG'}</label>
        <input type="text" placeholder="Nhập tin nhắn..." oninput="updateChat('${rowId}', this.value)">
    `;
    container.appendChild(row);

    // Tạo Bubble bên phải
    const bubble = document.createElement('div');
    bubble.id = `bubble-${rowId}`;
    bubble.className = `bubble ${type}-bubble`;
    bubble.innerText = "...";
    display.appendChild(bubble);

    // Cuộn sidebar xuống dòng mới nhất
    row.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    
    // Cuộn điện thoại xuống tin mới nhất
    display.scrollTop = display.scrollHeight;
}

// Cập nhật hàm updateChat để cuộn mượt hơn
function updateChat(rowId, value) {
    const bubble = document.getElementById(`bubble-${rowId}`);
    if (bubble) {
        bubble.innerText = value || "...";
        const display = document.getElementById('chat-display');
        // Sử dụng scrollTo với behavior smooth
        display.scrollTo({
            top: display.scrollHeight,
            behavior: 'smooth'
        });
    }
}