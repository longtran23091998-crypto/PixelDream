class Hero {
    // Hàm khởi tạo - Thiết lập trạng thái ban đầu bắt buộc
    constructor(name, hp, attackDamage) {
        this.name = name;
        this.hp = hp;
        this.attackDamage = attackDamage;
    }

    // Phương thức chủ động tấn công một đối tượng Hero khác (target)
    attack(target) {
        console.log(`${this.name} phóng chiêu tấn công ${target.name}!`);
        // Tương tác trực tiếp: Gọi phương thức nhận sát thương của đối tượng target
        target.takeDamage(this.attackDamage);
    }

    // Phương thức nội bộ tự quản lý và xử lý máu của chính mình
    takeDamage(amount) {
        this.hp -= amount;
        
        // Xử lý Edge Case: Khống chế máu không bị âm (Bảo vệ dữ liệu)
        if (this.hp < 0) {
            this.hp = 0;
        }
    }
}

// ==========================================
// THỰC THI VÀ VẬN HÀNH HỆ THỐNG (TEST PHASE)
// ==========================================

// 1. "Đúc" ra 2 đối tượng độc lập từ một bản thiết kế duy nhất
let arthur = new Hero("Arthur", 1000, 50);
let valhein = new Hero("Valhein", 80, 80); // Cố tình để máu thấp là 80 để test bộ lọc máu âm

console.log("--- TRẬN ĐẤU BẮT ĐẦU ---");
// 2. Cho Arthur tấn công Valhein phát thứ nhất (Sát thương 50 -> Valhein còn 30 HP)
arthur.attack(valhein); 

// 3. Cho Arthur tấn công Valhein phát thứ hai (Sát thương 50 -> 30 - 50 = -20 -> Khống chế về 0 HP)
arthur.attack(valhein); 

console.log(`Kết quả: Máu của Arthur = ${arthur.hp} HP | Máu của Valhein = ${valhein.hp} HP`);