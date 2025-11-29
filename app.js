// 通过 Google Apps Script 调用服务器端函数获取数据
function loadSummaryData() {
  google.script.run.withSuccessHandler(displaySummary).getSummaryData();
}

// 处理返回的数据显示在表格中
function displaySummary(data) {
  const tableBody = document.getElementById("summaryTable").getElementsByTagName("tbody")[0];
  tableBody.innerHTML = ""; // 清空现有数据
  document.getElementById("loading").style.display = "none"; // 隐藏加载信息

  data.forEach(function (student) {
    const row = tableBody.insertRow();
    row.insertCell(0).textContent = student.id;
    row.insertCell(1).textContent = student.name;
    row.insertCell(2).textContent = student.totalBonus;
  });
}

// 页面加载时调用函数加载数据
window.onload = loadSummaryData;
