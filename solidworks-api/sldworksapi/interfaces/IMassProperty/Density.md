---
type: property
interface: IMassProperty
member: Density
returns: System.Double
docset: sldworksapi
deprecated: false
since_version: 2003 SP2
categories: [documents]
readonly: true
---

# IMassProperty.Density

Gets the density for this model.

## Signature

```csharp
System.Double Density {get;}
```

## Return Value

Density

## Remarks

You can also:
- Derive the density of the body by calculating Density = (Mass / Volume).
- Use ISldWorks::GetUserPreferenceDoubleValue to get the density of the model.

This property returns metric units unless explicitly specified otherwise.

## Availability

SOLIDWORKS 2003 SP2, Revision Number 11.2

## Examples

- [Set Dimensions to Mid-tolerance (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Set_Dimensions_to_Mid-Tolerance_Example_VB.htm)
- [Get and Override Mass Properties (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Mass_Properties_Using_IMassProperty_Example_CSharp.htm)
- [Get and Override Mass Properties (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Mass_Properties_Using_IMassProperty_Example_VBNET.htm)
- [Get and Override Mass Properties (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Mass_Properties_using_MassProperty_Object_Example_VB.htm)
- [Get Mass Properties of Multibody Assembly Component (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Mass_Properties_of_Multibody_Assembly_Component_Example_CSharp.htm)
- [Get Mass Properties of Multibody Assembly Component (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Mass_Properties_of_Multibody_Assembly_Component_Example_VBNET.htm)
- [Get Mass Properties of Multibody Assembly Component (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Mass_Properties_of_Multibody_Assembly_Component_Example_VB.htm)
