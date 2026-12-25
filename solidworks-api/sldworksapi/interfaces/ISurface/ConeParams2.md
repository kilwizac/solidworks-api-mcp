---
type: property
interface: ISurface
member: ConeParams2
returns: System.Object
docset: sldworksapi
deprecated: false
since_version: 2015 SP0
categories: [documents]
readonly: true
---

# ISurface.ConeParams2

Gets the parameters of a conical surface.

## Signature

```csharp
System.Object ConeParams2 {get;}
```

## Return Value

Array of doubles describing the parameters of a conical surface

## Remarks

Returns an array of 11 doubles:
- origin.x
- origin.y
- origin.z
- axis.x
- axis.y
- axis.z
- radius
- half angle
- reference_direction.x
- reference_direction.y
- reference_direction.z

Half angle element is in radians. Origin, radius, and reference direction elements are in meters.

## Availability

SOLIDWORKS 2015 FCS, Revision Number 23.0

## Examples

- [Get Parameters of Conical Surface (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Parameters_of_Conical_Surface_Example_VB.htm)
- [Get Parameters of Conical Surface (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Parameters_of_Conical_Surface_Example_VBNET.htm)
- [Get Parameters of Conical Surface (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Parameters_of_Conical_Surface_Example_CSharp.htm)

## See Also

- `ISurface.IsCone`
