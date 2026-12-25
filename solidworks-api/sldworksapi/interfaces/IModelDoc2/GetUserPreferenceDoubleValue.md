---
type: method
interface: IModelDoc2
member: GetUserPreferenceDoubleValue
returns: System.Double
docset: sldworksapi
deprecated: true
since_version: 2001Plus SP0
categories: [core, documents, ui]
---

# IModelDoc2.GetUserPreferenceDoubleValue

Obsolete. Superseded by IModelDocExtension::GetUserPreferenceDouble.

## Signature

```csharp
System.Double GetUserPreferenceDoubleValue(System.Int32 UserPreferenceValue)
```

## Parameters

- `UserPreferenceValue` (System.Int32): Value as defined in swUserPreferenceDoubleValue_e

## Return Value

Numeric value of the user preference specified in UserPreferenceValue

## Remarks

This method is equivalent to interactively getting document properties in the SOLIDWORKS Design software. See System Options and Document Properties for details.

If you want to retrieve the current, minimum, and maximum values for a document user preference, use IModelDoc2::GetUserPreferenceDoubleValueRange. Be sure to read that method's Remarks section because its implementation is limited.

## Availability

SOLIDWORKS 2001Plus FCS, Revision Number 10.0

## Examples

- [Get and Set Material Density (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_and_Set_Material_Density_Example_VB.htm)
- [Get Mass Properties of Assembly Component (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Mass_Properties_of_Assembly_Component_Example_VB.htm)
