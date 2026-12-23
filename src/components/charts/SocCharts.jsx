import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  PieChart,
  Pie,
  Cell,
  BarChart,
  Bar,
} from 'recharts';

const TOOLTIP_STYLE = {
  backgroundColor: '#111522',
  borderColor: 'rgba(255,255,255,0.12)',
  borderRadius: '8px',
  color: '#FFFFFF',
  fontSize: '12px',
};

export function EventsOverTimeChart({ data }) {
  return (
    <div className="h-64 w-full">
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart data={data} margin={{ top: 10, right: 12, left: -15, bottom: 0 }}>
          <defs>
            <linearGradient id="eventsGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#3988FF" stopOpacity={0.4} />
              <stop offset="95%" stopColor="#3988FF" stopOpacity={0} />
            </linearGradient>
            <linearGradient id="threatsGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#F05268" stopOpacity={0.45} />
              <stop offset="95%" stopColor="#F05268" stopOpacity={0} />
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.06)" />
          <XAxis dataKey="time" stroke="#9298AC" fontSize={11} />
          <YAxis stroke="#9298AC" fontSize={11} />
          <Tooltip contentStyle={TOOLTIP_STYLE} />
          <Area
            type="monotone"
            dataKey="events"
            name="Security Events"
            stroke="#3988FF"
            strokeWidth={2}
            fill="url(#eventsGrad)"
          />
          <Area
            type="monotone"
            dataKey="threats"
            name="ML Threat Flags"
            stroke="#F05268"
            strokeWidth={2}
            fill="url(#threatsGrad)"
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}

export function SeverityDistributionChart({ data }) {
  return (
    <div className="h-64 w-full flex flex-col items-center justify-center">
      <ResponsiveContainer width="100%" height="80%">
        <PieChart>
          <Pie
            data={data}
            dataKey="value"
            nameKey="name"
            cx="50%"
            cy="50%"
            innerRadius={52}
            outerRadius={78}
            paddingAngle={3}
          >
            {data.map((entry) => (
              <Cell key={entry.name} fill={entry.color} />
            ))}
          </Pie>
          <Tooltip contentStyle={TOOLTIP_STYLE} />
        </PieChart>
      </ResponsiveContainer>
      <div className="flex flex-wrap justify-center gap-3 text-xs">
        {data.map((item) => (
          <div key={item.name} className="flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full" style={{ backgroundColor: item.color }} />
            <span className="text-[#9298AC]">
              {item.name}: <strong className="text-white">{item.value}</strong>
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

export function ThreatCategoryChart({ data }) {
  return (
    <div className="h-64 w-full">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={data} layout="vertical" margin={{ top: 5, right: 20, left: 25, bottom: 5 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.06)" />
          <XAxis type="number" stroke="#9298AC" fontSize={11} />
          <YAxis dataKey="category" type="category" stroke="#9298AC" fontSize={11} width={115} />
          <Tooltip contentStyle={TOOLTIP_STYLE} />
          <Bar dataKey="count" name="Detections" fill="#5538DB" radius={[0, 4, 4, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}

export function IncidentStatusChart({ data }) {
  return (
    <div className="h-64 w-full">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={data} margin={{ top: 10, right: 12, left: -15, bottom: 0 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.06)" />
          <XAxis dataKey="status" stroke="#9298AC" fontSize={11} />
          <YAxis stroke="#9298AC" fontSize={11} />
          <Tooltip contentStyle={TOOLTIP_STYLE} />
          <Bar dataKey="count" name="Incidents" fill="#3988FF" radius={[4, 4, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
