import Profile from "./components/Profile";

// Серверный компонент: просто отдаёт страницу.
// Вся интерактивность (переключение языка) — в клиентском компоненте Profile.
export default function Home() {
  return <Profile />;
}
