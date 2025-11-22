// ===================== DỮ LIỆU MẪU =====================
let defaultStudents = [
  {
    mssv: "SV001",
    hoten: "Nguyen Van A",
    khoa: "CNTT",
    lop: "D21CQCN01",
    toa: "A",
    phong: "A101",
    ngayvao: "2023-09-05",
    trangthai: "Đang ở"
  },
  {
    mssv: "SV002",
    hoten: "Tran Thi B",
    khoa: "Kinh tế",
    lop: "D21QTKD02",
    toa: "B",
    phong: "B203",
    ngayvao: "2023-09-10",
    trangthai: "Đang ở"
  },
  {
    mssv: "SV003",
    hoten: "Le Van C",
    khoa: "Cơ khí",
    lop: "D21CK03",
    toa: "A",
    phong: "A202",
    ngayvao: "2023-10-01",
    trangthai: "Đang ở"
  },
  {
    mssv: "SV004",
    hoten: "Pham Thi D",
    khoa: "Ngôn ngữ Anh",
    lop: "D21NNA04",
    toa: "B",
    phong: "B105",
    ngayvao: "2023-09-07",
    trangthai: "Đang ở"
  },
  {
    mssv: "SV005",
    hoten: "Hoang Minh E",
    khoa: "Kiến trúc",
    lop: "D21KTA05",
    toa: "A",
    phong: "A303",
    ngayvao: "2023-09-12",
    trangthai: "Đang ở"
  },
  {
    mssv: "SV006",
    hoten: "Do Thi F",
    khoa: "Luật",
    lop: "D21L06",
    toa: "B",
    phong: "B302",
    ngayvao: "2023-09-15",
    trangthai: "Đang ở"
  },
  {
    mssv: "SV007",
    hoten: "Vo Van G",
    khoa: "Điện - Điện tử",
    lop: "D21D07",
    toa: "A",
    phong: "A405",
    ngayvao: "2023-09-20",
    trangthai: "Đang ở"
  },
  {
    mssv: "SV008",
    hoten: "Bui Thi H",
    khoa: "Tài chính - Ngân hàng",
    lop: "D21TC08",
    toa: "B",
    phong: "B404",
    ngayvao: "2023-09-18",
    trangthai: "Đang ở"
  },
  {
    mssv: "SV009",
    hoten: "Nguyen Hoang I",
    khoa: "Công nghệ thực phẩm",
    lop: "D21TP09",
    toa: "A",
    phong: "A506",
    ngayvao: "2023-09-25",
    trangthai: "Đang ở"
  },
  {
    mssv: "SV010",
    hoten: "Tran My J",
    khoa: "Thiết kế nội thất",
    lop: "D21NT10",
    toa: "B",
    phong: "B507",
    ngayvao: "2023-09-28",
    trangthai: "Đang đăng ký"
  }
];

// ===================== KHỞI TẠO DỮ LIỆU =====================
let students = JSON.parse(localStorage.getItem("students"));
if (!students || students.length === 0) {
  students = defaultStudents;
  localStorage.setItem("students", JSON.stringify(defaultStudents));
}

// ===================== LIÊN KẾT PHẦN TỬ HTML =====================
const tableBody = document.querySelector("#studentTable tbody");
const modal = document.getElementById("modal");
const form = document.getElementById("studentForm");
const btnAdd = document.getElementById("btnAdd");
const btnCancel = document.getElementById("btnCancel");
const btnClose = document.getElementById("btnClose");
const searchInput = document.getElementById("searchInput");
const filterToa = document.getElementById("filterToa");
const filterTrangThai = document.getElementById("filterTrangThai");

// ===================== HÀM HIỂN THỊ DỮ LIỆU =====================
function renderTable(list = students) {
  tableBody.innerHTML = "";
  list.forEach((sv, i) => {
    const row = document.createElement("tr");
    row.innerHTML = `
      <td>${sv.mssv}</td>
      <td>${sv.hoten}</td>
      <td>${sv.khoa}</td>
      <td>${sv.toa}</td>
      <td>${sv.phong}</td>
      <td>${sv.trangthai}</td>
      <td>
        <button onclick="editStudent(${i})" class="btn ghost">Sửa</button>
        <button onclick="deleteStudent(${i})" class="btn secondary">Xóa</button>
      </td>
    `;
    tableBody.appendChild(row);
  });
  localStorage.setItem("students", JSON.stringify(students));
}

// ===================== MỞ / ĐÓNG FORM =====================
btnAdd.onclick = () => {
  form.reset();
  document.getElementById("modalTitle").textContent = "Thêm sinh viên mới";
  modal.classList.remove("hidden");
};

btnCancel.onclick = btnClose.onclick = () => modal.classList.add("hidden");

// ===================== THÊM / SỬA SINH VIÊN =====================
form.onsubmit = (e) => {
  e.preventDefault();
  const data = {
    mssv: form.mssv.value.trim(),
    hoten: form.hoten.value.trim(),
    khoa: form.khoa.value.trim(),
    lop: form.lop.value.trim(),
    toa: form.toa.value,
    phong: form.phong.value.trim(),
    ngayvao: form.ngayvao.value,
    trangthai: form.trangthai.value,
  };

  if (!data.mssv || !data.hoten) {
    alert("Vui lòng nhập đầy đủ thông tin bắt buộc!");
    return;
  }

  const index = students.findIndex((x) => x.mssv === data.mssv);
  if (index === -1) {
    students.push(data);
    alert("Thêm hồ sơ thành công!");
  } else {
    students[index] = data;
    alert("Cập nhật hồ sơ thành công!");
  }

  renderTable();
  modal.classList.add("hidden");
};

// ===================== CHỈNH SỬA SINH VIÊN =====================
function editStudent(i) {
  const sv = students[i];
  Object.keys(sv).forEach((key) => {
    if (form[key]) form[key].value = sv[key];
  });
  document.getElementById("modalTitle").textContent = "Cập nhật hồ sơ sinh viên";
  modal.classList.remove("hidden");
}

// ===================== XÓA SINH VIÊN =====================
function deleteStudent(i) {
  if (confirm("Bạn có chắc muốn xóa hồ sơ này?")) {
    students.splice(i, 1);
    alert("Đã xóa thành công!");
    renderTable();
  }
}

// ===================== TÌM KIẾM + LỌC =====================
function filterData() {
  const keyword = searchInput.value.toLowerCase().trim();
  const toa = filterToa.value;
  const trangthai = filterTrangThai.value;

  const filtered = students.filter((sv) => {
    const matchKeyword =
      sv.hoten.toLowerCase().includes(keyword) || sv.mssv.toLowerCase().includes(keyword);
    const matchToa = toa ? sv.toa === toa : true;
    const matchTrangThai = trangthai ? sv.trangthai === trangthai : true;
    return matchKeyword && matchToa && matchTrangThai;
  });

  renderTable(filtered);
}

searchInput.addEventListener("input", filterData);
filterToa.addEventListener("change", filterData);
filterTrangThai.addEventListener("change", filterData);

// ===================== KHỞI CHẠY =====================
renderTable();
