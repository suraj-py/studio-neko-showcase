const WHATSAPP_NUMBER = "917208189180"; // replace with your actual number, country code + number, no + or spaces
const DEFAULT_MESSAGE = "Hi Suraj, I'm interested in getting a website built for my business.";

export function WhatsAppButton() {
  const href = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(DEFAULT_MESSAGE)}`;

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with us on WhatsApp"
      className="fixed bottom-6 right-6 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg transition hover:scale-105 hover:shadow-xl"
    >
      <svg viewBox="0 0 32 32" className="h-8 w-8" fill="white" aria-hidden="true">
        <path d="M16.004 3C9.377 3 4 8.373 4 15c0 2.386.696 4.61 1.897 6.483L4 29l7.72-1.865A11.94 11.94 0 0 0 16.004 27C22.63 27 28 21.627 28 15S22.63 3 16.004 3zm0 21.75c-1.99 0-3.845-.58-5.406-1.578l-.388-.24-4.583 1.107 1.225-4.464-.253-.402A9.706 9.706 0 0 1 5.25 15c0-5.937 4.817-10.75 10.754-10.75S26.75 9.063 26.75 15 21.94 24.75 16.004 24.75zm5.917-8.05c-.325-.163-1.923-.95-2.222-1.058-.298-.108-.516-.163-.733.163-.217.325-.84 1.058-1.03 1.276-.19.217-.38.244-.705.081-.325-.163-1.373-.506-2.615-1.611-.967-.862-1.62-1.928-1.81-2.253-.19-.325-.02-.5.143-.663.147-.146.325-.38.488-.57.163-.19.217-.325.325-.542.108-.217.054-.407-.027-.57-.081-.163-.733-1.766-1.005-2.42-.264-.635-.532-.55-.733-.56-.19-.008-.407-.01-.624-.01a1.196 1.196 0 0 0-.868.407c-.298.325-1.14 1.113-1.14 2.716s1.167 3.15 1.33 3.368c.163.217 2.297 3.508 5.566 4.92.778.336 1.385.537 1.858.687.78.248 1.49.213 2.052.129.626-.094 1.923-.786 2.194-1.545.271-.76.271-1.41.19-1.546-.08-.135-.297-.217-.622-.38z" />
      </svg>
    </a>
  );
}
