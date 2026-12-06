export function WorkNotes({ notes }: { notes: string[] }) {
  return (
    <>
      {notes.map((note) => (
        <p key={note} className="pt-2 text-sm leading-[1.75] text-gray-600 first:pt-0">
          {note}
        </p>
      ))}
    </>
  );
}
