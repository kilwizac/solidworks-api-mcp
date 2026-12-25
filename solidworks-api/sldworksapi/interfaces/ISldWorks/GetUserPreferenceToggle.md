---
type: method
interface: ISldWorks
member: GetUserPreferenceToggle
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: unknown
categories: [core, documents, ui]
---

# ISldWorks.GetUserPreferenceToggle

Gets document default user preference values.

## Signature

```csharp
System.Boolean GetUserPreferenceToggle(System.Int32 UserPreferenceToggle)
```

## Parameters

- `UserPreferenceToggle` (System.Int32): User preference as defined in swUserPreferenceToggle_e

## Return Value

True if UserPreferenceToggle is toggled on; false if toggled off

## Remarks

This method is intended for user preferences that can be toggled and is equivalent to interactively getting system options in the SOLIDWORKS Design software.

For example:

```
boolean curState = swapp.GetUserPreferenceToggle( swUseFolderSearchRules)
```

See System Options and Document Properties for details.

## Examples

- [Rename Assembly Components (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Rename_Assembly_Components_Example_VB.htm)
- [Save Document as TIFF (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Save_As_Tiff_Example_VB.htm)
- [Save Drawing as DXF (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Save_Drawing_as_DXF_Example_VB.htm)
- [Save Drawing Sheets as DXF (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Save_Drawing_Sheets_as_DXF_Example_VB.htm)
- [Suppress Rebuild Error Dialogs (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Suppress_Rebuild_Error_Dialogs_Example_VB.htm)
- [Get and Set User Preferences (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_and_Set_User_Preferences_Example_VB.htm)
- [Get and Set User Preferences (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_and_Set_User_Preferences_Example_VBNET.htm)
- [Get and Set User Preferences (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_and_Set_User_Preferences_Example_CSharp.htm)

## See Also

- `ISldWorks.SetUserPreferenceToggle`
- `ISldWorks.SetUserPreferenceStringValue`
- `ISldWorks.SetUserPreferenceStringListValue`
- `ISldWorks.SetUserPreferenceIntegerValue`
- `ISldWorks.SetUserPreferenceDoubleValue`
- `ISldWorks.GetUserPreferenceDoubleValue`
- `ISldWorks.GetUserPreferenceIntegerValue`
- `ISldWorks.GetUserPreferenceStringListValue`
- `ISldWorks.GetUserPreferenceStringValue`
- `IModelDocExtension.GetUserPreferenceDouble`
- `IModelDocExtension.GetUserPreferenceDoubleValueRange`
- `IModelDocExtension.GetUserPreferenceInteger`
- `IModelDocExtension.GetUserPreferenceString`
- `IModelDocExtension.GetUserPreferenceTextFormat`
- `IModelDocExtension.GetUserPreferenceToggle`
- `IModelDocExtension.SetUserPreferenceDouble`
- `IModelDocExtension.SetUserPreferenceInteger`
- `IModelDocExtension.SetUserPreferenceString`
- `IModelDocExtension.SetUserPreferenceTextFormat`
- `IModelDocExtension.SetUserPreferenceToggle`
