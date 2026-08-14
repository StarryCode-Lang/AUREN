import type { ContentStatus } from "@/content/records";
import type { NetworkNodeId } from "@/lib/domain/ids";
import type { LocalizedText } from "@/lib/domain/localized";

export type SectionPage = {
  slug: string;
  eyebrow: LocalizedText;
  title: LocalizedText;
  summary: LocalizedText;
  status: ContentStatus;
  image?: { src: string; nightSrc?: string; alt: LocalizedText };
  points: { title: LocalizedText; body: LocalizedText }[];
};

export type NetworkPage = Omit<SectionPage, "slug"> & { slug: Exclude<NetworkNodeId, "shared-infrastructure"> };

export const explorePages: SectionPage[] = [
  {
    slug: "earth-gateway",
    eyebrow: { en: "EXPERIENCE / 01", zh: "体验 / 01" },
    title: { en: "Earth Gateway", zh: "地球门户" },
    summary: { en: "A conceptual public departure environment where route, identity, baggage, and boarding information become one understandable sequence.", zh: "一个概念性的公共出发空间，让路线、身份、行李与登乘信息形成一段可理解的连续流程。" },
    status: "CONCEPTUAL",
    image: { src: "/assets/terminal-ert.webp", alt: { en: "AUREN Earth Gateway terminal concept", zh: "AUREN 地球门户概念场景" } },
    points: [
      { title: { en: "Orientation", zh: "方向感" }, body: { en: "Every transition explains where the visitor is and what happens next.", zh: "每一次转换都说明用户身处何处、下一步是什么。" } },
      { title: { en: "Public access", zh: "公共可达" }, body: { en: "Wayfinding and service information remain usable without an AI interface.", zh: "即使不使用 AI，导视与服务信息仍然完整可用。" } },
      { title: { en: "What to observe", zh: "观察重点" }, body: { en: "Notice the sequence of decisions and handovers, not a promise that the terminal exists.", zh: "重点观察决策与交接顺序，而不是把终端误认为现实设施。" } },
    ],
  },
  {
    slug: "lunar-transit",
    eyebrow: { en: "EXPERIENCE / 02", zh: "体验 / 02" },
    title: { en: "Lunar Transit", zh: "地月运输体验" },
    summary: { en: "A simulated journey from preparation and departure through transit and lunar arrival.", zh: "从准备、出发、地月航行到月球抵达的模拟旅程。" },
    status: "SIMULATED",
    image: { src: "/assets/transit-spacecraft-day.webp", nightSrc: "/assets/transit-spacecraft.webp", alt: { en: "Conceptual Earth–Moon transit spacecraft", zh: "概念地月运输飞行器" } },
    points: [
      { title: { en: "Continuous context", zh: "连续背景" }, body: { en: "Route, cabin, status, and arrival information share one calm visual language.", zh: "路线、舱内、状态与抵达信息使用同一套克制语言。" } },
      { title: { en: "No real booking", zh: "非真实预订" }, body: { en: "The experience demonstrates service logic and does not sell or reserve transport.", zh: "该体验仅演示服务逻辑，不出售或预留真实运输。" } },
      { title: { en: "Passenger perspective", zh: "乘客视角" }, body: { en: "This page stays with what a traveler sees; vehicle capability belongs to Services and corridor interfaces belong to Network.", zh: "本页只呈现旅客所见；运载能力属于服务，走廊接口属于网络。" } },
    ],
  },
  {
    slug: "lunar-station",
    eyebrow: { en: "EXPERIENCE / 03", zh: "体验 / 03" },
    title: { en: "Lunar Station Bravo", zh: "月球站 Bravo" },
    summary: { en: "A conceptual arrival node connecting orientation, local mobility, habitat access, research, and logistics.", zh: "连接抵达导向、本地移动、居住入口、科研与物流的概念节点。" },
    status: "CONCEPTUAL",
    image: { src: "/assets/lunar-arrival-orientation.webp", alt: { en: "Conceptual lunar arrival hall", zh: "概念月球抵达大厅" } },
    points: [
      { title: { en: "Arrival is a handover", zh: "抵达即交接" }, body: { en: "Transit status gives way to local access, orientation, and support services.", zh: "运输状态在此交接为本地通行、方向引导与支持服务。" } },
      { title: { en: "Scale through people", zh: "以人为尺度" }, body: { en: "People appear as scale references, not heroic symbols.", zh: "人物只作为尺度参照，而非英雄化视觉中心。" } },
      { title: { en: "Choose the next layer", zh: "选择下一层" }, body: { en: "Arrival can continue into habitat, logistics, research, or the wider station network.", zh: "抵达后可以继续进入居住、物流、科研或更大的站点网络。" } },
    ],
  },
  {
    slug: "habitat-life",
    eyebrow: { en: "EXPERIENCE / 04", zh: "体验 / 04" },
    title: { en: "Habitat Life", zh: "月球居住生活" },
    summary: { en: "A restrained look at daily living systems for long-duration lunar work and residence.", zh: "以克制视角呈现长期月球工作与居住所需的日常系统。" },
    status: "CONCEPTUAL",
    image: { src: "/assets/lunar-habitat-residential-module-v2.webp", alt: { en: "Conceptual lunar residential habitat", zh: "概念月球居住模块" } },
    points: [
      { title: { en: "Designed for continuity", zh: "为持续运行设计" }, body: { en: "Health, food, rest, communications, and maintenance are treated as connected systems.", zh: "健康、食物、休息、通信与维护被视为相互连接的系统。" } },
      { title: { en: "Not hospitality", zh: "不是酒店想象" }, body: { en: "The concept prioritizes clarity, repairability, and daily reliability over luxury.", zh: "概念优先考虑清晰、可维护与日常可靠，而不是奢华。" } },
      { title: { en: "A day, not a product", zh: "日常，而非产品" }, body: { en: "Explore follows an ordinary day; service policy and support modules are explained in Habitat Services.", zh: "探索呈现普通的一天；服务制度与支持模块由居住服务说明。" } },
    ],
  },
  {
    slug: "vehicles",
    eyebrow: { en: "EXPERIENCE / 05", zh: "体验 / 05" },
    title: { en: "Vehicles", zh: "运载与移动设备" },
    summary: { en: "Conceptual local mobility equipment for moving people, instruments, and cargo between lunar nodes.", zh: "用于在月面节点之间运送人员、仪器与货物的概念本地移动设备。" },
    status: "CONCEPTUAL",
    image: { src: "/assets/transit-spacecraft-day.webp", nightSrc: "/assets/transit-spacecraft.webp", alt: { en: "Conceptual Earth–Moon transport vehicle", zh: "概念地月运输飞行器" } },
    points: [
      { title: { en: "Interface before brand", zh: "接口先于品牌" }, body: { en: "AUREN coordinates route and service information without claiming ownership of every vehicle.", zh: "AUREN 协调路线与服务信息，但不声称拥有所有运载器。" } },
      { title: { en: "Physical credibility", zh: "物理可信" }, body: { en: "Imagery follows aerospace structure, material, lighting, and human-scale references.", zh: "图像遵循航天结构、材料、光照与人体尺度逻辑。" } },
      { title: { en: "Observe before operating", zh: "先观察，不操作" }, body: { en: "This is a visual equipment study, not a fleet, catalogue, rental, or cargo service.", zh: "这是一项设备视觉研究，不代表车队、目录、租赁或货运服务。" } },
    ],
  },
  {
    slug: "future-destinations",
    eyebrow: { en: "EXPERIENCE / 06", zh: "体验 / 06" },
    title: { en: "Future Destinations", zh: "未来目的地" },
    summary: { en: "A boundary page for destinations beyond the current Lunar System 1.0 focus.", zh: "用于说明 Lunar System 1.0 之外未来目的地边界的页面。" },
    status: "PROPOSED",
    points: [
      { title: { en: "Moon first", zh: "月球优先" }, body: { en: "V1 remains focused on the Earth–Moon system rather than expanding prematurely to Mars.", zh: "V1 继续聚焦地月系统，不提前扩展到火星叙事。" } },
      { title: { en: "No invented roadmap", zh: "不编造路线图" }, body: { en: "Future nodes appear only when reliable public plans or a clearly labeled AUREN proposal exist.", zh: "只有在存在可靠公开计划或明确标记的 AUREN 提案时才增加未来节点。" } },
      { title: { en: "Extension contract", zh: "扩展条件" }, body: { en: "Any future system must define its own evidence, services, network, safety boundaries, and visual assets.", zh: "任何未来系统都必须独立定义证据、服务、网络、安全边界与视觉资产。" } },
    ],
  },
];

