export default function Step({num,text}) {
  return (
    <div>
      <p className="text-sky-400 font-semibold mb-2">
        {num}
      </p>

      <p>{text}</p>
    </div>
  );
}