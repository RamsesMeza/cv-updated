import {
  createContext,
  useContext,
  useEffect,
  useState,
  type AnchorHTMLAttributes,
  type MouseEvent,
  type PropsWithChildren,
} from "react";

interface RouterLocation {
  hash: string;
  href: string;
  pathname: string;
  search: string;
}

interface NavigateOptions {
  replace?: boolean;
  scroll?: boolean;
}

interface RouterContextValue {
  location: RouterLocation;
  navigate: (to: string, options?: NavigateOptions) => void;
}

const RouterContext = createContext<RouterContextValue | null>(null);

const EXTERNAL_URL_PATTERN = /^[a-z][a-z\d+\-.]*:/i;

const normalizePathname = (pathname: string): string => {
  const normalizedPath = pathname.replace(/\/+$/, "");

  return normalizedPath === "" ? "/" : normalizedPath;
};

const getCurrentLocation = (): RouterLocation => {
  const pathname = normalizePathname(window.location.pathname);

  return {
    hash: window.location.hash,
    href: `${pathname}${window.location.search}${window.location.hash}`,
    pathname,
    search: window.location.search,
  };
};

const resolveHref = (to: string, currentPathname: string): string => {
  if (EXTERNAL_URL_PATTERN.test(to)) {
    return to;
  }

  if (to.startsWith("#")) {
    return `${currentPathname}${to}`;
  }

  return to.startsWith("/") ? to : `/${to}`;
};

const scrollToHash = (hash: string): void => {
  if (!hash) {
    window.scrollTo({ top: 0, behavior: "auto" });
    return;
  }

  const targetId = decodeURIComponent(hash.slice(1));

  window.requestAnimationFrame(() => {
    const targetElement = document.getElementById(targetId);

    if (targetElement) {
      targetElement.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  });
};

export const RouterProvider = ({ children }: PropsWithChildren) => {
  const [location, setLocation] = useState<RouterLocation>(() => getCurrentLocation());

  useEffect(() => {
    const syncLocation = (): void => {
      setLocation(getCurrentLocation());
    };

    window.addEventListener("hashchange", syncLocation);
    window.addEventListener("popstate", syncLocation);

    return () => {
      window.removeEventListener("hashchange", syncLocation);
      window.removeEventListener("popstate", syncLocation);
    };
  }, []);

  const navigate = (to: string, options?: NavigateOptions): void => {
    if (EXTERNAL_URL_PATTERN.test(to)) {
      window.location.assign(to);
      return;
    }

    const href = resolveHref(to, location.pathname);
    const nextUrl = new URL(href, window.location.origin);
    const nextHref = `${normalizePathname(nextUrl.pathname)}${nextUrl.search}${nextUrl.hash}`;

    if (nextHref === location.href) {
      if (options?.scroll !== false) {
        scrollToHash(nextUrl.hash);
      }

      return;
    }

    const historyMethod = options?.replace ? "replaceState" : "pushState";

    window.history[historyMethod]({}, "", `${nextUrl.pathname}${nextUrl.search}${nextUrl.hash}`);

    const nextLocation = getCurrentLocation();
    setLocation(nextLocation);

    if (options?.scroll !== false) {
      scrollToHash(nextLocation.hash);
    }
  };

  return (
    <RouterContext.Provider value={{ location, navigate }}>
      {children}
    </RouterContext.Provider>
  );
};

export const useRouter = (): RouterContextValue => {
  const context = useContext(RouterContext);

  if (!context) {
    throw new Error("useRouter must be used within RouterProvider");
  }

  return context;
};

type LinkProps = Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "href"> & {
  replace?: boolean;
  to: string;
};

const isModifiedEvent = (event: MouseEvent<HTMLAnchorElement>): boolean =>
  event.metaKey || event.altKey || event.ctrlKey || event.shiftKey;

export const Link = ({
  onClick,
  replace,
  target,
  to,
  ...rest
}: LinkProps) => {
  const { location, navigate } = useRouter();
  const href = resolveHref(to, location.pathname);

  const handleClick = (event: MouseEvent<HTMLAnchorElement>): void => {
    onClick?.(event);

    if (
      event.defaultPrevented ||
      isModifiedEvent(event) ||
      event.button !== 0 ||
      (target && target !== "_self") ||
      EXTERNAL_URL_PATTERN.test(to)
    ) {
      return;
    }

    event.preventDefault();
    navigate(to, { replace });
  };

  return <a {...rest} href={href} onClick={handleClick} target={target} />;
};
