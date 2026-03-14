import type { FC } from "react"
import styles from "../../modules_css/index.module.css"

export const Footer: FC = () => {
    const currentYear = new Date().getFullYear();
    return (
        <footer className={`${styles['flex-justify-center']} bg-black text-white h-[8vh]`}>
            <div>
                <span>© {currentYear} Project Manager</span>
            </div>
            <div className="flex gap-4 ml-4">
                <a href="#" className="hover:text-gray-300 transition-colors">О нас</a>
                <a href="#" className="hover:text-gray-300 transition-colors">Контакты</a>
                <a href="#" className="hover:text-gray-300 transition-colors">Политика</a>
            </div>
        </footer>
    );
}