import { useState } from "react";
function App() {
  const [list, setList] = useState([]);
  const [text, setText] = useState("");

  const addItem = () => {
    setList([...list, text]);
    setText(""); //chữ chỗ input sẽ mất khi add-value{text}
  };


 const [search, setSearch] = useState("");
  const data = ["An", "Bình", "Cường", "Dũng"];
  const filteredData = data.filter((item) =>
    item.toLowerCase().includes(search.toLowerCase())
  );




const [firstNum, setFirstNum] = useState("");
  const [secondNum, setSecondNum] = useState("");
  const [operator, setOperator] = useState("+");
  const [result, setResult] = useState("");

  const handleCompute = () => {
    // Chuyển đổi chuỗi nhập từ input thành số thực (float)
    const num1 = parseFloat(firstNum);
    const num2 = parseFloat(secondNum);

    // Kiểm tra nếu người dùng chưa nhập đủ số thì không tính
    if (isNaN(num1) || !firstNum || isNaN(num2) || !secondNum) {
      alert("Vui lòng nhập đầy đủ cả hai số!");
      return;
    }

    let res = 0;
    // Dựa vào phép tính được chọn để xử lý toán học
    switch (operator) {
      case "+":
        res = num1 + num2;
        break;
      case "-":
        res = num1 - num2;
        break;
      case "x": // hoặc "*"
        res = num1 * num2;
        break;
      case "÷": // hoặc "/"
        if (num2 === 0) {
          alert("Không thể chia cho số 0!");
          return;
        }
        res = num1 / num2;
        break;
      default:
        break;
    }

    // Cập nhật kết quả vào state để hiển thị lên màn hình
    setResult(res);
  };



  return (
    <>
      <div>
        <input
          type="text"
          value={text}
          onChange={(e) => setText(e.target.value)}
        ></input>
        <button onClick={addItem}>Add list</button>

        <h3>List Of Items</h3>

        {list.map((item, index) => (
          <p key={index}>{item}</p>
        ))}
      </div>


{/*search*/}
      <div>
        <input
          placeholder="Search..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        {filteredData.map((item, index) => (
          <p key={index}>{item}</p>
        ))}
      </div>





  {/*calculate*/}
  <div style={{ padding: "20px", fontFamily: "Arial", maxWidth: "300px" }}>
      <table style={{ width: "100%", borderSpacing: "10px" }}>
        <tbody>
          
          <tr>
            <td>First:</td>
            <td>
              <input
                type="number"
                value={firstNum}
                onChange={(e) => setFirstNum(e.target.value)}
              />
            </td>
          </tr>

          
          <tr>
            <td>Second:</td>
            <td>
              <input
                type="number"
                value={secondNum}
                onChange={(e) => setSecondNum(e.target.value)}
              />
            </td>
          </tr>

          
          <tr>
            <td>Operator:</td>
            <td>
              <select
                value={operator}
                onChange={(e) => setOperator(e.target.value)}
              >
                <option value="+">+</option>
                <option value="-">-</option>
                <option value="x">x</option>
                <option value="÷">÷</option>
              </select>
            </td>
          </tr>

         
          <tr>
            <td></td>
            <td>
              <button onClick={handleCompute}>Compute</button>
            </td>
          </tr>

          
          <tr>
            <td>Result:</td>
            <td>
              <input type="text" value={result} readOnly />
            </td>
          </tr>
        </tbody>
      </table>
    </div>
    </>
  );
}

export default App;
