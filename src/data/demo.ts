// ---------------------------------------------------------------------------
// SIMULATION DATA — Phase 1 demo dataset for the NER Logistics Intelligence
// Platform. No live feeds, no backend. All values are illustrative only.
// ---------------------------------------------------------------------------

export const SIM_TAG = "Demo Simulation Data";

export type Severity = "critical" | "high" | "normal";
export type DeliveryStatus = "In Transit" | "On Schedule" | "Delayed" | "Delivered";

export const metrics = [
  {
    label: "Active Deliveries",
    value: "12",
    trend: "+2 vs yesterday",
    direction: "up" as const,
    tone: "info" as const,
    badge: "Live",
  },
  {
    label: "Vehicles in Transit",
    value: "8",
    trend: "Fleet utilisation 67%",
    direction: "flat" as const,
    tone: "info" as const,
    badge: "Fleet",
  },
  {
    label: "Active Disruptions",
    value: "3",
    trend: "+1 in last 6h",
    direction: "up" as const,
    tone: "danger" as const,
    badge: "Attention",
  },
  {
    label: "On-Time Delivery Rate",
    value: "94%",
    trend: "+1.8% this week",
    direction: "up" as const,
    tone: "success" as const,
    badge: "Healthy",
  },
];

export type Delivery = {
  id: string;
  cargo: string;
  origin: string;
  destination: string;
  priority: Severity;
  eta: string;
  status: DeliveryStatus;
  vehicle: string;
  corridor: string;
  progress: number;
  notes: string;
};

export const deliveries: Delivery[] = [
  {
    id: "NER-DLV-1041",
    cargo: "Medical Supplies",
    origin: "Guwahati",
    destination: "Tawang",
    priority: "critical",
    eta: "14h 30m",
    status: "In Transit",
    vehicle: "NER-VH-014",
    corridor: "Guwahati → Tawang",
    progress: 42,
    notes: "Cold-chain consignment for district hospital. Sela Pass advisory active.",
  },
  {
    id: "NER-DLV-1042",
    cargo: "Food Grains (PDS)",
    origin: "Silchar",
    destination: "Aizawl",
    priority: "high",
    eta: "6h 15m",
    status: "In Transit",
    vehicle: "NER-VH-007",
    corridor: "Silchar → Aizawl",
    progress: 61,
    notes: "Public distribution allocation for Aizawl district godown.",
  },
  {
    id: "NER-DLV-1043",
    cargo: "Fuel Tanker",
    origin: "Guwahati",
    destination: "Shillong",
    priority: "normal",
    eta: "3h 00m",
    status: "On Schedule",
    vehicle: "NER-VH-021",
    corridor: "Guwahati → Shillong",
    progress: 28,
    notes: "Hazardous cargo escort assigned on NH-6.",
  },
  {
    id: "NER-DLV-1044",
    cargo: "Construction Equipment",
    origin: "Tezpur",
    destination: "Bomdila",
    priority: "high",
    eta: "9h 45m",
    status: "Delayed",
    vehicle: "NER-VH-009",
    corridor: "Tezpur → Bomdila",
    progress: 35,
    notes: "Delayed 2h 10m by single-lane bridge constraint near Bhalukpong.",
  },
  {
    id: "NER-DLV-1045",
    cargo: "Vaccine Cartons",
    origin: "Guwahati",
    destination: "Imphal",
    priority: "critical",
    eta: "11h 20m",
    status: "In Transit",
    vehicle: "NER-VH-018",
    corridor: "Guwahati → Imphal",
    progress: 54,
    notes: "Reefer temperature stable at 4°C.",
  },
  {
    id: "NER-DLV-1046",
    cargo: "Telecom Hardware",
    origin: "Dimapur",
    destination: "Kohima",
    priority: "normal",
    eta: "2h 40m",
    status: "On Schedule",
    vehicle: "NER-VH-003",
    corridor: "Dimapur → Kohima",
    progress: 72,
    notes: "Awaiting closure clearance near Dimapur bypass.",
  },
  {
    id: "NER-DLV-1047",
    cargo: "Relief Tarpaulins",
    origin: "Jorhat",
    destination: "Itanagar",
    priority: "high",
    eta: "5h 05m",
    status: "Delayed",
    vehicle: "NER-VH-011",
    corridor: "Jorhat → Itanagar",
    progress: 47,
    notes: "Heavy rainfall on NH-29 reduced convoy speed.",
  },
  {
    id: "NER-DLV-1048",
    cargo: "Fertiliser Bags",
    origin: "Guwahati",
    destination: "Silchar",
    priority: "normal",
    eta: "Delivered 09:20",
    status: "Delivered",
    vehicle: "NER-VH-005",
    corridor: "Guwahati → Silchar",
    progress: 100,
    notes: "Offloaded at Silchar district depot.",
  },
];

