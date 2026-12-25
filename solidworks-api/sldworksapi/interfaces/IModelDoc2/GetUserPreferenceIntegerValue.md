---
type: method
interface: IModelDoc2
member: GetUserPreferenceIntegerValue
returns: System.Int32
docset: sldworksapi
deprecated: true
since_version: 2001Plus SP0
categories: [core, documents, ui]
---

# IModelDoc2.GetUserPreferenceIntegerValue

Obsolete. Superseded by IModelDocExtension::GetUserPreferenceInteger.

## Signature

```csharp
System.Int32 GetUserPreferenceIntegerValue(System.Int32 UserPreferenceValue)
```

## Parameters

- `UserPreferenceValue` (System.Int32): Value as defined in swUserPreferenceIntegerValue_e

## Return Value

Numeric value associated with the specified UserPreferenceValue

## Remarks

This method is equivalent to interactively getting document properties in the SOLIDWORKS Design software. See System Options and Document Properties for details.

## Availability

SOLIDWORKS 2001Plus FCS, Revision Number 10.0

## Examples

- [Get Material Properties (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Material_Properties_Example_VB.htm)
- [Make Part Transparent (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Make_Part_Transparent_Example_VB.htm)
- [Save Document as TIFF (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Save_As_Tiff_Example_VB.htm)
- [Set Grid Lines (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Set_Grid_Lines_Example_VB.htm)
