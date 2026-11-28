import { useMemo } from "react";
import useCollection from "./useCollection";
import { CLASSES as DEFAULT_CLASSES } from "../utils/helpers";

export default function useClasses() {
  const settings = useCollection("classes");

  const classes = useMemo(() => {
    const byName = new Map(settings.data.map((item) => [item.name, item]));
    const activeDefaults = DEFAULT_CLASSES.filter(
      (name) => byName.get(name)?.active !== false
    );
    const custom = settings.data
      .filter(
        (item) =>
          item.active !== false &&
          item.name &&
          !DEFAULT_CLASSES.includes(item.name)
      )
      .map((item) => item.name);

    return [
      ...activeDefaults,
      ...custom.filter((name, index) => custom.indexOf(name) === index),
    ];
  }, [settings.data]);

  return { ...settings, classes };
}
