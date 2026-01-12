` `<template>
  <div class="dashboard">
    <!-- 顶部标题与概览区 -->
    <header class="dashboard-header">
      <div class="header-left">
        <h1>旅游景点数据可视化分析平台</h1>
        <p class="header-desc">基于全国景点数据的深度分析</p>
      </div>
      <div class="header-stats">
        <div class="stat-card">
          <span class="stat-label">数据更新</span>
          <span class="stat-value">{{ updateTime }}</span>
        </div>
        <div class="stat-card">
          <span class="stat-label">总景点数</span>
          <span class="stat-value">{{ totalCount.toLocaleString() }}</span>
        </div>
        <div class="stat-card">
          <span class="stat-label">平均评分</span>
          <span class="stat-value">{{ avgScore }} <i class="star">★</i></span>
        </div>
        <div class="stat-card">
          <span class="stat-label">免费景点占比</span>
          <span class="stat-value">{{ freeRate }}%</span>
        </div>
      </div>
    </header>

    <!-- 核心指标概览区 -->
    <section class="overview-grid" v-if="overviewData.length > 0">
      <div class="overview-card" v-for="(item, index) in overviewData" :key="index">
        <div class="overview-icon" :style="{ backgroundColor: item.color + '33' }">
          <span :style="{ color: item.color }">{{ item.icon }}</span>
        </div>
        <div class="overview-content">
          <h3 class="overview-title">{{ item.title }}</h3>
          <p class="overview-value">{{ item.value }}</p>
          <p class="overview-trend" :class="item.trend > 0 ? 'up' : 'down'">
            <i>{{ item.trend > 0 ? '↑' : '↓' }}</i> {{ Math.abs(item.trend) }}%
          </p>
        </div>
      </div>
    </section>

    <!-- 图表网格区域 -->
    <main class="chart-grid" v-if="!isLoading && !hasError">
      <!-- 1. 景点类型分布 -->
      <section class="chart-card">
        <div class="card-header">
          <span class="icon" :style="{ color: chartColors[0] }">🏞️</span>
          <h3>景点类型分布</h3>
          <div class="card-actions">
            <button @click="changeChartType('types', 'pie')" :class="{ active: chartTypes.types === 'pie' }">饼图</button>
            <button @click="changeChartType('types', 'bar')" :class="{ active: chartTypes.types === 'bar' }">柱图</button>
          </div>
        </div>
        <div ref="typeChart" class="chart-container"></div>
      </section>

      <!-- 2. 评分分布 -->
      <section class="chart-card">
        <div class="card-header">
          <span class="icon" :style="{ color: chartColors[1] }">⭐</span>
          <h3>评分分布</h3>
        </div>
        <div ref="scoreChart" class="chart-container"></div>
      </section>

      <!-- 3. 价格区间统计 -->
      <section class="chart-card">
        <div class="card-header">
          <span class="icon" :style="{ color: chartColors[2] }">💰</span>
          <h3>价格区间统计</h3>
        </div>
        <div ref="priceChart" class="chart-container"></div>
      </section>

      <!-- 4. 季节推荐分布 -->
      <section class="chart-card">
        <div class="card-header">
          <span class="icon" :style="{ color: chartColors[3] }">🍂</span>
          <h3>季节推荐分布</h3>
        </div>
        <div ref="seasonChart" class="chart-container"></div>
      </section>

      <!-- 5. 游玩时长统计 -->
      <section class="chart-card">
        <div class="card-header">
          <span class="icon" :style="{ color: chartColors[4] }">⏱️</span>
          <h3>游玩时长统计</h3>
        </div>
        <div ref="durationChart" class="chart-container"></div>
      </section>

      <!-- 6. 评分与价格关系 -->
      <section class="chart-card wide-card">
        <div class="card-header">
          <span class="icon" :style="{ color: chartColors[5] }">📈</span>
          <h3>评分与价格关系分析</h3>
        </div>
        <div ref="relationChart" class="chart-container"></div>
      </section>

      <!-- 7. 地区分布统计 -->
      <section class="chart-card">
        <div class="card-header">
          <span class="icon" :style="{ color: chartColors[6] }">🗺️</span>
          <h3>热门地区分布</h3>
        </div>
        <div ref="regionChart" class="chart-container"></div>
      </section>

      <!-- 8. 开放时间分布 -->
      <section class="chart-card">
        <div class="card-header">
          <span class="icon" :style="{ color: chartColors[7] }">⏰</span>
          <h3>开放时间分布</h3>
        </div>
        <div ref="timeChart" class="chart-container"></div>
      </section>

      <!-- 9. 热门小贴士统计 -->
      <section class="chart-card">
        <div class="card-header">
          <span class="icon" :style="{ color: chartColors[8] }">💡</span>
          <h3>热门小贴士TOP10</h3>
        </div>
        <div ref="tipsChart" class="chart-container"></div>
      </section>

      <!-- 10. 类型与价格关系 -->
      <section class="chart-card">
        <div class="card-header">
          <span class="icon" :style="{ color: chartColors[9] }">🏷️</span>
          <h3>类型与价格关系</h3>
        </div>
        <div ref="typePriceChart" class="chart-container"></div>
      </section>

      <!-- 11. 月度访问预测 -->
      <section class="chart-card">
        <div class="card-header">
          <span class="icon" :style="{ color: chartColors[10] }">📅</span>
          <h3>月度访问量预测</h3>
        </div>
        <div ref="monthChart" class="chart-container"></div>
      </section>

      <!-- 12. 评分等级分布 -->
      <section class="chart-card">
        <div class="card-header">
          <span class="icon" :style="{ color: chartColors[11] }">🏆</span>
          <h3>评分等级分布</h3>
        </div>
        <div ref="gradeChart" class="chart-container"></div>
      </section>
    </main>

    <!-- 错误提示 -->
    <div class="error-container" v-if="hasError">
      <div class="error-icon">⚠️</div>
      <h3>数据加载失败</h3>
      <p>{{ errorMessage }}</p>
      <button class="retry-btn" @click="fetchAllData">重试</button>
    </div>

    <!-- 加载动画 -->
    <div class="loading-overlay" v-if="isLoading">
      <div class="loading-spinner">
        <div class="spinner"></div>
        <p>数据加载中... {{ loadingProgress }}%</p>
      </div>
    </div>
  </div>
