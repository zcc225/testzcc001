import { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { Badge } from '@/components/ui/badge';
import { 
  Trophy, 
  RotateCcw, 
  Star, 
  CheckCircle2, 
  Puzzle, 
  Lightbulb,
  Volume2,
  VolumeX
} from 'lucide-react';

// 拼图游戏主题类型
interface PuzzleTheme {
  id: string;
  name: string;
  icon: string;
  description: string;
  items: PuzzleItem[];
}

interface PuzzleItem {
  id: number;
  name: string;
  image: string;
  category?: string;
}

// 游戏主题数据 - 幼小衔接知识点
const puzzleThemes: PuzzleTheme[] = [
  {
    id: 'numbers',
    name: '数字认知',
    icon: '🔢',
    description: '学习1-10的数字',
    items: [
      { id: 1, name: '一 (1)', image: '1️⃣' },
      { id: 2, name: '二 (2)', image: '2️⃣' },
      { id: 3, name: '三 (3)', image: '3️⃣' },
      { id: 4, name: '四 (4)', image: '4️⃣' },
      { id: 5, name: '五 (5)', image: '5️⃣' },
      { id: 6, name: '六 (6)', image: '6️⃣' },
      { id: 7, name: '七 (7)', image: '7️⃣' },
      { id: 8, name: '八 (8)', image: '8️⃣' },
      { id: 9, name: '九 (9)', image: '9️⃣' },
      { id: 10, name: '十 (10)', image: '🔟' },
    ]
  },
  {
    id: 'colors',
    name: '颜色识别',
    icon: '🌈',
    description: '认识基本颜色',
    items: [
      { id: 1, name: '红色', image: '🔴' },
      { id: 2, name: '橙色', image: '🟠' },
      { id: 3, name: '黄色', image: '🟡' },
      { id: 4, name: '绿色', image: '🟢' },
      { id: 5, name: '蓝色', image: '🔵' },
      { id: 6, name: '紫色', image: '🟣' },
      { id: 7, name: '粉色', image: '💗' },
      { id: 8, name: '黑色', image: '⚫' },
      { id: 9, name: '白色', image: '⚪' },
      { id: 10, name: '棕色', image: '🟤' },
    ]
  },
  {
    id: 'shapes',
    name: '图形认知',
    icon: '🔷',
    description: '认识基本图形',
    items: [
      { id: 1, name: '圆形', image: '⭕' },
      { id: 2, name: '正方形', image: '⬛' },
      { id: 3, name: '三角形', image: '🔺' },
      { id: 4, name: '长方形', image: '📏' },
      { id: 5, name: '菱形', image: '💠' },
      { id: 6, name: '五角星', image: '⭐' },
      { id: 7, name: '心形', image: '❤️' },
      { id: 8, name: '椭圆', image: '🥚' },
      { id: 9, name: '六边形', image: '⬡' },
      { id: 10, name: '十字形', image: '✚' },
    ]
  },
  {
    id: 'animals',
    name: '动物认知',
    icon: '🐾',
    description: '认识可爱的小动物',
    items: [
      { id: 1, name: '小狗', image: '🐕' },
      { id: 2, name: '小猫', image: '🐱' },
      { id: 3, name: '小兔子', image: '🐰' },
      { id: 4, name: '小鸟', image: '🐦' },
      { id: 5, name: '小鱼', image: '🐟' },
      { id: 6, name: '小熊', image: '🐻' },
      { id: 7, name: '小猪', image: '🐷' },
      { id: 8, name: '小鸡', image: '🐔' },
      { id: 9, name: '小鸭', image: '🦆' },
      { id: 10, name: '小蜜蜂', image: '🐝' },
    ]
  },
  {
    id: 'fruits',
    name: '水果认知',
    icon: '🍎',
    description: '认识美味的水果',
    items: [
      { id: 1, name: '苹果', image: '🍎' },
      { id: 2, name: '香蕉', image: '🍌' },
      { id: 3, name: '橙子', image: '🍊' },
      { id: 4, name: '葡萄', image: '🍇' },
      { id: 5, name: '西瓜', image: '🍉' },
      { id: 6, name: '草莓', image: '🍓' },
      { id: 7, name: '桃子', image: '🍑' },
      { id: 8, name: '樱桃', image: '🍒' },
      { id: 9, name: '梨子', image: '🍐' },
      { id: 10, name: '柠檬', image: '🍋' },
    ]
  },
  {
    id: 'pinyin',
    name: '拼音学习',
    icon: '🔤',
    description: '学习声母和韵母',
    items: [
      { id: 1, name: 'a', image: 'a' },
      { id: 2, name: 'o', image: 'o' },
      { id: 3, name: 'e', image: 'e' },
      { id: 4, name: 'i', image: 'i' },
      { id: 5, name: 'u', image: 'u' },
      { id: 6, name: 'ü', image: 'ü' },
      { id: 7, name: 'b', image: 'b' },
      { id: 8, name: 'p', image: 'p' },
      { id: 9, name: 'm', image: 'm' },
      { id: 10, name: 'f', image: 'f' },
    ]
  }
];

// 游戏难度配置
const difficultyConfig = {
  easy: { gridSize: 2, name: '简单', stars: 1 },
  medium: { gridSize: 3, name: '中等', stars: 2 },
  hard: { gridSize: 4, name: '困难', stars: 3 },
};

type Difficulty = keyof typeof difficultyConfig;
type GameState = 'menu' | 'playing' | 'completed';

interface PuzzlePiece {
  id: number;
  currentIndex: number;
  correctIndex: number;
  item: PuzzleItem;
}

export default function PuzzleGame() {
  const [gameState, setGameState] = useState<GameState>('menu');
  const [currentTheme, setCurrentTheme] = useState<PuzzleTheme | null>(null);
  const [difficulty, setDifficulty] = useState<Difficulty>('easy');
  const [pieces, setPieces] = useState<PuzzlePiece[]>([]);
  const [moves, setMoves] = useState(0);
  const [timer, setTimer] = useState(0);
  const [isTimerRunning, setIsTimerRunning] = useState(false);
  const [completedPuzzles, setCompletedPuzzles] = useState<string[]>([]);
  const [totalStars, setTotalStars] = useState(0);
  const [soundEnabled, setSoundEnabled] = useState(true);
  const [selectedPiece, setSelectedPiece] = useState<number | null>(null);
  const [showHint, setShowHint] = useState(false);

  // 计时器
  useEffect(() => {
    let interval: ReturnType<typeof setInterval>;
    if (isTimerRunning) {
      interval = setInterval(() => {
        setTimer(prev => prev + 1);
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [isTimerRunning]);

  // 加载游戏进度
  useEffect(() => {
    const saved = localStorage.getItem('puzzle-game-progress');
    if (saved) {
      const data = JSON.parse(saved);
      setCompletedPuzzles(data.completedPuzzles || []);
      setTotalStars(data.totalStars || 0);
    }
  }, []);

  // 保存游戏进度
  const saveProgress = useCallback((puzzleId: string, stars: number) => {
    const newCompleted = [...new Set([...completedPuzzles, puzzleId])];
    const newTotalStars = totalStars + stars;
    setCompletedPuzzles(newCompleted);
    setTotalStars(newTotalStars);
    localStorage.setItem('puzzle-game-progress', JSON.stringify({
      completedPuzzles: newCompleted,
      totalStars: newTotalStars,
    }));
  }, [completedPuzzles, totalStars]);

  // 初始化拼图
  const initPuzzle = useCallback((theme: PuzzleTheme, diff: Difficulty) => {
    const config = difficultyConfig[diff];
    const totalPieces = config.gridSize * config.gridSize;
    
    // 选择主题中的项目
    const selectedItems = theme.items.slice(0, totalPieces);
    
    // 创建拼图块
    let newPieces: PuzzlePiece[] = selectedItems.map((item, index) => ({
      id: index,
      currentIndex: index,
      correctIndex: index,
      item,
    }));

    // 打乱拼图
    for (let i = newPieces.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [newPieces[i].currentIndex, newPieces[j].currentIndex] = 
        [newPieces[j].currentIndex, newPieces[i].currentIndex];
    }
    newPieces = newPieces.map((piece, index) => ({
      ...piece,
      currentIndex: index,
    }));

    setPieces(newPieces);
    setMoves(0);
    setTimer(0);
    setCurrentTheme(theme);
    setDifficulty(diff);
    setGameState('playing');
    setIsTimerRunning(true);
    setSelectedPiece(null);
    setShowHint(false);
  }, []);

  // 交换拼图块
  const swapPieces = useCallback((index1: number, index2: number) => {
    if (index1 === index2) return;
    
    setPieces(prev => {
      const newPieces = [...prev];
      const piece1 = newPieces.find(p => p.currentIndex === index1);
      const piece2 = newPieces.find(p => p.currentIndex === index2);
      
      if (piece1 && piece2) {
        piece1.currentIndex = index2;
        piece2.currentIndex = index1;
      }
      
      return newPieces;
    });
    setMoves(prev => prev + 1);
    setSelectedPiece(null);
  }, []);

  // 检查是否完成
  const checkCompletion = useCallback(() => {
    const isComplete = pieces.every(piece => piece.currentIndex === piece.correctIndex);
    if (isComplete && pieces.length > 0) {
      setIsTimerRunning(false);
      setGameState('completed');
      
      // 计算星星数量
      const config = difficultyConfig[difficulty];
      const baseStars = config.stars;
      const timeBonus = timer < 30 ? 1 : timer < 60 ? 0.5 : 0;
      const moveBonus = moves < 10 ? 1 : moves < 20 ? 0.5 : 0;
      const earnedStars = Math.min(5, Math.round(baseStars + timeBonus + moveBonus));
      
      saveProgress(`${currentTheme?.id}-${difficulty}`, earnedStars);
      
      // 播放完成音效
      if (soundEnabled) {
        playSound('complete');
      }
    }
  }, [pieces, difficulty, timer, moves, currentTheme, saveProgress, soundEnabled]);

  useEffect(() => {
    checkCompletion();
  }, [pieces, checkCompletion]);

  // 播放音效
  const playSound = (type: 'click' | 'complete' | 'swap') => {
    if (!soundEnabled) return;
    // 简单的音效提示，实际项目中可以添加真实音效
    const audioContext = new (window.AudioContext || (window as any).webkitAudioContext)();
    const oscillator = audioContext.createOscillator();
    const gainNode = audioContext.createGain();
    
    oscillator.connect(gainNode);
    gainNode.connect(audioContext.destination);
    
    if (type === 'complete') {
      oscillator.frequency.value = 523.25;
      gainNode.gain.value = 0.3;
    } else {
      oscillator.frequency.value = 440;
      gainNode.gain.value = 0.1;
    }
    
    oscillator.start();
    oscillator.stop(audioContext.currentTime + 0.1);
  };

  // 处理拼图块点击
  const handlePieceClick = (index: number) => {
    if (soundEnabled) playSound('click');
    
    if (selectedPiece === null) {
      setSelectedPiece(index);
    } else {
      swapPieces(selectedPiece, index);
    }
  };

  // 返回菜单
  const backToMenu = () => {
    setGameState('menu');
    setCurrentTheme(null);
    setIsTimerRunning(false);
    setSelectedPiece(null);
    setShowHint(false);
  };

  // 获取排序后的拼图块
  const getSortedPieces = () => {
    return [...pieces].sort((a, b) => a.currentIndex - b.currentIndex);
  };

  // 计算完成百分比
  const getCompletionPercentage = () => {
    if (pieces.length === 0) return 0;
    const correctCount = pieces.filter(p => p.currentIndex === p.correctIndex).length;
    return (correctCount / pieces.length) * 100;
  };

  // 渲染菜单
  const renderMenu = () => (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50 p-4 md:p-8">
      <div className="max-w-6xl mx-auto">
        {/* 头部 */}
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-8"
        >
          <div className="flex items-center justify-center gap-3 mb-4">
            <Puzzle className="w-12 h-12 text-purple-600" />
            <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
              幼小衔接拼图乐园
            </h1>
          </div>
          <p className="text-lg text-gray-600">在游戏中快乐学习，轻松掌握幼小衔接知识！</p>
          
          {/* 进度展示 */}
          <div className="flex items-center justify-center gap-6 mt-6">
            <Badge variant="secondary" className="text-lg px-4 py-2">
              <Star className="w-5 h-5 mr-2 text-yellow-500" />
              已获得 {totalStars} 颗星星
            </Badge>
            <Badge variant="secondary" className="text-lg px-4 py-2">
              <Trophy className="w-5 h-5 mr-2 text-amber-500" />
              完成 {completedPuzzles.length} 个关卡
            </Badge>
          </div>
        </motion.div>

        {/* 主题选择 */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {puzzleThemes.map((theme, index) => (
            <motion.div
              key={theme.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
            >
              <Card className="group hover:shadow-xl transition-all duration-300 border-2 border-transparent hover:border-purple-300 overflow-hidden">
                <CardHeader className="pb-3">
                  <div className="flex items-center gap-3">
                    <span className="text-4xl">{theme.icon}</span>
                    <div>
                      <CardTitle className="text-xl">{theme.name}</CardTitle>
                      <p className="text-sm text-gray-500">{theme.description}</p>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="flex flex-wrap gap-2 mb-4">
                    {theme.items.slice(0, 5).map((item) => (
                      <span key={item.id} className="text-2xl">{item.image}</span>
                    ))}
                    <span className="text-gray-400">...</span>
                  </div>
                  
                  {/* 难度选择按钮 */}
                  <div className="grid grid-cols-3 gap-2">
                    {(Object.keys(difficultyConfig) as Difficulty[]).map((diff) => {
                      const config = difficultyConfig[diff];
                      const puzzleId = `${theme.id}-${diff}`;
                      const isCompleted = completedPuzzles.includes(puzzleId);
                      
                      return (
                        <Button
                          key={diff}
                          onClick={() => initPuzzle(theme, diff)}
                          variant={isCompleted ? "default" : "outline"}
                          className={`relative ${isCompleted ? 'bg-green-500 hover:bg-green-600' : ''}`}
                        >
                          {config.name}
                          {isCompleted && <CheckCircle2 className="w-4 h-4 ml-1" />}
                        </Button>
                      );
                    })}
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* 学习提示 */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="mt-12 text-center"
        >
          <Card className="inline-block bg-gradient-to-r from-purple-100 to-pink-100 border-none">
            <CardContent className="p-6">
              <div className="flex items-center gap-3">
                <Lightbulb className="w-8 h-8 text-yellow-500" />
                <div className="text-left">
                  <h3 className="font-semibold text-lg">学习小贴士</h3>
                  <p className="text-gray-600">完成拼图后，试着大声说出每个图案的名字，这样可以记得更牢固哦！</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </div>
  );

  // 渲染游戏界面
  const renderGame = () => {
    const config = difficultyConfig[difficulty];
    const sortedPieces = getSortedPieces();
    
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50 p-4">
        <div className="max-w-4xl mx-auto">
          {/* 游戏头部 */}
          <div className="flex items-center justify-between mb-6">
            <Button variant="ghost" onClick={backToMenu} className="flex items-center gap-2">
              ← 返回
            </Button>
            
            <div className="flex items-center gap-4">
              <Badge variant="secondary" className="text-lg">
                {currentTheme?.icon} {currentTheme?.name}
              </Badge>
              <Badge variant="secondary">难度: {config.name}</Badge>
            </div>
            
            <div className="flex items-center gap-2">
              <Button 
                variant="ghost" 
                size="icon"
                onClick={() => setSoundEnabled(!soundEnabled)}
              >
                {soundEnabled ? <Volume2 /> : <VolumeX />}
              </Button>
            </div>
          </div>

          {/* 游戏状态栏 */}
          <Card className="mb-6">
            <CardContent className="py-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-6">
                  <div className="text-center">
                    <p className="text-sm text-gray-500">步数</p>
                    <p className="text-2xl font-bold text-purple-600">{moves}</p>
                  </div>
                  <div className="text-center">
                    <p className="text-sm text-gray-500">时间</p>
                    <p className="text-2xl font-bold text-purple-600">
                      {Math.floor(timer / 60)}:{(timer % 60).toString().padStart(2, '0')}
                    </p>
                  </div>
                </div>
                
                <div className="flex-1 mx-6">
                  <p className="text-sm text-gray-500 text-center mb-1">完成进度</p>
                  <Progress value={getCompletionPercentage()} className="h-3" />
                </div>
                
                <div className="flex items-center gap-2">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => setShowHint(!showHint)}
                    className="flex items-center gap-1"
                  >
                    <Lightbulb className="w-4 h-4" />
                    提示
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => initPuzzle(currentTheme!, difficulty)}
                    className="flex items-center gap-1"
                  >
                    <RotateCcw className="w-4 h-4" />
                    重玩
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* 拼图区域 */}
          <Card className="p-4 md:p-6">
            <div 
              className="grid gap-2"
              style={{ 
                gridTemplateColumns: `repeat(${config.gridSize}, minmax(0, 1fr))`,
              }}
            >
              <AnimatePresence mode="popLayout">
                {sortedPieces.map((piece, index) => {
                  const isSelected = selectedPiece === index;
                  const isCorrect = piece.currentIndex === piece.correctIndex;
                  
                  return (
                    <motion.div
                      key={piece.id}
                      layout
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.8 }}
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      onClick={() => handlePieceClick(index)}
                      className={`
                        aspect-square flex flex-col items-center justify-center
                        rounded-xl cursor-pointer transition-all duration-200
                        ${isSelected 
                          ? 'ring-4 ring-purple-500 bg-purple-100' 
                          : isCorrect && showHint
                            ? 'ring-2 ring-green-400 bg-green-50'
                            : 'bg-white hover:bg-gray-50 shadow-md'
                        }
                      `}
                    >
                      <span className="text-4xl md:text-5xl mb-1">{piece.item.image}</span>
                      <span className="text-xs md:text-sm text-gray-600 font-medium">
                        {piece.item.name}
                      </span>
                      {isCorrect && (
                        <motion.div
                          initial={{ scale: 0 }}
                          animate={{ scale: 1 }}
                          className="absolute -top-1 -right-1"
                        >
                          <CheckCircle2 className="w-5 h-5 text-green-500" />
                        </motion.div>
                      )}
                    </motion.div>
                  );
                })}
              </AnimatePresence>
            </div>
          </Card>

          {/* 提示信息 */}
          <div className="mt-6 text-center">
            <p className="text-gray-500">
              {selectedPiece !== null 
                ? '点击另一块拼图进行交换' 
                : '点击选择一块拼图'}
            </p>
          </div>
        </div>
      </div>
    );
  };

  // 渲染完成界面
  const renderCompleted = () => {
    const config = difficultyConfig[difficulty];
    const baseStars = config.stars;
    const timeBonus = timer < 30 ? 1 : timer < 60 ? 0.5 : 0;
    const moveBonus = moves < 10 ? 1 : moves < 20 ? 0.5 : 0;
    const earnedStars = Math.min(5, Math.round(baseStars + timeBonus + moveBonus));

    return (
      <div className="min-h-screen bg-gradient-to-br from-yellow-50 via-orange-50 to-pink-50 flex items-center justify-center p-4">
        <motion.div
          initial={{ scale: 0.5, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="max-w-md w-full"
        >
          <Card className="text-center p-8">
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.2, type: "spring" }}
            >
              <Trophy className="w-20 h-20 mx-auto text-yellow-500 mb-4" />
            </motion.div>
            
            <motion.h2
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.3 }}
              className="text-3xl font-bold text-gray-800 mb-2"
            >
              恭喜完成！
            </motion.h2>
            
            <motion.p
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.4 }}
              className="text-gray-600 mb-6"
            >
              {currentTheme?.icon} {currentTheme?.name} - {config.name}
            </motion.p>

            {/* 星星评级 */}
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.5 }}
              className="flex justify-center gap-2 mb-6"
            >
              {[...Array(5)].map((_, i) => (
                <motion.div
                  key={i}
                  initial={{ scale: 0, rotate: -180 }}
                  animate={{ scale: 1, rotate: 0 }}
                  transition={{ delay: 0.6 + i * 0.1 }}
                >
                  <Star 
                    className={`w-10 h-10 ${
                      i < earnedStars 
                        ? 'text-yellow-400 fill-yellow-400' 
                        : 'text-gray-300'
                    }`} 
                  />
                </motion.div>
              ))}
            </motion.div>

            {/* 统计信息 */}
            <motion.div
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.8 }}
              className="grid grid-cols-2 gap-4 mb-6"
            >
              <div className="bg-purple-50 rounded-lg p-4">
                <p className="text-sm text-gray-500">用时</p>
                <p className="text-2xl font-bold text-purple-600">
                  {Math.floor(timer / 60)}:{(timer % 60).toString().padStart(2, '0')}
                </p>
              </div>
              <div className="bg-purple-50 rounded-lg p-4">
                <p className="text-sm text-gray-500">步数</p>
                <p className="text-2xl font-bold text-purple-600">{moves}</p>
              </div>
            </motion.div>

            {/* 按钮 */}
            <motion.div
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 1 }}
              className="flex flex-col gap-3"
            >
              <Button 
                onClick={() => initPuzzle(currentTheme!, difficulty)}
                className="w-full bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600"
              >
                <RotateCcw className="w-4 h-4 mr-2" />
                再玩一次
              </Button>
              <Button variant="outline" onClick={backToMenu} className="w-full">
                返回菜单
              </Button>
            </motion.div>
          </Card>
        </motion.div>
      </div>
    );
  };

  return (
    <>
      {gameState === 'menu' && renderMenu()}
      {gameState === 'playing' && renderGame()}
      {gameState === 'completed' && renderCompleted()}
    </>
  );
}
