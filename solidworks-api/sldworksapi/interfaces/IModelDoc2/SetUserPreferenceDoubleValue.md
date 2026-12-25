---
type: method
interface: IModelDoc2
member: SetUserPreferenceDoubleValue
returns: System.Boolean
docset: sldworksapi
deprecated: true
since_version: 2001Plus SP0
categories: [core, documents, ui]
---

# IModelDoc2.SetUserPreferenceDoubleValue

Obsolete. Superseded by IModelDocExtension::SetUserPreferenceDouble.

## Signature

```csharp
System.Boolean SetUserPreferenceDoubleValue(System.Int32 UserPreferenceValue, System.Double Value)
```

## Parameters

- `UserPreferenceValue` (System.Int32): User preference value as defined in swUserPreferenceDoubleValue_e
- `Value` (System.Double): Numeric value to give to the user preference specified in UserPreferenceValue

## Return Value

True if the user preference is set successfully, false if not

## Remarks

This method is equivalent to interactively setting document properties in the SOLIDWORKS Design software. See System Options and Document Properties for details.

## Availability

SOLIDWORKS 2001Plus FCS, Revision Number 10.0

## Examples

- [Get and Set Material Density (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_and_Set_Material_Density_Example_VB.htm)
- [Get Excel Cell Value for Density (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Excel_Cell_Value_for_Density_Example_VB.htm)
