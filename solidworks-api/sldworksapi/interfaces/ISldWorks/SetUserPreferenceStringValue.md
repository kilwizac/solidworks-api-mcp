---
type: method
interface: ISldWorks
member: SetUserPreferenceStringValue
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2000 SP0
categories: [core, documents, ui]
---

# ISldWorks.SetUserPreferenceStringValue

Sets system default user preference values.

## Signature

```csharp
System.Boolean SetUserPreferenceStringValue(System.Int32 UserPreference, System.String Value)
```

## Parameters

- `UserPreference` (System.Int32): User preference as defined in swUserPreferenceStringValue_e
- `Value` (System.String): Value of UserPreference

## Return Value

True if UserPreference is set, false if not

## Remarks

This method is intended for user preferences of type string.

This method is equivalent to interactively setting system options in the SOLIDWORKS Design software.

See System Options and Document Properties for details.

## Availability

SOLIDWORKS 2000 FCS, Revision Number 8.0

## Examples

- [Change Labels of SOLIDWORKS Triad (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Change_Labels_of_SOLIDWORKS_Triad_Example_VB.htm)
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
- `ISldWorks.SetUserPreferenceToggle`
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
