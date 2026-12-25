---
type: method
interface: ISldWorks
member: SetUserPreferenceStringListValue
returns: void
docset: sldworksapi
deprecated: false
since_version: unknown
categories: [core, documents, ui]
---

# ISldWorks.SetUserPreferenceStringListValue

Sets the name of the DXF mapping files.

## Signature

```csharp
void SetUserPreferenceStringListValue(System.Int32 UserPreference, System.String Value)
```

## Parameters

- `UserPreference` (System.Int32): User preference as defined in swUserPreferenceStringValue_e
- `Value` (System.String): Value of UserPreference

## Remarks

Multiple strings in the value argument must be separated by new line characters (vbNewLine" or "VbLf in Visual Basic, \n in Visual C or Visual C++).

This method is equivalent to interactively setting system options in the SOLIDWORKS Design software.

See System Options and Document Properties for details.

## See Also

- `ISldWorks.GetUserPreferenceDoubleValue`
- `ISldWorks.GetUserPreferenceIntegerValue`
- `ISldWorks.GetUserPreferenceStringListValue`
- `ISldWorks.GetUserPreferenceStringValue`
- `ISldWorks.GetUserPreferenceToggle`
- `ISldWorks.SetUserPreferenceDoubleValue`
- `ISldWorks.SetUserPreferenceIntegerValue`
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
