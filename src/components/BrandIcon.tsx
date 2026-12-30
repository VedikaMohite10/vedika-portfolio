import {
  SiAndroid,
  SiCplusplus,
  SiCss,
  SiDart,
  SiDocker,
  SiFastapi,
  SiFirebase,
  SiFlutter,
  SiGit,
  SiGithub,
  SiHibernate,
  SiHtml5,
  SiIntellijidea,
  SiJavascript,
  SiJsonwebtokens,
  SiMongodb,
  SiMysql,
  SiNodedotjs,
  SiOllama,
  SiPostgresql,
  SiPostman,
  SiPython,
  SiQdrant,
  SiReact,
  SiScikitlearn,
  SiSpringboot,
  SiXml,
} from "react-icons/si";
import { FaJava } from "react-icons/fa6";
import { VscVscode } from "react-icons/vsc";
import { TbApi, TbBrain, TbDatabaseCog, TbNetwork, TbSparkles, TbSql, TbStack2, TbTrendingUp } from "react-icons/tb";
import type { IconType } from "react-icons";

interface TechBrandMeta {
  Icon: IconType;
  color: string;
}

const brandMap: Record<string, TechBrandMeta> = {
  java: { Icon: FaJava, color: "#ED8B00" },
  python: { Icon: SiPython, color: "#3776AB" },
  cpp: { Icon: SiCplusplus, color: "#659AD2" },
  dart: { Icon: SiDart, color: "#00B4AB" },
  javascript: { Icon: SiJavascript, color: "#F7DF1E" },
  sql: { Icon: TbSql, color: "#818CF8" },
  "spring-boot": { Icon: SiSpringboot, color: "#6DB33F" },
  node: { Icon: SiNodedotjs, color: "#5FA04E" },
  fastapi: { Icon: SiFastapi, color: "#009688" },
  rest: { Icon: TbApi, color: "#818CF8" },
  jwt: { Icon: SiJsonwebtokens, color: "#D63AFF" },
  hibernate: { Icon: SiHibernate, color: "#BCAE79" },
  react: { Icon: SiReact, color: "#61DAFB" },
  html: { Icon: SiHtml5, color: "#E34F26" },
  css: { Icon: SiCss, color: "#663399" },
  flutter: { Icon: SiFlutter, color: "#54C5F8" },
  android: { Icon: SiAndroid, color: "#3DDC84" },
  xml: { Icon: SiXml, color: "#F97316" },
  postgresql: { Icon: SiPostgresql, color: "#4169E1" },
  mysql: { Icon: SiMysql, color: "#4479A1" },
  firebase: { Icon: SiFirebase, color: "#DD2C00" },
  qdrant: { Icon: SiQdrant, color: "#DC244C" },
  mongodb: { Icon: SiMongodb, color: "#47A248" },
  scikit: { Icon: SiScikitlearn, color: "#F7931E" },
  xgboost: { Icon: TbTrendingUp, color: "#818CF8" },
  ollama: { Icon: SiOllama, color: "currentColor" },
  rag: { Icon: TbBrain, color: "#A78BFA" },
  llm: { Icon: TbSparkles, color: "#818CF8" },
  git: { Icon: SiGit, color: "#F05032" },
  github: { Icon: SiGithub, color: "currentColor" },
  docker: { Icon: SiDocker, color: "#2496ED" },
  postman: { Icon: SiPostman, color: "#FF6C37" },
  vscode: { Icon: VscVscode, color: "#007ACC" },
  intellij: { Icon: SiIntellijidea, color: "#FE315D" },
  provider: { Icon: TbStack2, color: "#54C5F8" },
  http: { Icon: TbNetwork, color: "#818CF8" },
  "shared-preferences": { Icon: TbDatabaseCog, color: "#A78BFA" },
};

const nameLookup: Record<string, string> = {
  java: "java",
  "java 17": "java",
  python: "python",
  "c++": "cpp",
  dart: "dart",
  javascript: "javascript",
  sql: "sql",
  "spring boot": "spring-boot",
  "node.js": "node",
  fastapi: "fastapi",
  "rest apis": "rest",
  jwt: "jwt",
  "hibernate / jpa": "hibernate",
  "react.js": "react",
  html: "html",
  css: "css",
  flutter: "flutter",
  android: "android",
  "java xml": "xml",
  postgresql: "postgresql",
  mysql: "mysql",
  firebase: "firebase",
  "firebase auth": "firebase",
  firestore: "firebase",
  "realtime database": "firebase",
  qdrant: "qdrant",
  mongodb: "mongodb",
  "scikit-learn": "scikit",
  xgboost: "xgboost",
  ollama: "ollama",
  rag: "rag",
  llm: "llm",
  git: "git",
  github: "github",
  docker: "docker",
  postman: "postman",
  "vs code": "vscode",
  "intellij idea": "intellij",
  provider: "provider",
  http: "http",
  "shared preferences": "shared-preferences",
};

export function resolveTechId(idOrName: string): string {
  const key = idOrName.toLowerCase().trim();
  return brandMap[key] ? key : nameLookup[key] ?? "";
}

export function BrandIcon({
  id,
  className = "h-5 w-5",
  colored = true,
}: {
  id: string;
  className?: string;
  colored?: boolean;
}) {
  const resolved = resolveTechId(id);
  const entry = brandMap[resolved];
  if (!entry) return null;
  const { Icon, color } = entry;
  return (
    <Icon
      className={className}
      style={colored && color !== "currentColor" ? { color } : undefined}
      aria-hidden="true"
    />
  );
}
