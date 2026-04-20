import { type ChangeEvent, useMemo, useState } from "react";

const API_BASE = import.meta.env.VITE_API_BASE || "http://localhost:3000";

type UserForm = {
  nome: string;
  idade: string;
  cpf: string;
  numero: string;
  usuario: string;
};

type UserRecord = {
  nome: string;
  idade: number;
  cpf: string;
  numero: number;
  usuario: string;
};

function App() {
  const [form, setForm] = useState<UserForm>({
    nome: "",
    idade: "",
    cpf: "",
    numero: "",
    usuario: "",
  });
  const [searchCpf, setSearchCpf] = useState("");
  const [result, setResult] = useState<UserRecord | null>(null);
  const [status, setStatus] = useState<{
    type: "success" | "error";
    message: string;
  } | null>(null);
  const [loading, setLoading] = useState(false);

  const formValid = useMemo(
    () =>
      form.nome.trim() &&
      form.idade.trim() &&
      form.cpf.trim() &&
      form.numero.trim() &&
      form.usuario.trim(),
    [form],
  );

  const handleChange =
    (key: keyof UserForm) => (event: ChangeEvent<HTMLInputElement>) => {
      const value = event.target.value;
      setForm((current) => ({ ...current, [key]: value }));
    };

  const handleCreate = async () => {
    if (!formValid) {
      setStatus({
        type: "error",
        message: "Preencha todos os campos antes de enviar.",
      });
      return;
    }

    setLoading(true);
    setStatus(null);

    try {
      const response = await fetch(`${API_BASE}/usuario/criar`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          nome: form.nome,
          idade: Number(form.idade),
          cpf: form.cpf,
          numero: Number(form.numero),
          usuario: form.usuario,
        }),
      });

      if (!response.ok) {
        const body = await response.json();
        throw new Error(body?.error || "Erro ao criar usuário");
      }

      setStatus({ type: "success", message: "Usuário criado com sucesso!" });
      setForm({ nome: "", idade: "", cpf: "", numero: "", usuario: "" });
    } catch (error: any) {
      setStatus({ type: "error", message: error.message });
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = async () => {
    const cleaned = searchCpf.trim();

    if (!cleaned) {
      setStatus({ type: "error", message: "Informe o CPF para busca." });
      return;
    }

    setLoading(true);
    setStatus(null);
    setResult(null);

    try {
      const response = await fetch(`${API_BASE}/usuario/${cleaned}`);
      if (!response.ok) {
        const body = await response.json();
        throw new Error(body?.error || "Usuário não encontrado");
      }

      const data = await response.json();
      const firstUser = Array.isArray(data) ? (data[0] ?? null) : data;

      if (!firstUser) {
        setStatus({
          type: "error",
          message: "Nenhum usuário encontrado para este CPF.",
        });
      } else {
        setResult(firstUser);
        setStatus({
          type: "success",
          message: "Usuário encontrado com sucesso.",
        });
      }
    } catch (error: any) {
      setStatus({ type: "error", message: error.message });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="app-shell">
      <div className="hero-panel">
        <div>
          <p className="eyebrow">Brack</p>
          <h1>Controle de usuários com estilo.</h1>
          <p className="hero-copy">
            Uma interface moderna e minimalista para criar e buscar usuários via
            API. Responsivo, leve e fácil de usar.
          </p>
        </div>
        <div className="info-chip">
          Conectado ao backend em <strong>{API_BASE}</strong>
        </div>
      </div>

      <div className="grid-cards">
        <section className="card-card">
          <div className="card-header">
            <h2>Criar usuário</h2>
            <span>Envie dados e registre um novo perfil.</span>
          </div>

          <div className="form-grid">
            <label>
              Nome
              <input
                value={form.nome}
                onChange={handleChange("nome")}
                placeholder="Nome completo"
              />
            </label>
            <label>
              Idade
              <input
                value={form.idade}
                onChange={handleChange("idade")}
                placeholder="29"
                type="number"
              />
            </label>
            <label>
              CPF
              <input
                value={form.cpf}
                onChange={handleChange("cpf")}
                placeholder="000.000.000-00"
              />
            </label>
            <label>
              Número
              <input
                value={form.numero}
                onChange={handleChange("numero")}
                placeholder="(11) 99999-9999"
                type="number"
              />
            </label>
            <label className="full-width">
              Usuário
              <input
                value={form.usuario}
                onChange={handleChange("usuario")}
                placeholder="alias"
              />
            </label>
          </div>

          <button
            className="primary-button"
            type="button"
            onClick={handleCreate}
            disabled={loading}
          >
            {loading ? "Enviando..." : "Criar usuário"}
          </button>
        </section>

        <section className="card-card">
          <div className="card-header">
            <h2>Buscar por CPF</h2>
            <span>Localize um registro rapidamente.</span>
          </div>

          <label className="search-label">
            CPF do usuário
            <input
              value={searchCpf}
              onChange={(event) => setSearchCpf(event.target.value)}
              placeholder="000.000.000-00"
            />
          </label>

          <button
            className="secondary-button"
            type="button"
            onClick={handleSearch}
            disabled={loading}
          >
            {loading ? "Buscando..." : "Buscar usuário"}
          </button>

          {result ? (
            <div className="result-card">
              <span>Nome: {result.nome}</span>
              <span>Idade: {result.idade}</span>
              <span>CPF: {result.cpf}</span>
              <span>Telefone: {result.numero}</span>
              <span>Usuário: {result.usuario}</span>
            </div>
          ) : null}
        </section>
      </div>

      {status ? (
        <div
          className={`toast ${status.type === "success" ? "toast-success" : "toast-error"}`}
        >
          {status.message}
        </div>
      ) : null}
    </div>
  );
}

export default App;