export type Alert = {
  id: string;
  title: string;
  severity: "critical" | "warning";
  location: string;
  detail: string;
  raised: string;
  impact: string;
};

export const alerts: Alert[] = [
  {
    id: "NER-INC-311",
    title: "NH-13 Landslide near Sela Pass",
    severity: "critical",
    location: "Sela Pass, Tawang district",
    detail: "Debris across both lanes. Clearance crews mobilised, single-lane movement expected in 8h.",
    raised: "2h 10m ago",
    impact: "3 deliveries affected",
  },
  {
    id: "NER-INC-309",
    title: "Heavy Rainfall on NH-29",
    severity: "warning",
    location: "Kohima–Dimapur stretch",
    detail: "Sustained rainfall reducing visibility and surface grip. Convoy speed advisory 25 km/h.",
    raised: "5h 45m ago",
    impact: "2 deliveries affected",
  },
  {
    id: "NER-INC-305",
    title: "Road Closure near Dimapur",
    severity: "warning",
    location: "Dimapur bypass, NH-2",
    detail: "Scheduled culvert repair closure until 18:00. Diversion via Chumukedima adds 22 km.",
    raised: "9h 30m ago",
    impact: "1 delivery affected",
  },
];

export type RouteOption = {
  id: string;
  name: string;
  via: string;
  distance: string;
  eta: string;
  accessibility: number;
  risk: number;
  recommended: boolean;
  terrain: string;
};

export const routeOptions: RouteOption[] = [
  {
    id: "route-a",
    name: "Route A",
    via: "NH-13 via Bhalukpong",
    distance: "512 km",
    eta: "14h 30m",
    accessibility: 82,
    risk: 34,
    recommended: true,
    terrain: "Valley → high-altitude pass",
  },
  {
    id: "route-b",
    name: "Route B",
    via: "Orang–Kalaktang corridor",
    distance: "548 km",
    eta: "16h 10m",
    accessibility: 71,
    risk: 48,
    recommended: false,
    terrain: "Rolling foothills, 3 bridge constraints",
  },
  {
    id: "route-c",
    name: "Route C",
    via: "Assam–Arunachal border road",
    distance: "603 km",
    eta: "18h 45m",
    accessibility: 58,
    risk: 66,
    recommended: false,
    terrain: "Unsealed sections, landslide-prone",
  },
];

export type Vehicle = {
  id: string;
  type: string;
  capacity: string;
  energy: number;
  energyType: "Fuel" | "Battery";
  location: string;
  route: string;
  status: "In Transit" | "Idle" | "Maintenance";
  driver: string;
};

export const vehicles: Vehicle[] = [
  { id: "NER-VH-014", type: "4x4 Heavy Hauler", capacity: "16 t", energy: 68, energyType: "Fuel", location: "Bhalukpong checkpost", route: "Guwahati → Tawang", status: "In Transit", driver: "R. Doley" },
  { id: "NER-VH-007", type: "All-Weather Medium Reefer", capacity: "9 t", energy: 54, energyType: "Fuel", location: "Vairengte", route: "Silchar → Aizawl", status: "In Transit", driver: "L. Hmar" },
  { id: "NER-VH-021", type: "Hazmat Fuel Tanker", capacity: "12 kL", energy: 81, energyType: "Fuel", location: "Nongpoh", route: "Guwahati → Shillong", status: "In Transit", driver: "B. Kharkongor" },
  { id: "NER-VH-009", type: "Low-Bed Equipment Carrier", capacity: "24 t", energy: 37, energyType: "Fuel", location: "Bhalukpong bridge", route: "Tezpur → Bomdila", status: "In Transit", driver: "S. Nath" },
  { id: "NER-VH-018", type: "All-Weather Medium Reefer", capacity: "9 t", energy: 72, energyType: "Fuel", location: "Nagaon bypass", route: "Guwahati → Imphal", status: "In Transit", driver: "A. Sangma" },
  { id: "NER-VH-003", type: "Electric Light Van", capacity: "2.5 t", energy: 44, energyType: "Battery", location: "Dimapur depot", route: "Dimapur → Kohima", status: "In Transit", driver: "K. Angami" },
  { id: "NER-VH-011", type: "4x4 Relief Truck", capacity: "7 t", energy: 59, energyType: "Fuel", location: "Gohpur", route: "Jorhat → Itanagar", status: "In Transit", driver: "P. Gogoi" },
  { id: "NER-VH-005", type: "Medium Box Truck", capacity: "8 t", energy: 22, energyType: "Fuel", location: "Silchar depot", route: "Unassigned", status: "Idle", driver: "M. Sinha" },
  { id: "NER-VH-016", type: "4x4 Heavy Hauler", capacity: "16 t", energy: 90, energyType: "Fuel", location: "Guwahati yard", route: "Unassigned", status: "Idle", driver: "T. Basumatary" },
  { id: "NER-VH-022", type: "All-Terrain Recovery Unit", capacity: "5 t", energy: 12, energyType: "Fuel", location: "Shillong workshop", route: "Workshop bay 2", status: "Maintenance", driver: "—" },
];

