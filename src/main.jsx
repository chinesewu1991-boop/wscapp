import React, { useMemo, useState } from 'react';
import { createRoot } from 'react-dom/client';
import {
  AlertTriangle,
  BarChart3,
  Bell,
  Building2,
  CalendarDays,
  Camera,
  CheckCircle2,
  ChevronRight,
  CircleDot,
  Clock3,
  FileText,
  Gauge,
  LayoutDashboard,
  MonitorCheck,
  PlayCircle,
  Search,
  Settings,
  ShieldAlert,
  SlidersHorizontal,
  UserRound,
  UsersRound,
  Video,
  Wifi
} from 'lucide-react';
import './styles.css';

const navItems = [
  { label: '首页看板', icon: LayoutDashboard },
  { label: '门店管理', icon: Building2 },
  { label: '摄像头管理', icon: Camera },
  { label: '员工管理', icon: UsersRound },
  { label: 'AI巡检记录', icon: MonitorCheck },
  { label: '异常事件', icon: ShieldAlert },
  { label: '每日报告', icon: FileText },
  { label: '系统设置', icon: Settings }
];

const stores = [
  { id: 1, name: '吴江吾悦店', address: '苏州市吴江区开平路吾悦广场4F', managerName: '陈妍', phone: '0512-6600-1021', businessStart: '10:00', businessEnd: '02:00', cameras: 18, online: 17, compliance: 98, status: 'active' },
  { id: 2, name: '昆山花桥店', address: '苏州市昆山市花桥镇绿地大道269号', managerName: '周杰', phone: '0512-6600-1035', businessStart: '10:00', businessEnd: '02:00', cameras: 16, online: 16, compliance: 96, status: 'active' },
  { id: 3, name: '合肥包河店', address: '合肥市包河区马鞍山路万达金街2F', managerName: '刘晨', phone: '0551-6266-1180', businessStart: '10:00', businessEnd: '02:00', cameras: 22, online: 20, compliance: 91, status: 'review' },
  { id: 4, name: '南京新街口店', address: '南京市秦淮区中山南路89号B1', managerName: '黄欣', phone: '025-8666-2091', businessStart: '09:30', businessEnd: '02:00', cameras: 20, online: 19, compliance: 94, status: 'active' },
  { id: 5, name: '无锡滨湖店', address: '无锡市滨湖区蠡湖大道湖滨商业街3F', managerName: '王硕', phone: '0510-8800-7612', businessStart: '10:00', businessEnd: '02:00', cameras: 14, online: 13, compliance: 89, status: 'inactive' }
];

const employees = [
  { name: '赵一鸣', store: '吴江吾悦店', role: '值班店长', shifts: 22, score: 97, events: 0 },
  { name: '钱雨', store: '昆山花桥店', role: '前台', shifts: 20, score: 94, events: 1 },
  { name: '孙浩', store: '合肥包河店', role: '网管', shifts: 21, score: 88, events: 3 },
  { name: '李梦', store: '南京新街口店', role: '店员', shifts: 19, score: 92, events: 1 },
  { name: '周宁', store: '无锡滨湖店', role: '夜班', shifts: 18, score: 84, events: 4 }
];

const cameras = [
  { id: 'CAM-01', area: '前台收银区', store: '吴江吾悦店', online: true, ai: '已启用', risk: '低' },
  { id: 'CAM-02', area: '大厅A区', store: '吴江吾悦店', online: true, ai: '已启用', risk: '低' },
  { id: 'CAM-09', area: '包间走廊', store: '合肥包河店', online: true, ai: '已启用', risk: '中' },
  { id: 'CAM-14', area: '后仓', store: '无锡滨湖店', online: false, ai: '暂停', risk: '高' }
];

const eventsSeed = [
  { id: 'EV-260625-018', time: '21:42', store: '无锡滨湖店', type: '离岗超时', level: '高', owner: '周宁', state: '待处理' },
  { id: 'EV-260625-017', time: '21:18', store: '合肥包河店', type: '收银区无人值守', level: '中', owner: '孙浩', state: '复核中' },
  { id: 'EV-260625-016', time: '20:56', store: '昆山花桥店', type: '未佩戴工牌', level: '低', owner: '钱雨', state: '已通知' },
  { id: 'EV-260625-015', time: '20:21', store: '南京新街口店', type: '设备遮挡', level: '中', owner: '李梦', state: '已处理' }
];