</template>

<script setup>
import { onMounted, onUnmounted, ref, reactive, computed, nextTick } from 'vue';
import * as echarts from 'echarts';
import axios from 'axios';

// 图表容器引用
const typeChart = ref(null);
const scoreChart = ref(null);
const priceChart = ref(null);
const seasonChart = ref(null);
const durationChart = ref(null);
const relationChart = ref(null);
const regionChart = ref(null);
const timeChart = ref(null);
const tipsChart = ref(null);
const typePriceChart = ref(null);
const monthChart = ref(null);
const gradeChart = ref(null);

// 状态管理
const isLoading = ref(true);
const hasError = ref(false);
const errorMessage = ref('');
const loadingProgress = ref(0);
const chartData = ref({});

// 基础数据
const updateTime = ref('');
const totalCount = ref(0);
const avgScore = ref(0);
const freeRate = ref(0);
const overviewData = ref([]);

// 图表类型切换
const chartTypes = reactive({
  types: 'pie'
});

const changeChartType = (chartKey, type) => {
  chartTypes[chartKey] = type;
  initAllCharts();
};

// 图表颜色主题
const chartColors = [
  '#1890ff', '#52c41a', '#faad14', '#f5222d', '#722ed1', '#13c2c2',
  '#ff7a45', '#ff4d4f', '#7cb305', '#2f54eb', '#87ceeb', '#ff69b4'
];

// 图表实例存储
const chartInstances = {};

// 更新加载进度
const updateLoadingProgress = (progress) => {
  loadingProgress.value = Math.min(Math.max(progress, 0), 100);
};

