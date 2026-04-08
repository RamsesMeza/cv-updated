import {
  siAngular,
  siAndroid,
  siAntdesign,
  siCss,
  siDocker,
  siDotnet,
  siExpress,
  siGithub,
  siGit,
  siHtml5,
  siJavascript,
  siJsonwebtokens,
  siNestjs,
  siNextdotjs,
  siNodedotjs,
  siNpm,
  siMysql,
  siPhp,
  siPostgresql,
  siReact,
  siRedux,
  siStrapi,
  siSpringboot,
  siTypescript,
  siVite,
  siWoocommerce,
  siWordpress,
} from "simple-icons";
import awsSvg from "../../assets/hero-icons/aws.svg?raw";
import vscodeSvg from "../../assets/hero-icons/vscode.svg?raw";
import javaSvg from "../../assets/hero-icons/java.svg?raw";
import pythonSvg from "../../assets/hero-icons/python.svg?raw";
import zustandSvg from "../../assets/hero-icons/zustand.svg?raw";
import type { TechName } from "./types";

interface SimpleIconShape {
  title: string;
  path: string;
  hex: string;
}

const buildBrandSvg = (icon: SimpleIconShape, overrideHex?: string): string => {
  const fill = overrideHex ?? `#${icon.hex}`;
  return `<svg role="img" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" fill="${fill}"><title>${icon.title}</title><path d="${icon.path}"/></svg>`;
};

const angularSvg = buildBrandSvg(siAngular, "#DD0031");
const androidSvg = buildBrandSvg(siAndroid);
const antDesignSvg = buildBrandSvg(siAntdesign);
const cssSvg = buildBrandSvg(siCss);
const dockerSvg = buildBrandSvg(siDocker);
const dotnetSvg = buildBrandSvg(siDotnet, "#512BD4");
const expressSvg = buildBrandSvg(siExpress, "#F8FAFC");
const githubSvg = buildBrandSvg(siGithub, "#F8FAFC");
const gitBrandSvg = buildBrandSvg(siGit);
const htmlSvg = buildBrandSvg(siHtml5);
const javascriptSvg = buildBrandSvg(siJavascript);
const jwtSvg = buildBrandSvg(siJsonwebtokens);
const mysqlSvg = buildBrandSvg(siMysql);
const nestBrandSvg = buildBrandSvg(siNestjs);
const nextSvg = buildBrandSvg(siNextdotjs, "#FFFFFF");
const nodeSvg = buildBrandSvg(siNodedotjs);
const npmSvg = buildBrandSvg(siNpm);
const phpSvg = buildBrandSvg(siPhp);
const postgresqlSvg = buildBrandSvg(siPostgresql);
const reactSvg = buildBrandSvg(siReact);
const reduxBrandSvg = buildBrandSvg(siRedux);
const strapiSvg = buildBrandSvg(siStrapi);
const springBootSvg = buildBrandSvg(siSpringboot);
const typescriptSvg = buildBrandSvg(siTypescript);
const viteSvg = buildBrandSvg(siVite);
const woocommerceSvg = buildBrandSvg(siWoocommerce);
const wordpressSvg = buildBrandSvg(siWordpress);

export const TECH_ICON_SVGS: Record<TechName, string> = {
  angular: angularSvg,
  android: androidSvg,
  antdesign: antDesignSvg,
  aws: awsSvg,
  css: cssSvg,
  docker: dockerSvg,
  dotnet: dotnetSvg,
  express: expressSvg,
  github: githubSvg,
  git: gitBrandSvg,
  html: htmlSvg,
  java: javaSvg,
  js: javascriptSvg,
  jwt: jwtSvg,
  mysql: mysqlSvg,
  nest: nestBrandSvg,
  next: nextSvg,
  node: nodeSvg,
  npm: npmSvg,
  php: phpSvg,
  postgresql: postgresqlSvg,
  python: pythonSvg,
  react: reactSvg,
  redux: reduxBrandSvg,
  strapi: strapiSvg,
  springboot: springBootSvg,
  ts: typescriptSvg,
  vite: viteSvg,
  vscode: vscodeSvg,
  woocommerce: woocommerceSvg,
  wordpress: wordpressSvg,
  zustand: zustandSvg,
};
