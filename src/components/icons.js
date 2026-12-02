import {
  FaJava,
  FaTheaterMasks,
  FaRobot,
  FaCode,
  FaServer,
  FaBrain,
  FaDatabase,
  FaVial,
  FaVials,
  FaTools,
  FaCogs,
  FaCodeBranch,
  FaExchangeAlt,
} from 'react-icons/fa';
import {
  SiJavascript,
  SiSelenium,
  SiSpringboot,
  SiLangchain,
  SiModelcontextprotocol,
  SiMysql,
  SiPostman,
  SiApachemaven,
  SiDocker,
  SiJenkins,
  SiGit,
  SiGithub,
} from 'react-icons/si';
import { TbApi, TbSql } from 'react-icons/tb';

/** Maps the icon keys used in src/data/portfolio.js to icon components. */
export const iconMap = {
  java: FaJava,
  javascript: SiJavascript,
  selenium: SiSelenium,
  playwright: FaTheaterMasks,
  springboot: SiSpringboot,
  api: TbApi,
  langchain: SiLangchain,
  agent: FaRobot,
  mcp: SiModelcontextprotocol,
  sql: TbSql,
  mysql: SiMysql,
  testng: FaVials,
  apitesting: TbApi,
  postman: SiPostman,
  maven: SiApachemaven,
  docker: SiDocker,
  jenkins: SiJenkins,
  git: SiGit,
  github: SiGithub,
  code: FaCode,
  robot: FaRobot,
  server: FaServer,
  brain: FaBrain,
  database: FaDatabase,
  vial: FaVial,
  tools: FaTools,
  cogs: FaCogs,
  branch: FaCodeBranch,
  convert: FaExchangeAlt,
};

export function getIcon(key) {
  return iconMap[key] || FaCode;
}