// 初始化图表通用函数 - 增强版
const initChart = (refEl, option, chartKey) => {
  if (!refEl.value) {
    console.warn(`图表容器未找到: ${chartKey}`);
    return;
  }

  // 销毁已有实例
  if (chartInstances[chartKey]) {
    try {
      chartInstances[chartKey].dispose();
    } catch (error) {
      console.warn(`销毁图表实例失败: ${chartKey}`, error);
    }
  }

  try {
    // 创建新实例
    const chart = echarts.init(refEl.value);
    chartInstances[chartKey] = chart;

    // 增强的图表配置
    const enhancedOption = {
      ...option,
      backgroundColor: 'transparent',
      textStyle: {
        fontFamily: 'Microsoft YaHei, sans-serif',
        color: '#333', // 确保文字颜色足够深，提高可读性
        fontSize: 12
      },
      animation: true,
      animationDuration: 2000,
      animationEasing: 'cubicOut',
      animationDelay: (idx) => idx * 50,
      tooltip: {
        ...option.tooltip,
        backgroundColor: 'rgba(0, 0, 0, 0.7)',
        borderColor: chartColors[0],
        textStyle: { color: '#fff' },
        padding: 10,
        borderRadius: 6
      }
    };

    chart.setOption(enhancedOption);
    console.log(`图表已初始化: ${chartKey}`);

    // 添加数据加载动画和交互效果
    chart.dispatchAction({
      type: 'showTip',
      seriesIndex: 0,
      dataIndex: 0
    });

    // 点击图表元素时的交互效果
    chart.on('click', (params) => {
      chart.dispatchAction({
        type: 'highlight',
        seriesIndex: params.seriesIndex,
        dataIndex: params.dataIndex
      });
      setTimeout(() => {
        chart.dispatchAction({
          type: 'downplay',
          seriesIndex: params.seriesIndex,
          dataIndex: params.dataIndex
        });
      }, 1000);
    });

    // 响应窗口大小变化
    const resizeHandler = () => {
      // 添加延迟确保在窗口完全调整大小后再重绘
      setTimeout(() => {
        try {
          if (chartInstances[chartKey]) {
            chartInstances[chartKey].resize();
          }
        } catch (error) {
          console.warn(`调整图表大小失败: ${chartKey}`, error);
        }
      }, 100);
    };
    window.addEventListener('resize', resizeHandler);

    // 存储resizeHandler引用，以便在组件卸载时清理
    chart.resizeHandler = resizeHandler;
  } catch (error) {
    console.error(`初始化图表失败: ${chartKey}`, error);
  }
};

// 在组件卸载时统一清理所有图表
onUnmounted(() => {
  // 遍历所有图表实例进行清理
  Object.entries(chartInstances).forEach(([chartKey, chart]) => {
    try {
      // 移除窗口大小变化监听器
      if (chart.resizeHandler) {
        window.removeEventListener('resize', chart.resizeHandler);
      }
      // 销毁图表实例
      chart.dispose();
      console.log(`已销毁图表实例: ${chartKey}`);
    } catch (error) {
      console.warn(`销毁图表实例失败: ${chartKey}`, error);
    }
  });
  // 清空图表实例存储
  Object.keys(chartInstances).forEach(key => delete chartInstances[key]);
});

