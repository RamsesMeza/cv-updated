import {
  siAngular,
  siAndroid,
  siGithub,
  siGit,
  siJavascript,
  siNestjs,
  siNextdotjs,
  siNodedotjs,
  siNpm,
  siReact,
  siRedux,
  siSpringboot,
  siTypescript,
  siVite,
} from "simple-icons";
import awsSvg from "../../assets/hero-icons/aws.svg?raw";
import gitSvg from "../../assets/hero-icons/git.svg?raw";
import vscodeSvg from "../../assets/hero-icons/vscode.svg?raw";
import javaSvg from "../../assets/hero-icons/java.svg?raw";
import nestSvg from "../../assets/hero-icons/nestjs.svg?raw";
import pythonSvg from "../../assets/hero-icons/python.svg?raw";
import reduxSvg from "../../assets/hero-icons/redux.svg?raw";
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
const githubSvg = buildBrandSvg(siGithub, "#F8FAFC");
const gitBrandSvg = buildBrandSvg(siGit);
const javascriptSvg = buildBrandSvg(siJavascript);
const nestBrandSvg = buildBrandSvg(siNestjs);
const nextSvg = buildBrandSvg(siNextdotjs, "#FFFFFF");
const nodeSvg = buildBrandSvg(siNodedotjs);
const npmSvg = buildBrandSvg(siNpm);
const reactSvg = buildBrandSvg(siReact);
const reduxBrandSvg = buildBrandSvg(siRedux);
const springBootSvg = buildBrandSvg(siSpringboot);
const typescriptSvg = buildBrandSvg(siTypescript);
const viteSvg = buildBrandSvg(siVite);

export const TECH_ICON_SVGS: Record<TechName, string> = {
  angular: angularSvg,
  android: androidSvg,
  aws: awsSvg,
  github: githubSvg,
  git: gitBrandSvg || gitSvg,
  java: javaSvg,
  js: javascriptSvg,
  nest: nestBrandSvg || nestSvg,
  next: nextSvg,
  node: nodeSvg,
  npm: npmSvg,
  python: pythonSvg,
  react: reactSvg,
  redux: reduxBrandSvg || reduxSvg,
  springboot: springBootSvg,
  ts: typescriptSvg,
  vite: viteSvg,
  vscode: vscodeSvg,
  zustand: zustandSvg,
};
