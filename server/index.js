const express = require('express');
const cors = require('cors');

const app = express();
const port = Number(process.env.PORT || 3001);

app.use(cors());
app.use(express.json());

let nextStoreId = 6;
let nextCameraId = 5;
let nextEmployeeId = 6;
let stores = [
  {
    id: 1,
    name: '吴江吾悦店',
    address: '苏州市吴江区开平路吾悦广场4F',
    manager_name: '陈妍',
    phone: '0512-6600-1021',
    business_start: '10:00',
    business_end: '02:00',
    status: 'active',
    created_at: '2026-06-25T00:00:00.000Z'
  },
  {
    id: 2,
    name: '昆山花桥店',
    address: '苏州市昆山市花桥镇绿地大道269号',
    manager_name: '周杰',
    phone: '0512-6600-1035',
    business_start: '10:00',
    business_end: '02:00',
    status: 'active',
    created_at: '2026-06-25T00:00:00.000Z'
  },
  {
    id: 3,
    name: '合肥包河店',
    address: '合肥市包河区马鞍山路万达金街2F',
    manager_name: '刘晨',
    phone: '0551-6266-1180',
    business_start: '10:00',
    business_end: '02:00',
    status: 'review',
    created_at: '2026-06-25T00:00:00.000Z'
  },
  {
    id: 4,
    name: '南京新街口店',
    address: '南京市秦淮区中山南路89号B1',
    manager_name: '黄欣',
    phone: '025-8666-2091',
    business_start: '09:30',
    business_end: '02:00',
    status: 'active',
    created_at: '2026-06-25T00:00:00.000Z'
  },
  {
    id: 5,
    name: '无锡滨湖店',
    address: '无锡市滨湖区蠡湖大道湖滨商业街3F',
    manager_name: '王硕',
    phone: '0510-8800-7612',
    business_start: '10:00',
    business_end: '02:00',
    status: 'inactive',
    created_at: '2026-06-25T00:00:00.000Z'
  }
];

let cameras = [
  {
    id: 1,
    store_id: 1,
    name: 'CAM-01',
    rtsp_url: 'rtsp://camera.local/wujiang/front-desk',
    camera_type: '枪机',
    area_name: '前台收银区',
    status: 'online',
    created_at: '2026-06-25T00:00:00.000Z'
  },
  {
    id: 2,
    store_id: 1,
    name: 'CAM-02',
    rtsp_url: 'rtsp://camera.local/wujiang/hall-a',
    camera_type: '半球',
    area_name: '大厅A区',
    status: 'online',
    created_at: '2026-06-25T00:00:00.000Z'
  },
  {
    id: 3,
    store_id: 3,
    name: 'CAM-09',
    rtsp_url: 'rtsp://camera.local/hefei/corridor',
    camera_type: '半球',
    area_name: '包间走廊',
    status: 'online',
    created_at: '2026-06-25T00:00:00.000Z'
  },
  {
    id: 4,
    store_id: 5,
    name: 'CAM-14',
    rtsp_url: 'rtsp://camera.local/wuxi/storage',
    camera_type: '枪机',
    area_name: '后仓',
    status: 'offline',
    created_at: '2026-06-25T00:00:00.000Z'
  }
];

let employees = [
  {
    id: 1,
    store_id: 1,
    name: '赵一鸣',
    job_title: '值班店长',
    employee_no: 'JL-WJ-0018',
    photo_url: '/employees/zhao-yiming.jpg',
    uniform_photo_url: '/uniforms/store-manager.jpg',
    shift_name: '早班',
    status: 'active',
    created_at: '2026-06-25T00:00:00.000Z'
  },
  {
    id: 2,
    store_id: 2,
    name: '钱雨',
    job_title: '前台',
    employee_no: 'JL-KS-0032',
    photo_url: '/employees/qian-yu.jpg',
    uniform_photo_url: '/uniforms/front-desk.jpg',
    shift_name: '中班',
    status: 'active',
    created_at: '2026-06-25T00:00:00.000Z'
  },
  {
    id: 3,
    store_id: 3,
    name: '孙浩',
    job_title: '网管',
    employee_no: 'JL-HF-0027',
    photo_url: '/employees/sun-hao.jpg',
    uniform_photo_url: '/uniforms/technician.jpg',
    shift_name: '晚班',
    status: 'active',
    created_at: '2026-06-25T00:00:00.000Z'
  },
  {
    id: 4,
    store_id: 4,
    name: '李梦',
    job_title: '店员',
    employee_no: 'JL-NJ-0041',
    photo_url: '/employees/li-meng.jpg',
    uniform_photo_url: '/uniforms/staff.jpg',
    shift_name: '中班',
    status: 'leave',
    created_at: '2026-06-25T00:00:00.000Z'
  },
  {
    id: 5,
    store_id: 5,
    name: '周宁',
    job_title: '夜班',
    employee_no: 'JL-WX-0022',
    photo_url: '/employees/zhou-ning.jpg',
    uniform_photo_url: '/uniforms/night-shift.jpg',
    shift_name: '夜班',
    status: 'inactive',
    created_at: '2026-06-25T00:00:00.000Z'
  }
];