// 初始化所有图表
const initAllCharts = async () => {
  if (Object.keys(chartData.value).length === 0) {
    console.warn('图表数据为空，无法初始化图表');
    return;
  }

  // 确保DOM已经渲染完成
  await nextTick();
  console.log('开始初始化所有图表');

  try {
    // 1. 景点类型分布
    initChart(typeChart, getTypeChartOption(), 'typeChart');

    // 2. 评分分布
    initChart(scoreChart, {
      tooltip: { trigger: 'item' },
      legend: { orient: 'vertical', left: 10, textStyle: { color: '#666' } },
      series: [{
        name: '评分分布',
        type: 'pie',
        radius: ['40%', '70%'],
        data: Object.entries(chartData.value.scores).map(([name, value]) => ({ name, value })),
        itemStyle: { colors: chartColors.slice(0, 4) },
        animationDuration: 1500,
        animationEasingUpdate: 'quinticOut'
      }]
    }, 'scoreChart');

    // 3. 价格区间统计
    initChart(priceChart, {
      tooltip: { trigger: 'axis' },
      grid: { left: '3%', right: '4%', bottom: '3%', containLabel: true },
      xAxis: {
        type: 'category',
        data: Object.keys(chartData.value.prices),
        axisLabel: { color: '#666', rotate: 30 }
      },
      yAxis: { type: 'value', axisLabel: { color: '#666' } },
      series: [{
        data: Object.values(chartData.value.prices),
        type: 'bar',
        itemStyle: { color: chartColors[2] },
        emphasis: { itemStyle: { color: lightenColor(chartColors[2], 0.3) } },
        animationDuration: 1500
      }]
    }, 'priceChart');

    // 4. 季节推荐分布
    initChart(seasonChart, {
      tooltip: { trigger: 'item' },
      radar: {
        indicator: Object.keys(chartData.value.seasons).map(name => ({
          name,
          max: Math.max(...Object.values(chartData.value.seasons)) * 1.2
        })),
        axisLine: { lineStyle: { color: '#666' } }
      },
      series: [{
        type: 'radar',
        data: [{
          value: Object.values(chartData.value.seasons),
          name: '推荐数量',
          itemStyle: { color: chartColors[3] },
          areaStyle: { color: chartColors[3] + '33' },
          lineStyle: { width: 3 }
        }],
        animationDuration: 2000
      }]
    }, 'seasonChart');

    // 5. 游玩时长统计
    initChart(durationChart, {
      tooltip: { trigger: 'axis' },
      grid: { left: '3%', right: '4%', bottom: '3%', containLabel: true },
      xAxis: {
        type: 'category',
        data: Object.keys(chartData.value.durations),
        axisLabel: { color: '#666', rotate: 30 }
      },
      yAxis: { type: 'value', axisLabel: { color: '#666' } },
      series: [{
        data: Object.values(chartData.value.durations),
        type: 'line',
        smooth: true,
        symbol: 'circle',
        symbolSize: 8,
        itemStyle: { color: chartColors[4] },
        lineStyle: { color: chartColors[4], width: 3 },
        areaStyle: { color: chartColors[4] + '11' },
        animationDuration: 1500
      }]
    }, 'durationChart');

    // 6. 评分与价格关系
    initChart(relationChart, {
      tooltip: {
        trigger: 'axis',
        axisPointer: { type: 'cross' },
        formatter: params => {
          const data = params[0];
          return `价格: ${data.data[0]}元<br>评分: ${data.data[1]}<br>数量: ${data.data[2]}`;
        }
      },
      grid: { left: '3%', right: '4%', bottom: '8%', top: '10%', containLabel: true },
      xAxis: {
        type: 'value',
        name: '价格(元)',
        nameTextStyle: { color: '#666' },
        axisLabel: { color: '#666' },
        // 自动计算合适的最小值和最大值
        min: 'dataMin',
        max: 'dataMax'
      },
      yAxis: {
        type: 'value',
        name: '评分',
        nameTextStyle: { color: '#666' },
        min: 3,
        max: 5,
        axisLabel: { color: '#666' }
      },
      series: [{
        type: 'scatter',
        data: chartData.value.relations.map(item => [item.price, item.score, item.count]),
        symbolSize: data => {
          // 增加点的基础大小，确保即使count较小的点也能被看见
          const baseSize = 5;
          const sizeFactor = 2;
          return baseSize + Math.sqrt(data[2] || 1) * sizeFactor;
        },
        itemStyle: {
          // 使用固定颜色确保更好的可见性
          color: chartColors[5],
          // 添加描边使点更清晰
          borderColor: '#fff',
          borderWidth: 1
        },
        // 添加标签以显示评分
        label: {
          show: false,
          formatter: '{c}',
          position: 'top'
        },
        animationDuration: 2000,
        animationEasing: 'elasticOut'
      }]
    }, 'relationChart');

    // 7. 地区分布统计
    initChart(regionChart, {
      tooltip: { trigger: 'axis', axisPointer: { type: 'shadow' } },
      grid: { left: '3%', right: '4%', bottom: '3%', containLabel: true },
      xAxis: { type: 'value', axisLabel: { color: '#666' } },
      yAxis: {
        type: 'category',
        data: Object.keys(chartData.value.regions),
        axisLabel: { color: '#666' }
      },
      series: [{
        data: Object.values(chartData.value.regions),
        type: 'bar',
        itemStyle: { color: chartColors[6] },
        emphasis: { itemStyle: { color: lightenColor(chartColors[6], 0.3) } },
        animationDuration: 1500
      }]
    }, 'regionChart');

    // 8. 开放时间分布
    initChart(timeChart, {
      tooltip: { trigger: 'item' },
      legend: { position: 'bottom', textStyle: { color: '#666' } },
      series: [{
        name: '开放时间',
        type: 'pie',
        radius: ['40%', '70%'],
        center: ['50%', '50%'],
        data: Object.entries(chartData.value.openTimes).map(([name, value]) => ({ name, value })),
        itemStyle: { colors: chartColors.slice(6, 12) },
        animationDuration: 1500,
        animationEasingUpdate: 'quinticOut'
      }]
    }, 'timeChart');

    // 9. 热门小贴士统计
    initChart(tipsChart, {
      tooltip: { trigger: 'axis', axisPointer: { type: 'shadow' } },
      grid: { left: '3%', right: '4%', bottom: '3%', containLabel: true },
      xAxis: {
        type: 'value',
        axisLabel: { color: '#666' }
      },
      yAxis: {
        type: 'category',
        data: Object.keys(chartData.value.topTips),
        axisLabel: { color: '#666', interval: 0 }
      },
      series: [{
        data: Object.values(chartData.value.topTips),
        type: 'bar',
        itemStyle: { color: chartColors[8] },
        emphasis: { itemStyle: { color: lightenColor(chartColors[8], 0.3) } },
        animationDuration: 1500
      }]
    }, 'tipsChart');

    // 10. 类型与价格关系
    initChart(typePriceChart, {
      tooltip: { trigger: 'axis' },
      grid: { left: '3%', right: '4%', bottom: '3%', containLabel: true },
      xAxis: {
        type: 'category',
        data: Object.keys(chartData.value.typePrice),
        axisLabel: { color: '#666', rotate: 45 }
      },
      yAxis: {
        type: 'value',
        name: '平均价格(元)',
        nameTextStyle: { color: '#666' },
        axisLabel: { color: '#666' }
      },
      series: [{
        data: Object.values(chartData.value.typePrice),
        type: 'bar',
        itemStyle: { color: chartColors[9] },
        emphasis: { itemStyle: { color: lightenColor(chartColors[9], 0.3) } },
        animationDuration: 1500
      }]
    }, 'typePriceChart');

    // 11. 月度访问预测
    initChart(monthChart, {
      tooltip: { trigger: 'axis' },
      grid: { left: '3%', right: '4%', bottom: '3%', containLabel: true },
      xAxis: {
        type: 'category',
        data: ['1月', '2月', '3月', '4月', '5月', '6月', '7月', '8月', '9月', '10月', '11月', '12月'],
        axisLabel: { color: '#666' }
      },
      yAxis: {
        type: 'value',
        name: '访问量(千)',
        nameTextStyle: { color: '#666' },
        axisLabel: { color: '#666' }
      },
      series: [
        {
          name: '实际',
          data: chartData.value.monthlyVisits.actual,
          type: 'line',
          smooth: true,
          symbol: 'circle',
          itemStyle: { color: chartColors[10] },
          lineStyle: { color: chartColors[10], width: 3 }
        },
        {
          name: '预测',
          data: chartData.value.monthlyVisits.forecast,
          type: 'line',
          smooth: true,
          symbol: 'circle',
          itemStyle: { color: chartColors[11] },
          lineStyle: {
            color: chartColors[11],
            width: 3,
            type: 'dashed'
          },
          areaStyle: { color: chartColors[11] + '11' }
        }
      ],
      animationDuration: 1500
    }, 'monthChart');

    // 12. 评分等级分布
    initChart(gradeChart, {
      tooltip: { trigger: 'item' },
      legend: { orient: 'vertical', right: 10, textStyle: { color: '#666' } },
      series: [{
        name: '评分等级',
        type: 'pie',
        radius: ['40%', '70%'],
        label: { show: false },
        labelLine: { show: false },
        data: chartData.value.gradeDistribution,
        itemStyle: { colors: chartColors.slice(2, 7) },
        animationDuration: 1500,
        animationEasingUpdate: 'quinticOut'
      }]
    }, 'gradeChart');
  } catch (error) {
    console.error('初始化图表时出错:', error);
  }
};

