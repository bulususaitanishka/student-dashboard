import React, { memo, useState } from "react";
import { FiCheck, FiChevronDown, FiSliders } from "react-icons/fi";
import { useTheme } from "../../contexts/ThemeContext.jsx";

function ThemeSwitcher() {
  const { activeTheme, themes, changeTheme } = useTheme();
  const [isOpen, setIsOpen] = useState(false);

  function handleThemeSelect(themeId) {
    changeTheme(themeId);
    setIsOpen(false);
  }

  return (
    <div className="themeSwitcher">
      <button
        className="themeSwitcherButton"
        type="button"
        aria-expanded={isOpen}
        aria-label="Open theme switcher"
        onClick={() => setIsOpen((currentValue) => !currentValue)}
      >
        <FiSliders />
        <span>{activeTheme.name}</span>
        <FiChevronDown className={isOpen ? "rotateIcon" : ""} />
      </button>

      {isOpen ? (
        <div className="themeMenu" role="menu" aria-label="Theme options">
          <div className="themeMenuHeader">
            <strong>Theme System</strong>
            <span>Switch instantly</span>
          </div>

          <div className="themeOptionList">
            {themes.map((theme) => {
              const isSelected = theme.id === activeTheme.id;

              return (
                <button
                  className={`themeOption ${isSelected ? "selectedThemeOption" : ""}`}
                  type="button"
                  role="menuitem"
                  key={theme.id}
                  onClick={() => handleThemeSelect(theme.id)}
                >
                  <span className="themePreview" aria-hidden="true">
                    {theme.preview.map((color) => (
                      <span key={color} style={{ background: color }} />
                    ))}
                  </span>

                  <span className="themeText">
                    <strong>{theme.name}</strong>
                    <small>{theme.description}</small>
                  </span>

                  {isSelected ? <FiCheck className="themeCheckIcon" /> : null}
                </button>
              );
            })}
          </div>
        </div>
      ) : null}
    </div>
  );
}

export default memo(ThemeSwitcher);