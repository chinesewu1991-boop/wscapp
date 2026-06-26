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
  { id: 1, storeId: 1, name: '赵一鸣', jobTitle: '值班店长', employeeNo: 'JL-WJ-0018', photoUrl: '/employees/zhao-yiming.jpg', uniformPhotoUrl: '/uniforms/store-manager.jpg', shiftName: '早班', status: 'active' },
  { id: 2, storeId: 2, name: '钱雨', jobTitle: '前台', employeeNo: 'JL-KS-0032', photoUrl: '/employees/qian-yu.jpg', uniformPhotoUrl: '/uniforms/front-desk.jpg', shiftName: '中班', status: 'active' },
  { id: 3, storeId: 3, name: '孙浩', jobTitle: '网管', employeeNo: 'JL-HF-0027', photoUrl: '/employees/sun-hao.jpg', uniformPhotoUrl: '/uniforms/technician.jpg', shiftName: '晚班', status: 'active' },
  { id: 4, storeId: 4, name: '李梦', jobTitle: '店员', employeeNo: 'JL-NJ-0041', photoUrl: '/employees/li-meng.jpg', uniformPhotoUrl: '/uniforms/staff.jpg', shiftName: '中班', status: 'leave' },
  { id: 5, storeId: 5, name: '周宁', jobTitle: '夜班', employeeNo: 'JL-WX-0022', photoUrl: '/employees/zhou-ning.jpg', uniformPhotoUrl: '/uniforms/night-shift.jpg', shiftName: '夜班', status: 'inactive' }
];

const cameras = [
  { id: 1, storeId: 1, name: 'CAM-01', rtspUrl: 'rtsp://camera.local/wujiang/front-desk', cameraType: '枪机', areaName: '前台收银区', status: 'online' },
  { id: 2, storeId: 1, name: 'CAM-02', rtspUrl: 'rtsp://camera.local/wujiang/hall-a', cameraType: '半球', areaName: '大厅A区', status: 'online' },
  { id: 3, storeId: 3, name: 'CAM-09', rtspUrl: 'rtsp://camera.local/hefei/corridor', cameraType: '半球', areaName: '包间走廊', status: 'online' },
  { id: 4, storeId: 5, name: 'CAM-14', rtspUrl: 'rtsp://camera.local/wuxi/storage', cameraType: '枪机', areaName: '后仓', status: 'offline' }
];

const getStoreName = (storeId) => stores.find((store) => store.id === storeId)?.name ?? '未绑定门店';
const getCameraName = (cameraId) => cameras.find((camera) => camera.id === cameraId)?.name ?? '未绑定摄像头';
const getEmployeeName = (employeeId) => employees.find((employee) => employee.id === employeeId)?.name ?? '未绑定员工';

const eventsSeed = [
  { id: 1, storeId: 5, cameraId: 4, employeeId: 5, eventType: '离岗超时', eventLevel: 'high', description: '夜班员工离开前台超过180秒，收银区无人值守。', imageUrl: '/abnormal-events/ev-001.jpg', videoUrl: '/abnormal-events/ev-001.mp4', status: 'pending', rectifyNote: '', occurredAt: '2026-06-25 21:42' },
  { id: 2, storeId: 3, cameraId: 3, employeeId: 3, eventType: '收银区无人值守', eventLevel: 'medium', description: '晚高峰时段收银区连续90秒未检测到员工。', imageUrl: '/abnormal-events/ev-002.jpg', videoUrl: '/abnormal-events/ev-002.mp4', status: 'reviewing', rectifyNote: '已通知店长复核班次安排。', occurredAt: '2026-06-25 21:18' },
  { id: 3, storeId: 2, cameraId: 2, employeeId: 2, eventType: '未佩戴工牌', eventLevel: 'low', description: '前台员工识别到工服合规，但工牌缺失。', imageUrl: '/abnormal-events/ev-003.jpg', videoUrl: '/abnormal-events/ev-003.mp4', status: 'notified', rectifyNote: '系统已推送企业微信提醒。', occurredAt: '2026-06-25 20:56' },
  { id: 4, storeId: 4, cameraId: 2, employeeId: 4, eventType: '设备遮挡', eventLevel: 'medium', description: '大厅摄像头画面局部遮挡，影响AI巡检覆盖。', imageUrl: '/abnormal-events/ev-004.jpg', videoUrl: '/abnormal-events/ev-004.mp4', status: 'resolved', rectifyNote: '店员已移开遮挡物并恢复画面。', occurredAt: '2026-06-25 20:21' }
];