// 生成类型图表配置（支持切换饼图和柱状图）
const getTypeChartOption = () => {
  const typeData = chartData.value.types;
  const typeEntries = Object.entries(typeData);

  if (chartTypes.types === 'pie') {
    return {
      tooltip: { trigger: 'item' },
      legend: { show: false },
      series: [{
        name: '景点类型',
        type: 'pie',
        radius: ['40%', '70%'],
        data: typeEntries.map(([name, value]) => ({ name, value })),
        itemStyle: { colors: chartColors },
        animationDuration: 1500,
        animationEasingUpdate: 'quinticOut',
        label: {
          formatter: '{b}: {d}%',
          fontSize: 12
        }
      }]
    };
  } else {
    return {
      tooltip: { trigger: 'axis', axisPointer: { type: 'shadow' } },
      grid: { left: '3%', right: '4%', bottom: '3%', containLabel: true },
      xAxis: {
        type: 'category',
        data: Object.keys(typeData),
        axisLabel: { color: '#666', rotate: 45 }
      },
      yAxis: { type: 'value', axisLabel: { color: '#666' } },
      series: [{
        data: Object.values(typeData),
        type: 'bar',
        itemStyle: { color: chartColors[0] },
        emphasis: { itemStyle: { color: lightenColor(chartColors[0], 0.3) } },
        animationDuration: 1500
      }]
    };
  }
};

