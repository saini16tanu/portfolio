import Cube from "./Cube";

const SNIPPETS: { file: string; code: string }[] = [
  {
    file: "bfs.cpp",
    code: `void bfs(int s) {
  queue<int> q; q.push(s);
  vis[s] = true;
  while (!q.empty()) {
    int u = q.front(); q.pop();
    for (int v : adj[u])
      if (!vis[v]) {
        vis[v] = true;
        q.push(v);
      }
  }
}`,
  },
  {
    file: "Card.tsx",
    code: `export function Card({ p }) {
  const [open, setOpen] =
    useState(false);
  return (
    <article
      onClick={() => setOpen(!open)}>
      <h3>{p.title}</h3>
      {open && <Bullets p={p} />}
    </article>
  );
}`,
  },
  {
    file: "rag.py",
    code: `docs = PyPDFLoader(path).load()
chunks = splitter.split_documents(docs)
db = Chroma.from_documents(
    chunks, embeddings)
chain = (
  {"context": db.as_retriever(),
   "question": RunnablePassthrough()}
  | prompt | llm | StrOutputParser()
)`,
  },
  {
    file: "portal.gd",
    code: `extends Area3D
@export var target_dim := 4

func _on_body_entered(body):
    if body.is_in_group("player"):
        World.shift_to(target_dim)
        $Sfx.play()`,
  },
];

function Face({ file, code }: { file: string; code: string }) {
  return (
    <div className="flex h-full w-full flex-col overflow-hidden rounded-[10px] bg-[#141117]/95">
      <div className="flex items-center gap-1.5 border-b border-line px-2.5 py-1.5">
        <span className="h-1.5 w-1.5 rounded-full bg-wine" />
        <span className="h-1.5 w-1.5 rounded-full bg-peach/70" />
        <span className="h-1.5 w-1.5 rounded-full bg-accent/70" />
        <span className="ml-1 font-mono text-[9px] text-muted">{file}</span>
      </div>
      <pre className="flex-1 overflow-hidden px-2.5 py-2 font-mono text-[8.5px] leading-[1.45] text-fg/85">{code}</pre>
    </div>
  );
}

/** Slowly rotating cube; each side shows a short code snippet. */
export default function CodeCube({ size = 210 }: { size?: number }) {
  const cap = (
    <div className="grid h-full w-full place-items-center rounded-[10px] bg-[#141117]/95 font-mono text-xs text-accent">{"{ }"}</div>
  );
  return (
    <div className="p3d grid place-items-center" style={{ height: size * 1.55 }}>
      <div className="floaty">
        <Cube
          size={size}
          duration={26}
          tilt={-14}
          radius={10}
          faceClass="!bg-none !border-accent/35"
          faces={[...SNIPPETS.map((s) => <Face key={s.file} {...s} />), cap, cap]}
        />
      </div>
    </div>
  );
}
