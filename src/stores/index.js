import { createPinia } from "pinia"
import persist from "pinia-plugin-persistedstate"

const pinia = createPinia()
pinia.use(persist)

export default pinia

//  导入模块 所有导出的出口写在此处
export * from "./modules/user"