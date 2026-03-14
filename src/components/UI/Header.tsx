import { type FC } from "react";
import styles from '../../modules_css/index.module.css'
import { mainConfig } from "../../utils/main.config";
import { useLocation, useNavigate } from "react-router-dom";

export const Header: FC = () => {
    const navigate = useNavigate();
    const { pathname } = useLocation();

    return <header className={`${styles['flex-justify-center']} bg-black text-white h-[8vh]`}>
        <div>
            <h3>Project manager</h3>
        </div>
        <div className={`${styles['flex-justify-center']} w-[25%]`}>
            {mainConfig.navLinks.navigation.map((link) => {
                return <div
                    key={link.name}
                    className={`
                        ${styles['nav-link']}
                        ${pathname === link.link ? 'bg-linear-to-r from-cyan-500 to-blue-500' : ''}`}
                    style={pathname === link.link ? { background: 'linear-gradient(to right, #00f260, #0575e6)' } : {}}
                    onClick={() => navigate(link.link)}>
                    {link.name}
                </div>
            })}
        </div>
        <div className="flex flex-row gap-5">
            {mainConfig.navLinks.auth.map((link) => {
                return <div
                    key={link.name}
                    className={`
                        ${styles['auth-link']} 
                        ${pathname === link.link ? 'bg-linear-to-r from-red-400 to-pink-500' : ''}
                    `}
                    onClick={() => navigate(link.link)}>
                    {link.name}
                </div>
            })}
        </div>
    </header>;
};