export const networkPages: NetworkPage[] = [
  {
    slug: "earth-gateway",
    eyebrow: { en: "NETWORK NODE / 01", zh: "网络节点 / 01" },
    title: { en: "Earth Gateway", zh: "地球门户" },
    summary: { en: "The conceptual coordination point between terrestrial transport, preparation, identity, and departure systems.", zh: "连接地面运输、出发准备、身份与离境系统的概念协调节点。" },
    status: "CONCEPTUAL",
    image: { src: "/assets/terminal-ert.webp", alt: { en: "Earth Gateway terminal concept", zh: "地球门户概念场景" } },
    points: [
      { title: { en: "Role", zh: "作用" }, body: { en: "Translate multiple operators into one understandable departure sequence.", zh: "将多个运营主体的信息转换为一段可理解的出发流程。" } },
      { title: { en: "Boundary", zh: "边界" }, body: { en: "AUREN does not claim to own or operate a real terminal.", zh: "AUREN 不声称拥有或运营真实终端。" } },
      { title: { en: "Interfaces", zh: "接口" }, body: { en: "Inputs include route, access, baggage, and preparation context; outputs are a shared departure state and accountable handover.", zh: "输入包括路线、通行、行李与准备背景；输出是共享出发状态与明确责任交接。" } },
    ],
  },
  {
    slug: "transit-corridor",
    eyebrow: { en: "NETWORK NODE / 02", zh: "网络节点 / 02" },
    title: { en: "Transit Corridor", zh: "地月运输走廊" },
    summary: { en: "A conceptual information corridor connecting departure, trajectory, communications, contingency, and arrival states.", zh: "连接出发、轨迹、通信、应急与抵达状态的概念信息走廊。" },
    status: "CONCEPTUAL",
    image: { src: "/assets/earth-moon-network-concept-day.webp", nightSrc: "/assets/earth-moon-network-concept.webp", alt: { en: "Earth to Moon corridor concept", zh: "地月走廊概念关系图" } },
    points: [
      { title: { en: "Shared state", zh: "共享状态" }, body: { en: "Essential route meaning remains consistent across organizations.", zh: "关键路线含义在不同组织之间保持一致。" } },
      { title: { en: "No fake telemetry", zh: "不使用假遥测" }, body: { en: "V1 shows relationships, not invented live operational data.", zh: "V1 展示系统关系，不展示编造的实时运营数据。" } },
      { title: { en: "Dependencies", zh: "依赖" }, body: { en: "Navigation, communications, energy, emergency meaning, and operator responsibility must remain mutually understandable.", zh: "导航、通信、能源、应急含义与运营责任必须彼此可理解。" } },
    ],
  },
  {
    slug: "l1-station",
    eyebrow: { en: "NETWORK NODE / 03", zh: "网络节点 / 03" },
    title: { en: "Earth–Moon L1", zh: "地月 L1 区域" },
    summary: { en: "A conceptual transfer and coordination reference for cislunar route design, not an operating AUREN station.", zh: "用于地月路线设计的概念中转与协调参照，并非正在运营的 AUREN 空间站。" },
    status: "CONCEPTUAL",
    points: [
      { title: { en: "Reference node", zh: "参照节点" }, body: { en: "Used to explain route options, communications, and contingency architecture.", zh: "用于解释路线选择、通信与应急架构。" } },
      { title: { en: "Not a facility claim", zh: "不声称存在设施" }, body: { en: "No AUREN-owned L1 facility is represented as real.", zh: "本站不把任何 AUREN 所有的 L1 设施描述为现实。" } },
      { title: { en: "Handover question", zh: "交接问题" }, body: { en: "The study asks which route, communication, and contingency meanings must persist if responsibility changes here.", zh: "本研究关注责任在此变化时，哪些路线、通信与应急含义必须保留。" } },
    ],
  },
  {
    slug: "lunar-orbit",
    eyebrow: { en: "NETWORK NODE / 04", zh: "网络节点 / 04" },
    title: { en: "Lunar Orbit", zh: "月球轨道" },
    summary: { en: "The handover layer between cislunar navigation, orbital observation, descent planning, and surface access.", zh: "连接地月导航、轨道观测、下降规划与月面进入的交接层。" },
    status: "CONCEPTUAL",
    image: { src: "/assets/lunar-orbit-handover-day.webp", nightSrc: "/assets/lunar-orbit-handover-night.webp", alt: { en: "Conceptual lunar orbital handover paths", zh: "概念月球轨道交接路径" } },
    points: [
      { title: { en: "Observation", zh: "观测" }, body: { en: "Confirmed orbital missions remain separate from AUREN service concepts.", zh: "已确认的在轨任务与 AUREN 服务概念保持明确区分。" } },
      { title: { en: "Handover", zh: "交接" }, body: { en: "Route context must persist when control and service responsibility changes.", zh: "当控制权与服务责任变化时，路线背景必须保持连续。" } },
      { title: { en: "Inputs and outputs", zh: "输入与输出" }, body: { en: "Orbital observations and vehicle state become descent context, landing constraints, and surface-arrival preparation.", zh: "轨道观测与运载器状态转化为下降背景、着陆约束与月面抵达准备。" } },
    ],
  },
  {
    slug: "lunar-station-bravo",
    eyebrow: { en: "NETWORK NODE / 05", zh: "网络节点 / 05" },
    title: { en: "Lunar Station Bravo", zh: "月球站 Bravo" },
    summary: { en: "AUREN’s conceptual lunar arrival node for studying service coordination on the surface.", zh: "AUREN 用于研究月面服务协同的概念抵达节点。" },
    status: "CONCEPTUAL",
    image: { src: "/assets/lunar-station.webp", alt: { en: "Conceptual lunar station exterior", zh: "概念月球站外部场景" } },
    points: [
      { title: { en: "Service connection", zh: "服务连接" }, body: { en: "Arrival, access, habitat, research, health, and logistics meet here.", zh: "抵达、通行、居住、科研、健康与物流在此连接。" } },
      { title: { en: "Prototype only", zh: "仅限原型" }, body: { en: "Bravo is a design reference and not a real lunar base.", zh: "Bravo 是设计参照，不是真实月球基地。" } },
      { title: { en: "System output", zh: "系统输出" }, body: { en: "A successful arrival produces clear local access, assigned support, cargo receipt, and the next accountable service owner.", zh: "成功抵达应产生清晰的本地通行、支持分配、货物接收与下一责任服务方。" } },
    ],
  },
  {
    slug: "roadmap",
    eyebrow: { en: "NETWORK / ROADMAP", zh: "网络 / 路线图" },
    title: { en: "A Roadmap Without False Certainty", zh: "一份不制造确定性的路线图" },
    summary: { en: "A sequence for research and prototyping rather than a promise of operational dates.", zh: "一条研究与原型验证顺序，而不是对运营日期的承诺。" },
    status: "PROPOSED",
    points: [
      { title: { en: "1 · Understand", zh: "1 · 理解" }, body: { en: "Organize confirmed records and current mission context.", zh: "整理已确认记录与当前任务背景。" } },
      { title: { en: "2 · Prototype", zh: "2 · 原型" }, body: { en: "Test journeys, interfaces, and shared service concepts.", zh: "验证旅程、接口与共享服务概念。" } },
      { title: { en: "3 · Validate", zh: "3 · 验证" }, body: { en: "Submit standards and operating assumptions to expert review before any real use.", zh: "在任何真实使用前，将标准和运行假设提交专家审查。" } },
      { title: { en: "4 · Decide", zh: "4 · 决定" }, body: { en: "Publish evidence, unresolved risks, and a clear decision before enabling any new system or public claim.", zh: "在启用任何新系统或公开声明前，发布证据、未解决风险与明确决策。" } },
    ],
  },
];

