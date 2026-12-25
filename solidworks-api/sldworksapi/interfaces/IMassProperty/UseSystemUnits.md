---
type: property
interface: IMassProperty
member: UseSystemUnits
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2003 SP2
categories: [documents]
readonly: false
---

# IMassProperty.UseSystemUnits

Gets and sets whether to use system units or document units when calculating mass properties for this model.

## Signature

```csharp
System.Boolean UseSystemUnits {get; set;}
```

## Return Value

True to use system units, false to use document units

## Remarks

The default value is True. Thus, system units (meters, radians, and kilograms) are used. All properties returning a value are adjusted accordingly.

## Availability

SOLIDWORKS 2003 SP2, Revision Number 11.2

## Examples

- [Get and Override Mass Properties (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Mass_Properties_using_MassProperty_Object_Example_VB.htm)
- [Get and Override Mass Propeties (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Mass_Properties_Using_IMassProperty_Example_VBNET.htm)
- [Get and Override Mass Propeties (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Mass_Properties_Using_IMassProperty_Example_CSharp.htm)