const customerFlow = [
  { id: 1, store_id: 1, camera_id: 1, stat_date: '2026-06-25', hour: 16, enter_count: 46, leave_count: 31, created_at: '2026-06-25T16:00:00.000Z' },
  { id: 2, store_id: 1, camera_id: 1, stat_date: '2026-06-25', hour: 17, enter_count: 63, leave_count: 42, created_at: '2026-06-25T17:00:00.000Z' },
  { id: 3, store_id: 1, camera_id: 1, stat_date: '2026-06-25', hour: 18, enter_count: 88, leave_count: 57, created_at: '2026-06-25T18:00:00.000Z' },
  { id: 4, store_id: 1, camera_id: 1, stat_date: '2026-06-25', hour: 19, enter_count: 112, leave_count: 76, created_at: '2026-06-25T19:00:00.000Z' },
  { id: 5, store_id: 1, camera_id: 1, stat_date: '2026-06-25', hour: 20, enter_count: 135, leave_count: 91, created_at: '2026-06-25T20:00:00.000Z' },
  { id: 6, store_id: 1, camera_id: 1, stat_date: '2026-06-25', hour: 21, enter_count: 121, leave_count: 104, created_at: '2026-06-25T21:00:00.000Z' },
  { id: 7, store_id: 3, camera_id: 3, stat_date: '2026-06-25', hour: 21, enter_count: 98, leave_count: 82, created_at: '2026-06-25T21:00:00.000Z' },
  { id: 8, store_id: 5, camera_id: 4, stat_date: '2026-06-25', hour: 21, enter_count: 54, leave_count: 61, created_at: '2026-06-25T21:00:00.000Z' }
];

const welcomeSpeechLogs = [
  { id: 1, store_id: 1, camera_id: 1, speech_text: '欢迎光临杰拉电竞，请问几位上机？', matched_keyword: '欢迎光临', confidence: 98.6, occurred_at: '2026-06-25T21:36:00.000Z', created_at: '2026-06-25T21:36:05.000Z' },
  { id: 2, store_id: 2, camera_id: 2, speech_text: '您好，会员请出示手机号。', matched_keyword: '您好', confidence: 94.2, occurred_at: '2026-06-25T21:22:00.000Z', created_at: '2026-06-25T21:22:04.000Z' },
  { id: 3, store_id: 3, camera_id: 3, speech_text: '欢迎光临，包间现在还有空位。', matched_keyword: '欢迎光临', confidence: 96.4, occurred_at: '2026-06-25T20:58:00.000Z', created_at: '2026-06-25T20:58:06.000Z' },
  { id: 4, store_id: 5, camera_id: 4, speech_text: '稍等一下，我帮您查看机器。', matched_keyword: '稍等', confidence: 88.9, occurred_at: '2026-06-25T20:44:00.000Z', created_at: '2026-06-25T20:44:05.000Z' }
];

