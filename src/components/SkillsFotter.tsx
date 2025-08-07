import Image from "next/image";
import React from "react";

interface MyComponentProps {
  items: Array<{ alt?: string; img?: any; name?: string; icon?: string }>;
}

const SkillsFooter: React.FC<MyComponentProps> = ({ items }) => {
  return (
    <>
      {items &&
        items.map((item, index) => {
          return (
            <div 
              key={index} 
              className="flex flex-col items-center justify-center gap-2 p-4 rounded-lg hover:bg-accent transition-colors"
            >
              {/* Check if the item.icon is a URL or an icon component */}
              {item.icon ? (
                <Image
                  src={item.icon} // Use Image for URL-based icons
                  alt={item.name || "Icon"}
                  width={48} // Size based on your needs
                  height={48}
                  className="object-contain"
                />
              ) : (
                <div className="w-12 h-12">
                  {/* Render the icon as a React component if it's not a URL */}
                  {item.icon}
                </div>
              )}

              <span className="text-sm text-center font-medium text-muted-foreground">
                {item.name}
              </span>
            </div>
          );
        })}
    </>
  );
};

export default SkillsFooter;
