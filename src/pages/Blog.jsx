const posts = [
  {
    title: "How to pick a GPU cloud for gaming",
    date: "Feb 08, 2026",
  },
  {
    title: "Latency myths: edge vs. core streaming",
    date: "Jan 28, 2026",
  },
  {
    title: "Inside the AWS GPU fabric",
    date: "Jan 14, 2026",
  },
];

function Blog() {
  return (
    <div className="px-6 py-20">
      <div className="mx-auto max-w-5xl">
        <p className="text-xs uppercase tracking-ultra text-white/40">blog</p>
        <h1 className="mt-4 font-display text-5xl uppercase tracking-[0.2em] md:text-6xl">
          Signal feed
        </h1>
        <p className="mt-4 text-sm text-white/70 md:text-lg">
          Field notes from the GPU cloud: build guides, streaming tips, and patch notes.
        </p>

        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {posts.map((post) => (
            <div
              key={post.title}
              className="rounded-3xl border border-white/10 bg-white/5 p-6"
            >
              <p className="text-xs uppercase tracking-ultra text-white/40">{post.date}</p>
              <h3 className="mt-4 text-lg text-white">{post.title}</h3>
              <p className="mt-3 text-sm text-white/60">
                Read more about the stack, the data centers, and the next rollout.
              </p>
              <button className="mt-6 rounded-full border border-white/20 px-4 py-2 text-xs uppercase tracking-[0.35em] text-white/70 hover:text-white">
                Read
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Blog;
