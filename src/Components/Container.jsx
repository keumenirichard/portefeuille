const Container = ({ children, className }) => {
  return (
    <div className={`p-4 items-center w-full ${className}`}>{children}</div>
  );
};

export default Container;
