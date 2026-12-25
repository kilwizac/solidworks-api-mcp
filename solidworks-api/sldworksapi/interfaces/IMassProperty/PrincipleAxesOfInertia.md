---
type: property
interface: IMassProperty
member: PrincipleAxesOfInertia
returns: System.Object
docset: sldworksapi
deprecated: false
since_version: 2003 SP2
categories: [documents]
readonly: true
---

# IMassProperty.PrincipleAxesOfInertia

Gets the principal axes of inertia for this model.

## Signature

```csharp
System.Object PrincipleAxesOfInertia(System.Int32 Axis) {get;}
```

## Parameters

- `Axis` (System.Int32):

  - 0 = x axis
  - 1 = y axis
  - 2 = z axis

## Return Value

Array of size 3 (see Remarks)

## Remarks

This method returns:
- a vector that represents the requested axis.
- metric units unless explicitly specified otherwise.

The return value is a 0-based array of doubles:

[ lx, ly, lz ]

## Availability

SOLIDWORKS 2003 SP2, Revision Number 11.2

## Examples

- [Insert Coordinate System at Center of Mass (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Insert_Coordinate_System_at_Center_of_Mass_Example_VB.htm)
- [Get Mass Properties of Multibody Assembly Component (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Mass_Properties_of_Multibody_Assembly_Component_Example_CSharp.htm)
- [Get Mass Properties of Multibody Assembly Component (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Mass_Properties_of_Multibody_Assembly_Component_Example_VBNET.htm)
- [Get Mass Properties of Multibody Assembly Component (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Mass_Properties_of_Multibody_Assembly_Component_Example_VB.htm)

## See Also

- `IMassProperty.GetMomentOfInertia`
- `IMassProperty.IGetMomentOfInertia`
- `IMassProperty.IGetPrincipleMomentsOfInertia`
- `IMassProperty.PrincipleMomentsOfInertia`
- `IMassProperty.IGetPrincipleAxesOfInertia`
- `IMassProperty.ISetOverridePrincipleAxesOrientation`
- `IMassProperty.SetOverridePrincipleAxesOrientation`
