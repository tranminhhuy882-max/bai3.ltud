const express = require("express");
const app = express();

app.set("view engine", "ejs");
app.set("views", "./views");
app.use(express.static("public"));

const items = [
  {
  id: 1,
  name: "Phở Bò",
  description: "Món nước truyền thống Việt Nam",
  price: 50000,
  hot: true,
  image: "/images/anhpho.jpg",

  // 👇 THÊM 2 CÁI NÀY
  ingredients: ["Bánh phở", "Thịt bò", "Xương bò", "Hành", "Gừng"],

  recipe: [
    "Ninh xương bò lấy nước",
    "Thêm gia vị",
    "Trụng bánh phở",
    "Cho thịt vào tô",
    "Chan nước dùng"
  ]
},
  {
    id: 2,
    name: "Bánh Mì",
    description: "Món ăn nhanh nổi tiếng",
    price: 25000,
    hot: false,
    image: "/images/banhmi.jpg",
    ingredients: ["Bánh mì", "Thịt", "Rau", "Dưa leo"],
    recipe: ["Cắt bánh", "Cho nhân", "Thêm rau", "Ăn"]
  },
  {
    id: 3,
    name: "Bún Bò Huế",
    description: "Món cay miền Trung",
    price: 45000,
    hot: true,
    image: "/images/bunbo.jpg",
    ingredients: ["Bún", "Thịt bò", "Giò", "Ớt"],
    recipe: ["Nấu nước", "Cho bún", "Thêm thịt"]
  },
  {
    id: 4,
    name: "Cơm Tấm",
    description: "Đặc sản Sài Gòn",
    price: 40000,
    hot: false,
    image: "/images/comtam.jpg",
    ingredients: ["Cơm", "Sườn", "Trứng"],
    recipe: ["Nướng sườn", "Nấu cơm", "Trình bày"]
  },
  {
    id: 5,
    name: "Gỏi Cuốn",
    description: "Món ăn thanh mát",
    price: 30000,
    hot: true,
    image: "/images/goicuon.jpg",
    ingredients: ["Bánh tráng", "Tôm", "Rau"],
    recipe: ["Cuốn nguyên liệu", "Chấm nước mắm"]
  }
];

app.get("/", (req, res) => {
  res.render("index", { title: "Trang chủ" });
});

app.get("/list", (req, res) => {
  res.render("list", { title: "Danh sách món ăn", items });
});

app.get("/contact", (req, res) => {
  res.render("contact", { title: "Liên hệ" });
});

app.get("/detail/:id", (req, res) => {
  const id = parseInt(req.params.id);
  const item = items.find(x => x.id === id);

  if (!item) return res.send("Không tìm thấy");

  res.render("detail", { title: "Chi tiết", item });
});

app.listen(3000, () => {
  console.log("Server chạy: http://localhost:3000");
});