import copy
import datetime
import hashlib
import importlib.util
import os
import pathlib
import plistlib
import re
import shutil
import subprocess
import tempfile
import textwrap
import unittest
from unittest.mock import patch

spec = importlib.util.spec_from_file_location("ios_signing", pathlib.Path(__file__).with_name("ios-signing.py"))
signing = importlib.util.module_from_spec(spec)
spec.loader.exec_module(signing)


class SigningTests(unittest.TestCase):
    def setUp(self):
        self.certificate = b"synthetic distribution certificate"
        self.identity = hashlib.sha1(self.certificate).hexdigest().upper()
        self.profile = {
            "TeamIdentifier": ["LISAN12345"],
            "ApplicationIdentifierPrefix": ["LISAN12345"],
            "Entitlements": {
                "application-identifier": "LISAN12345.com.alqari.lisan",
                "com.apple.developer.team-identifier": "LISAN12345",
                "get-task-allow": False,
            },
            "Platform": ["iOS"],
            "ExpirationDate": datetime.datetime.now(datetime.timezone.utc) + datetime.timedelta(days=30),
            "UUID": "12345678-1234-1234-1234-123456789abc",
            "Name": "Lisan & Al-Qari App Store",
            "DeveloperCertificates": [self.certificate],
        }

    def options(self, profile=None, identities=None):
        return signing.export_options(
            self.profile if profile is None else profile,
            "LISAN12345",
            [self.identity] if identities is None else identities,
        )

    def test_selects_only_matching_distribution_identity_and_escapes_export(self):
        options = self.options(identities=["0" * 40, self.identity])
        self.assertEqual(options["signingCertificate"], self.identity)
        self.assertEqual(options["provisioningProfiles"], {"com.alqari.lisan": self.profile["Name"]})
        self.assertEqual(plistlib.loads(plistlib.dumps(options)), options)
        self.assertFalse(options["manageAppVersionAndBuildNumber"])

    def test_rejects_other_apps_wildcards_and_teams(self):
        for appid in ["LISAN12345.com.alqari.bidayah", "LISAN12345.com.alqari.quran", "LISAN12345.*"]:
            profile = copy.deepcopy(self.profile)
            profile["Entitlements"]["application-identifier"] = appid
            with self.subTest(appid=appid), self.assertRaises(ValueError):
                self.options(profile)
        for patch_data in [
            {"TeamIdentifier": ["OTHER12345"]},
            {"ApplicationIdentifierPrefix": []},
            {"Entitlements": {**self.profile["Entitlements"], "com.apple.developer.team-identifier": "OTHER12345"}},
        ]:
            with self.subTest(patch=patch_data), self.assertRaises(ValueError):
                self.options({**self.profile, **patch_data})

    def test_rejects_expired_development_device_and_non_ios_profiles(self):
        for patch_data in [
            {"ExpirationDate": datetime.datetime.now(datetime.timezone.utc) - datetime.timedelta(days=1)},
            {"Entitlements": {**self.profile["Entitlements"], "get-task-allow": True}},
            {"ProvisionedDevices": ["synthetic-device"]},
            {"ProvisionsAllDevices": True},
            {"Platform": ["OSX"]},
        ]:
            with self.subTest(patch=patch_data), self.assertRaises(ValueError):
                self.options({**self.profile, **patch_data})

    def test_rejects_missing_or_wrong_private_key_identity(self):
        for identities in [[], ["0" * 40]]:
            with self.subTest(identities=identities), self.assertRaises(ValueError):
                self.options(identities=identities)

    def test_rejects_environment_and_path_injection(self):
        for patch_data in [{"Name": "Lisan\nINJECTED=true"}, {"UUID": "../../outside"}]:
            with self.subTest(patch=patch_data), self.assertRaises(ValueError):
                self.options({**self.profile, **patch_data})

    def test_installs_and_removes_only_new_profiles(self):
        with tempfile.TemporaryDirectory() as directory:
            home = pathlib.Path(directory)
            record = home / "installed.json"
            with patch.object(pathlib.Path, "home", return_value=home):
                existing = home / signing.PROFILE_LOCATIONS[0] / f"{self.profile['UUID']}.mobileprovision"
                existing.parent.mkdir(parents=True)
                existing.write_bytes(b"synthetic signed profile")
                signing.install_profiles(self.profile, b"synthetic signed profile", record)
                signing.cleanup_profiles(record)
                self.assertEqual(existing.read_bytes(), b"synthetic signed profile")
                self.assertFalse((home / signing.PROFILE_LOCATIONS[1] / existing.name).exists())
                with self.assertRaises(ValueError):
                    signing.install_profiles(self.profile, b"different contents", record)

    def test_workflow_bash_blocks_parse(self):
        workflow = pathlib.Path(__file__).resolve().parents[1] / ".github/workflows/release-lisan-ios.yml"
        scripts = re.findall(r"(?m)^        run: \|\n((?:          [^\n]*\n|\n)+)", workflow.read_text(encoding="utf-8"))
        self.assertTrue(scripts)
        git_bash = pathlib.Path(os.environ.get("ProgramFiles", "")) / "Git" / "bin" / "bash.exe"
        bash = str(git_bash) if os.name == "nt" and git_bash.exists() else shutil.which("bash")
        self.assertIsNotNone(bash)
        for index, script in enumerate(scripts):
            with self.subTest(block=index + 1):
                result = subprocess.run([bash, "-n"], input=textwrap.dedent(script), text=True, capture_output=True)
                self.assertEqual(result.returncode, 0, result.stderr)


if __name__ == "__main__":
    unittest.main()
