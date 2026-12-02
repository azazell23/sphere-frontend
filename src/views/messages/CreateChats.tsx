import ProfilePicture from "@/components/ui/ProfilePicture";
import Search from "@/components/ui/Search";
import Link from "next/link";
import {
  IoArrowBack,
  IoPeopleOutline,
  IoPersonAddOutline,
} from "react-icons/io5";

const shortcuts = [
  { label: "New group", icon: IoPeopleOutline, href: "/chats/new-group" },
  { label: "Add friend", icon: IoPersonAddOutline, href: "/explore" },
];

export default function CreateChats() {
  const contacts = [
    { id: 1, name: "John Doe", status: "Never giving up" },
    { id: 2, name: "Jane Smith", status: "Living my best life" },
  ].sort((a, b) => a.name.localeCompare(b.name));

  const groupedContacts = contacts.reduce(
    (groups, contact) => {
      const letter = contact.name[0].toUpperCase();
      (groups[letter] ??= []).push(contact);
      return groups;
    },
    {} as Record<string, typeof contacts>,
  );

  return (
    <div
      className={[
        "flex min-h-dvh flex-col bg-white", // HP: full layar
        "md:mx-auto md:my-6 md:min-h-0 md:max-w-xl md:rounded-2xl md:border md:border-secondary-dark", // tablet: card di tengah
        "lg:m-0 lg:h-full lg:max-w-none lg:rounded-none lg:border-0 lg:border-r", // desktop: panel kiri
      ].join(" ")}
    >
      {/* Header + search */}
      <div className="sticky top-0 z-10 bg-white md:static">
        <header className="flex items-center gap-1 px-2 py-2 md:px-3 md:py-3">
          <Link href="/chats" className="rounded-full p-2.5 hover:bg-secondary">
            <IoArrowBack size={22} />
          </Link>
          <div className="flex flex-col">
            <h1 className="text-lg font-semibold leading-tight">New chat</h1>
            <span className="text-xs text-gray-500">
              {contacts.length} contacts
            </span>
          </div>
        </header>

        <div className="border-b border-secondary-dark px-4 pb-3">
          <Search placeholder="Search contacts" />
        </div>
      </div>

      {/* Bagian yang bisa di-scroll */}
      <div className="flex-1 md:max-h-[70vh] md:overflow-y-auto lg:max-h-none">
        <nav className="flex flex-col py-2">
          {shortcuts.map(({ label, icon: Icon, href }) => (
            <Link
              key={label}
              href={href}
              className="flex items-center gap-4 px-4 py-3 hover:bg-secondary/60"
            >
              <span className="grid h-11 w-11 place-items-center rounded-full bg-primary text-white">
                <Icon size={20} />
              </span>
              <span className="text-sm font-medium">{label}</span>
            </Link>
          ))}
        </nav>

        <main className="flex flex-col pb-4">
          {Object.entries(groupedContacts).map(([letter, group]) => (
            <section key={letter}>
              <h2 className="px-4 pb-1 pt-4 text-xs font-semibold text-primary">
                {letter}
              </h2>

              {group.map((contact) => (
                <Link
                  key={contact.id}
                  href={`/chats/${contact.id}`}
                  className="flex items-center gap-4 px-4 py-3 hover:bg-secondary/60"
                >
                  <ProfilePicture src="/images/pfp.jpg" />
                  <div className="flex min-w-0 flex-col">
                    <span className="truncate text-sm font-medium">
                      {contact.name}
                    </span>
                    <span className="truncate text-xs text-gray-500">
                      {contact.status}
                    </span>
                  </div>
                </Link>
              ))}
            </section>
          ))}
        </main>
      </div>
    </div>
  );
}