// 颜色处理工具函数
const lightenColor = (color, percent) => {
  // 简单的颜色提亮处理
  let R = parseInt(color.substring(1, 3), 16);
  let G = parseInt(color.substring(3, 5), 16);
  let B = parseInt(color.substring(5, 7), 16);

  R = Math.min(255, Math.floor(R + (255 - R) * percent));
  G = Math.min(255, Math.floor(G + (255 - G) * percent));
  B = Math.min(255, Math.floor(B + (255 - B) * percent));

  const toHex = (c) => {
    const hex = c.toString(16);
    return hex.length === 1 ? '0' + hex : hex;
  };

  return '#' + toHex(R) + toHex(G) + toHex(B);
};

// 数据获取函数
const fetchOverviewData = async () => {
  try {
    updateLoadingProgress(10);
    const response = await axios.get('/dev-api/tourism/overview');
    const data = response.data;

    updateTime.value = new Date(data.updateTime).toLocaleString();
    totalCount.value = data.totalCount;
    avgScore.value = data.avgScore.toFixed(1);
    freeRate.value = data.freeRate.toFixed(1);
    overviewData.value = data.indicators;

    updateLoadingProgress(25);
    return true;
  } catch (error) {
    console.error('获取概览数据失败:', error);
    errorMessage.value = '获取概览数据失败，请稍后重试';
    return false;
  }
};

// 处理从后端获取的原始数据格式，转换为图表可用的格式
const processChartData = (rawData) => {
  console.log("container中获取到的数据类型为:",rawData.types)
  
  // 先进行错误检查
  if (!rawData.monthlyVisits?.actual || !rawData.monthlyVisits?.forecast) {
    throw new Error('月度访问预测数据不完整，请检查后端数据');
  }
  
  if (!rawData.gradeDistribution || !Array.isArray(rawData.gradeDistribution) || rawData.gradeDistribution.length === 0) {
    throw new Error('评分等级分布数据不存在或格式错误，请检查后端数据');
  }
  
  // 声明所有返回的变量
  const types = {};
  const scores = {};
  const prices = {};
  const seasons = {};
  const durations = {};
  const regions = {};
  const openTimes = {};
  const topTips = {};
  const typePrice = {};
  let relations = rawData.relations || [];
  const monthlyVisits = rawData.monthlyVisits;
  const gradeDistribution = rawData.gradeDistribution;
  
  // 添加调试日志，检查relations数据结构
  if (relations.length > 0) {
    console.log("relations数组中的第一个元素结构:", relations[0]);
    console.log("relations数组的长度:", relations.length);
  }
  
  // 确保relations数据格式正确，包含price、score和count属性
  relations = relations.map(item => {
    // 如果item本身是数组，按照常见的[x,y,z]格式处理
    if (Array.isArray(item)) {
      return { price: item[0], score: item[1], count: item[2] };
    }
    // 如果item是对象，检查并保留需要的属性
    return {
      price: item.price || (item[0] || 0),
      score: item.score || (item[1] || 0),
      count: item.count || (item[2] || 0)
    };
  });
  
  // 处理景点类型分布数据
  if (Array.isArray(rawData.types)) {
    rawData.types.forEach(item => {
      types[item.type] = item.count;
    });
  } else {
    // 保持原有格式兼容
    Object.assign(types, rawData.types);
  }

  // 处理评分分布数据
  if (Array.isArray(rawData.scores)) {
    rawData.scores.forEach(item => {
      scores[item.score_range] = item.count;
    });
  } else {
    Object.assign(scores, rawData.scores);
  }

  // 处理价格区间统计数据
  if (Array.isArray(rawData.prices)) {
    rawData.prices.forEach(item => {
      prices[item.price_range] = item.count;
    });
  } else {
    Object.assign(prices, rawData.prices);
  }

  // 处理季节推荐分布数据
  if (Array.isArray(rawData.seasons)) {
    rawData.seasons.forEach(item => {
      seasons[item.season] = item.count;
    });
  } else {
    Object.assign(seasons, rawData.seasons);
  }

  // 处理游玩时长统计数据
  if (Array.isArray(rawData.durations)) {
    rawData.durations.forEach(item => {
      durations[item.duration] = item.count;
    });
  } else {
    Object.assign(durations, rawData.durations);
  }

  // 处理地区分布统计数据
  if (Array.isArray(rawData.regions)) {
    rawData.regions.forEach(item => {
      regions[item.province] = item.count;
    });
  } else {
    Object.assign(regions, rawData.regions);
  }

  // 处理开放时间分布数据
  if (Array.isArray(rawData.openTimes)) {
    rawData.openTimes.forEach(item => {
      openTimes[item.kaifangshijian] = item.count;
    });
  } else {
    Object.assign(openTimes, rawData.openTimes);
  }

  // 处理热门小贴士统计数据
  if (Array.isArray(rawData.topTips)) {
    rawData.topTips.forEach(item => {
      topTips[item.tip] = item.count;
    });
  } else {
    Object.assign(topTips, rawData.topTips);
  }

  // 处理类型与价格关系数据
  if (Array.isArray(rawData.typePrice)) {
    rawData.typePrice.forEach(item => {
      typePrice[item.type] = item.avg_price;
    });
  } else {
    Object.assign(typePrice, rawData.typePrice);
  }

  // 验证处理后的relations数据
  console.log("处理后的relations数据第一个元素:", relations.length > 0 ? relations[0] : '空数组');

  return {
    types,
    scores,
    prices,
    seasons,
    durations,
    regions,
    openTimes,
    topTips,
    typePrice,
    relations,
    monthlyVisits,
    gradeDistribution
  };
};