const eventLevelText = {
  high: '高',
  medium: '中',
  low: '低'
};

const eventStatusText = {
  pending: '待处理',
  reviewing: '复核中',
  notified: '已通知',
  resolved: '已处理'
};

const getEventLevelTone = (level) => level === 'high' ? 'danger' : level === 'medium' ? 'warn' : 'neutral';
const getEventStatusTone = (status) => status === 'resolved' ? 'good' : 'warn';
const getEventTime = (occurredAt) => occurredAt.slice(11, 16);

const inspectionRecords = [
  { batch: 'AI-20260625-2200', range: '21:00-22:00', stores: 27, cameras: 398, hit: 8, accuracy: '96.8%' },
  { batch: 'AI-20260625-2100', range: '20:00-21:00', stores: 27, cameras: 398, hit: 11, accuracy: '95.9%' },
  { batch: 'AI-20260625-2000', range: '19:00-20:00', stores: 27, cameras: 398, hit: 6, accuracy: '97.2%' },
  { batch: 'AI-20260625-1900', range: '18:00-19:00', stores: 27, cameras: 398, hit: 14, accuracy: '94.6%' }
];

const customerFlow = [
  { id: 1, storeId: 1, cameraId: 1, statDate: '2026-06-25', hour: 16, enterCount: 46, leaveCount: 31 },
  { id: 2, storeId: 1, cameraId: 1, statDate: '2026-06-25', hour: 17, enterCount: 63, leaveCount: 42 },
  { id: 3, storeId: 1, cameraId: 1, statDate: '2026-06-25', hour: 18, enterCount: 88, leaveCount: 57 },
  { id: 4, storeId: 1, cameraId: 1, statDate: '2026-06-25', hour: 19, enterCount: 112, leaveCount: 76 },
  { id: 5, storeId: 1, cameraId: 1, statDate: '2026-06-25', hour: 20, enterCount: 135, leaveCount: 91 },
  { id: 6, storeId: 1, cameraId: 1, statDate: '2026-06-25', hour: 21, enterCount: 121, leaveCount: 104 }
];

const welcomeSpeechLogs = [
  { id: 1, storeId: 1, cameraId: 1, speechText: '欢迎光临杰拉电竞，请问几位上机？', matchedKeyword: '欢迎光临', confidence: 98.6, occurredAt: '2026-06-25 21:36' },
  { id: 2, storeId: 2, cameraId: 2, speechText: '您好，会员请出示手机号。', matchedKeyword: '您好', confidence: 94.2, occurredAt: '2026-06-25 21:22' },
  { id: 3, storeId: 3, cameraId: 3, speechText: '欢迎光临，包间现在还有空位。', matchedKeyword: '欢迎光临', confidence: 96.4, occurredAt: '2026-06-25 20:58' },
  { id: 4, storeId: 5, cameraId: 4, speechText: '稍等一下，我帮您查看机器。', matchedKeyword: '稍等', confidence: 88.9, occurredAt: '2026-06-25 20:44' }
];

const uniformCheckLogs = [
  { id: 1, storeId: 1, cameraId: 1, employeeId: 1, isUniform: true, isBadge: true, confidence: 97.8, imageUrl: '/uniform-checks/uc-001.jpg', occurredAt: '2026-06-25 21:40' },
  { id: 2, storeId: 2, cameraId: 2, employeeId: 2, isUniform: true, isBadge: false, confidence: 91.3, imageUrl: '/uniform-checks/uc-002.jpg', occurredAt: '2026-06-25 21:17' },
  { id: 3, storeId: 3, cameraId: 3, employeeId: 3, isUniform: false, isBadge: true, confidence: 89.6, imageUrl: '/uniform-checks/uc-003.jpg', occurredAt: '2026-06-25 20:52' },
  { id: 4, storeId: 5, cameraId: 4, employeeId: 5, isUniform: false, isBadge: false, confidence: 86.4, imageUrl: '/uniform-checks/uc-004.jpg', occurredAt: '2026-06-25 20:35' }
];

