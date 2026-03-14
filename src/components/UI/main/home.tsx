import type { FC } from "react"
import { mainConfig } from "../../../utils/main.config"
import styles from "../../../modules_css/index.module.css"

export const Home: FC = () => {
    return <main className=" bg-linear-to-br from-slate-50 via-white to-blue-50 flex items-center justify-center p-6 h-[84vh]">
        <div className="max-w-4xl mx-auto text-center">
            <div className="flex justify-center mb-6">
                <div className="w-16 h-16 bg-blue-600 rounded-xl flex items-center justify-center shadow-lg shadow-blue-200">
                    <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                    </svg>
                </div>
            </div>

            <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-4">
                Project<span className="text-blue-600">Manager</span>
            </h1>

            <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
                Управляй проектами и задачами эффективно.
                Создавай, отслеживай, завершай — всё в одном месте.
            </p>

            <div className="flex justify-center gap-8 mb-10">
                {mainConfig.home_title.map((title) => {
                    return <div key={title.text} className="flex flex-row gap-2">
                        <div className="flex flex-col items-center">
                            <span className="text-3xl font-bold text-gray-900">{title.value}</span>
                            <span className="text-gray-600">{title.text}</span>

                        </div>
                        <div className="w-px h-15 ml-4 bg-gray-600"></div>
                    </div>

                })}
            </div>

            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
                <button className="px-8 py-4 bg-blue-600 text-white font-semibold rounded-xl shadow-lg hover:bg-blue-700 hover:shadow-xl transform hover:-translate-y-0.5 transition-all duration-200 w-full sm:w-auto">
                    + Новый проект
                </button>
                <button className="px-8 py-4 bg-white text-gray-700 font-semibold rounded-xl border-2 border-gray-200 hover:border-blue-600 hover:text-blue-600 hover:shadow-lg transform hover:-translate-y-0.5 transition-all duration-200 w-full sm:w-auto">
                    Мои задачи
                </button>
            </div>

            <div className="mt-10 flex flex-wrap justify-center gap-3">
                {mainConfig.home_stats.map((stat) => {
                    return <div key={stat.text} className={styles['home-stats-section']}>
                        {stat.text}: {stat.value}
                    </div>
                })}
            </div>
        </div>
    </main>
}