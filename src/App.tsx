import { useAppDispatch, useAppSelector } from './hooks';
import { addUser, deleteUser, resetUsers } from './store';

function App() {
  const users = useAppSelector((state) => state.user.users);
  const dispatch = useAppDispatch();

  const handleAdd = () => {
    const newUser = {
      id: Math.random().toString(),
      name: "João Silva",
      age: 25
    };
    dispatch(addUser(newUser));
  };

  return (
    <div>
      <h1>Lista de Usuários</h1>
      <button onClick={handleAdd}>Adicionar Usuário</button>
      <button onClick={() => dispatch(resetUsers())}>Limpar Tudo</button>

      <ul>
        {users.map(user => (
          <li key={user.id}>
            {user.name} ({user.age} anos) 
            <button onClick={() => dispatch(deleteUser(user.id))}>Deletar</button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;