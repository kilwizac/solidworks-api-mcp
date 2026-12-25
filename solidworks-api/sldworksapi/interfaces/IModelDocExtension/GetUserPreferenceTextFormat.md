---
type: method
interface: IModelDocExtension
member: GetUserPreferenceTextFormat
returns: TextFormat
docset: sldworksapi
deprecated: false
since_version: 2009 SP0
categories: [core, ui]
---

# IModelDocExtension.GetUserPreferenceTextFormat

Gets document default user preference values. This method is intended for getting detailing text formats.

## Signature

```csharp
TextFormat GetUserPreferenceTextFormat(System.Int32 UserPref, System.Int32 UserPrefOption)
```

## Parameters

- `UserPref` (System.Int32): User preference as defined in swUserPreferenceTextFormat_e
- `UserPrefOption` (System.Int32): User-preference option for customizing annotation and dimension drafting standards and as defined in swUserPreferenceOption_e; if not needed, then specify swDetailingNoOptionSpecified

## Return Value

Text format associated with UserPref

## Remarks

This method is equivalent to interactively getting document properties in the SOLIDWORKS Design software. See System Options and Document Properties for details.

## Availability

SOLIDWORKS 2009 FCS, Revision Number 17.0

## Examples

- [Get and Set User Preferences (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_and_Set_User_Preferences_Example_VB.htm)
- [Get and Set User Preferences (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_and_Set_User_Preferences_Example_VBNET.htm)
- [Get and Set User Preferences (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_and_Set_User_Preferences_Example_CSharp.htm)

## See Also

- `IModelDocExtension.GetUserPreferenceDouble`
- `IModelDocExtension.GetUserPreferenceDoubleValueRange`
- `IModelDocExtension.GetUserPreferenceInteger`
- `IModelDocExtension.GetUserPreferenceString`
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
