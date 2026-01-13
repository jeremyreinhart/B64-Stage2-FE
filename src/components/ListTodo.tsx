type todoProps = {
  name: string;
  todoStyle: string;
};
const ListTodo = ({ name, todoStyle }: todoProps) => {
  return (
    <div className={todoStyle}>
      <h1>{name}</h1>
    </div>
  );
};

export default ListTodo;
