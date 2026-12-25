---
type: property
interface: IMassProperty
member: OverrideCenterOfMass
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2013 SP0
categories: [documents]
readonly: false
---

# IMassProperty.OverrideCenterOfMass

Gets or sets whether to override the calculated center of mass value for the model.

## Signature

```csharp
System.Boolean OverrideCenterOfMass {get; set;}
```

## Return Value

True to override the center of mass value, false to use the calculated value

## Availability

SOLIDWORKS 2013 FCS, Revision Number 21.0

## Examples

- [Get and Override Mass Properties (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Mass_Properties_using_MassProperty_Object_Example_VB.htm)
- [Get and Override Mass Properties (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Mass_Properties_Using_IMassProperty_Example_VBNET.htm)
- [Get and Override Mass Properties (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Mass_Properties_Using_IMassProperty_Example_CSharp.htm)

## See Also

- `IMassProperty.ISetOverrideCenterOfMassValue`
- `IMassProperty.SetOverrideCenterOfMassValue`
- `IMassProperty.CenterOfMass`
