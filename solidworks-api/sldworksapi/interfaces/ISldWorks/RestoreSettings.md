---
type: method
interface: ISldWorks
member: RestoreSettings
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2018 SP0
categories: [core, documents, ui]
---

# ISldWorks.RestoreSettings

Restores the specified SOLIDWORKS settings from the specified *.sldreg file.

## Signature

```csharp
System.Int32 RestoreSettings(System.String FileName, System.Boolean SystemOptions, System.Boolean ToolbarLayout, System.Boolean KeyboardShortcuts, System.Boolean MouseGestures, System.Boolean MenuCustomization, System.Boolean SavedViews, System.Boolean CreateBackup)
```

## Parameters

- `FileName` (System.String): Full path and filename of the settings to restore (*.sldreg) (see Remarks)
- `SystemOptions` (System.Boolean): True to restore system options, false to not
- `ToolbarLayout` (System.Boolean): True to restore the toolbar layout, false to not
- `KeyboardShortcuts` (System.Boolean): True to restore keyboard shortcuts, false to not (see Remarks)
- `MouseGestures` (System.Boolean): True to restore mouse gestures, false to not
- `MenuCustomization` (System.Boolean): True to restore menu customizations, false to not
- `SavedViews` (System.Boolean): True to restore saved views, false to not (see Remarks)
- `CreateBackup` (System.Boolean): True to create a backup of the current settings, false to not (see Remarks)

## Return Value

Error code as defined in swSaveRestoreSettingsResults_e

## Remarks

This method is valid only if ISldWorks::SaveSettings was called previously.

KeyboardShortcuts and SavedViews are valid only if these settings were previously saved using ISldWorks::SaveSettings.

If CreateBackup is true, this method backs up the current settings to backup_userid_yyyymmdd_hhmmss.sldreg in the same location as specified in FileName.

For C++ only, specify all System.bool parameters using VARIANT_TRUE (-1) and VARIANT_FALSE (0).

## Availability

SOLIDWORKS 2018 FCS, Revision Number 26.0

## Examples

- [Example on the help page of ISldWorks.RestoreSettings](https://help.solidworks.com/2026/english/api/sldworksapi/SolidWorks.Interop.sldworks~SolidWorks.Interop.sldworks.ISldWorks~RestoreSettings.html)

## See Also

- `ISldWorks.LoadAdminSettingsFile`
