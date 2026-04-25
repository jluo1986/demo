// =======================================================================
  // 游戏逻辑：贪吃蛇
  // =======================================================================

  // 游戏常量
  const BOARD_SIZE = 400;
  const CELL_SIZE = 20;
  const GAME_SPEED = 150; // 毫秒间隔

  // DOM元素
  const gameBoard = document.getElementById('game-board');
  const startButton = document.getElementById('start-button');

  // 游戏状态变量
  let snake = [{ x: 10, y: 10 }];
  let food = generateFood();
  let dx = 1; // 初始方向：右
  let dy = 0;
  let gameIntervalId = null;
  let isGameOver = false;

  // ----------------------------------------------------------------------
  // 核心游戏函数
  // ----------------------------------------------------------------------

  function setupGame() {
      // 清空游戏板
      gameBoard.innerHTML = '';

      // 重新初始化状态
      snake = [{ x: 10, y: 10 }];
      dx = 1;
      dy = 0;
      isGameOver = false;

      // 重新生成食物
      food = generateFood();

      // 绘制初始游戏状态
      drawGame();
      startButton.disabled = false;
      startButton.textContent = "重新开始游戏";
  }

  /**
   * 绘制整个游戏场。
   */
  function drawGame() {
      // 1. 清除画布上的所有旧元素
      gameBoard.innerHTML = '';

      // 2. 绘制蛇和食物
      // 绘制蛇体
      snake.forEach((segment, index) => {
          const element = document.createElement('div');
          element.className = 'cell snake-body';
          element.style.left = `${segment.x * CELL_SIZE}px`;
          element.style.top = `${segment.y * CELL_SIZE}px`;
          gameBoard.appendChild(element);
      });

      // 绘制食物
      const foodElement = document.createElement('div');
      foodElement.className = 'cell food';
      foodElement.style.left = `${food.x * CELL_SIZE}px`;
      foodElement.style.top = `${food.y * CELL_SIZE}px`;
      gameBoard.appendChild(foodElement);
  }

  /**
   * 移动蛇，并处理游戏逻辑。
   */
  function moveSnake() {
      // 1. 计算新头部位置
      const newHead = { x: snake[0].x + dx, y: snake[0].y + dy };

      // 2. 检测碰撞
      if (checkCollision(newHead)) {
          gameOver();
          return;
      }

      // 3. 更新蛇身
      snake.unshift(newHead); // 在最前面添加新的头部

      // 4. 检测是否吃到食物
      if (newHead.x === food.x && newHead.y === food.y) {
          // 吃到食物，不移除尾巴
          food = generateFood();
      } else {
          snake.pop(); // 没有吃到食物时，移除尾巴
      }

      // 5. 重绘
      drawGame();
  }

  // ----------------------------------------------------------------------
  // 辅助和状态检测
  // ----------------------------------------------------------------------

  /**
   * 检查碰撞（墙壁或自身）
   * @param {object} head - 新的头部坐标 {x, y}
   * @returns {boolean}
   */
  function checkCollision(head) {
      // 1. 检查是否撞墙
      if (head.x < 0 || head.x >= BOARD_SIZE / CELL_SIZE || head.y < 0 || head.y >= BOARD_SIZE / CELL_SIZE) {
          return true;
      }

      // 2. 检查是否撞到自身 (从第二节开始检查)
      for (let i = 1; i < snake.length; i++) {
          if (head.x === snake[i].x && head.y === snake[i].y) {
              return true;
          }
      }
      return false;
  }

  /**
   * 生成新的食物位置，确保食物不会出现在蛇身上。
   * @returns {object} 新的食物坐标 {x, y}
   */
  function generateFood() {
      let newFood;
      let isCollision = true;

      while (isCollision) {
          newFood = {
              x: Math.floor(Math.random() * (BOARD_SIZE / CELL_SIZE)),
              y: Math.floor(Math.random() * (BOARD_SIZE / CELL_SIZE))
          };
          isCollision = true;

          // 检查食物是否与蛇身重叠
          for(const segment of snake) {
              if (segment.x === newFood.x && segment.y === newFood.y) {
                  isCollision = false;
                  break;
              }
          }
      }
      return newFood;
  }

  function gameOver() {
      isGameOver = true;
      clearInterval(gameIntervalId);
      startButton.textContent = "游戏结束!";
      startButton.disabled = false;
      alert("游戏结束！你撞墙了或与自己相撞了。");
  }

  function startGameLoop() {
      if (gameIntervalId) {
          clearInterval(gameIntervalId);
      }
      gameIntervalId = setInterval(moveSnake, GAME_SPEED);
  }

  // ----------------------------------------------------------------------
  // 事件监听器
  // ----------------------------------------------------------------------

  // 键盘控制
  document.addEventListener('keydown', function(e) {
      if (e.key === 'ArrowRight' && !isGameOver) {
          if (dx === 0) {
              dx = 1;
              dy = 0;
          }
      } else if (e.key === 'ArrowLeft' && !isGameOver) {
          if (dx === 0) {
              dx = -1;
              dy = 0;
          }
      } else if (e.key === 'ArrowUp' && !isGameOver) {
          if (dy === 0) {
              dx = 0;
              dy = -1;
          }
      } else if (e.key === 'ArrowDown' && !isGameOver) {
          if (dy === 0) {
              dx = 0;
              dy = 1;
          }
      }
  });

  // 按钮事件
  startButton.addEventListener('click', () => {
      if (isGameOver) {
          setupGame();
          startGameLoop();
      } else if (!gameIntervalId) {
          setupGame();
          startGameLoop();
      }
  });

  // 初始设置
  document.addEventListener('DOMContentLoaded', () => {
      setupGame();
      // 初始不自动运行游戏，等待用户点击按钮开始。
      startButton.disabled = false;
  });