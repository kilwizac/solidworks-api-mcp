---
type: method
interface: IModelDocExtension
member: GetUserPreferenceDouble
returns: System.Double
docset: sldworksapi
deprecated: false
since_version: 2009 SP0
categories: [core, ui]
---

# IModelDocExtension.GetUserPreferenceDouble

Gets document default user preference values. This method is intended for user preferences of type double.

## Signature

```csharp
System.Double GetUserPreferenceDouble(System.Int32 UserPref, System.Int32 UserPrefOption)
```

## Parameters

- `UserPref` (System.Int32): User preference as defined in swUserPreferenceDoubleValue_e
- `UserPrefOption` (System.Int32): User-preference option for customizing annotation and dimension drafting standards and as defined in swUserPreferenceOption_e; if not needed, then specify swDetailingNoOptionSpecified

## Return Value

Value of UserPref

## Remarks

This method is equivalent to interactively getting document properties in the SOLIDWORKS Design software. See System Options and Document Properties for details.

If you want to retrieve the current, minimum, and maximum values for a document user preference, use IModelDocExtension::GetUserPreferenceDoubleValueRange. Be sure to read that method's Remarks section because its implementation is limited.

## Availability

SOLIDWORKS 2009 FCS, Revision Number 17.0

## Examples

- [Get and Set User Preferences (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_and_Set_User_Preferences_Example_VB.htm)
- [Get and Set User Preferences (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_and_Set_User_Preferences_Example_VBNET.htm)
- [Get and Set User Preferences (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_and_Set_User_Preferences_Example_CSharp.htm)

## See Also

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
- `ISldWorks.GetUserPreferenceDoubleValue`
- `ISldWorks.GetUserPreferenceIntegerValue`
- `ISldWorks.GetUserPreferenceStringListValue`
- `ISldWorks.GetUserPreferenceStringValue`
- `ISldWorks.GetUserPreferenceToggle`
- `ISldWorks.SetUserPreferenceDoubleValue`
- `ISldWorks.SetUserPreferenceIntegerValue`
- `ISldWorks.SetUserPreferenceStringListValue`
- `ISldWorks.SetUserPreferenceStringValue`
- `ISldWorks.SetUserPreferenceToggle`
