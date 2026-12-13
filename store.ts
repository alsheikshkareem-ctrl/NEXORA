import type { DataState } from '../types'

const KEY = 'nexora-v1-data'
const today = new Date().toISOString().slice(0,10)
const seed: DataState = {
  tasks: [
    {id:'t1',title:'مراجعة أهداف الأسبوع',done:false,priority:'عالية',due:today,category:'شخصي'},
    {id:'t2',title:'إنهاء فصل من مادة اللغة الإنجليزية',done:false,priority:'متوسطة',due:today,category:'دراسة'},
    {id:'t3',title:'ترتيب مساحة العمل',done:true,priority:'منخفضة',due:today,category:'شخصي'}
  ],
  habits: [
    {id:'h1',title:'قراءة 20 دقيقة',streak:4,completed:[],color:'#8b7cff'},
    {id:'h2',title:'شرب الماء بانتظام',streak:7,completed:[],color:'#38bdf8'},
    {id:'h3',title:'مراجعة يومية',streak:2,completed:[],color:'#32c6a5'}
  ],
  notes: [
    {id:'n1',title:'أفكار هذا الأسبوع',body:'- ركّز على أهم مهمة أولاً\\n- قسّم المشاريع الكبيرة إلى خطوات صغيرة\\n- راجع التقدم كل مساء',tag:'أفكار',updated:today},
    {id:'n2',title:'أهداف قريبة',body:'إنجاز المهام المتراكمة، تحسين تنظيم الوقت، وبناء عادة تعلم ثابتة.',tag:'شخصي',updated:today}
  ],
  transactions: [
    {id:'m1',title:'مصروف يومي',amount:2.5,kind:'مصروف',category:'طعام',date:today},
    {id:'m2',title:'مبلغ مستلم',amount:15,kind:'دخل',category:'أخرى',date:today}
  ],
  projects: [
    {id:'p1',title:'مشروع Nexora',description:'تطوير مركز قيادة شخصي متكامل',progress:42,color:'#8b7cff',status:'قيد التنفيذ'},
    {id:'p2',title:'تطوير المهارات',description:'خطة تعلم وممارسة مستمرة',progress:68,color:'#32c6a5',status:'قيد التنفيذ'}
  ],
  study: [
    {id:'s1',subject:'اللغة الإنجليزية',topic:'مراجعة الأزمنة',minutes:25,date:today,done:false},
    {id:'s2',subject:'الرياضيات',topic:'حل مسائل تدريبية',minutes:35,date:today,done:true}
  ],
  goals: [
    {id:'g1',title:'تطوير مهارة جديدة',progress:6,target:10},
    {id:'g2',title:'إنهاء مشروع شخصي',progress:3,target:5},
    {id:'g3',title:'الالتزام بالدراسة',progress:12,target:20}
  ]
}

export function loadData(): DataState {
  try {
    const raw = localStorage.getItem(KEY)
    return raw ? { ...seed, ...JSON.parse(raw) } : seed
  } catch { return seed }
}
export function saveData(data: DataState) { localStorage.setItem(KEY, JSON.stringify(data)) }
export function resetData() { localStorage.removeItem(KEY); location.reload() }
