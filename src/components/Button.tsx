type buttonProps = {
  eventOnClick: () => void;
};

const Button = ({ eventOnClick }: buttonProps) => {
  return (
    <button className="button-add" onClick={eventOnClick}>
      Add Todo
    </button>
  );
};

export default Button;
