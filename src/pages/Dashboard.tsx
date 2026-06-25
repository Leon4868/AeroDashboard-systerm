import React, { useState } from 'react';
import { 
  TrendingUp, 
  TrendingDown, 
  DollarSign, 
  Users as UsersIcon, 
  ShoppingBag, 
  Activity,
  ArrowUpRight,
  RefreshCw
} from 'lucide-react';
import { useToast } from '../context/ToastContext';

export const Dashboard: React.FC = () => {
  const { showToast } = useToast();
  const [activeTooltip, setActiveTooltip] = useState<{ x: number; y: number; val: string; label: string } | null>(null);
  const [activeBarTooltip, setActiveBarTooltip] = useState<{ x: number; y: number; val: string; label: string } | null>(null);

  // Mock data for sales
  const salesData = [
    { label: '周一', value: 1200 },
    { label: '周二', value: 1900 },
    { label: '周三', value: 1500 },
    { label: '周四', value: 2500 },
    { label: '周五', value: 2200 },
    { label: '周六', value: 3000 },
    { label: '周日', value: 2800 },
  ];

  // Mock data for user sources
  const sourceData = [
    { label: '搜索引擎', value: 450 },
    { label: '直接访问', value: 280 },
    { label: '社交媒体', value: 320 },
    { label: '广告推荐', value: 190 },
    { label: '合作渠道', value: 120 },
  ];

  const handleRefresh = () => {
    showToast('控制台数据刷新成功', 'success');
  };

  // SVG Chart Helper calculations (Line Chart)
  const chartHeight = 220;
  const chartWidth = 550;
  const paddingLeft = 40;
  const paddingRight = 20;
  const paddingTop = 20;
  const paddingBottom = 30;

  const maxVal = Math.max(...salesData.map(d => d.value)) * 1.1; // Add 10% space on top
  const minVal = 0;

  const getX = (idx: number) => {
    const usableWidth = chartWidth - paddingLeft - paddingRight;
    return paddingLeft + (idx / (salesData.length - 1)) * usableWidth;
  };

  const getY = (val: number) => {
    const usableHeight = chartHeight - paddingTop - paddingBottom;
    const ratio = (val - minVal) / (maxVal - minVal);
    return chartHeight - paddingBottom - ratio * usableHeight;
  };

  // Build SVG Path (smooth bezier curve)
  let linePath = '';
  salesData.forEach((d, idx) => {
    const x = getX(idx);
    const y = getY(d.value);
    if (idx === 0) {
      linePath += `M ${x} ${y}`;
    } else {
      // Bezier curve calculations
      const prevX = getX(idx - 1);
      const prevY = getY(salesData[idx - 1].value);
      const cpX1 = prevX + (x - prevX) / 2;
      const cpY1 = prevY;
      const cpX2 = prevX + (x - prevX) / 2;
      const cpY2 = y;
      linePath += ` C ${cpX1} ${cpY1}, ${cpX2} ${cpY2}, ${x} ${y}`;
    }
  });

  // SVG Area path for gradient fill
  const areaPath = `${linePath} L ${getX(salesData.length - 1)} ${chartHeight - paddingBottom} L ${getX(0)} ${chartHeight - paddingBottom} Z`;

  // Bar Chart Helper calculations
  const barChartHeight = 220;
  const barChartWidth = 550;
  const barPaddingLeft = 40;
  const barPaddingRight = 20;
  const barPaddingTop = 20;
  const barPaddingBottom = 30;

  const maxBarVal = Math.max(...sourceData.map(d => d.value)) * 1.1;

  const getBarX = (idx: number) => {
    const usableWidth = barChartWidth - barPaddingLeft - barPaddingRight;
    const barWidth = usableWidth / sourceData.length;
    return barPaddingLeft + idx * barWidth + barWidth / 6;
  };

  const getBarWidth = () => {
    const usableWidth = barChartWidth - barPaddingLeft - barPaddingRight;
    return (usableWidth / sourceData.length) * (2 / 3);
  };

  const getBarY = (val: number) => {
    const usableHeight = barChartHeight - barPaddingTop - barPaddingBottom;
    const ratio = val / maxBarVal;
    return barChartHeight - barPaddingBottom - ratio * usableHeight;
  };

  return (
    <>
      <div className="dashboard-header flex-between">
        <div>
          <h1 style={{ margin: 0, fontSize: '28px' }}>控制中心</h1>
          <p style={{ color: 'var(--text-secondary)', marginTop: '4px' }}>
            以下是今日 AeroDashboard 系统和业务的整体概览。
          </p>
        </div>
        <button className="btn btn-outline" onClick={handleRefresh}>
          <RefreshCw size={16} />
          <span>刷新数据</span>
        </button>
      </div>

      {/* Metrics Grid */}
      <div className="metrics-grid">
        <div className="card metric-card">
          <div className="flex-between">
            <div className="metric-info">
              <span className="metric-title">总销售额</span>
              <h2 className="metric-value">$48,256.00</h2>
            </div>
            <div className="metric-icon-box flex-center" style={{ backgroundColor: 'var(--primary-light)', color: 'var(--primary)' }}>
              <DollarSign size={22} />
            </div>
          </div>
          <div className="metric-trend flex-between">
            <span className="trend-badge trend-up">
              <TrendingUp size={12} />
              <span>+12.5%</span>
            </span>
            <span className="trend-desc">较上周</span>
          </div>
          <svg className="sparkline" viewBox="0 0 100 30">
            <path d="M 0 25 Q 15 15 30 20 T 60 5 T 90 12 L 100 15" fill="none" stroke="var(--primary)" strokeWidth="2" />
          </svg>
        </div>

        <div className="card metric-card">
          <div className="flex-between">
            <div className="metric-info">
              <span className="metric-title">活跃用户数</span>
              <h2 className="metric-value">12,480</h2>
            </div>
            <div className="metric-icon-box flex-center" style={{ backgroundColor: 'var(--success-light)', color: 'var(--success)' }}>
              <UsersIcon size={22} />
            </div>
          </div>
          <div className="metric-trend flex-between">
            <span className="trend-badge trend-up">
              <TrendingUp size={12} />
              <span>+4.2%</span>
            </span>
            <span className="trend-desc">较上周</span>
          </div>
          <svg className="sparkline" viewBox="0 0 100 30">
            <path d="M 0 28 Q 20 18 40 10 T 80 15 T 100 5" fill="none" stroke="var(--success)" strokeWidth="2" />
          </svg>
        </div>

        <div className="card metric-card">
          <div className="flex-between">
            <div className="metric-info">
              <span className="metric-title">总订单数</span>
              <h2 className="metric-value">3,850</h2>
            </div>
            <div className="metric-icon-box flex-center" style={{ backgroundColor: 'var(--warning-light)', color: 'var(--warning)' }}>
              <ShoppingBag size={22} />
            </div>
          </div>
          <div className="metric-trend flex-between">
            <span className="trend-badge trend-down">
              <TrendingDown size={12} />
              <span>-1.8%</span>
            </span>
            <span className="trend-desc">较上周</span>
          </div>
          <svg className="sparkline" viewBox="0 0 100 30">
            <path d="M 0 10 Q 25 22 50 15 T 85 25 T 100 20" fill="none" stroke="var(--warning)" strokeWidth="2" />
          </svg>
        </div>

        <div className="card metric-card">
          <div className="flex-between">
            <div className="metric-info">
              <span className="metric-title">系统响应时间</span>
              <h2 className="metric-value">94.8 ms</h2>
            </div>
            <div className="metric-icon-box flex-center" style={{ backgroundColor: 'var(--info-light)', color: 'var(--info)' }}>
              <Activity size={22} />
            </div>
          </div>
          <div className="metric-trend flex-between">
            <span className="trend-badge trend-up" style={{ backgroundColor: 'var(--success-light)', color: 'var(--success)' }}>
              <TrendingUp size={12} />
              <span>+18.3%</span>
            </span>
            <span className="trend-desc">性能提升</span>
          </div>
          <svg className="sparkline" viewBox="0 0 100 30">
            <path d="M 0 20 Q 10 5 20 22 T 50 8 T 80 15 T 100 5" fill="none" stroke="var(--info)" strokeWidth="2" />
          </svg>
        </div>
      </div>

      {/* Charts Grid */}
      <div className="charts-grid">
        {/* Sales Line Chart */}
        <div className="card chart-card">
          <div className="chart-header flex-between">
            <h3>销售额趋势 (本周)</h3>
            <span className="chart-subtitle">折线图</span>
          </div>
          <div className="chart-container" style={{ position: 'relative' }}>
            <svg width="100%" height={chartHeight} viewBox={`0 0 ${chartWidth} ${chartHeight}`} preserveAspectRatio="xMidYMid meet">
              <defs>
                <linearGradient id="chartGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="var(--primary)" stopOpacity="0.25" />
                  <stop offset="100%" stopColor="var(--primary)" stopOpacity="0.0" />
                </linearGradient>
              </defs>
              
              {/* Y Axis Gridlines & Labels */}
              {[0, 0.25, 0.5, 0.75, 1].map((ratio) => {
                const y = getY(maxVal * ratio);
                const valLabel = Math.round(maxVal * ratio);
                return (
                  <g key={ratio} opacity="0.3">
                    <line 
                      x1={paddingLeft} 
                      y1={y} 
                      x2={chartWidth - paddingRight} 
                      y2={y} 
                      stroke="var(--text-muted)" 
                      strokeWidth="1" 
                      strokeDasharray="4 4" 
                    />
                    <text 
                      x={paddingLeft - 8} 
                      y={y + 4} 
                      textAnchor="end" 
                      fill="var(--text-secondary)" 
                      fontSize="10"
                    >
                      {valLabel}
                    </text>
                  </g>
                );
              })}

              {/* Area Path */}
              <path d={areaPath} fill="url(#chartGrad)" />

              {/* Line Path */}
              <path d={linePath} fill="none" stroke="var(--primary)" strokeWidth="3" strokeLinecap="round" />

              {/* Data Points */}
              {salesData.map((d, idx) => {
                const x = getX(idx);
                const y = getY(d.value);
                return (
                  <g key={idx} className="chart-point-group">
                    <circle 
                      cx={x} 
                      cy={y} 
                      r="5" 
                      fill="var(--bg-card)" 
                      stroke="var(--primary)" 
                      strokeWidth="2.5" 
                      style={{ cursor: 'pointer' }}
                      onMouseEnter={() => {
                        setActiveTooltip({
                          x: x,
                          y: y - 10,
                          val: `$${d.value}`,
                          label: d.label
                        });
                      }}
                      onMouseLeave={() => setActiveTooltip(null)}
                    />
                    <text 
                      x={x} 
                      y={chartHeight - 10} 
                      textAnchor="middle" 
                      fill="var(--text-secondary)" 
                      fontSize="10"
                    >
                      {d.label}
                    </text>
                  </g>
                );
              })}

              {/* Tooltip Overlay */}
              {activeTooltip && (
                <g className="chart-tooltip">
                  <rect 
                    x={activeTooltip.x - 45} 
                    y={activeTooltip.y - 32} 
                    width="90" 
                    height="28" 
                    rx="4" 
                    fill="var(--text-primary)" 
                    opacity="0.9" 
                  />
                  <text 
                    x={activeTooltip.x} 
                    y={activeTooltip.y - 14} 
                    textAnchor="middle" 
                    fill="var(--bg-card)" 
                    fontSize="11" 
                    fontWeight="600"
                  >
                    {activeTooltip.label}: {activeTooltip.val}
                  </text>
                </g>
              )}
            </svg>
          </div>
        </div>

        {/* User Sources Bar Chart */}
        <div className="card chart-card">
          <div className="chart-header flex-between">
            <h3>活跃用户来源渠道</h3>
            <span className="chart-subtitle">柱状图</span>
          </div>
          <div className="chart-container" style={{ position: 'relative' }}>
            <svg width="100%" height={barChartHeight} viewBox={`0 0 ${barChartWidth} ${barChartHeight}`} preserveAspectRatio="xMidYMid meet">
              {/* Y Axis Gridlines */}
              {[0, 0.25, 0.5, 0.75, 1].map((ratio) => {
                const y = getBarY(maxBarVal * ratio);
                const valLabel = Math.round(maxBarVal * ratio);
                return (
                  <g key={ratio} opacity="0.3">
                    <line 
                      x1={barPaddingLeft} 
                      y1={y} 
                      x2={barChartWidth - barPaddingRight} 
                      y2={y} 
                      stroke="var(--text-muted)" 
                      strokeWidth="1" 
                      strokeDasharray="4 4" 
                    />
                    <text 
                      x={barPaddingLeft - 8} 
                      y={y + 4} 
                      textAnchor="end" 
                      fill="var(--text-secondary)" 
                      fontSize="10"
                    >
                      {valLabel}
                    </text>
                  </g>
                );
              })}

              {/* Bars */}
              {sourceData.map((d, idx) => {
                const x = getBarX(idx);
                const w = getBarWidth();
                const y = getBarY(d.value);
                const h = barChartHeight - barPaddingBottom - y;
                return (
                  <g key={idx} className="chart-bar-group">
                    <rect
                      x={x}
                      y={y}
                      width={w}
                      height={h}
                      rx="4"
                      fill="var(--primary)"
                      opacity="0.85"
                      style={{ cursor: 'pointer', transition: 'all 0.2s ease' }}
                      onMouseEnter={(e) => {
                        e.currentTarget.style.opacity = '1';
                        setActiveBarTooltip({
                          x: x + w / 2,
                          y: y - 10,
                          val: `${d.value} 人`,
                          label: d.label
                        });
                      }}
                      onMouseLeave={(e) => {
                        e.currentTarget.style.opacity = '0.85';
                        setActiveBarTooltip(null);
                      }}
                    />
                    <text 
                      x={x + w / 2} 
                      y={barChartHeight - 10} 
                      textAnchor="middle" 
                      fill="var(--text-secondary)" 
                      fontSize="10"
                    >
                      {d.label}
                    </text>
                  </g>
                );
              })}

              {/* Bar Tooltip Overlay */}
              {activeBarTooltip && (
                <g className="chart-tooltip">
                  <rect 
                    x={activeBarTooltip.x - 50} 
                    y={activeBarTooltip.y - 32} 
                    width="100" 
                    height="28" 
                    rx="4" 
                    fill="var(--text-primary)" 
                    opacity="0.9" 
                  />
                  <text 
                    x={activeBarTooltip.x} 
                    y={activeBarTooltip.y - 14} 
                    textAnchor="middle" 
                    fill="var(--bg-card)" 
                    fontSize="11" 
                    fontWeight="600"
                  >
                    {activeBarTooltip.label}: {activeBarTooltip.val}
                  </text>
                </g>
              )}
            </svg>
          </div>
        </div>
      </div>

      {/* Details Row */}
      <div className="details-row">
        {/* Recent Transactions */}
        <div className="card details-card" style={{ flex: 2 }}>
          <div className="flex-between" style={{ marginBottom: '16px' }}>
            <h3>最近交易记录</h3>
            <button className="action-text-btn flex-center" onClick={() => showToast('跳转到订单模块...', 'info')}>
              <span>查看全部</span>
              <ArrowUpRight size={14} />
            </button>
          </div>
          <div className="table-responsive">
            <table className="dash-table">
              <thead>
                <tr>
                  <th>订单号</th>
                  <th>客户</th>
                  <th>产品</th>
                  <th>金额</th>
                  <th>状态</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>#ORD-8452</td>
                  <td>张伟</td>
                  <td>Wireless Mouse</td>
                  <td>$59.00</td>
                  <td><span className="badge badge-success">已付款</span></td>
                </tr>
                <tr>
                  <td>#ORD-8451</td>
                  <td>李娜</td>
                  <td>Mechanical Keyboard</td>
                  <td>$129.00</td>
                  <td><span className="badge badge-success">已付款</span></td>
                </tr>
                <tr>
                  <td>#ORD-8450</td>
                  <td>王明</td>
                  <td>Noise Canceling Headphones</td>
                  <td>$299.00</td>
                  <td><span className="badge badge-warning">未付款</span></td>
                </tr>
                <tr>
                  <td>#ORD-8449</td>
                  <td>刘洋</td>
                  <td>USB-C Hub adapter</td>
                  <td>$45.00</td>
                  <td><span className="badge badge-danger">已退款</span></td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        {/* Activity Log */}
        <div className="card details-card" style={{ flex: 1.2 }}>
          <h3>系统日志日志</h3>
          <div className="activity-list" style={{ marginTop: '16px' }}>
            <div className="activity-item">
              <div className="activity-bullet active-bullet"></div>
              <div className="activity-info">
                <p className="activity-text"><strong>管理员</strong> 导出了用户列表数据报表</p>
                <span className="activity-time">2分钟前</span>
              </div>
            </div>
            <div className="activity-item">
              <div className="activity-bullet"></div>
              <div className="activity-info">
                <p className="activity-text"><strong>系统自动</strong> 自动清理了 30 天前的无效缓存</p>
                <span className="activity-time">1小时前</span>
              </div>
            </div>
            <div className="activity-item">
              <div className="activity-bullet"></div>
              <div className="activity-info">
                <p className="activity-text"><strong>运营编辑</strong> 新增了商品 "4K Ultra Monitor"</p>
                <span className="activity-time">3小时前</span>
              </div>
            </div>
            <div className="activity-item">
              <div className="activity-bullet alert-bullet"></div>
              <div className="activity-info">
                <p className="activity-text"><strong>安全检测</strong> 检测到异常 IP 登录尝试并拦截</p>
                <span className="activity-time">5小时前</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        .dashboard-header {
          margin-bottom: 8px;
        }

        /* Metrics grid */
        .metrics-grid {
          display: grid;
          grid-template-columns: repeat(1, minmax(0, 1fr));
          gap: 20px;
        }
        @media (min-width: 640px) {
          .metrics-grid {
            grid-template-columns: repeat(2, minmax(0, 1fr));
          }
        }
        @media (min-width: 1024px) {
          .metrics-grid {
            grid-template-columns: repeat(4, minmax(0, 1fr));
          }
        }

        .metric-card {
          position: relative;
          overflow: hidden;
        }
        .metric-title {
          font-size: 13px;
          font-weight: 500;
          color: var(--text-secondary);
        }
        .metric-value {
          font-size: 24px;
          font-weight: 700;
          margin-top: 8px;
          color: var(--text-primary);
        }
        .metric-icon-box {
          width: 44px;
          height: 44px;
          border-radius: 10px;
          flex-shrink: 0;
        }
        .metric-trend {
          margin-top: 16px;
          font-size: 12px;
        }
        .trend-badge {
          display: inline-flex;
          align-items: center;
          gap: 4px;
          padding: 2px 6px;
          border-radius: 4px;
          font-weight: 600;
        }
        .trend-up {
          background-color: var(--success-light);
          color: var(--success);
        }
        .trend-down {
          background-color: var(--danger-light);
          color: var(--danger);
        }
        .trend-desc {
          color: var(--text-muted);
        }

        .sparkline {
          position: absolute;
          bottom: 0;
          left: 0;
          right: 0;
          width: 100%;
          height: 24px;
          opacity: 0.15;
          pointer-events: none;
        }

        /* Charts grid */
        .charts-grid {
          display: grid;
          grid-template-columns: repeat(1, minmax(0, 1fr));
          gap: 24px;
        }
        @media (min-width: 1100px) {
          .charts-grid {
            grid-template-columns: repeat(2, minmax(0, 1fr));
          }
        }
        .chart-card {
          display: flex;
          flex-direction: column;
        }
        .chart-header {
          margin-bottom: 20px;
        }
        .chart-header h3 {
          font-size: 16px;
          font-weight: 600;
        }
        .chart-subtitle {
          font-size: 11px;
          color: var(--text-muted);
          background-color: var(--secondary);
          padding: 2px 6px;
          border-radius: 4px;
        }
        .chart-container {
          flex: 1;
        }

        /* Details row */
        .details-row {
          display: flex;
          flex-direction: column;
          gap: 24px;
        }
        @media (min-width: 1024px) {
          .details-row {
            flex-direction: row;
          }
        }
        
        .details-card {
          min-width: 0;
        }
        .table-responsive {
          width: 100%;
          overflow-x: auto;
        }
        .dash-table {
          width: 100%;
          border-collapse: collapse;
          text-align: left;
          font-size: 13px;
        }
        .dash-table th {
          padding: 12px 8px;
          border-bottom: 2px solid var(--border-color);
          color: var(--text-secondary);
          font-weight: 600;
        }
        .dash-table td {
          padding: 14px 8px;
          border-bottom: 1px solid var(--border-color);
          color: var(--text-primary);
        }

        /* Activity log styling */
        .activity-list {
          display: flex;
          flex-direction: column;
          gap: 16px;
        }
        .activity-item {
          display: flex;
          gap: 12px;
          position: relative;
        }
        .activity-item:not(:last-child)::after {
          content: '';
          position: absolute;
          left: 5px;
          top: 14px;
          bottom: -16px;
          width: 2px;
          background-color: var(--border-color);
        }
        .activity-bullet {
          width: 12px;
          height: 12px;
          border-radius: 50%;
          background-color: var(--border-color);
          border: 2px solid var(--bg-card);
          z-index: 2;
          margin-top: 3px;
        }
        .active-bullet {
          background-color: var(--primary);
          box-shadow: 0 0 0 3px var(--primary-light);
        }
        .alert-bullet {
          background-color: var(--danger);
          box-shadow: 0 0 0 3px var(--danger-light);
        }
        .activity-info {
          display: flex;
          flex-direction: column;
          gap: 4px;
        }
        .activity-text {
          font-size: 13px;
          line-height: 1.4;
          color: var(--text-primary);
        }
        .activity-text strong {
          font-weight: 600;
        }
        .activity-time {
          font-size: 11px;
          color: var(--text-muted);
        }
      `}</style>
    </>
  );
};
export default Dashboard;