const uniformCheckLogs = [
  { id: 1, store_id: 1, camera_id: 1, employee_id: 1, is_uniform: true, is_badge: true, confidence: 97.8, image_url: '/uniform-checks/uc-001.jpg', occurred_at: '2026-06-25T21:40:00.000Z', created_at: '2026-06-25T21:40:04.000Z' },
  { id: 2, store_id: 2, camera_id: 2, employee_id: 2, is_uniform: true, is_badge: false, confidence: 91.3, image_url: '/uniform-checks/uc-002.jpg', occurred_at: '2026-06-25T21:17:00.000Z', created_at: '2026-06-25T21:17:04.000Z' },
  { id: 3, store_id: 3, camera_id: 3, employee_id: 3, is_uniform: false, is_badge: true, confidence: 89.6, image_url: '/uniform-checks/uc-003.jpg', occurred_at: '2026-06-25T20:52:00.000Z', created_at: '2026-06-25T20:52:05.000Z' },
  { id: 4, store_id: 5, camera_id: 4, employee_id: 5, is_uniform: false, is_badge: false, confidence: 86.4, image_url: '/uniform-checks/uc-004.jpg', occurred_at: '2026-06-25T20:35:00.000Z', created_at: '2026-06-25T20:35:04.000Z' }
];

const abnormalEvents = [
  { id: 1, store_id: 5, camera_id: 4, employee_id: 5, event_type: '离岗超时', event_level: 'high', description: '夜班员工离开前台超过180秒，收银区无人值守。', image_url: '/abnormal-events/ev-001.jpg', video_url: '/abnormal-events/ev-001.mp4', status: 'pending', rectify_note: '', occurred_at: '2026-06-25T21:42:00.000Z', created_at: '2026-06-25T21:42:04.000Z' },
  { id: 2, store_id: 3, camera_id: 3, employee_id: 3, event_type: '收银区无人值守', event_level: 'medium', description: '晚高峰时段收银区连续90秒未检测到员工。', image_url: '/abnormal-events/ev-002.jpg', video_url: '/abnormal-events/ev-002.mp4', status: 'reviewing', rectify_note: '已通知店长复核班次安排。', occurred_at: '2026-06-25T21:18:00.000Z', created_at: '2026-06-25T21:18:04.000Z' },
  { id: 3, store_id: 2, camera_id: 2, employee_id: 2, event_type: '未佩戴工牌', event_level: 'low', description: '前台员工识别到工服合规，但工牌缺失。', image_url: '/abnormal-events/ev-003.jpg', video_url: '/abnormal-events/ev-003.mp4', status: 'notified', rectify_note: '系统已推送企业微信提醒。', occurred_at: '2026-06-25T20:56:00.000Z', created_at: '2026-06-25T20:56:05.000Z' },
  { id: 4, store_id: 4, camera_id: 2, employee_id: 4, event_type: '设备遮挡', event_level: 'medium', description: '大厅摄像头画面局部遮挡，影响AI巡检覆盖。', image_url: '/abnormal-events/ev-004.jpg', video_url: '/abnormal-events/ev-004.mp4', status: 'resolved', rectify_note: '店员已移开遮挡物并恢复画面。', occurred_at: '2026-06-25T20:21:00.000Z', created_at: '2026-06-25T20:21:05.000Z' }
];

const editableStoreFields = [
  'name',
  'address',
  'manager_name',
  'phone',
  'business_start',
  'business_end',
  'status'
];

const editableCameraFields = [
  'store_id',
  'name',
  'rtsp_url',
  'camera_type',
  'area_name',
  'status'
];

const editableEmployeeFields = [
  'store_id',
  'name',
  'job_title',
  'employee_no',
  'photo_url',
  'uniform_photo_url',
  'shift_name',
  'status'
];

function parseId(value) {
  const id = Number(value);
  return Number.isInteger(id) && id > 0 ? id : null;
}

function findStore(id) {
  return stores.find((store) => store.id === id);
}

function findCamera(id) {
  return cameras.find((camera) => camera.id === id);
}

function findEmployee(id) {
  return employees.find((employee) => employee.id === id);
}

function filterByStore(items, storeId) {
  return storeId ? items.filter((item) => item.store_id === storeId) : items;
}

