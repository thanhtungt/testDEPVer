const TextWithLinks = ({ text }: { text: string }) => {
  const urlRegex = /(https?:\/\/[^\s]+)/g;

  return (
    <p>
      {text?.split(urlRegex).map((part, index) =>
        urlRegex.test(part) ? (
          <a
            key={part + index}
            href={part}
            target='_blank'
            rel='noopener noreferrer'
            className='text-blue-600 underline'
          >
            {part}
          </a>
        ) : (
          part
        ),
      )}
    </p>
  );
};

export default TextWithLinks;