const fetchChartData = async () => {
  try {
    updateLoadingProgress(30);
    const response = await axios.get('/dev-api/tourism/chart-data');
    // 处理后端返回的数据，转换为图表可用的格式
    console.log("从后端获取到底数据为:",response.data)
    chartData.value = processChartData(response.data);
    updateLoadingProgress(80);
    return true;
  } catch (error) {
    console.error('获取图表数据失败:', error);
    errorMessage.value = '获取图表数据失败，请稍后重试';
    return false;
  }
};

// 统一获取所有数据
const fetchAllData = async () => {
  isLoading.value = true;
  hasError.value = false;
  errorMessage.value = '';
  updateLoadingProgress(0);

  try {
    // 并行请求数据以提高加载速度
    const [overviewSuccess, chartSuccess] = await Promise.all([
      fetchOverviewData(),
      fetchChartData()
    ]);

    if (overviewSuccess && chartSuccess) {
      updateLoadingProgress(100);
      // 延迟一点时间关闭加载状态，让用户看到完整的加载过程
      setTimeout(async () => {
        isLoading.value = false;
        // 确保DOM渲染完成后再初始化图表
        await nextTick();
        console.log('数据加载完成，开始初始化图表...');
        await initAllCharts();
        console.log('图表初始化完成');
      }, 500);
    } else {
      throw new Error('部分数据加载失败');
    }
  } catch (error) {
    isLoading.value = false;
    hasError.value = true;
    errorMessage.value = errorMessage.value || '数据加载失败，请检查网络连接或稍后重试';
    console.error('数据加载失败:', error);
  }
};

// 组件挂载时加载数据
onMounted(() => {
  fetchAllData();
});

// 组件卸载时清理所有图表
onUnmounted(() => {
  Object.values(chartInstances).forEach(chart => chart.dispose());
});
</script>

<style scoped>
.dashboard {
  width: 100%;
  min-height: 100vh;
  padding: 20px;
  box-sizing: border-box;
  background-color: #f5f7fa;
  background-image:
      radial-gradient(rgba(24, 144, 255, 0.05) 1px, transparent 1px),
      radial-gradient(rgba(82, 196, 26, 0.05) 1px, transparent 1px);
  background-size: 50px 50px;
  background-position: 0 0, 25px 25px;
}

.dashboard-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 20px;
  padding: 20px;
  background-color: white;
  border-radius: 12px;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.05);
  flex-wrap: wrap;
  gap: 20px;
}

.header-left h1 {
  margin: 0 0 10px 0;
  color: #1890ff;
  font-size: 28px;
  background: linear-gradient(90deg, #1890ff, #722ed1);
  -webkit-background-clip: text;
  background-clip: text;
  -webkit-text-fill-color: transparent;
}

.header-desc {
  margin: 0;
  color: #666;
  font-size: 14px;
}

.header-stats {
  display: flex;
  gap: 20px;
}

.stat-card {
  background-color: rgba(255, 255, 255, 0.8);
  padding: 12px 20px;
  border-radius: 8px;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.05);
  min-width: 150px;
}

