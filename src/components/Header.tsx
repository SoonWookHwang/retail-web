import { useEffect, useState } from "react";

export default function Header() {
  const [theme, setTheme] = useState<"light" | "dark">("light");

  useEffect(() => {
    const stored = localStorage.getItem("theme");
    const systemPrefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;

    const initialTheme =
      stored === "light" || stored === "dark" ? stored : systemPrefersDark ? "dark" : "light";

    setTheme(initialTheme);
    document.documentElement.classList.toggle("dark", initialTheme === "dark");
  }, []);
  const toggleTheme = () => {
    const newTheme = theme === "light" ? "dark" : "light";
    setTheme(newTheme);

    document.documentElement.classList.toggle("dark", newTheme === "dark");
    localStorage.setItem("theme", newTheme);
  };
  console.log(theme)
  return (
    <>
      <header className="w-full bg-background text-foreground">
        <div className="mx-auto flex items-center justify-between px-4 py-4">
          <a href='/'>
            <h1 className="text-xl font-semibold">Retail Web</h1>
          </a>

          <div className="flex items-center gap-6">
            <nav className="flex gap-6 text-sm font-medium">
              <a href="/">Home</a>
              <a href="/product">Products</a>
              <a href="/cart">Cart</a>
              <a href="/mypage">My Page</a>
            </nav>

            <button
              onClick={toggleTheme}
              className="rounded-md px-4 py-2 h-10 w-14 border border-border flex items-center justify-center"
            >
              {theme === "light" ? "dark" : "light"}
            </button>
          </div>
        </div>
      </header>
    </>
  )
}
