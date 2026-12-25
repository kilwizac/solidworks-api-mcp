---
type: method
interface: ISldWorks
member: SetUserPreferenceDoubleValue
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: unknown
categories: [core, documents, ui]
---

# ISldWorks.SetUserPreferenceDoubleValue

Sets system default user preference values.

## Signature

```csharp
System.Boolean SetUserPreferenceDoubleValue(System.Int32 UserPreferenceValue, System.Double Value)
```

## Parameters

- `UserPreferenceValue` (System.Int32): User preference as defined in swUserPreferenceDoubleValue_e
- `Value` (System.Double): Value of UserPreferenceValue

## Return Value

True if UserPreferenceValue is set, false if not

## Remarks

This method is intended for user preferences of type double.

This method is equivalent to interactively setting system options in the SOLIDWORKS Design software.

To use this method, choose one of the items from the swUserPreferenceDoubleValue_e enumeration. Then, call this method and pass in the desired user preference from the swUserPreferenceDoubleValue_e enumeration and the desired value for that user preference.

For a description of the user-preference types and which object supports that type, see swUserPreferenceDoubleValue_e.

See System Options and Document Properties for details.

## Examples

- [Save Document As TIFF (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Save_As_Tiff_Example_VB.htm)
- [Get and Set User Preferences (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_and_Set_User_Preferences_Example_VB.htm)
- [Get and Set User Preferences (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_and_Set_User_Preferences_Example_VBNET.htm)
- [Get and Set User Preferences (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_and_Set_User_Preferences_Example_CSharp.htm)

## See Also

- `ISldWorks.GetUserPreferenceDoubleValue`
- `ISldWorks.GetUserPreferenceIntegerValue`
- `ISldWorks.GetUserPreferenceStringListValue`
- `ISldWorks.GetUserPreferenceStringValue`
- `ISldWorks.GetUserPreferenceToggle`
- `ISldWorks.SetUserPreferenceIntegerValue`
- `ISldWorks.SetUserPreferenceStringListValue`
- `ISldWorks.SetUserPreferenceStringValue`
- `ISldWorks.SetUserPreferenceToggle`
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