function getInspectionSummary(storeId = null) {
  const scopedStores = storeId ? stores.filter((store) => store.id === storeId) : stores;
  const scopedCameras = filterByStore(cameras, storeId);
  const scopedFlow = filterByStore(customerFlow, storeId);
  const scopedWelcome = filterByStore(welcomeSpeechLogs, storeId);
  const scopedUniform = filterByStore(uniformCheckLogs, storeId);
  const scopedEvents = filterByStore(abnormalEvents, storeId);
  const enterCount = scopedFlow.reduce((sum, item) => sum + item.enter_count, 0);
  const leaveCount = scopedFlow.reduce((sum, item) => sum + item.leave_count, 0);
  const uniformPassCount = scopedUniform.filter((item) => item.is_uniform && item.is_badge).length;

  return {
    store_count: scopedStores.length,
    camera_count: scopedCameras.length,
    online_camera_count: scopedCameras.filter((camera) => camera.status === 'online').length,
    customer_enter_count: enterCount,
    customer_leave_count: leaveCount,
    welcome_count: scopedWelcome.length,
    welcome_rate: scopedFlow.length ? Number(((scopedWelcome.length / Math.max(enterCount, 1)) * 100).toFixed(2)) : 0,
    uniform_check_count: scopedUniform.length,
    uniform_rate: scopedUniform.length ? Number(((uniformPassCount / scopedUniform.length) * 100).toFixed(2)) : 0,
    abnormal_count: scopedEvents.length,
    pending_abnormal_count: scopedEvents.filter((event) => event.status !== 'resolved').length
  };
}

function pickStoreFields(body) {
  return editableStoreFields.reduce((result, field) => {
    if (Object.prototype.hasOwnProperty.call(body, field)) {
      result[field] = body[field];
    }
    return result;
  }, {});
}

function pickCameraFields(body) {
  return editableCameraFields.reduce((result, field) => {
    if (Object.prototype.hasOwnProperty.call(body, field)) {
      result[field] = body[field];
    }
    return result;
  }, {});
}

function pickEmployeeFields(body) {
  return editableEmployeeFields.reduce((result, field) => {
    if (Object.prototype.hasOwnProperty.call(body, field)) {
      result[field] = body[field];
    }
    return result;
  }, {});
}

function validateStorePayload(payload, { partial = false } = {}) {
  if (!partial && (!payload.name || typeof payload.name !== 'string')) {
    return 'name is required';
  }

  if (payload.name !== undefined && String(payload.name).trim().length === 0) {
    return 'name cannot be empty';
  }

  if (payload.status !== undefined && !['active', 'review', 'inactive'].includes(payload.status)) {
    return 'status must be one of active, review, inactive';
  }

  return null;
}

function validateCameraPayload(payload, { partial = false } = {}) {
  if (!partial && (!payload.rtsp_url || typeof payload.rtsp_url !== 'string')) {
    return 'rtsp_url is required';
  }

  if (payload.rtsp_url !== undefined && !String(payload.rtsp_url).trim().startsWith('rtsp://')) {
    return 'rtsp_url must start with rtsp://';
  }

  if (payload.store_id !== undefined) {
    const storeId = parseId(payload.store_id);
    if (!storeId || !findStore(storeId)) {
      return 'store_id must reference an existing store';
    }
    payload.store_id = storeId;
  }

  if (payload.status !== undefined && !['online', 'offline', 'disabled'].includes(payload.status)) {
    return 'status must be one of online, offline, disabled';
  }

  return null;
}

function validateEmployeePayload(payload, { partial = false } = {}) {
  if (!partial && (!payload.name || typeof payload.name !== 'string')) {
    return 'name is required';
  }

  if (payload.name !== undefined && String(payload.name).trim().length === 0) {
    return 'name cannot be empty';
  }

  if (payload.store_id !== undefined) {
    const storeId = parseId(payload.store_id);
    if (!storeId || !findStore(storeId)) {
      return 'store_id must reference an existing store';
    }
    payload.store_id = storeId;
  }

  if (payload.status !== undefined && !['active', 'leave', 'inactive'].includes(payload.status)) {
    return 'status must be one of active, leave, inactive';
  }

  return null;
}

app.get('/api/health', (req, res) => {
  res.json({ ok: true });
});

app.get('/api/stores', (req, res) => {
  const { status } = req.query;
  const result = status ? stores.filter((store) => store.status === status) : stores;
  res.json(result);
});

