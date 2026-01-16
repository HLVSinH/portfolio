import { Github, Mail } from "lucide-react";

export default function Portfolio() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-slate-100 text-slate-800">
      {/* Header / Hero */}
      <header className="relative overflow-hidden">
        <div className="max-w-5xl mx-auto px-6 py-16">
          <div className="inline-flex items-center gap-2 rounded-full bg-slate-900/5 px-4 py-1 text-sm mb-4">
            <span className="h-2 w-2 rounded-full bg-emerald-500"></span>
            Available for Internship
          </div>
          <h1 className="text-4xl md:text-5xl font-bold tracking-tight">Hồ Lâm Văn Sinh</h1>
          <p className="text-xl text-slate-600 mt-3">Web Developer Intern · ReactJS</p>
          <p className="mt-5 max-w-2xl text-slate-600">
            Sinh viên chuyên ngành Lập trình Web, đang tìm vị trí Thực tập sinh Front-end.
            Có kinh nghiệm dự án ReactJS, làm việc với API và Git/GitHub.
          </p>
          <div className="flex flex-wrap gap-4 mt-6">
            <a
              href="https://github.com/HLVSinH"
              className="inline-flex items-center gap-2 rounded-xl bg-slate-900 text-white px-5 py-3 shadow hover:shadow-lg transition"
            >
              <Github size={18} /> GitHub
            </a>
            <a
              href="mailto:holamvansinh@gmail.com"
              className="inline-flex items-center gap-2 rounded-xl border border-slate-300 px-5 py-3 hover:bg-slate-50 transition"
            >
              <Mail size={18} /> Email
            </a>
          </div>
        </div>
      </header>

      {/* Projects */}
      <section className="max-w-5xl mx-auto px-6 py-14">
        <h2 className="text-2xl md:text-3xl font-semibold mb-8">Projects</h2>
        <div className="grid md:grid-cols-2 gap-8">
          {/* Project Card */}
          <div className="group rounded-2xl bg-white p-6 shadow-sm hover:shadow-xl transition">
            <div className="flex items-center justify-between">
              <h3 className="text-xl font-semibold">Website bán hàng</h3>
              <span className="text-xs rounded-full bg-emerald-50 text-emerald-700 px-3 py-1">React</span>
            </div>
            <p className="text-sm text-slate-500 mt-2">ReactJS · JavaScript · HTML · CSS</p>
            <p className="mt-4 text-slate-600">
              Website bán hàng cho phép xem sản phẩm, chi tiết và quản lý giỏ hàng.
              Giao diện responsive, dữ liệu lấy từ Mock API.
            </p>
            <a
              href="https://github.com/HLVSinH"
              className="inline-flex items-center gap-2 mt-5 text-slate-900 font-medium group-hover:gap-3 transition"
            >
              View GitHub →
            </a>
          </div>

          {/* Project Card */}
          <div className="group rounded-2xl bg-white p-6 shadow-sm hover:shadow-xl transition">
            <div className="flex items-center justify-between">
              <h3 className="text-xl font-semibold">Quiz Online</h3>
              <span className="text-xs rounded-full bg-indigo-50 text-indigo-700 px-3 py-1">JS</span>
            </div>
            <p className="text-sm text-slate-500 mt-2">JavaScript · API · UI/UX</p>
            <p className="mt-4 text-slate-600">
              Ứng dụng trắc nghiệm online, lấy dữ liệu câu hỏi từ API và hiển thị kết quả.
              Tối ưu trải nghiệm trên thiết bị di động.
            </p>
            <a
              href="https://github.com/HLVSinH"
              className="inline-flex items-center gap-2 mt-5 text-slate-900 font-medium group-hover:gap-3 transition"
            >
              View GitHub →
            </a>
          </div>
        </div>
      </section>

      {/* Skills */}
      <section className="bg-slate-50">
        <div className="max-w-5xl mx-auto px-6 py-14">
          <h2 className="text-2xl md:text-3xl font-semibold mb-8">Skills</h2>
          <ul className="grid grid-cols-2 md:grid-cols-3 gap-4">
            {[
              "HTML5 / CSS3 (Responsive)",
              "JavaScript (ES6+)",
              "ReactJS (Hooks)",
              "Git / GitHub",
              "Figma",
              "REST API (cơ bản)",
            ].map((skill) => (
              <li
                key={skill}
                className="rounded-xl bg-white p-4 shadow-sm hover:shadow-md transition"
              >
                {skill}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Footer */}
      <footer className="max-w-5xl mx-auto px-6 py-10 text-center text-sm text-slate-500">
        © 2026 Hồ Lâm Văn Sinh · Web Developer Intern
      </footer>
    </div>
  );
}