export const companyPages: SectionPage[] = [
  {
    slug: "mission",
    eyebrow: { en: "COMPANY / MISSION", zh: "公司 / 使命" },
    title: { en: "Make movement between worlds understandable.", zh: "让世界之间的移动变得可理解。" },
    summary: { en: "AUREN studies the shared service layer required to connect exploration records, present missions, and future movement.", zh: "AUREN 研究连接探索记录、当前任务与未来移动所需的共享服务层。" },
    status: "CONCEPTUAL",
    points: [
      { title: { en: "Public value", zh: "公共价值" }, body: { en: "Clarity, continuity, and access come before spectacle.", zh: "清晰、连续与可达先于视觉奇观。" } },
      { title: { en: "How it is tested", zh: "如何验证" }, body: { en: "The mission is tested through understandable journeys, sourced records, explicit boundaries, and independent review.", zh: "使命通过可理解的旅程、来源明确的记录、清晰边界与独立审查来验证。" } },
    ],
  },
  {
    slug: "philosophy",
    eyebrow: { en: "COMPANY / PHILOSOPHY", zh: "公司 / 哲学" },
    title: { en: "Infrastructure should remain calm.", zh: "基础设施应当保持克制。" },
    summary: { en: "The system should be most visible when a person needs orientation, control, or help.", zh: "系统应在用户需要方向、控制或帮助时清晰出现。" },
    status: "CONCEPTUAL",
    points: [
      { title: { en: "Continuity", zh: "连续性" }, body: { en: "Every handover preserves context and user control.", zh: "每一次交接都保留背景与用户控制权。" } },
      { title: { en: "Visible when needed", zh: "在需要时出现" }, body: { en: "Calm does not mean hidden: safety, uncertainty, and the next action must become unmistakable at the right moment.", zh: "克制不等于隐藏：安全、不确定性与下一步行动必须在正确时刻清楚出现。" } },
    ],
  },
  {
    slug: "governance",
    eyebrow: { en: "COMPANY / GOVERNANCE", zh: "公司 / 治理" },
    title: { en: "Coordination without monopoly.", zh: "协作，而非垄断。" },
    summary: { en: "AUREN’s proposed governance separates shared interfaces from ownership of underlying services.", zh: "AUREN 的治理提议将共享接口与底层服务所有权分离。" },
    status: "PROPOSED",
    points: [
      { title: { en: "Accountability", zh: "责任" }, body: { en: "High-risk decisions retain an identifiable human and institutional owner.", zh: "高风险决策必须保留明确的人类与机构责任主体。" } },
      { title: { en: "Auditability", zh: "可审计" }, body: { en: "Emergency access is minimal, time-limited, logged, and reviewable.", zh: "紧急访问必须最小化、限时、留痕且可复核。" } },
    ],
  },
  {
    slug: "safety",
    eyebrow: { en: "COMPANY / SAFETY", zh: "公司 / 安全" },
    title: { en: "Reliability is not an optional feature.", zh: "可靠不是附加功能。" },
    summary: { en: "Safety information must be direct, actionable, interoperable, and honest about uncertainty.", zh: "安全信息必须直接、可执行、可互操作，并诚实说明不确定性。" },
    status: "PROPOSED",
    points: [
      { title: { en: "Life first", zh: "生命优先" }, body: { en: "Emergency rescue cannot be placed behind payment or incompatible systems.", zh: "紧急救援不能被支付门槛或不兼容系统阻断。" } },
      { title: { en: "Evidence before confidence", zh: "证据先于信心" }, body: { en: "A proposed safety claim remains provisional until assumptions, failure modes, and external review are published.", zh: "拟议安全声明在假设、失效模式与外部审查公开前始终只是暂定。" } },
    ],
  },
  {
    slug: "sustainability",
    eyebrow: { en: "COMPANY / SUSTAINABILITY", zh: "公司 / 可持续" },
    title: { en: "Use fewer systems twice.", zh: "减少重复建设。" },
    summary: { en: "Shared interfaces can reduce duplicated infrastructure while preserving multiple implementations.", zh: "共享接口可以减少基础设施重复，同时保留多种实现。" },
    status: "PROPOSED",
    points: [
      { title: { en: "Long horizon", zh: "长期尺度" }, body: { en: "Design choices consider maintenance, repair, resource limits, and future operators.", zh: "设计同时考虑维护、修理、资源限制与未来运营者。" } },
      { title: { en: "Measured consequence", zh: "衡量后果" }, body: { en: "Any future proposal should state material, energy, redundancy, and maintenance consequences rather than using sustainability as a slogan.", zh: "未来提议应说明材料、能源、冗余与维护后果，而不是把可持续当作口号。" } },
    ],
  },
  {
    slug: "standards",
    eyebrow: { en: "COMPANY / STANDARDS", zh: "公司 / 标准" },
    title: { en: "Standardize meaning, not every implementation.", zh: "统一含义，而非统一所有实现。" },
    summary: { en: "The proposed standard layer covers essential status, identity, safety, route, and handover semantics.", zh: "拟议标准层覆盖必要的状态、身份、安全、路线与交接语义。" },
    status: "PROPOSED",
    points: [
      { title: { en: "Open review", zh: "开放审查" }, body: { en: "No AUREN proposal becomes a public standard without external expert and institutional review.", zh: "未经外部专家与机构审查，任何 AUREN 提议都不能成为公共标准。" } },
      { title: { en: "What is standardized", zh: "统一什么" }, body: { en: "Essential meaning, responsibility, status, safety, and handover semantics may be shared; implementation and ownership remain diverse.", zh: "可以共享关键含义、责任、状态、安全与交接语义；实现方式与所有权仍保持多样。" } },
    ],
  },
  {
    slug: "careers",
    eyebrow: { en: "COMPANY / CAREERS", zh: "公司 / 职业" },
    title: { en: "No active recruitment.", zh: "当前没有招聘。" },
    summary: { en: "AUREN is currently an independent concept and research prototype, not an operating employer.", zh: "AUREN 当前是独立概念与研究原型，并非正在运营的雇主。" },
    status: "CONCEPTUAL",
    points: [
      { title: { en: "Future participation", zh: "未来参与" }, body: { en: "Any future collaboration model will publish scope, responsibility, authorship, and data terms before accepting contributions.", zh: "未来协作模式将在接受贡献前公开范围、责任、署名与数据条款。" } },
      { title: { en: "Current boundary", zh: "当前边界" }, body: { en: "No application, recruitment process, employment promise, or collection of candidate data exists in V1.", zh: "V1 不提供申请、招聘流程、雇佣承诺，也不收集候选人数据。" } },
    ],
  },
  {
    slug: "brand",
    eyebrow: { en: "COMPANY / BRAND", zh: "公司 / 品牌" },
    title: { en: "Movement without boundaries.", zh: "跨越边界，无远弗届。" },
    summary: { en: "Moon White, graphite, titanium, restrained orbit blue, industrial geometry, and editorial precision form the AUREN visual system.", zh: "Moon White、石墨黑、钛灰、克制的轨道蓝、工业几何与编辑式精密共同构成 AUREN 视觉系统。" },
    status: "CONCEPTUAL",
    image: { src: "/assets/brand-book-cover.webp", nightSrc: "/assets/brand-book-cover-night.webp", alt: { en: "AUREN brand book cover", zh: "AUREN 品牌手册封面" } },
    points: [
      { title: { en: "Wordmark first", zh: "字标优先" }, body: { en: "The AUREN wordmark remains the primary brand mark across public surfaces.", zh: "AUREN 字标始终是公共界面的主要品牌标识。" } },
      { title: { en: "System before decoration", zh: "系统先于装饰" }, body: { en: "Typography, spacing, material, imagery, and motion must clarify hierarchy and continuity before expressing style.", zh: "字体、间距、材料、图像与动效必须先澄清层级与连续性，再表达风格。" } },
    ],
  },
];

export function getSectionPage(collection: SectionPage[], slug: string) {
  return collection.find((page) => page.slug === slug);
}