app.post('/api/stores', (req, res) => {
  const payload = pickStoreFields(req.body);
  const error = validateStorePayload(payload);

  if (error) {
    return res.status(400).json({ error });
  }

  const store = {
    id: nextStoreId++,
    address: null,
    manager_name: null,
    phone: null,
    business_start: null,
    business_end: null,
    status: 'active',
    ...payload,
    name: payload.name.trim(),
    created_at: new Date().toISOString()
  };

  stores.push(store);
  return res.status(201).json(store);
});

app.get('/api/stores/:id', (req, res) => {
  const id = parseId(req.params.id);
  const store = id ? findStore(id) : null;

  if (!store) {
    return res.status(404).json({ error: 'store not found' });
  }

  return res.json(store);
});

app.put('/api/stores/:id', (req, res) => {
  const id = parseId(req.params.id);
  const store = id ? findStore(id) : null;

  if (!store) {
    return res.status(404).json({ error: 'store not found' });
  }

  const payload = pickStoreFields(req.body);
  const error = validateStorePayload(payload, { partial: true });

  if (error) {
    return res.status(400).json({ error });
  }

  Object.assign(store, payload);
  if (store.name) {
    store.name = store.name.trim();
  }

  return res.json(store);
});

app.delete('/api/stores/:id', (req, res) => {
  const id = parseId(req.params.id);
  const store = id ? findStore(id) : null;

  if (!store) {
    return res.status(404).json({ error: 'store not found' });
  }

  stores = stores.filter((item) => item.id !== id);
  return res.status(204).send();
});

app.get('/api/cameras', (req, res) => {
  const storeId = req.query.store_id ? parseId(req.query.store_id) : null;
  const { status } = req.query;

  let result = cameras;
  if (storeId) {
    result = result.filter((camera) => camera.store_id === storeId);
  }
  if (status) {
    result = result.filter((camera) => camera.status === status);
  }

  res.json(result);
});

app.post('/api/cameras', (req, res) => {
  const payload = pickCameraFields(req.body);
  const error = validateCameraPayload(payload);

  if (error) {
    return res.status(400).json({ error });
  }

  const camera = {
    id: nextCameraId++,
    store_id: null,
    name: null,
    camera_type: null,
    area_name: null,
    status: 'online',
    ...payload,
    rtsp_url: payload.rtsp_url.trim(),
    created_at: new Date().toISOString()
  };

  cameras.push(camera);
  return res.status(201).json(camera);
});

app.put('/api/cameras/:id', (req, res) => {
  const id = parseId(req.params.id);
  const camera = id ? findCamera(id) : null;

  if (!camera) {
    return res.status(404).json({ error: 'camera not found' });
  }

  const payload = pickCameraFields(req.body);
  const error = validateCameraPayload(payload, { partial: true });

  if (error) {
    return res.status(400).json({ error });
  }

  Object.assign(camera, payload);
  if (camera.rtsp_url) {
    camera.rtsp_url = camera.rtsp_url.trim();
  }

  return res.json(camera);
});

app.delete('/api/cameras/:id', (req, res) => {
  const id = parseId(req.params.id);
  const camera = id ? findCamera(id) : null;

  if (!camera) {
    return res.status(404).json({ error: 'camera not found' });
  }

  cameras = cameras.filter((item) => item.id !== id);
  return res.status(204).send();
});

app.post('/api/cameras/:id/test', (req, res) => {
  const id = parseId(req.params.id);
  const camera = id ? findCamera(id) : null;

  if (!camera) {
    return res.status(404).json({ error: 'camera not found' });
  }

  const reachable = camera.status === 'online' && camera.rtsp_url.startsWith('rtsp://');

  return res.json({
    camera_id: camera.id,
    ok: reachable,
    status: reachable ? 'connected' : 'failed',
    latency_ms: reachable ? 86 + camera.id * 7 : null,
    checked_at: new Date().toISOString(),
    message: reachable ? 'RTSP连接测试通过' : '摄像头离线或RTSP地址不可用'
  });
});

app.get('/api/employees', (req, res) => {
  const storeId = req.query.store_id ? parseId(req.query.store_id) : null;
  const { status } = req.query;

  let result = employees;
  if (storeId) {
    result = result.filter((employee) => employee.store_id === storeId);
  }
  if (status) {
    result = result.filter((employee) => employee.status === status);
  }

  res.json(result);
});