export type Incident = {
  id: string;
  type: "Landslide" | "Flood" | "Closure" | "Bridge Constraint";
  severity: "critical" | "high" | "moderate";
  highway: string;
  location: string;
  reported: string;
  eta: string;
  affected: number;
};

export const incidents: Incident[] = [
  { id: "NER-INC-311", type: "Landslide", severity: "critical", highway: "NH-13", location: "Sela Pass, Tawang", reported: "2h 10m ago", eta: "8h to single lane", affected: 3 },
  { id: "NER-INC-309", type: "Flood", severity: "high", highway: "NH-29", location: "Kohima–Dimapur", reported: "5h 45m ago", eta: "Monitoring", affected: 2 },
  { id: "NER-INC-305", type: "Closure", severity: "moderate", highway: "NH-2", location: "Dimapur bypass", reported: "9h 30m ago", eta: "Reopens 18:00", affected: 1 },
  { id: "NER-INC-298", type: "Bridge Constraint", severity: "high", highway: "NH-15", location: "Bhalukpong bridge", reported: "1d ago", eta: "Load limit 18 t", affected: 2 },
  { id: "NER-INC-294", type: "Flood", severity: "moderate", highway: "NH-37", location: "Jagiroad low section", reported: "1d 6h ago", eta: "Receding", affected: 0 },
  { id: "NER-INC-288", type: "Landslide", severity: "high", highway: "NH-6", location: "Sonapur ghat", reported: "2d ago", eta: "Cleared partially", affected: 1 },
];

export type FieldReport = {
  id: string;
  reporter: string;
  role: string;
  corridor: string;
  observation: string;
  accessibility: "Passable" | "Restricted" | "Blocked";
  submitted: string;
  verification: "Verified" | "Pending Review" | "Rejected";
};

export const fieldReports: FieldReport[] = [
  { id: "FR-2291", reporter: "Const. D. Sharma", role: "Highway Patrol", corridor: "NH-13 Sela Pass", observation: "Loose debris on hairpin 7, wet surface after morning drizzle.", accessibility: "Restricted", submitted: "35m ago", verification: "Pending Review" },
  { id: "FR-2288", reporter: "J. Lyngdoh", role: "PWD Field Officer", corridor: "NH-6 Sonapur", observation: "Half-lane clearance complete, escort recommended for wide loads.", accessibility: "Restricted", submitted: "3h ago", verification: "Verified" },
  { id: "FR-2284", reporter: "R. Terang", role: "Depot Supervisor", corridor: "NH-37 Jagiroad", observation: "Water level down to 10 cm, medium trucks passing normally.", accessibility: "Passable", submitted: "7h ago", verification: "Verified" },
  { id: "FR-2280", reporter: "V. Chakma", role: "Volunteer Reporter", corridor: "Assam–Arunachal border road", observation: "Culvert washed out near km 42, no vehicle movement possible.", accessibility: "Blocked", submitted: "11h ago", verification: "Pending Review" },
  { id: "FR-2276", reporter: "S. Marak", role: "Transport Union Rep", corridor: "NH-62 Tura stretch", observation: "Reported potholes not found on inspection.", accessibility: "Passable", submitted: "1d ago", verification: "Rejected" },
];

export const telemetryFeed = [
  { time: "14:42", vehicle: "NER-VH-014", message: "Speed 26 km/h · altitude 2,410 m · gradient 8%", tone: "info" as const },
  { time: "14:39", vehicle: "NER-VH-007", message: "Reefer temperature 4.1°C · door sealed", tone: "success" as const },
  { time: "14:35", vehicle: "NER-VH-009", message: "Idle 12m at bridge queue · load 22 t", tone: "warning" as const },
  { time: "14:31", vehicle: "NER-VH-021", message: "Fuel 81% · hazmat escort in formation", tone: "info" as const },
  { time: "14:28", vehicle: "NER-VH-003", message: "Battery 44% · charge stop suggested at Chumukedima", tone: "warning" as const },
  { time: "14:22", vehicle: "NER-VH-018", message: "Checkpoint cleared at Nagaon bypass", tone: "success" as const },
];

