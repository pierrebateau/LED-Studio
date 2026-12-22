"""Keeps studio/effects-shipped.json: for every effect that comes with LED Studio, a fingerprint of each version
of it that has ever come with it.

When LED Studio is updated, the server puts the new version of such an effect in place of the old one, but only
where the copy there is still exactly a version that came with LED Studio: an effect its owner changed is never
touched. (engine.py, update_shipped_effects.)

    python tools/effects_shipped.py            check: does the list know the effects as they are now? (the default)
    python tools/effects_shipped.py --write    add the effects as they are now to the list
    python tools/effects_shipped.py --history  also add every earlier version found in this repository's history

The list only ever grows. Run --write whenever an effect in studio/my-effects is changed or added (the tests say
so when it is needed), so that the version shipped before is still known when the next one comes.
"""
import hashlib
import json
import os
import subprocess
import sys

HERE = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
EFFECTS = os.path.join(HERE, "studio", "my-effects")
LIST = os.path.join(HERE, "studio", "effects-shipped.json")
ABOUT = ("Fingerprints of every version of the effects that came with LED Studio (tools/effects_shipped.py). An effect "
         "that is still exactly one of these is brought up to date when LED Studio is; one changed by its owner is not.")


def fingerprint(data):
    """The same for a file whatever line endings it was unpacked with (the start of a sha256, in hex)."""
    return hashlib.sha256(data.replace(b"\r\n", b"\n")).hexdigest()[:32]


def tracked():
    """The effects that come with LED Studio: those in the repository (or, without git, every one in the folder)."""
    try:
        out = subprocess.run(["git", "-C", HERE, "-c", "core.quotepath=off", "ls-files", "-z", "--", "studio/my-effects"],
                             capture_output=True, check=True).stdout.decode("utf-8")
        names = [os.path.basename(p) for p in out.split("\0") if p.endswith(".js")]
        if names:
            return sorted(n[:-3] for n in names)
    except (OSError, subprocess.CalledProcessError):
        pass
    return sorted(n[:-3] for n in os.listdir(EFFECTS) if n.endswith(".js"))


def now():
    found = {}
    for name in tracked():
        with open(os.path.join(EFFECTS, name + ".js"), "rb") as f:
            found[name] = fingerprint(f.read())
    return found


def history():
    """Every version of every effect in this repository's history, as {name: {fingerprint, ...}}."""
    log = subprocess.run(["git", "-C", HERE, "-c", "core.quotepath=off", "log", "--all", "--format=", "--raw", "--no-abbrev",
                          "--", "studio/my-effects"], capture_output=True, check=True).stdout.decode("utf-8")
    blobs = {}
    for line in log.splitlines():
        if not line.startswith(":") or "\t" not in line:
            continue
        info, path = line.split("\t", 1)
        new = info.split()[3]
        if path.endswith(".js") and set(new) != {"0"}:
            blobs.setdefault(new, set()).add(os.path.basename(path)[:-3])
    found = {}
    for blob, names in blobs.items():
        data = subprocess.run(["git", "-C", HERE, "cat-file", "blob", blob], capture_output=True, check=True).stdout
        for name in names:
            found.setdefault(name, set()).add(fingerprint(data))
    return found


def read():
    try:
        with open(LIST, encoding="utf-8") as f:
            return {k: set(v) for k, v in json.load(f)["effects"].items()}
    except (OSError, ValueError, KeyError):
        return {}


def write(known):
    effects = {name: sorted(known[name]) for name in sorted(known, key=str.lower)}
    lines = ",\n  ".join("%s: %s" % (json.dumps(k, ensure_ascii=False), json.dumps(v)) for k, v in effects.items())
    with open(LIST, "w", encoding="utf-8", newline="\n") as f:
        f.write('{\n "about": %s,\n "effects": {\n  %s\n }\n}\n' % (json.dumps(ABOUT), lines))


def missing(known=None):
    """The effects whose version as it is now the list does not know."""
    known = read() if known is None else known
    return [name for name, mark in now().items() if mark not in known.get(name, ())]


def main(args):
    known = read()
    if "--write" in args or "--history" in args:
        for name, mark in now().items():
            known.setdefault(name, set()).add(mark)
        if "--history" in args:
            for name, marks in history().items():
                known.setdefault(name, set()).update(marks)
        write(known)
        print("%d effects, %d versions known." % (len(known), sum(len(v) for v in known.values())))
        return 0
    gaps = missing(known)
    print("%d effects, %d not known as they are now%s" % (len(now()), len(gaps), (": " + ", ".join(gaps[:10])) if gaps else "."))
    return 1 if gaps else 0


if __name__ == "__main__":
    sys.exit(main(sys.argv[1:]))
