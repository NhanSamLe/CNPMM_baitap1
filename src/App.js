import localStorageImage from './image/lol.jpg';
import './App.css';

function App() {
  return (
    <div className="App">
      <header className="App-header">
        <img src={localStorageImage} className="logo" alt="Avatar" />
        <p>
          Họ và tên : Lê Đào Nhân Sâm
        </p>
        <p>
          Lớp : 22110ST01
        </p>
        <p>
          Khoa : Công nghệ thông tin
        </p>
        <p>
          Giới tính : Nam
        </p>
        <p>
          Địa chỉ : 123 Đường ABC, Quận 1, TP.HCM
        </p>
        <p>
          Sở thích : Chơi game, đọc sách, du lịch
        </p>
        
      </header>
    </div>
  );
}

export default App;
