---
type: method
interface: ISldWorks
member: DownloadFromMySolidWorksSettings
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2021 SP0
categories: [core, documents, ui]
---

# ISldWorks.DownloadFromMySolidWorksSettings

Downloads the specified SOLIDWORKS Design connected to the 3DEXPERIENCE platform settings to SOLIDWORKS Design.

## Signature

```csharp
System.Int32 DownloadFromMySolidWorksSettings(System.Boolean SystemOptions, System.Boolean FileLocations, System.Boolean Customizations)
```

## Parameters

- `SystemOptions` (System.Boolean): True to download, false to not
- `FileLocations` (System.Boolean): True to download, false to not
- `Customizations` (System.Boolean): True to download, false to not

## Return Value

Return code as defined by swConnectedSyncSettingsErrors_e

## Remarks

In order to use this method, you must be logged into SOLIDWORKS Design connected to the 3DEXPERIENCE platform.

To turn on auto synchronization of settings, call:
- ISldWorks::SetUserPreferenceToggle(swUserPreferenceToggle_e.swAutomaticSyncSettings, True)

and then call one, two, or all three of:
- ISldWorks::SetUserPreferenceToggle(swUserPreferenceToggle_e.swAutoSyncSettingsToInclude_SystemOptions, True)
- ISldWorks::SetUserPreferenceToggle(swUserPreferenceToggle_e.swAutoSyncSettingsToInclude_FileLocations, True)
- ISldWorks::SetUserPreferenceToggle(swUserPreferenceToggle_e.swAutoSyncSettingsToInclude_Customizations, True)

To get the timestamp of the last synchronization, call ISldWorks::GetUserPreferenceStringValue(swUserPreferenceStringValue_e.swLastSynchronizationTimeStamp).

## Availability

SOLIDWORKS 2021 FCS, Revision Number 29

## See Also

- `ISldWorks.UploadToMySolidWorksSettings`
