export default function ErrorMessage({ message }) {
  return (
    <div className="text-red-500 text-center mt-4">
      {message}
    </div>
  );
}