const inspectionRecords = [
  { batch: 'AI-20260625-2200', range: '21:00-22:00', stores: 27, cameras: 398, hit: 8, accuracy: '96.8%' },
  { batch: 'AI-20260625-2100', range: '20:00-21:00', stores: 27, cameras: 398, hit: 11, accuracy: '95.9%' },
  { batch: 'AI-20260625-2000', range: '19:00-20:00', stores: 27, cameras: 398, hit: 6, accuracy: '97.2%' },
  { batch: 'AI-20260625-1900', range: '18:00-19:00', stores: 27, cameras: 398, hit: 14, accuracy: '94.6%' }
];

function Badge({ tone = 'neutral', children }) {
  return <span className={`badge ${tone}`}>{children}</span>;
}

function Panel({ title, action, children, className = '' }) {
  return (
    <section className={`panel ${className}`}>
      <div className="panel-head">
        <h2>{title}</h2>
        {action}
      </div>
      {children}
    </section>
  );
}

function Sparkline() {
  const bars = [42, 51, 46, 67, 58, 72, 63, 84, 79, 91, 76, 88];
  return (
    <div className="chart" aria-label="巡检趋势">
      {bars.map((height, index) => (
        <span key={index} style={{ height: `${height}%` }} />
      ))}
    </div>
  );
}

function Dashboard({ events, onResolve }) {
  const urgent = events.find((event) => event.state !== '已处理') ?? events[0];

  return (
    <div className="dashboard-grid">
      <div className="main-stack">
        <div className="kpis">
          {[
            ['今日巡检门店', '27', '+3', Gauge],
            ['在线摄像头', '385/398', '96.7%', Wifi],
            ['异常待处理', events.filter((event) => event.state !== '已处理').length, '高优先', AlertTriangle],
            ['员工规范率', '93.8%', '+2.1%', CheckCircle2]
          ].map(([label, value, meta, Icon]) => (
            <div className="kpi" key={label}>
              <Icon size={19} />
              <div>
                <p>{label}</p>
                <strong>{value}</strong>
                <small>{meta}</small>
              </div>
            </div>
          ))}
        </div>

        <div className="two-col">
          <Panel
            title="AI巡检趋势"
            action={<button className="icon-button" aria-label="筛选"><SlidersHorizontal size={16} /></button>}
          >
            <div className="chart-meta">
              <strong>近12小时异常命中率下降 14%</strong>
              <span>已自动排除重复告警 31 条</span>
            </div>
            <Sparkline />
          </Panel>

          <Panel title="门店合规排行">
            <div className="ranking">
              {stores.map((store, index) => (
                <div className="rank-row" key={store.name}>
                  <b>{index + 1}</b>
              <span>{store.name}</span>
                  <meter min="0" max="100" value={store.compliance} />
                  <strong>{store.compliance}%</strong>
                </div>
              ))}
            </div>
          </Panel>
        </div>

        <Panel title="实时摄像头状态" action={<button className="text-button"><PlayCircle size={16} />播放轮巡</button>}>
          <div className="camera-grid">
            {cameras.map((camera) => (
              <article className="camera-card" key={camera.id}>
                <img src="/camera-preview.png" alt={`${camera.area}监控预览`} />
                <div className="camera-overlay">
                  <Badge tone={camera.online ? 'good' : 'danger'}>{camera.online ? '在线' : '离线'}</Badge>
                  <span>{camera.id}</span>
                </div>
                <div className="camera-info">
                  <strong>{camera.area}</strong>
                  <small>{camera.store} · AI{camera.ai}</small>
                </div>
              </article>
            ))}
          </div>
        </Panel>

        <Panel title="异常事件">
          <DataTable
            columns={['时间', '门店', '异常类型', '等级', '责任人', '状态']}
            rows={events.map((event) => [
              event.time,
              event.store,
              event.type,
              <Badge tone={event.level === '高' ? 'danger' : event.level === '中' ? 'warn' : 'neutral'}>{event.level}</Badge>,
              event.owner,
              <Badge tone={event.state === '已处理' ? 'good' : 'warn'}>{event.state}</Badge>
            ])}
          />
        </Panel>
      </div>

      <aside className="detail-rail">
        <Panel title="异常复核">
          <div className="event-focus">
            <AlertTriangle size={28} />
            <h3>{urgent.type}</h3>
            <p>{urgent.store} · {urgent.time} · {urgent.owner}</p>
            <div className="focus-preview">
              <img src="/camera-preview.png" alt="异常复核画面" />
              <span>AI置信度 91.4%</span>
            </div>
            <button className="primary" onClick={() => onResolve(urgent.id)}>标记已处理</button>
            <button className="secondary">派发给店长</button>
          </div>
        </Panel>

        <Panel title="每日报告">
          <div className="report-preview">
            <CalendarDays size={20} />
            <strong>2026-06-25 晚高峰报告</strong>
            <p>覆盖27家门店，识别398路摄像头，生成7条改进建议。</p>
            <button className="text-button">查看报告<ChevronRight size={15} /></button>
          </div>
        </Panel>
      </aside>
    </div>
  );
}