const dailyReports = [
  { id: 1, storeId: 1, reportDate: '2026-06-25', totalScore: 96, customerCount: 565, welcomeCount: 148, welcomeRate: 94.8, uniformRate: 97.5, abnormalCount: 1, reportContent: '晚高峰客流稳定，欢迎语执行良好，建议继续保持前台双人值守。' },
  { id: 2, storeId: 2, reportDate: '2026-06-25', totalScore: 92, customerCount: 438, welcomeCount: 112, welcomeRate: 91.3, uniformRate: 90.6, abnormalCount: 2, reportContent: '工牌佩戴存在漏检，已通知店长在班前会复盘员工仪容规范。' },
  { id: 3, storeId: 3, reportDate: '2026-06-25', totalScore: 88, customerCount: 621, welcomeCount: 136, welcomeRate: 87.9, uniformRate: 86.2, abnormalCount: 3, reportContent: '收银区无人值守次数偏高，建议优化晚班排班和巡场节奏。' },
  { id: 4, storeId: 5, reportDate: '2026-06-25', totalScore: 82, customerCount: 392, welcomeCount: 82, welcomeRate: 79.5, uniformRate: 76.8, abnormalCount: 5, reportContent: '夜班规范波动明显，需补充现场督导并跟进摄像头离线问题。' }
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

function CustomerFlowChart() {
  const maxCount = Math.max(...customerFlow.flatMap((item) => [item.enterCount, item.leaveCount]));
  const totalEnter = customerFlow.reduce((sum, item) => sum + item.enterCount, 0);
  const totalLeave = customerFlow.reduce((sum, item) => sum + item.leaveCount, 0);

  return (
    <div className="flow-panel">
      <div className="flow-summary">
        <div>
          <span>今日进店</span>
          <strong>{totalEnter}</strong>
        </div>
        <div>
          <span>今日离店</span>
          <strong>{totalLeave}</strong>
        </div>
      </div>
      <div className="flow-chart" aria-label="每小时客流统计">
        {customerFlow.map((item) => (
          <div className="flow-hour" key={item.id}>
            <div className="flow-bars">
              <span className="enter" style={{ height: `${(item.enterCount / maxCount) * 100}%` }} />
              <span className="leave" style={{ height: `${(item.leaveCount / maxCount) * 100}%` }} />
            </div>
            <small>{item.hour}:00</small>
          </div>
        ))}
      </div>
    </div>
  );
}

function Dashboard({ events, onResolve }) {
  const urgent = events.find((event) => event.status !== 'resolved') ?? events[0];

  return (
    <div className="dashboard-grid">
      <div className="main-stack">
        <div className="kpis">
          {[
            ['今日巡检门店', '27', '+3', Gauge],
            ['在线摄像头', '385/398', '96.7%', Wifi],
            ['异常待处理', events.filter((event) => event.status !== 'resolved').length, '高优先', AlertTriangle],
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

        <Panel title="客流统计" action={<Badge tone="neutral">进店 / 离店</Badge>}>
          <CustomerFlowChart />
        </Panel>

        <Panel title="欢迎语识别">
          <DataTable
            columns={['时间', '门店', '摄像头', '命中关键词', '置信度', '识别文本']}
            rows={welcomeSpeechLogs.map((log) => [
              log.occurredAt,
              getStoreName(log.storeId),
              getCameraName(log.cameraId),
              log.matchedKeyword,
              `${log.confidence.toFixed(2)}%`,
              log.speechText
            ])}
          />
        </Panel>

        <Panel title="工服工牌检查">
          <DataTable
            columns={['时间', '门店', '摄像头', '员工', '工服', '工牌', '置信度', '截图']}
            rows={uniformCheckLogs.map((log) => [
              log.occurredAt,
              getStoreName(log.storeId),
              getCameraName(log.cameraId),
              getEmployeeName(log.employeeId),
              <Badge tone={log.isUniform ? 'good' : 'danger'}>{log.isUniform ? '合规' : '缺失'}</Badge>,
              <Badge tone={log.isBadge ? 'good' : 'warn'}>{log.isBadge ? '已佩戴' : '未佩戴'}</Badge>,
              `${log.confidence.toFixed(2)}%`,
              log.imageUrl
            ])}
          />
        </Panel>

        <Panel title="实时摄像头状态" action={<button className="text-button"><PlayCircle size={16} />播放轮巡</button>}>
          <div className="camera-grid">
            {cameras.map((camera) => (
              <article className="camera-card" key={camera.id}>
                <img src="/camera-preview.png" alt={`${camera.areaName}监控预览`} />
                <div className="camera-overlay">
                  <Badge tone={camera.status === 'online' ? 'good' : 'danger'}>{camera.status === 'online' ? '在线' : '离线'}</Badge>
                  <span>{camera.name}</span>
                </div>
                <div className="camera-info">
                  <strong>{camera.areaName}</strong>
                  <small>{getStoreName(camera.storeId)} · {camera.cameraType}</small>
                </div>
              </article>
            ))}
          </div>
        </Panel>

        <Panel title="异常事件">
          <DataTable
            columns={['时间', '门店', '异常类型', '等级', '责任人', '状态']}
            rows={events.map((event) => [
              getEventTime(event.occurredAt),
              getStoreName(event.storeId),
              event.eventType,
              <Badge tone={getEventLevelTone(event.eventLevel)}>{eventLevelText[event.eventLevel]}</Badge>,
              getEmployeeName(event.employeeId),
              <Badge tone={getEventStatusTone(event.status)}>{eventStatusText[event.status]}</Badge>
            ])}
          />
        </Panel>
      </div>

      <aside className="detail-rail">
        <Panel title="异常复核">
          <div className="event-focus">
            <AlertTriangle size={28} />
            <h3>{urgent.eventType}</h3>
            <p>{getStoreName(urgent.storeId)} · {getEventTime(urgent.occurredAt)} · {getEmployeeName(urgent.employeeId)}</p>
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
          columns={['ID', '名称', '门店', '区域', '类型', 'RTSP地址', '状态']}
          rows={cameras.map((camera) => [
            camera.id,
            camera.name,
            getStoreName(camera.storeId),
            camera.areaName,
            camera.cameraType,
            camera.rtspUrl,
            <Badge tone={camera.status === 'online' ? 'good' : 'danger'}>{camera.status === 'online' ? '在线' : '离线'}</Badge>
          ])}
        />
      </Panel>
    </FeaturePage>
  );
}

function EmployeeManagement() {
  const statusText = {
    active: '在职',
    leave: '休假',
    inactive: '停用'
  };

  const statusTone = {
    active: 'good',
    leave: 'warn',
    inactive: 'danger'
  };

  return (
    <FeaturePage title="员工管理" summary="追踪员工班次、规范评分和异常关联。" actions={['同步排班', '新增员工']}>
      <Panel title="员工表现">
        <DataTable
          columns={['ID', '工号', '姓名', '门店', '岗位', '班次', '照片', '工服照', '状态']}
          rows={employees.map((employee) => [
            employee.id,
            employee.employeeNo,
            employee.name,
            getStoreName(employee.storeId),
            employee.jobTitle,
            employee.shiftName,
            employee.photoUrl,
            employee.uniformPhotoUrl,
            <Badge tone={statusTone[employee.status]}>{statusText[employee.status]}</Badge>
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
                <strong>{event.eventType}</strong>
                <p>EV-{String(event.id).padStart(6, '0')} · {getStoreName(event.storeId)} · {getEventTime(event.occurredAt)} · {getEmployeeName(event.employeeId)}</p>
              </div>
              <Badge tone={getEventLevelTone(event.eventLevel)}>{eventLevelText[event.eventLevel]}</Badge>
              <Badge tone={getEventStatusTone(event.status)}>{eventStatusText[event.status]}</Badge>
              <button className="secondary compact" onClick={() => onResolve(event.id)}>处理</button>
            </article>
          ))}
        </div>
      </Panel>
    </FeaturePage>
  );
}

function DailyReport() {
  const primaryReport = dailyReports[0];

  return (
    <FeaturePage title="每日报告" summary="自动汇总巡检覆盖率、异常趋势和门店改进建议。" actions={['生成今日报告', '发送区域群']}>
      <Panel title="日报汇总">
        <DataTable
          columns={['日期', '门店', '总分', '客流', '欢迎语次数', '欢迎语率', '工服率', '异常数']}
          rows={dailyReports.map((report) => [
            report.reportDate,
            getStoreName(report.storeId),
            report.totalScore,
            report.customerCount,
            report.welcomeCount,
            `${report.welcomeRate.toFixed(2)}%`,
            `${report.uniformRate.toFixed(2)}%`,
            <Badge tone={report.abnormalCount > 3 ? 'danger' : report.abnormalCount > 1 ? 'warn' : 'good'}>{report.abnormalCount}</Badge>
          ])}
        />
      </Panel>

      <Panel title="报告内容">
        <div className="report-card">
          <FileText size={26} />
          <strong>{getStoreName(primaryReport.storeId)} · {primaryReport.reportDate} · 总分 {primaryReport.totalScore}</strong>
          <p>{primaryReport.reportContent}</p>
          <button className="text-button">打开<ChevronRight size={15} /></button>
        </div>
      </Panel>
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
      setEvents((current) => current.map((event) => (
        event.id === id
          ? { ...event, status: 'resolved', rectifyNote: '已在系统中标记处理完成。' }
          : event
      )));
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
