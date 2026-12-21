"""Validate Lisan's App Store profile and select its installed signing identity."""

import datetime
import hashlib
import json
import os
import pathlib
import plistlib
import re
import subprocess
import sys

BUNDLE_ID = "com.alqari.lisan"
PROFILE_LOCATIONS = (
    "Library/Developer/Xcode/UserData/Provisioning Profiles",
    "Library/MobileDevice/Provisioning Profiles",
)


def export_options(profile, team_id, identities):
    if profile.get("TeamIdentifier") != [team_id]:
        raise ValueError("The Lisan profile must match IOS_TEAM_ID")
    entitlements = profile["Entitlements"]
    prefixes = profile.get("ApplicationIdentifierPrefix", [])
    if len(prefixes) != 1 or entitlements.get("application-identifier") != f"{prefixes[0]}.{BUNDLE_ID}":
        raise ValueError(f"An explicit profile for {BUNDLE_ID} is required")
    if entitlements.get("com.apple.developer.team-identifier") != team_id:
        raise ValueError("The profile entitlement belongs to a different team")
    if entitlements.get("get-task-allow") is not False or profile.get("ProvisionedDevices") or profile.get("ProvisionsAllDevices"):
        raise ValueError("An App Store distribution profile is required")
    if "iOS" not in profile.get("Platform", []):
        raise ValueError("An iOS provisioning profile is required")
    expiration = profile["ExpirationDate"].replace(tzinfo=datetime.timezone.utc)
    if expiration <= datetime.datetime.now(datetime.timezone.utc):
        raise ValueError("The provisioning profile has expired")
    if not re.fullmatch(r"[A-Fa-f0-9]{8}(?:-[A-Fa-f0-9]{4}){3}-[A-Fa-f0-9]{12}", profile["UUID"]):
        raise ValueError("Invalid provisioning profile UUID")
    if not profile["Name"] or re.search(r"[\x00-\x1f\x7f]", profile["Name"]):
        raise ValueError("Invalid provisioning profile name")
    certificates = {hashlib.sha1(cert).hexdigest().upper() for cert in profile.get("DeveloperCertificates", [])}
    matching = certificates.intersection(identity.upper() for identity in identities)
    if len(matching) != 1:
        raise ValueError("The profile must match exactly one valid Apple Distribution identity in the imported keychain")
    return {
        "method": "app-store-connect",
        "destination": "export",
        "teamID": team_id,
        "signingStyle": "manual",
        "signingCertificate": matching.pop(),
        "manageAppVersionAndBuildNumber": False,
        "provisioningProfiles": {BUNDLE_ID: profile["Name"]},
    }


def install_profiles(profile, original, record_path):
    created = []
    for location in PROFILE_LOCATIONS:
        directory = pathlib.Path.home() / location
        directory.mkdir(parents=True, exist_ok=True)
        destination = directory / f"{profile['UUID']}.mobileprovision"
        if destination.exists():
            if destination.read_bytes() != original:
                raise ValueError("Refusing to overwrite an existing different provisioning profile")
            continue
        with destination.open("xb") as file:
            file.write(original)
        destination.chmod(0o600)
        created.append(str(destination))
        record_path.write_text(json.dumps({"uuid": profile["UUID"], "paths": created}), encoding="utf-8")


def cleanup_profiles(record_path):
    if not record_path.exists():
        return
    record = json.loads(record_path.read_text(encoding="utf-8"))
    if not re.fullmatch(r"[A-Fa-f0-9]{8}(?:-[A-Fa-f0-9]{4}){3}-[A-Fa-f0-9]{12}", record["uuid"]):
        raise ValueError("Refusing cleanup with an invalid profile UUID")
    allowed = {pathlib.Path.home() / location / f"{record['uuid']}.mobileprovision" for location in PROFILE_LOCATIONS}
    for filename in record["paths"]:
        path = pathlib.Path(filename)
        if path not in allowed:
            raise ValueError("Refusing cleanup outside the installed Lisan profile locations")
        path.unlink(missing_ok=True)


if __name__ == "__main__":
    record = pathlib.Path(".native-signing/installed-profiles.json")
    if sys.argv[1:] == ["--cleanup"]:
        cleanup_profiles(record)
    else:
        profile_path, options_path, keychain = sys.argv[1:]
        profile_path = pathlib.Path(profile_path)
        profile = plistlib.loads(profile_path.read_bytes())
        result = subprocess.run(
            ["security", "find-identity", "-v", "-p", "codesigning", keychain],
            check=True, capture_output=True, text=True,
        )
        identities = re.findall(r'\)\s+([A-Fa-f0-9]{40})\s+"Apple Distribution:', result.stdout)
        options = export_options(profile, os.environ["LISAN_IOS_TEAM_ID"], identities)
        pathlib.Path(options_path).write_bytes(plistlib.dumps(options))
        install_profiles(profile, profile_path.with_suffix(".mobileprovision").read_bytes(), record)
        with open(os.environ["GITHUB_ENV"], "a", encoding="utf-8") as environment:
            environment.write(
                f"LISAN_PROFILE_NAME={profile['Name']}\n"
                f"LISAN_SIGNING_IDENTITY={options['signingCertificate']}\n"
            )
        print("Validated Lisan App Store profile, team and matching distribution identity.")
