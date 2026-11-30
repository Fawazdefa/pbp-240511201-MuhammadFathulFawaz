
export default function TodoStats({ todos }) {
  const belum = todos.filter((todo) => !todo.selesai).length;
  const selesai = todos.filter((todo) => todo.selesai).length;

  return (
    <div className="stats">
      <span>{belum} tugas belum selesai</span>
      <span>{selesai} tugas selesai</span>
    </div>
  );
}
