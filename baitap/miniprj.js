let names = ["Laptop", "Phone", "Keyboard", "Monitor", "Mouse"];
let prices = [1200, 800, 300, 600, 150];
let stocks = [5, 0, 10, 3, 0];

while (true) {

    let choice = prompt(
        "===== Mời bạn nhập lựa chọn: =====\n" +
        "1. Lọc sản phẩm cao cấp (>500)\n" +
        "2. Kiểm định trạng thái dữ liệu\n" +
        "3. Phân tích giá trị vốn hóa\n" +
        "4. Giảm giá 10% toàn bộ sản phẩm\n" +
        "5. Tìm kiếm sản phẩm theo từ khóa\n" +
        "6. Báo cáo tình trạng tồn kho\n" +
        "7. Thoát\n" +
        "Nhập lựa chọn của bạn:"
    );

    switch (choice) {
        case "1":

            let premiumProducts = prices
                .map(function(price, index) {
                    return { price: price, index: index };
                })
                .filter(function(item) {
                    return item.price > 500;
                })
                .map(function(item) {
                    return names[item.index];
                });

            if (premiumProducts.length === 0) {
                alert("Không có sản phẩm cao cấp.");
            } else {
                alert("Sản phẩm cao cấp:\n" + premiumProducts.join("\n"));
            }
            break;

        case "2":

            let hasOutOfStock = stocks.some(function(stock) {
                return stock === 0;
            });

            let allAboveMinimum = prices.every(function(price) {
                return price > 100;
            });

            alert(
                "Có sản phẩm hết hàng: " + (hasOutOfStock ? "Có" : "Không") +
                "\nTất cả giá > 100: " + (allAboveMinimum ? "Đúng" : "Sai")
            );
            break;

        case "3":

            let totalValue = prices.reduce(function(total, price, index) {
                return total + price * stocks[index];
            }, 0);

            alert("Tổng giá trị kho: " + totalValue);
            break;

        case "4":

            prices = prices.map(function(price) {
                return Math.round(price * 0.9);
            });
            alert("Đã giảm giá 10% cho toàn bộ sản phẩm.");
            break;

        case "5":

            let keyword = prompt("Nhập từ khóa tìm kiếm:").toLowerCase();
            let results = names
                .map(function(name, index) {
                    return { name: name, index: index };
                })
                .filter(function(item) {
                    return item.name.toLowerCase().includes(keyword);
                });

            if (results.length === 0) {
                alert("Không tìm thấy sản phẩm.");
            } else {
                let output = "";
                results.forEach(function(item) {
                    output += item.name + " - " +
                              prices[item.index] + " - " +
                              stocks[item.index] + "\n";
                });
                alert(output);
            }
            break;

        case "6":

            let statusList = stocks.map(function(stock) {
                if (stock > 0) {
                    return "Còn hàng";
                } else {
                    return "Hết hàng";
                }
            });

            let report = "";
            names.forEach(function(name, index) {
                report += name + " - " + statusList[index] + "\n";
            });

            alert(report);
            break;

        case "7":
            alert("Đóng chương trình.");
            break;

        default:
            alert("Lựa chọn không hợp lệ. Vui lòng nhập lại!");
            continue;
    }

    if (choice === "7") {
        break;
    }
}