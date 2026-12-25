---
type: method
interface: ISurface
member: IsCone
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: unknown
categories: [documents]
---

# ISurface.IsCone

Gets whether the surface is a cone.

## Signature

```csharp
System.Boolean IsCone()
```

## Return Value

True if surface is a cone, false if not

## Remarks

Closed cone faces that have an apex point do not have an edge or coedge at the apex.

## Examples

- [Locate Apex of Conical Face (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Locate_Apex_of_Conical_Face_Example_VB.htm)
- [Get Parameters of Conical Surface (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Parameters_of_Conical_Surface_Example_VB.htm)
- [Get Parameters of Conical Surface (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Parameters_of_Conical_Surface_Example_VBNET.htm)
- [Get Parameters of Conical Surface (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Parameters_of_Conical_Surface_Example_CSharp.htm)

## See Also

- `ISurface.IConeParams`
- `ISurface.ConeParams`
- `IModeler.CreateConicalSurface2`
- `IModeler.ICreateConicalSurface2`
