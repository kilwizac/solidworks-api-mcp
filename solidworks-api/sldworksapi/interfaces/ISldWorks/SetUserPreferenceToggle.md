---
type: method
interface: ISldWorks
member: SetUserPreferenceToggle
returns: void
docset: sldworksapi
deprecated: false
since_version: unknown
categories: [core, documents, ui]
---

# ISldWorks.SetUserPreferenceToggle

Sets system default user preference values.

## Signature

```csharp
void SetUserPreferenceToggle(System.Int32 UserPreferenceValue, System.Boolean OnFlag)
```

## Parameters

- `UserPreferenceValue` (System.Int32): User preference as defined in swUserPreferenceToggle_e
- `OnFlag` (System.Boolean): True to toggle UserPreferenceValue on, false to toggle UserPreferenceValue off

## Remarks

This method is intended for user preferences that can be toggled.

This method is equivalent to interactively setting system options in the SOLIDWORKS Design software.

To use this method, choose one of the available items from the swUserPreferenceToggle_e enumeration. Pass true to turn the item on, and false to turn the item off.

For example, the following command forces the SOLIDWORKS Design application to use the Search Folders when loading files:

```
swapp.SetUserPreferenceToggle swUseFolderSearchRules, True
```

See System Options and Document Properties for details.

## Examples

- [Display Shadows in Shaded Mode (C++)](https://help.solidworks.com/2026/english/api/sldworksapi/Display_Shadows_in_Shaded_Mode_Example_CPlusPlus_COM.htm)
- [Change Labels of SOLIDWORKS Triad (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Change_Labels_of_SOLIDWORKS_Triad_Example_VB.htm)
- [Rename Assembly Components (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Rename_Assembly_Components_Example_VB.htm)
- [Save Drawing Sheets As DXF (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Save_Drawing_Sheets_as_DXF_Example_VB.htm)
- [Suppress Rebuild Error Dialogs (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Suppress_Rebuild_Error_Dialogs_Example_VB.htm)
- [Get and Set User Preferences (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_and_Set_User_Preferences_Example_VB.htm)
- [Get and Set User Preferences (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_and_Set_User_Preferences_Example_VBNET.htm)
- [Get and Set User Preferences (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_and_Set_User_Preferences_Example_CSharp.htm)

## See Also

- `ISldWorks.GetUserPreferenceDoubleValue`
- `ISldWorks.GetUserPreferenceIntegerValue`
- `ISldWorks.GetUserPreferenceStringListValue`
- `ISldWorks.GetUserPreferenceStringValue`
- `ISldWorks.GetUserPreferenceToggle`
- `ISldWorks.SetUserPreferenceDoubleValue`
- `ISldWorks.SetUserPreferenceIntegerValue`
- `ISldWorks.SetUserPreferenceStringListValue`
- `ISldWorks.SetUserPreferenceStringValue`
- `IModelDocExtension.SetUserPreferenceDouble`
- `IModelDocExtension.SetUserPreferenceInteger`
- `IModelDocExtension.SetUserPreferenceString`
- `IModelDocExtension.SetUserPreferenceTextFormat`
- `IModelDocExtension.SetUserPreferenceToggle`
- `IModelDocExtension.GetUserPreferenceDouble`
- `IModelDocExtension.GetUserPreferenceDoubleValueRange`
- `IModelDocExtension.GetUserPreferenceInteger`
- `IModelDocExtension.GetUserPreferenceString`
- `IModelDocExtension.GetUserPreferenceTextFormat`
- `IModelDocExtension.GetUserPreferenceToggle`
