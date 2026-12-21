import copy
import importlib.util
import pathlib
import plistlib
import unittest

root = pathlib.Path(__file__).resolve().parents[1]
spec = importlib.util.spec_from_file_location("ios_startup", root / "scripts/ios-startup.py")
startup = importlib.util.module_from_spec(spec)
spec.loader.exec_module(startup)


class StartupTests(unittest.TestCase):
    def setUp(self):
        self.info = plistlib.loads((root / "ios/App/App/Info.plist").read_bytes())

    def test_application_scene_loads_compiled_delegate_and_capacitor_storyboard(self):
        startup.check_scene_manifest(self.info)
        project = (root / "ios/App/App.xcodeproj/project.pbxproj").read_text()
        self.assertIn("SceneDelegate.swift in Sources", project)
        delegate = (root / "ios/App/App/SceneDelegate.swift").read_text()
        self.assertIn("class SceneDelegate: UIResponder, UIWindowSceneDelegate", delegate)
        storyboard = (root / "ios/App/App/Base.lproj/Main.storyboard").read_text()
        self.assertIn('customClass="CAPBridgeViewController"', storyboard)

    def test_rejects_build_one_legacy_lifecycle(self):
        del self.info["UIApplicationSceneManifest"]
        self.info["UIMainStoryboardFile"] = "Main"
        with self.assertRaisesRegex(ValueError, "legacy startup"):
            startup.check_scene_manifest(self.info)

    def test_rejects_missing_delegate_or_bridge_storyboard(self):
        for key, value in [("UISceneDelegateClassName", ""), ("UISceneStoryboardFile", "LaunchScreen")]:
            info = copy.deepcopy(self.info)
            info["UIApplicationSceneManifest"]["UISceneConfigurations"]["UIWindowSceneSessionRoleApplication"][0][key] = value
            with self.subTest(key=key), self.assertRaises(ValueError):
                startup.check_scene_manifest(info)


if __name__ == "__main__":
    unittest.main()
