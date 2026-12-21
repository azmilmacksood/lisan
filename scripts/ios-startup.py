import json
import pathlib
import plistlib
import subprocess
import sys
import time


def check_scene_manifest(info):
    manifest = info.get("UIApplicationSceneManifest", {})
    scenes = manifest.get("UISceneConfigurations", {}).get("UIWindowSceneSessionRoleApplication", [])
    if len(scenes) != 1:
        raise ValueError("Lisan must configure one application window scene; legacy startup crashes on iOS 27.")
    scene = scenes[0]
    if not scene.get("UISceneDelegateClassName", "").endswith(".SceneDelegate"):
        raise ValueError("The application scene must use Lisan's SceneDelegate.")
    if scene.get("UISceneStoryboardFile") != "Main":
        raise ValueError("The application scene must load the Capacitor Main storyboard.")
    if manifest.get("UIApplicationSupportsMultipleScenes") is not False:
        raise ValueError("Lisan uses a single application window.")


def simctl(*arguments, check=True):
    return subprocess.run(
        ["xcrun", "simctl", *arguments], check=check, capture_output=True, text=True, timeout=180,
    )


def smoke(app, destination):
    info = plistlib.loads((app / "Info.plist").read_bytes())
    check_scene_manifest(info)
    if info.get("CFBundleIdentifier") != "com.alqari.lisan":
        raise ValueError("Refusing to launch another app.")
    destination.mkdir(parents=True, exist_ok=True)
    devices = json.loads(simctl("list", "devices", "available", "--json").stdout)["devices"]
    candidates = [
        (runtime, device) for runtime, entries in devices.items()
        if ".iOS-" in runtime and int(runtime.split(".iOS-")[1].split("-")[0]) >= 27
        for device in entries if device["name"].startswith("iPhone") and device.get("deviceTypeIdentifier")
    ]
    if not candidates:
        raise RuntimeError("An installed iOS 27+ iPhone simulator is required for the startup regression check.")
    runtime, device = candidates[0]
    identifier = simctl("create", "Lisan startup regression", device["deviceTypeIdentifier"], runtime).stdout.strip()
    try:
        simctl("boot", identifier)
        simctl("bootstatus", identifier, "-b")
        simctl("install", identifier, str(app.resolve()))
        launch = simctl("launch", identifier, "com.alqari.lisan")
        pid = launch.stdout.strip().rsplit(":", 1)[-1].strip()
        if not pid.isdecimal():
            raise RuntimeError(f"No native app PID returned: {launch.stdout}")
        for _ in range(6):
            time.sleep(5)
            jobs = simctl("spawn", identifier, "launchctl", "list").stdout
            if not any(
                line.split()[0] == pid and "com.alqari.lisan" in line
                for line in jobs.splitlines() if line.split()
            ):
                raise RuntimeError("Lisan exited during the 30-second native startup check.")
        simctl("io", identifier, "screenshot", str((destination / "iphone-startup.png").resolve()))
        (destination / "startup.json").write_text(json.dumps({
            "bundle": info["CFBundleIdentifier"],
            "version": info["CFBundleShortVersionString"],
            "runtime": runtime,
            "device": device["name"],
            "configuration": "Release",
            "aliveSeconds": 30,
        }, indent=2))
        print("Lisan Release app remained running for 30 seconds on", runtime)
    finally:
        try:
            log = simctl(
                "spawn", identifier, "log", "show", "--last", "2m", "--style", "compact",
                "--predicate", 'process == "App"', check=False,
            )
            (destination / "startup.log").write_text(log.stdout + log.stderr)
        finally:
            simctl("shutdown", identifier, check=False)
            simctl("delete", identifier)


if __name__ == "__main__":
    smoke(pathlib.Path(sys.argv[1]), pathlib.Path(sys.argv[2]))
