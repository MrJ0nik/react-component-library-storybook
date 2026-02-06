import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, ChevronDown, ChevronRight } from "lucide-react";
import styles from "./Sidebar.module.css";

interface MenuItem {
  id: string;
  label: string;
  children?: MenuItem[];
}

interface SidebarProps {
  isOpen: boolean;
  onClose: () => void;
  items: MenuItem[];
}

const MenuElement = ({
  item,
  level = 0,
}: {
  item: MenuItem;
  level?: number;
}) => {
  const [isExpanded, setIsExpanded] = useState(false);
  const hasChildren = item.children && item.children.length > 0;

  return (
    <div className={styles.menuItemWrapper}>
      <div
        className={styles.menuItem}
        style={{ paddingLeft: `${(level + 1) * 16}px` }}
        onClick={() => hasChildren && setIsExpanded(!isExpanded)}
      >
        <span>{item.label}</span>
        {hasChildren && (
          <span className={styles.chevron}>
            {isExpanded ? (
              <ChevronDown size={16} />
            ) : (
              <ChevronRight size={16} />
            )}
          </span>
        )}
      </div>

      <AnimatePresence>
        {isExpanded && hasChildren && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className={styles.subMenu}
          >
            {item.children!.map((child) => (
              <MenuElement key={child.id} item={child} level={level + 1} />
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export const Sidebar: React.FC<SidebarProps> = ({ isOpen, onClose, items }) => {
  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            className={styles.overlay}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
          />
          <motion.div
            className={styles.sidebar}
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", damping: 25, stiffness: 200 }}
          >
            <div className={styles.header}>
              <h3>Menu</h3>
              <button onClick={onClose} className={styles.closeBtn}>
                <X />
              </button>
            </div>
            <nav className={styles.nav}>
              {items.map((item) => (
                <MenuElement key={item.id} item={item} />
              ))}
            </nav>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};