app.post('/api/employees', (req, res) => {
  const payload = pickEmployeeFields(req.body);
  const error = validateEmployeePayload(payload);

  if (error) {
    return res.status(400).json({ error });
  }

  const employee = {
    id: nextEmployeeId++,
    store_id: null,
    job_title: null,
    employee_no: null,
    photo_url: null,
    uniform_photo_url: null,
    shift_name: null,
    status: 'active',
    ...payload,
    name: payload.name.trim(),
    created_at: new Date().toISOString()
  };

  employees.push(employee);
  return res.status(201).json(employee);
});

app.put('/api/employees/:id', (req, res) => {
  const id = parseId(req.params.id);
  const employee = id ? findEmployee(id) : null;

  if (!employee) {
    return res.status(404).json({ error: 'employee not found' });
  }

  const payload = pickEmployeeFields(req.body);
  const error = validateEmployeePayload(payload, { partial: true });

  if (error) {
    return res.status(400).json({ error });
  }

  Object.assign(employee, payload);
  if (employee.name) {
    employee.name = employee.name.trim();
  }

  return res.json(employee);
});

app.delete('/api/employees/:id', (req, res) => {
  const id = parseId(req.params.id);
  const employee = id ? findEmployee(id) : null;

  if (!employee) {
    return res.status(404).json({ error: 'employee not found' });
  }

  employees = employees.filter((item) => item.id !== id);
  return res.status(204).send();
});

app.get('/api/inspection/overview', (req, res) => {
  res.json({
    report_date: req.query.stat_date || '2026-06-25',
    summary: getInspectionSummary(),
    abnormal_events: abnormalEvents.slice(0, 5),
    customer_flow: customerFlow,
    welcome_speech_logs: welcomeSpeechLogs.slice(0, 5),
    uniform_check_logs: uniformCheckLogs.slice(0, 5)
  });
});

app.get('/api/inspection/store/:store_id', (req, res) => {
  const storeId = parseId(req.params.store_id);
  const store = storeId ? findStore(storeId) : null;

  if (!store) {
    return res.status(404).json({ error: 'store not found' });
  }

  return res.json({
    store,
    summary: getInspectionSummary(storeId),
    cameras: filterByStore(cameras, storeId),
    employees: filterByStore(employees, storeId),
    customer_flow: filterByStore(customerFlow, storeId),
    welcome_speech_logs: filterByStore(welcomeSpeechLogs, storeId),
    uniform_check_logs: filterByStore(uniformCheckLogs, storeId),
    abnormal_events: filterByStore(abnormalEvents, storeId)
  });
});

app.get('/api/inspection/uniform', (req, res) => {
  const storeId = req.query.store_id ? parseId(req.query.store_id) : null;
  const result = filterByStore(uniformCheckLogs, storeId);

  res.json({
    summary: {
      total: result.length,
      uniform_pass: result.filter((item) => item.is_uniform).length,
      badge_pass: result.filter((item) => item.is_badge).length,
      full_pass: result.filter((item) => item.is_uniform && item.is_badge).length
    },
    records: result
  });
});

app.get('/api/inspection/welcome', (req, res) => {
  const storeId = req.query.store_id ? parseId(req.query.store_id) : null;
  const result = filterByStore(welcomeSpeechLogs, storeId);

  res.json({
    summary: {
      total: result.length,
      average_confidence: result.length
        ? Number((result.reduce((sum, item) => sum + item.confidence, 0) / result.length).toFixed(2))
        : 0
    },
    records: result
  });
});

app.get('/api/inspection/customer-flow', (req, res) => {
  const storeId = req.query.store_id ? parseId(req.query.store_id) : null;
  const statDate = req.query.stat_date;
  let result = filterByStore(customerFlow, storeId);

  if (statDate) {
    result = result.filter((item) => item.stat_date === statDate);
  }

  res.json({
    summary: {
      total_enter: result.reduce((sum, item) => sum + item.enter_count, 0),
      total_leave: result.reduce((sum, item) => sum + item.leave_count, 0),
      hours: result.length
    },
    records: result
  });
});

app.use((req, res) => {
  res.status(404).json({ error: 'route not found' });
});

app.listen(port, () => {
  console.log(`API server listening on http://127.0.0.1:${port}`);
});
