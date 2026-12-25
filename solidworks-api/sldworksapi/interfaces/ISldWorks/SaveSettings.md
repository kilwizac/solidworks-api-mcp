---
type: method
interface: ISldWorks
member: SaveSettings
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2018 SP0
categories: [core, documents, file-io, ui]
---

# ISldWorks.SaveSettings

Saves the specified SOLIDWORKS settings to the specified *.sldreg file.

## Signature

```csharp
System.Int32 SaveSettings(System.String FileName, System.Boolean SystemOptions, System.Int32 ToolbarLayout, System.Boolean KeyboardShortcuts, System.Boolean MouseGestures, System.Boolean MenuCustomization, System.Boolean SavedViews)
```

## Parameters

- `FileName` (System.String): Full path and filename to which to save the settings (*.sldreg)
- `SystemOptions` (System.Boolean): True to save system options, false to not
- `ToolbarLayout` (System.Int32): Toolbar layout as defined in swToolbarLayoutOption_e
- `KeyboardShortcuts` (System.Boolean): True to save keyboard shortcuts, false to not
- `MouseGestures` (System.Boolean): True to save mouse gestures, false to not
- `MenuCustomization` (System.Boolean): True to save menu customizations, false to not
- `SavedViews` (System.Boolean): True to save views, false to not

## Return Value

Error code as defined in swSaveRestoreSettingsResults_e

## Remarks

For C++ only, specify all System.bool parameters using VARIANT_TRUE (-1) and VARIANT_FALSE (0).

## Availability

SOLIDWORKS 2018 FCS, Revision Number 26.0

## Examples

- [Example on the help page of ISldWorks.SaveSettings](https://help.solidworks.com/2026/english/api/sldworksapi/SolidWorks.Interop.sldworks~SolidWorks.Interop.sldworks.ISldWorks~SaveSettings.html)

## See Also

- `ISldWorks.RestoreSettings`
- `ISldWorks.LoadAdminSettingsFile`