.stat-label {
  display: block;
  color: #888;
  font-size: 13px;
  margin-bottom: 5px;
}

.stat-value {
  display: block;
  color: #333;
  font-size: 18px;
  font-weight: 600;
}

.star {
  color: #faad14;
}

.overview-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 20px;
  margin-bottom: 20px;
}

.overview-card {
  background-color: white;
  border-radius: 12px;
  padding: 20px;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.05);
  display: flex;
  align-items: center;
  gap: 15px;
  transition: transform 0.3s ease, box-shadow 0.3s ease;
}

.overview-card:hover {
  transform: translateY(-5px);
  box-shadow: 0 8px 30px rgba(0, 0, 0, 0.1);
}

.overview-icon {
  width: 48px;
  height: 48px;
  border-radius: 12px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 24px;
}

.overview-title {
  margin: 0 0 5px 0;
  color: #666;
  font-size: 14px;
  font-weight: 500;
}

.overview-value {
  margin: 0 0 5px 0;
  color: #333;
  font-size: 22px;
  font-weight: 600;
}

.overview-trend {
  margin: 0;
  font-size: 13px;
  display: flex;
  align-items: center;
  gap: 5px;
}

.overview-trend.up {
  color: #52c41a;
}

.overview-trend.down {
  color: #f5222d;
}

.chart-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  grid-template-rows: auto auto auto auto;
  gap: 20px;
}

.chart-card {
  background: white;
  border-radius: 12px;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.05);
  padding: 20px;
  box-sizing: border-box;
  transition: transform 0.3s ease, box-shadow 0.3s ease;
}

.chart-card:hover {
  transform: translateY(-3px);
  box-shadow: 0 8px 30px rgba(0, 0, 0, 0.1);
}

.wide-card {
  grid-column: span 3;
}

.card-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  margin-bottom: 15px;
}

.icon {
  font-size: 20px;
}

.card-header h3 {
  margin: 0;
  color: #333;
  font-size: 16px;
  font-weight: 600;
}

.card-actions {
  display: flex;
  gap: 8px;
}

.card-actions button {
  background-color: #f5f7fa;
  border: none;
  border-radius: 4px;
  padding: 4px 10px;
  font-size: 12px;
  cursor: pointer;
  transition: all 0.2s ease;
}

.card-actions button.active {
  background-color: #1890ff;
  color: white;
}

.chart-container {
  width: 100%;
  height: 300px;
  position: relative;
  background-color: #ffffff;
  border-radius: 8px;
  border: 1px solid #e8e8e8;
  padding: 10px;
  box-sizing: border-box;
}

/* 加载动画 */
.loading-overlay {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background-color: rgba(255, 255, 255, 0.8);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 1000;
  flex-direction: column;
}

.loading-spinner {
  text-align: center;
}

.spinner {
  width: 50px;
  height: 50px;
  border: 5px solid #f3f3f3;
  border-top: 5px solid #1890ff;
  border-radius: 50%;
  animation: spin 1s linear infinite;
  margin: 0 auto 20px;
}

@keyframes spin {
  0% { transform: rotate(0deg); }
  100% { transform: rotate(360deg); }
}

/* 错误提示 */
.error-container {
  text-align: center;
  padding: 50px 20px;
  background-color: white;
  border-radius: 12px;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.05);
}

.error-icon {
  font-size: 50px;
  margin-bottom: 20px;
  color: #faad14;
}

.error-container h3 {
  color: #f5222d;
  margin: 0 0 10px 0;
  font-size: 20px;
}

.error-container p {
  color: #666;
  margin: 0 0 20px 0;
}

.retry-btn {
  background-color: #1890ff;
  color: white;
  border: none;
  border-radius: 6px;
  padding: 10px 20px;
  font-size: 14px;
  cursor: pointer;
  transition: background-color 0.2s ease;
}

.retry-btn:hover {
  background-color: #096dd9;
}

@media (max-width: 1200px) {
  .chart-grid {
    grid-template-columns: repeat(2, 1fr);
  }

  .wide-card {
    grid-column: span 2;
  }
}

@media (max-width: 768px) {
  .dashboard-header {
    flex-direction: column;
    align-items: flex-start;
  }

  .header-stats {
    width: 100%;
    flex-wrap: wrap;
  }

  .stat-card {
    flex: 1;
    min-width: auto;
  }

  .chart-grid {
    grid-template-columns: 1fr;
  }

  .wide-card {
    grid-column: span 1;
  }
}
</style>
