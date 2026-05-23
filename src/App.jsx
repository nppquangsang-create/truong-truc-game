import React, { useState, useEffect } from 'react';

export default function App() {
  // --- DATABASE CÂU HỎI MỞ RỘNG ---
  const questionsDatabase = [
    {
      question: 'Viewer hỏi: “Bạn thường ăn gì để no?”',
      answers: ['Tý bún, tý rau', 'Sushi Nhật', 'Bò dát vàng', 'Pizza hải sản'],
      correct: 0, reward: 50,
    },
    {
      question: 'Viewer hỏi: “Bạn sống như thế nào?”',
      answers: ['Sống hưởng thụ', 'Sống tình cảm', 'Sống cô độc', 'Sống im lặng'],
      correct: 1, reward: 40,
    },
    {
      question: 'Viewer hỏi: “Bạn cần bao nhiêu người?”',
      answers: ['100 người', '10 người', 'Không cần đông, 1 mình thôi', 'Cả thành phố'],
      correct: 2, reward: 70,
    },
    {
      question: 'Viewer hỏi: “Anh em sống bằng gì?”',
      answers: ['Tiền bạc', 'Tình cảm', 'Danh vọng', 'Xe hơi'],
      correct: 1, reward: 60,
    },
    {
      question: 'Viewer hỏi: “Nón Sơn có loại 15k không anh?”',
      answers: ['Chỉ có lá chuối thôi em', 'Có em', 'Để anh giảm giá', 'Free luôn em'],
      correct: 0, reward: 80,
    },
    {
      question: 'Viewer hỏi: “Bạn xử lý nhanh không?”',
      answers: ['Chưa đầy nửa phút', '3 tiếng', '1 ngày', 'Không biết'],
      correct: 0, reward: 70,
    },
    {
      question: 'Viewer hỏi: “Anh em tới thì sao?”',
      answers: ['Cứ đến tự nhiên', 'Đặt lịch trước', 'Chờ ngoài cửa', 'Không tiếp'],
      correct: 0, reward: 50,
    },
    {
      question: 'TRUONG TRUC thích ăn gì?',
      answers: ['Sushi', 'Bò dát vàng', 'Tý bún, tý rau', 'Pizza'],
      correct: 2, reward: 40,
    },
    {
      question: '“Tụi anh sống bằng...?”',
      answers: ['Wifi', 'Tình cảm', 'Điện thoại', 'TikTok'],
      correct: 1, reward: 50,
    },
    {
      question: 'TRUONG TRUC cần gì để xử lý người khác?',
      answers: ['10 người', 'Dao kiếm', '1 cái cóc và 1 cái thìa', '1 đội quân'],
      correct: 2, reward: 80,
    },
    {
      question: '“Có thể tao xử lý mày chưa đầy...?”',
      answers: ['1 giờ', 'Nửa phút', '10 phút', '1 ngày'],
      correct: 1, reward: 70,
    },
    {
      question: '“Khi ăn uống xong thì điều gì còn mãi mãi?”',
      answers: ['Tiền bạc', 'Tình cảm anh em', 'Món ăn', 'Bill quán'],
      correct: 1, reward: 80,
    },
    {
      question: 'TRUONG TRUC thường rủ gì khi đi ăn?',
      answers: ['Buffet', 'Tý bún đi em', 'Hải sản VIP', 'Trà sữa'],
      correct: 1, reward: 40,
    },
    {
      question: '“TRUONG TRUC nói ‘cứ đến...’ gì?”',
      answers: ['Trả bill', 'Tự nhiên', 'Đúng giờ', 'Mang tiền'],
      correct: 1, reward: 50,
    },
    {
      question: '“Tốt nhất là mày...?”',
      answers: ['Đi ăn', 'Cút mẹ ra ngoài đi', 'Đi ngủ', 'Đứng yên'],
      correct: 1, reward: 80,
    },
    {
      question: '“Một bữa cơm vài triệu ngày mai đi đâu là hết?”',
      answers: ['Công viên', 'Toilet', 'Quán net', 'Bến tàu'],
      correct: 1, reward: 100,
    },
    {
      question: '“Nói ít thôi, vì sao?”',
      answers: ['Đi ngủ', 'Ăn cơm', 'Đau đầu lắm', 'Bye em'],
      correct: 2, reward: 50,
    },
    {
      question: '“Tình cảm anh em là...?”',
      answers: ['Giả dối', 'Mãi mãi', 'Tạm thời', 'Hết nhanh'],
      correct: 1, reward: 50,
    },
    {
      question: '“15k thì chỉ có...?”',
      answers: ['Nón Sơn', 'Dép tổ ong', 'Lá chuối', 'Ví da'],
      correct: 2, reward: 70,
    },
    {
      question: 'TRUONG TRUC bán hàng ở địa chỉ nào?',
      answers: ['66D Nguyễn Sỹ Sách', '66B Nguyễn Sỹ Sách', '68B Nguyễn Sỹ Sách', '99 Nguyễn Sỹ Sách'],
      correct: 1, reward: 60,
    }
  ];

  const foodsData = [
    { name: 'Tý bún, tý rau', stomach: 20, price: 15, icon: '🥗' },
    { name: 'Két bia cỏ', stomach: 25, price: 60, icon: '🍺' },
    { name: 'Nồi lẩu anh em', stomach: 35, price: 90, icon: '🍲' },
    { name: 'Thịt cầy tơ / Cua biển', stomach: 40, price: 150, icon: '🦀' },
  ];

  // --- STATES CHUNG ---
  const [screen, setScreen] = useState('menu');
  const [gold, setGold] = useState(200);
  const [stomach, setStomach] = useState(100);
  const [combo, setCombo] = useState(0);
  const [currentQuestionsList, setCurrentQuestionsList] = useState([]);
  const [questionIndex, setQuestionIndex] = useState(0);
  const [message, setMessage] = useState('');
  const [billMessage, setBillMessage] = useState('');
  const [gameOver, setGameOver] = useState(false);
  const [gameOverReason, setGameOverReason] = useState('');
  const [currentBill, setCurrentBill] = useState(0);
  const [liveTimer, setLiveTimer] = useState(20);
  const [soundEnabled, setSoundEnabled] = useState(true);
  const [volume, setVolume] = useState(80);

  // --- STATES PHI VỤ ĐUA XE ---
  const [lane, setLane] = useState(1);
  const [level, setLevel] = useState(0); 
  const [objects, setObjects] = useState([]);
  const [copLane, setCopLane] = useState(1);
  const [copDistance, setCopDistance] = useState(15);
  const [quote, setQuote] = useState("");
  const [stage3Timer, setStage3Timer] = useState(0);
  const [stage3Gold, setStage3Gold] = useState(0); 
  const [chaseStatus, setChaseStatus] = useState('🏃 Chạy bộ trốn công an!');
  
  const [slowEffect, setSlowEffect] = useState(false); 
  const [shakeEffect, setShakeEffect] = useState(false);

  const playerForms = ["🚶", "🏍️", "🚗", "🚁"];
  const policeForms = ["👮", "🚓", "🚔", "🚁"];
  
  const obstacleConfig = [
    { icon: "🚧", type: "barrier", height: 40 },
    { icon: "👮", type: "cop_traffic", height: 40 },
    { icon: "🚶", type: "citizen", height: 40 },
    { icon: "🕳️", type: "pothole", height: 30 },
    { icon: "🚛", type: "truck", height: 100 }
  ];

  const quotes = ["Một mình một ngựa 😆", "Đua xe gắt quá đại ca ơi! 🔥", "Tý bún tý rau làm sao đuổi kịp!", "Người thật việc thật 😆", "Đạp lút ga đi đại ca!"];

  const [chatMessages, setChatMessages] = useState([
    { id: 1, user: 'Tú_Sứt', text: 'Cút ra ngoài đi Phương!' },
    { id: 2, user: 'Đại_Đại', text: 'Nói đạo lý quá chuẩn đại ca ơi!' },
    { id: 3, user: 'Hùng_Mạnh', text: 'Anh Trường mãi đỉnh! 🔥' }
  ]);

  const playSound = (src) => {
    if (!soundEnabled) return;
    const audio = new Audio(src);
    audio.volume = volume / 100;
    audio.play().catch(() => {});
  };

  const startNewLiveStream = () => {
    const shuffled = [...questionsDatabase].sort(() => Math.random() - 0.5);
    setCurrentQuestionsList(shuffled);
    setQuestionIndex(0);
    setLiveTimer(20);
    setCombo(0);
    setMessage('');
    setScreen('live');
  };

  const startStage3 = () => {
    setLane(1);
    setCopLane(1);
    setCopDistance(15);
    setObjects([]);
    setStage3Timer(0);
    setStage3Gold(0); 
    setLevel(0);
    setSlowEffect(false);
    setShakeEffect(false);
    setChaseStatus('🏃 Chạy bộ trốn công an!');
    setScreen('stage3_play');
    setGameOver(false);
  };

  const currentQuestion = currentQuestionsList[questionIndex] || questionsDatabase[0];

  useEffect(() => {
    if (screen === 'live' && stomach > 0) {
      const chatInterval = setInterval(() => {
        const users = ['Tú_Sứt', 'Hùng_Mạnh', 'Linh_Xinh', 'Đại_Đại', 'Phương_Cút', 'Minh_Xã_Hội', 'Khánh_Bầu', 'Vinh_Râu'];
        const texts = [
          'Cút mẹ ra ngoài đi Phương!', 
          'Nói đạo lý quá chuẩn đại ca!', 
          'Anh Trường mãi đỉnh! 🔥', 
          'Hóng phi vụ trốn công an quá!', 
          'Quần đen size 33 còn hàng không anh?', 
          'Chốt luôn cái thắt lưng cá sấu đại ca ơi!',
          'Uy tín tạo nên thương hiệu!',
          'Sống tình cảm quá anh trai ơi!'
        ];
        
        const newChat = {
          id: Date.now() + Math.random(),
          user: users[Math.floor(Math.random() * users.length)],
          text: texts[Math.floor(Math.random() * texts.length)]
        };
        
        setChatMessages(prev => [...prev, newChat].slice(-5));
      }, 1200);
      
      return () => clearInterval(chatInterval);
    }
  }, [screen, stomach]);

  useEffect(() => {
    let interval;
    if (screen === 'live' && currentQuestionsList.length > 0 && stomach > 0) {
      interval = setInterval(() => {
        setLiveTimer((prev) => {
          if (prev <= 1) {
            playSound('/wrong.mp3');
            setQuestionIndex((current) => (current + 1) % currentQuestionsList.length);
            setCombo(0);
            setMessage('⏳ HẾT GIỜ! FAN RỜI LIVE!');
            setTimeout(() => setMessage(''), 1500);
            return 20;
          }
          return prev - 1;
        });
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [screen, questionIndex, currentQuestionsList, stomach]);

  const answerQuestion = (index) => {
    if (stomach <= 0) return;

    if (index === currentQuestion.correct) {
      const nextCombo = combo + 1;
      setCombo(nextCombo);
      let multiplier = 1;
      if (nextCombo >= 10) multiplier = 20;
      else if (nextCombo >= 5) multiplier = 10;

      playSound('/correct.mp3');
      setGold(g => g + (currentQuestion.reward * multiplier));
      setMessage(`🔥 CHÍNH XÁC! +${currentQuestion.reward * multiplier} VÀNG`);
    } else {
      playSound('/wrong.mp3');
      setCombo(0);
      setMessage('💀 SAI RỒI! CÚT RA NGOÀI!');
    }

    const nextStomach = Math.max(0, stomach - 7);
    setStomach(nextStomach);

    if (nextStomach <= 0) {
      setMessage('🚨 DẠ DÀY ĐÃ CẠN! HÃY ĐI ĂN!');
    } else {
      setTimeout(() => {
        setQuestionIndex((questionIndex + 1) % currentQuestionsList.length);
        setLiveTimer(20);
        setMessage('');
      }, 1500);
    }
  };

  const eatFood = (food) => {
    if (stomach >= 100) return setBillMessage('🍗 No quá rồi đại ca, tính tiền thôi!');
    setStomach(s => Math.min(100, s + food.stomach));
    setCurrentBill(b => b + food.price);
    setBillMessage(`🛒 Đã gọi ${food.name}. Tổng bill: ${currentBill + food.price} vàng.`);
  };

  // --- 🔥 SỬA LỖI: TÍNH TIỀN XONG TỰ ĐỘNG CHUYỂN MÀN CHƠI ĐUA XE LUÔN ---
  const handleCheckout = () => {
    if (Math.round(stomach) < 95) {
      alert('Đại ca phải ăn gần no căng bụng (trên 95%) mới có sức đi làm phi vụ trốn chạy chứ!');
      return;
    }

    const isInvited = Math.random() < 0.6;
    if (isInvited) {
      alert('😎 Gài bạn thành công! "Ok đi em!" - Đại ca được miễn phí suất ăn và phóng xe trốn chạy!');
    } else {
      if (gold < currentBill) {
        setGameOverReason("Không đủ tiền trả hóa đơn rồi đại ca!");
        setGameOver(true);
        return;
      }
      setGold(g => g - currentBill);
      alert(`🍜 Bạn đã tự thanh toán ${currentBill} vàng dứt khoát! Mau phóng xe trốn chạy thôi!`);
    }

    setCurrentBill(0);
    setBillMessage('');
    startStage3(); // Kích hoạt chạy màn đua xe ngay lập tức!
  };

  useEffect(() => {
    if (screen !== 'stage3_play') return;
    const follow = setTimeout(() => setCopLane(lane), 180); 
    return () => clearTimeout(follow);
  }, [lane, screen]);

  useEffect(() => {
    if (screen !== 'stage3_play') return;
    const q = setInterval(() => {
      setQuote(quotes[Math.floor(Math.random() * quotes.length)]);
      setTimeout(() => setQuote(""), 2000);
    }, 5000);
    return () => clearInterval(q);
  }, [screen]);

  // --- ĐỔI PHƯƠNG TIỆN THEO COIN MÓN ĂN NHẶT ĐƯỢC ---
  useEffect(() => {
    if (screen !== 'stage3_play') return;

    if (stage3Gold >= 1500) {
      setLevel(3);
      setChaseStatus('🚁 TRỰC THĂNG ĐẠI CA (>=1500 COIN)! CẢNH SÁT HUY ĐỘNG TRỰC THĂNG TRUY QUÉT!');
    } else if (stage3Gold >= 800) {
      setLevel(2);
      setChaseStatus('🚗 Ô TÔ GA LÚT GA (>=800 COIN)! CẢNH SÁT ĐI XE ĐẶC CHỦNG VÂY RÁP!');
    } else if (stage3Gold >= 300) {
      setLevel(1);
      setChaseStatus('🏍️ XE MÁY BỐC ĐẦU (>=300 COIN)! CẢNH SÁT ĐUỔI THEO BẰNG XE TUẦN TRA!');
    } else {
      setLevel(0);
      setChaseStatus('🏃 Chạy bộ trốn công an! Hãy ăn bún rau, cua biển, lẩu để tích coin lên đời xe!');
    }
  }, [stage3Gold, screen]);

  // --- 🔥 SỬA LỖI GAME LOOP: FIX CHƯỚNG NGẠI VẬT RƠI LIÊN TỤC VÀ ĐỀU ĐẶN ---
  useEffect(() => {
    if (screen !== 'stage3_play' || gameOver) return;

    const loop = setInterval(() => {
      setStage3Timer(t => {
        const next = t + 0.05;
        if (next >= 90) { 
          clearInterval(loop);
          setScreen('stage3_win');
        }
        return next;
      });

      let currentSpeed = 7 + level * 4; 
      if (slowEffect) currentSpeed = 4;

      // Nhịp độ rơi vật thể ổn định dựa trên khoảng cách thay vì random quá thưa thớt
      const spawnChance = 0.18 + level * 0.04;

      if (Math.random() < spawnChance && !objects.some(obj => obj.y < 80)) {
        const laneIdx = Math.floor(Math.random() * 3);
        const isFood = Math.random() > 0.45; // 55% rơi món ăn nuôi xe, 45% rơi chướng ngại vật cản đường
        
        let newObj;
        if (isFood) {
          const randomFood = foodsData[Math.floor(Math.random() * foodsData.length)];
          newObj = {
            id: Date.now() + Math.random(),
            lane: laneIdx,
            y: -60,
            type: "food",
            icon: randomFood.icon,
            coinValue: randomFood.price,
            height: 40
          };
        } else {
          const cfg = obstacleConfig[Math.floor(Math.random() * obstacleConfig.length)];
          newObj = {
            id: Date.now() + Math.random(),
            lane: laneIdx,
            y: -100,
            type: cfg.type,
            icon: cfg.icon,
            height: cfg.height
          };
        }
        setObjects((prev) => [...prev, newObj]);
      }

      // Xử lý di chuyển vật thể rơi xuống & check va chạm chính xác
      setObjects((prev) =>
        prev.map((obj) => ({ ...obj, y: obj.y + currentSpeed }))
          .filter((obj) => {
            const isHitY = obj.y + obj.height > 260 && obj.y < 320;
            const isHitX = obj.lane === lane;

            if (isHitX && isHitY) {
              if (obj.type === "food") {
                setStage3Gold(sg => sg + obj.coinValue);
                setGold(g => g + obj.coinValue);
                playSound('/correct.mp3');
                return false;
              } 
              
              playSound('/wrong.mp3');
              switch(obj.type) {
                case "barrier": 
                  setStomach((s) => Math.max(0, s - 20));
                  break;
                case "cop_traffic": 
                  setStomach((s) => Math.max(0, s - 18));
                  break;
                case "citizen": 
                  setSlowEffect(true);
                  setTimeout(() => setSlowEffect(false), 1200);
                  break;
                case "pothole": 
                  setShakeEffect(true);
                  setTimeout(() => setShakeEffect(false), 500);
                  break;
                case "truck": 
                  setStomach((s) => Math.max(0, s - 30)); 
                  break;
                default:
                  setStomach((s) => Math.max(0, s - 15));
              }
              return false;
            }
            return obj.y < 600;
          })
      );

      setCopDistance(() => 15 + Math.sin(Date.now() / 150) * 6);

      setStomach((s) => {
        const nextS = s - (0.18 + level * 0.05); 
        if (nextS <= 0) {
          clearInterval(loop);
          setGameOverReason("Đua xe quá mệt mỏi dẫn đến kiệt sức, sa lưới pháp luật!");
          setGameOver(true);
          return 0;
        }
        return nextS;
      });

    }, 50); 

    return () => clearInterval(loop);
  }, [screen, gameOver, lane, level, objects, slowEffect]);

  const renderBottomNavbar = () => (
    <div className="fixed bottom-0 left-0 right-0 bg-zinc-900/95 backdrop-blur-md border-t border-zinc-800 py-3 px-6 flex justify-around items-center z-40 max-w-[450px] mx-auto sm:rounded-b-[3rem]">
      <button onClick={() => { if(stomach > 0) { startNewLiveStream() } else { alert('Ăn no đã mới bật live được!') } }} className={`flex flex-col items-center ${screen === 'live' ? 'text-red-500' : 'text-zinc-400'}`}>
        <span className="text-xl">📱</span>
        <span className="text-[10px] font-bold mt-1">Live</span>
      </button>
      <button onClick={() => setScreen('eat')} className={`flex flex-col items-center ${screen === 'eat' ? 'text-yellow-500' : 'text-zinc-400'}`}>
        <span className="text-xl">🍜</span>
        <span className="text-[10px] font-bold mt-1">Đi ăn</span>
      </button>
      <button onClick={() => { if(gold >= 1500) { startStage3() } else { alert('Tích đủ 1500 vàng ở phần Live để mở khóa phần phi vụ!') } }} className={`flex flex-col items-center ${screen.startsWith('stage3') ? 'text-blue-500' : 'text-zinc-400'}`}>
        <span className="text-xl">🚀</span>
        <span className="text-[10px] font-bold mt-1">Phi vụ</span>
      </button>
      <button onClick={() => setScreen('settings')} className={`flex flex-col items-center ${screen === 'settings' ? 'text-green-500' : 'text-zinc-400'}`}>
        <span className="text-xl">⚙️</span>
        <span className="text-[10px] font-bold mt-1">Cài đặt</span>
      </button>
    </div>
  );

  if (gameOver) return (
    <div className="min-h-screen bg-black text-white flex flex-col items-center justify-center p-6 text-center">
      <h1 className="text-5xl font-black text-red-600 mb-4">💀 GAME OVER</h1>
      <p className="text-lg italic text-zinc-300 max-w-sm mb-8">"{gameOverReason}"</p>
      <button onClick={() => { setGameOver(false); setScreen('menu'); }} className="bg-white text-black px-8 py-3 rounded-full font-black tracking-wide transform active:scale-95 transition">LÀM LẠI CUỘC ĐỜI</button>
    </div>
  );

  return (
    <div className="min-h-screen bg-zinc-950 text-white font-sans flex flex-col justify-between pb-20">
      
      {/* MENU CHÍNH CHUẨN */}
      {screen === 'menu' && (
        <div className="flex-1 flex items-center justify-center p-4">
          <div className="max-w-md w-full bg-zinc-900 p-8 rounded-[3rem] border border-zinc-800 text-center shadow-2xl">
            <div className="w-20 h-20 bg-gradient-to-tr from-yellow-500 to-red-600 rounded-full mx-auto mb-4 flex items-center justify-center text-3xl">😎</div>
            <h1 className="text-3xl font-black text-yellow-400 mb-3 tracking-wide">TRUONG TRUC GAME</h1>
            <p className="text-zinc-300 font-semibold px-4 mb-8 text-sm leading-relaxed border-l-4 border-yellow-500 py-1 bg-black/20 rounded-r-xl">
              Anh em đến với nhau bằng tình cảm<br/>chứ không phải vì ăn uống
            </p>
            <div className="space-y-3">
              <button onClick={startNewLiveStream} className="w-full bg-red-600 py-4 rounded-xl font-black text-lg hover:scale-102 transition">📱 BẬT LIVESTREAM</button>
              <button onClick={() => setScreen('eat')} className="w-full bg-zinc-800 py-4 rounded-xl font-black text-lg border border-zinc-700">🍜 ĐI ĂN CÙNG ANH EM</button>
              <button onClick={() => { if(gold >= 1500) { startStage3() } else { alert('Tích đủ 1500 Vàng mới mở được phần phi vụ đại ca ơi!') } }} className="w-full bg-blue-600 py-4 rounded-xl font-black text-lg">🚀 PHI VỤ TRỐN CẢNH SÁT</button>
              <button onClick={() => setScreen('settings')} className="w-full bg-zinc-900 py-3 rounded-xl font-bold text-zinc-400 border border-zinc-800">⚙️ CÀI ĐẶT HỆ THỐNG</button>
            </div>
          </div>
        </div>
      )}

      {/* LIVESTREAM QUIZ */}
      {screen === 'live' && (
        <div className="flex-1 flex items-center justify-center sm:p-4">
          <div className="relative w-full max-w-[450px] h-[85vh] bg-zinc-900 sm:rounded-[3rem] overflow-hidden border-4 border-zinc-800 shadow-xl flex flex-col justify-between p-4 pt-6 pb-6">
            {stomach <= 0 && (
              <div className="absolute inset-0 bg-black/90 z-50 flex flex-col items-center justify-center p-6 text-center backdrop-blur-md">
                <span className="text-4xl mb-4 animate-bounce">🚨</span>
                <h2 className="text-2xl font-black text-red-500 mb-2">SẬP LIVESTREAM!</h2>
                <p className="text-yellow-400 font-bold mb-6">Dạ dày đã cạn kiệt! Hãy chuyển sang phần đi ăn!</p>
                <button onClick={() => setScreen('eat')} className="bg-yellow-400 text-black font-black px-6 py-3 rounded-xl">🍜 QUA PHẦN ĐI ĂN</button>
              </div>
            )}

            <div className="flex justify-between items-center bg-black/40 p-2 rounded-xl border border-white/5">
              <div>
                <p className="text-xs font-black text-yellow-400">TRUONG TRUC GAME LIVE ⭐</p>
                <p className="text-[10px] text-zinc-400">💰 Vàng: {gold}</p>
              </div>
              <div className="text-right">
                <span className="bg-red-600 text-white px-2 py-0.5 rounded text-[10px] font-black animate-pulse block">LIVESTREAM</span>
                <span className="text-[10px] font-bold text-red-400 block mt-1">⏳ Còn lại: {liveTimer}s</span>
              </div>
            </div>

            <div className="flex-1 my-4 overflow-hidden flex flex-col justify-end space-y-1.5 px-2 max-h-[180px] border-b border-zinc-800/50 pb-2 transition-all">
              {chatMessages.map((msg) => (
                <div key={msg.id} className="text-xs bg-black/30 p-1.5 rounded-lg border border-white/5 animate-fadeIn">
                  <span className="font-black text-yellow-400 mr-1">{msg.user}:</span>
                  <span className="text-zinc-300">{msg.text}</span>
                </div>
              ))}
            </div>

            {/* --- 🔥 SỬA LỖI: DÒNG CHỮ ĐI ĂN NHẤP NHÁY CẢNH BÁO KHI ĐANG LIVE --- */}
            <div className="bg-slate-950/95 border border-slate-800 rounded-2xl p-4">
              {stomach <= 30 && (
                <div className="text-center text-xs font-black text-red-500 bg-red-950/40 border border-red-800 py-1.5 mb-2 rounded-xl animate-pulse">
                  🚨 DẠ DÀY SẮP CẠN ({Math.round(stomach)}%)! HÃY BẤM ĐI ĂN CÙNG ANH EM!
                </div>
              )}

              <div className="bg-slate-900 p-3 rounded-xl text-center mb-3 border border-zinc-800">
                <p className="text-sm font-bold text-yellow-300">{currentQuestion.question}</p>
                {message && <p className="text-xs font-black text-green-400 mt-2">{message}</p>}
              </div>
              
              <div className="grid grid-cols-2 gap-2">
                {currentQuestion.answers.map((ans, idx) => (
                  <button key={idx} onClick={() => answerQuestion(idx)} className="bg-zinc-900 hover:bg-zinc-800 p-3 rounded-xl text-left text-xs font-bold border border-zinc-800 transition-all active:scale-95">
                    <span className="text-orange-500 mr-1">{String.fromCharCode(65 + idx)}.</span> {ans}
                  </button>
                ))}
              </div>

              <div className="mt-3 pt-2 border-t border-zinc-900 flex justify-between items-center text-[11px]">
                <span className="text-red-400 font-bold">❤️ Dạ dày: {Math.round(stomach)}%</span>
                <span className="text-yellow-400 font-bold">🔥 Chuỗi: {combo}</span>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* PHẦN ĐI ĂN CÙNG ANH EM */}
      {screen === 'eat' && (
        <div className="flex-1 max-w-md w-full mx-auto p-4 pt-10">
          <h1 className="text-3xl font-black text-center text-yellow-400 mb-6">🍜 ĐI ĂN CÙNG ANH EM</h1>
          <div className="flex justify-between mb-4 bg-zinc-900 p-3 rounded-xl text-sm font-bold">
            <span className="text-yellow-500">💰 Ví: {gold} vàng</span>
            <span className="text-red-400">❤️ Dạ dày: {Math.round(stomach)}/100%</span>
          </div>
          <div className="space-y-2 mb-6">
            {foodsData.map((f, i) => (
              <button key={i} onClick={() => eatFood(f)} className="w-full bg-zinc-900 p-4 rounded-xl text-left border border-zinc-800 flex justify-between items-center">
                <div>
                  <p className="font-bold text-yellow-400">{f.name} {f.icon}</p>
                  <p className="text-xs text-zinc-500">Hồi thể lực: +{f.stomach}%</p>
                </div>
                <span className="bg-zinc-800 px-3 py-1 rounded-lg text-xs font-bold">💰 {f.price}</span>
              </button>
            ))}
          </div>
          {billMessage && <p className="bg-zinc-900 p-4 rounded-xl text-center text-xs font-bold text-green-400 mb-4 animate-pulse">{billMessage}</p>}
          <button onClick={handleCheckout} className="w-full bg-green-600 py-3.5 rounded-xl font-black">🔔 BẤM NÚT TÍNH TIỀN (VÀO PHI VỤ ĐUA XE)</button>
        </div>
      )}

      {/* PHI VỤ ĐUA XE ĂN MÓN ĂN ĐỔI XE (90 GIÂY) */}
      {screen === 'stage3_play' && (
        <div className="flex-1 flex flex-col items-center justify-center p-4">
          <h1 className="text-3xl font-black text-red-600 mb-2 animate-pulse">🚔 PHI VỤ TRỐN CHẠY</h1>
          <div className="grid grid-cols-2 gap-x-8 gap-y-1 text-center mb-2 text-xs font-bold bg-zinc-900 p-2.5 rounded-xl border border-zinc-800 w-[300px]">
            <span className="text-yellow-400">⏳ Sinh tồn: {Math.floor(stage3Timer)}/90s</span>
            <span className="text-red-400">❤️ Thể lực: {Math.max(0, Math.floor(stomach))}%</span>
            <span className="text-green-400">⚡ Coin món ăn: {stage3Gold}</span>
            <span className="text-yellow-500">💰 Tổng ví: {gold}</span>
          </div>

          <p className="text-[11px] font-black text-yellow-300 mb-2 text-center max-w-[320px] h-10 flex items-center justify-center leading-tight px-2 bg-black/40 py-1 rounded-md border border-white/5">
            {chaseStatus}
          </p>
          
          {quote && <div className="mb-2 bg-black/70 px-4 py-1 rounded-xl text-yellow-300 font-bold text-xs animate-pulse">💬 {quote}</div>}
          
          <div className={`w-[300px] h-[400px] relative overflow-hidden rounded-3xl border-4 border-white transition-all duration-75 
            ${["bg-gradient-to-b from-gray-800 to-black", "bg-gradient-to-b from-amber-950 to-zinc-950", "bg-gradient-to-b from-blue-950 to-slate-950", "bg-gradient-to-b from-purple-950 to-black"][level]}
            ${shakeEffect ? 'animate-bounce border-red-500 bg-red-900/20' : ''}`}
          >
            <div className="absolute left-1/3 h-full border-l-2 border-dashed border-white/20"></div>
            <div className="absolute left-2/3 h-full border-l-2 border-dashed border-white/20"></div>
            
            {objects.map((obj) => {
              if (obj.type === "truck") {
                return (
                  <div key={obj.id} className="absolute flex flex-col items-center justify-center rounded-xl bg-gradient-to-b from-zinc-700 to-zinc-900 border border-white/20 text-center transition-all duration-70"
                       style={{ top: obj.y, left: `${obj.lane * 33 + 4}%`, width: '25%', height: '100px' }}>
                    <span className="text-2xl">🚛</span>
                    <span className="text-[9px] font-black text-red-400 uppercase tracking-tighter mt-1">BLOCK</span>
                  </div>
                );
              }
              return (
                <div key={obj.id} className="absolute text-3xl transition-all duration-70" style={{ top: obj.y, left: `${obj.lane * 33 + 8}%` }}>
                  {obj.icon}
                </div>
              );
            })}
            
            <div className="absolute bottom-[110px] text-4xl transition-all duration-100 z-10 animate-pulse" style={{ left: `${lane * 33 + 8}%` }}>
              {playerForms[level]}
            </div>
            
            <div className="absolute text-4xl transition-all duration-100 opacity-90" style={{ bottom: `${copDistance}px`, left: `${copLane * 33 + 8}%` }}>
              {policeForms[level]}
            </div>
          </div>

          <div className="flex gap-6 mt-4">
            <button onClick={() => setLane((l) => Math.max(0, l - 1))} className="bg-zinc-800 border border-zinc-700 font-bold px-7 py-3 rounded-2xl text-xl active:scale-90 flex items-center gap-2">⬅️ Trái</button>
            <button onClick={() => setLane((l) => Math.min(2, l + 1))} className="bg-zinc-800 border border-zinc-700 font-bold px-7 py-3 rounded-2xl text-xl active:scale-90 flex items-center gap-2">Phải ➡️</button>
          </div>
        </div>
      )}

      {/* CÀI ĐẶT */}
      {screen === 'settings' && (
        <div className="flex-1 max-w-md w-full mx-auto p-6 pt-10">
          <h1 className="text-3xl font-black text-center text-yellow-400 mb-8">⚙️ CÀI ĐẶT HỆ THỐNG</h1>
          <div className="bg-zinc-900 p-6 rounded-[2rem] border border-zinc-800 space-y-6">
            <div className="flex justify-between items-center">
              <span className="font-bold text-sm">Âm thanh hiệu ứng:</span>
              <button onClick={() => setSoundEnabled(!soundEnabled)} className={`px-4 py-2 rounded-xl font-black text-xs ${soundEnabled ? 'bg-green-600' : 'bg-zinc-700'}`}>
                {soundEnabled ? 'ĐANG BẬT' : 'ĐANG TẮT'}
              </button>
            </div>
            <div className="space-y-2">
              <div className="flex justify-between text-xs font-bold text-zinc-400">
                <span>Âm lượng trò chơi:</span>
                <span>{volume}%</span>
              </div>
              <input type="range" min="0" max="100" value={volume} onChange={(e) => setVolume(Number(e.target.value))} className="w-full accent-yellow-400 bg-zinc-800 h-2 rounded-lg appearance-none" />
            </div>
          </div>
          <button onClick={() => setScreen('menu')} className="w-full mt-6 bg-zinc-800 py-3.5 rounded-xl font-bold border border-zinc-700">QUAY LẠI MENU</button>
        </div>
      )}

      {screen === 'stage3_jail' && (
        <div className="flex-1 flex flex-col items-center justify-center p-6 text-center max-w-md mx-auto">
          <h1 className="text-5xl font-black text-red-700 mb-4">🔒 BỊ BẮT VÀO TÙ</h1>
          <p className="text-sm italic text-zinc-400 mb-8">"Xử lý chưa đầy nửa phút..."</p>
          <button onClick={() => setScreen('menu')} className="bg-zinc-800 px-6 py-3 rounded-xl font-bold border border-zinc-700">QUAY VỀ MENU CHÍNH</button>
        </div>
      )}

      {screen === 'stage3_win' && (
        <div className="flex-1 flex flex-col items-center justify-center p-6 text-center max-w-md mx-auto">
          <h1 className="text-5xl font-black text-green-500 mb-4">🏆 TRỐN THOÁT THÀNH CÔNG</h1>
          <p className="text-sm text-zinc-300 mb-8 px-4">Đại ca quá đỉnh! Sống sót oanh liệt qua 90 giây và trốn chạy thành công!</p>
          <button onClick={() => { setGold(200); setStomach(100); setScreen('menu'); }} className="bg-green-600 px-8 py-3 rounded-xl font-bold">CHƠI LẠI VÒNG MỚI</button>
        </div>
      )}

      {renderBottomNavbar()}

    </div>
  );
}