export const incidentFeed = [
  { time: "14:40", message: "Sela Pass: excavator on site, clearance underway", tone: "warning" as const },
  { time: "14:18", message: "NH-29: rainfall intensity increased to 18 mm/h", tone: "danger" as const },
  { time: "13:52", message: "Dimapur bypass: diversion signage confirmed by patrol", tone: "info" as const },
  { time: "13:20", message: "Bhalukpong bridge: load limit re-verified at 18 t", tone: "warning" as const },
  { time: "12:47", message: "Sonapur ghat: half-lane reopened for light vehicles", tone: "success" as const },
];

export const reliabilityTrend = [
  { week: "W1", onTime: 88, delayed: 12 },
  { week: "W2", onTime: 90, delayed: 10 },
  { week: "W3", onTime: 86, delayed: 14 },
  { week: "W4", onTime: 91, delayed: 9 },
  { week: "W5", onTime: 93, delayed: 7 },
  { week: "W6", onTime: 94, delayed: 6 },
];

export const weatherImpact = [
  { month: "Apr", rainfall: 210, disruptions: 6 },
  { month: "May", rainfall: 340, disruptions: 11 },
  { month: "Jun", rainfall: 520, disruptions: 19 },
  { month: "Jul", rainfall: 610, disruptions: 24 },
  { month: "Aug", rainfall: 470, disruptions: 17 },
  { month: "Sep", rainfall: 300, disruptions: 9 },
];

export const corridorThroughput = [
  { corridor: "GHY → SHL", loads: 148 },
  { corridor: "GHY → TWG", loads: 62 },
  { corridor: "SCL → AJL", loads: 97 },
  { corridor: "DMU → KMA", loads: 121 },
  { corridor: "JRH → ITN", loads: 74 },
  { corridor: "GHY → IMP", loads: 88 },
];

export type MapNode = {
  id: string;
  name: string;
  x: number;
  y: number;
  hub?: boolean;
};

export const mapNodes: MapNode[] = [
  { id: "ghy", name: "Guwahati", x: 30, y: 58, hub: true },
  { id: "shl", name: "Shillong", x: 33, y: 74 },
  { id: "twg", name: "Tawang", x: 18, y: 16 },
  { id: "itn", name: "Itanagar", x: 47, y: 32 },
  { id: "scl", name: "Silchar", x: 52, y: 78 },
  { id: "ajl", name: "Aizawl", x: 55, y: 90 },
  { id: "kma", name: "Kohima", x: 76, y: 60 },
  { id: "imp", name: "Imphal", x: 78, y: 76 },
];

export const mapRoutes = [
  { id: "r1", from: "ghy", to: "twg", kind: "recommended" as const },
  { id: "r2", from: "ghy", to: "shl", kind: "recommended" as const },
  { id: "r3", from: "scl", to: "ajl", kind: "recommended" as const },
  { id: "r4", from: "ghy", to: "itn", kind: "alternative" as const },
  { id: "r5", from: "ghy", to: "kma", kind: "alternative" as const },
  { id: "r6", from: "kma", to: "imp", kind: "recommended" as const },
  { id: "r7", from: "ghy", to: "scl", kind: "alternative" as const },
];

export const mapVehicles = [
  { id: "NER-VH-014", x: 24, y: 38 },
  { id: "NER-VH-021", x: 31.5, y: 66 },
  { id: "NER-VH-007", x: 53.5, y: 84 },
  { id: "NER-VH-003", x: 70, y: 62 },
];

export const mapDisruptions = [
  { id: "NER-INC-311", label: "NH-13 Landslide", x: 20, y: 26 },
  { id: "NER-INC-309", label: "NH-29 Rainfall", x: 72, y: 66 },
  { id: "NER-INC-305", label: "Dimapur Closure", x: 66, y: 55 },
];

export const nerCities = [
  "Guwahati",
  "Shillong",
  "Tawang",
  "Silchar",
  "Imphal",
  "Aizawl",
  "Kohima",
  "Itanagar",
  "Dimapur",
  "Tezpur",
  "Bomdila",
  "Jorhat",
  "Tura",
];

export const terrainProfile = [
  { km: 0, elevation: 55 },
  { km: 60, elevation: 90 },
  { km: 130, elevation: 210 },
  { km: 210, elevation: 640 },
  { km: 280, elevation: 1180 },
  { km: 350, elevation: 1960 },
  { km: 420, elevation: 2480 },
  { km: 470, elevation: 4170 },
  { km: 512, elevation: 3048 },
];

export const riskMatrix = [
  { factor: "Landslide exposure", a: "Moderate", b: "High", c: "Severe" },
  { factor: "Monsoon sensitivity", a: "Moderate", b: "Moderate", c: "High" },
  { factor: "Bridge load limits", a: "1 constraint", b: "3 constraints", c: "2 constraints" },
  { factor: "Night-drive viability", a: "Restricted", b: "Restricted", c: "Not advised" },
  { factor: "Relief access rating", a: "82 / 100", b: "71 / 100", c: "58 / 100" },
];
