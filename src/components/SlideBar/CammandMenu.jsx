import { Command } from "cmdk";
import { useEffect, useState } from "react";
import { FiEye, FiLink, FiLogOut, FiPhone, FiPlus } from "react-icons/fi";

const CommandMenu = ({ open, setOpen }) => {
  const [value, setValue] = useState("");

  // Toggle the menu when ⌘K is pressed
  useEffect(() => {
    const down = (e) => {
      if (e.key === "k" && (e.metaKey || e.ctrlKey)) {
        e.preventDefault();
        setOpen((open) => !open);
      }
    };

    document.addEventListener("keydown", down);
    return () => document.removeEventListener("keydown", down);
  }, []);

  return (
    <Command.Dialog
      open={open}
      onOpenChange={setOpen}
      label="Global Command Menu"
      className=" fixed inset-0 flex items-start justify-center overflow-auto bg-black/50 z-50 "
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="bg-white rounded-lg border-stone-300 border overflow-hidden  mt-12 shadow-xl w-full max-w-lg   m-auto p-2 "
      >
        <Command.Input
          value={value}
          onValueChange={setValue}
          placeholder="what do u need?"
          className="border-b focus:outline-none border-stone-300 w-full placeholder:text-stone-400 text-lg p-3 mb-2 relative"
        />
        <Command.List>
          <Command.Empty>
            No results found for "
            <span className="text-violet-500 ">{value}</span>"
          </Command.Empty>

          <Command.Group
            heading="Team"
            className="text-stone-400 text-sm   mb-3"
          >
            <Command.Item className="text-stone-950 font-semibold hover:bg-stone-200 cursor-pointer flex items-center gap-2 transition-colors text-sm p-2">
              <FiPlus />
              Invite Member
            </Command.Item>
            <Command.Item className="text-stone-950 font-semibold hover:bg-stone-200 cursor-pointer flex items-center gap-2 transition-colors text-sm p-2">
              <FiEye />
              See Org Chart
            </Command.Item>
          </Command.Group>
          <Command.Group
            heading="Integration"
            className="text-stone-400 text-sm   mb-3"
          >
            <Command.Item className="text-stone-950 font-semibold hover:bg-stone-200 cursor-pointer flex items-center gap-2 transition-colors text-sm p-2">
              <FiLink />
              Link Service
            </Command.Item>
            <Command.Item className="text-stone-950 font-semibold hover:bg-stone-200 cursor-pointer flex items-center gap-2 transition-colors text-sm p-2">
              <FiPhone />
              Contact Support
            </Command.Item>
          </Command.Group>

          <Command.Item className=" font-semibold hover:bg-stone-800 cursor-pointer flex items-center gap-2 transition-colors bg-black text-white text-sm p-2 rounded">
            <FiLogOut />
            LogOut
          </Command.Item>
        </Command.List>
      </div>
    </Command.Dialog>
  );
};
export default CommandMenu;