function DataTable({ columns, rows }) {
  return (
    <div className="table-wrap">
      <table>
        <thead>
          <tr>{columns.map((column) => <th key={column}>{column}</th>)}</tr>
        </thead>
        <tbody>
          {rows.map((row, index) => (
            <tr key={index}>{row.map((cell, cellIndex) => <td key={cellIndex}>{cell}</td>)}</tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function StoreManagement() {
  const statusText = {
    active: '营业中',
    review: '待复核',
    inactive: '异常停用'
  };

  const statusTone = {
    active: 'good',
    review: 'warn',
    inactive: 'danger'
  };

  return (
    <FeaturePage
      title="门店管理"
      summary="按区域、在线设备和合规状态快速筛选门店。"
      actions={['新增门店', '导出门店']}
    >
      <Panel title="门店列表">
        <DataTable
          columns={['ID', '门店', '地址', '负责人', '电话', '营业时间', '状态']}
          rows={stores.map((store) => [
            store.id,
            store.name,
            store.address,
            store.managerName,
            store.phone,
            `${store.businessStart}-${store.businessEnd}`,
            <Badge tone={statusTone[store.status]}>{statusText[store.status]}</Badge>
          ])}
        />
      </Panel>
    </FeaturePage>
  );
}

function CameraManagement() {
  return (
    <FeaturePage title="摄像头管理" summary="监控在线状态、AI策略和巡检区域配置。" actions={['批量校准', '添加摄像头']}>
      <Panel title="摄像头清单">
        <DataTable
          columns={['编号', '区域', '门店', '在线状态', 'AI策略', '风险']}
          rows={cameras.map((camera) => [
            camera.id,
            camera.area,
            camera.store,
            <Badge tone={camera.online ? 'good' : 'danger'}>{camera.online ? '在线' : '离线'}</Badge>,
            camera.ai,
            <Badge tone={camera.risk === '高' ? 'danger' : camera.risk === '中' ? 'warn' : 'neutral'}>{camera.risk}</Badge>
          ])}
        />
      </Panel>
    </FeaturePage>
  );
}

function EmployeeManagement() {
  return (
    <FeaturePage title="员工管理" summary="追踪员工班次、规范评分和异常关联。" actions={['同步排班', '新增员工']}>
      <Panel title="员工表现">
        <DataTable
          columns={['姓名', '门店', '岗位', '本月班次', '规范评分', '关联异常']}
          rows={employees.map((employee) => [
            employee.name,
            employee.store,
            employee.role,
            employee.shifts,
            `${employee.score}`,
            <Badge tone={employee.events > 2 ? 'danger' : employee.events > 0 ? 'warn' : 'good'}>{employee.events}</Badge>
          ])}
        />
      </Panel>
    </FeaturePage>
  );
}

function InspectionRecords() {
  return (
    <FeaturePage title="AI巡检记录" summary="查看每小时巡检批次、命中数和模型准确率。" actions={['重新巡检', '下载记录']}>
      <Panel title="巡检批次">
        <DataTable
          columns={['批次号', '时段', '门店数', '摄像头数', '异常命中', '准确率']}
          rows={inspectionRecords.map((record) => [record.batch, record.range, record.stores, record.cameras, record.hit, record.accuracy])}
        />
      </Panel>
    </FeaturePage>
  );
}

function ExceptionEvents({ events, onResolve }) {
  return (
    <FeaturePage title="异常事件" summary="集中处理离岗、遮挡、无人值守等AI告警。" actions={['批量通知', '导出异常']}>
      <Panel title="事件工单">
        <div className="event-list">
          {events.map((event) => (
            <article className="event-row" key={event.id}>
              <div>
                <strong>{event.type}</strong>
                <p>{event.id} · {event.store} · {event.time} · {event.owner}</p>
              </div>
              <Badge tone={event.level === '高' ? 'danger' : event.level === '中' ? 'warn' : 'neutral'}>{event.level}</Badge>
              <Badge tone={event.state === '已处理' ? 'good' : 'warn'}>{event.state}</Badge>
              <button className="secondary compact" onClick={() => onResolve(event.id)}>处理</button>
            </article>
          ))}
        </div>
      </Panel>
    </FeaturePage>
  );
}

function DailyReport() {
  return (
    <FeaturePage title="每日报告" summary="自动汇总巡检覆盖率、异常趋势和门店改进建议。" actions={['生成今日报告', '发送区域群']}>
      <div className="report-board">
        {['晚高峰巡检报告', '门店规范月报', '摄像头离线日报'].map((title, index) => (
          <Panel title={title} key={title}>
            <div className="report-card">
              <FileText size={26} />
              <strong>{index === 0 ? '2026-06-25' : '最近更新'}</strong>
              <p>已覆盖核心指标、异常明细、责任人和整改建议。</p>
              <button className="text-button">打开<ChevronRight size={15} /></button>
            </div>
          </Panel>
        ))}
      </div>
    </FeaturePage>
  );
}

function SystemSettings() {
  return (
    <FeaturePage title="系统设置" summary="配置巡检策略、告警阈值、通知渠道和权限角色。" actions={['保存设置']}>
      <div className="settings-grid">
        {[
          ['AI识别策略', '离岗超时阈值：180秒；收银区无人值守：90秒'],
          ['通知渠道', '企业微信、短信、区域值班群'],
          ['权限角色', '总部运营、区域经理、门店店长、巡检员'],
          ['数据留存', '视频片段保留30天，事件记录保留365天']
        ].map(([title, body]) => (
          <Panel title={title} key={title}>
            <p className="setting-text">{body}</p>
            <label className="switch"><input type="checkbox" defaultChecked /><span />启用</label>
          </Panel>
        ))}
      </div>
    </FeaturePage>
  );
}

function FeaturePage({ title, summary, actions, children }) {
  return (
    <div className="feature-page">
      <div className="feature-hero">
        <div>
          <h1>{title}</h1>
          <p>{summary}</p>
        </div>
        <div className="feature-actions">
          {actions.map((action, index) => (
            <button className={index === 0 ? 'primary' : 'secondary'} key={action}>{action}</button>
          ))}
        </div>
      </div>
      {children}
    </div>
  );
}

function App() {
  const [active, setActive] = useState('首页看板');
  const [events, setEvents] = useState(eventsSeed);

  const page = useMemo(() => {
    const resolve = (id) => {
      setEvents((current) => current.map((event) => event.id === id ? { ...event, state: '已处理' } : event));
    };
    const pages = {
      首页看板: <Dashboard events={events} onResolve={resolve} />,
      门店管理: <StoreManagement />,
      摄像头管理: <CameraManagement />,
      员工管理: <EmployeeManagement />,
      AI巡检记录: <InspectionRecords />,
      异常事件: <ExceptionEvents events={events} onResolve={resolve} />,
      每日报告: <DailyReport />,
      系统设置: <SystemSettings />
    };
    return pages[active];
  }, [active, events]);

  return (
    <div className="app-shell">
      <aside className="sidebar">
        <div className="brand">
          <div className="brand-mark"><CircleDot size={21} /></div>
          <div>
            <strong>杰拉电竞</strong>
            <span>AI门店巡检系统</span>
          </div>
        </div>
        <nav>
          {navItems.map(({ label, icon: Icon }) => (
            <button className={active === label ? 'active' : ''} key={label} onClick={() => setActive(label)}>
              <Icon size={18} />
              <span>{label}</span>
            </button>
          ))}
        </nav>
        <div className="sidebar-foot">
          <Clock3 size={16} />
          <span>今日巡检 22:00 批次运行中</span>
        </div>
      </aside>

      <main className="workspace">
        <header className="topbar">
          <div>
            <h1>{active === '首页看板' ? '首页看板' : active}</h1>
            <p>沪苏皖大区 · 吴陈区域 · 2026-06-25</p>
          </div>
          <div className="top-actions">
            <label className="search">
              <Search size={16} />
              <input placeholder="搜索门店、摄像头、员工" />
            </label>
            <button className="icon-button" aria-label="消息"><Bell size={17} /></button>
            <div className="operator"><UserRound size={17} />区域运营</div>
          </div>
        </header>
        {page}
      </main>
    </div>
  );
}

createRoot(document.getElementById('root')).render(<App />);
