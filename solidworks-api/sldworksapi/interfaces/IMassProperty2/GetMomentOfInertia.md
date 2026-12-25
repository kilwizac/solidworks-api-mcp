---
type: method
interface: IMassProperty2
member: GetMomentOfInertia
returns: System.Object
docset: sldworksapi
deprecated: false
since_version: 2020 SP0
categories: [documents]
---

# IMassProperty2.GetMomentOfInertia

Gets the moment of inertia at the specified coordinate system for the selected bodies/components.

## Signature

```csharp
System.Object GetMomentOfInertia(System.Int32 WhereTaken)
```

## Parameters

- `WhereTaken` (System.Int32): Coordinate system as defined in swMassPropertyMoment_e

## Return Value

Array containing the moment of inertia calculations (see Remarks)

## Remarks

The return value is a 0-based array of nine doubles:

[ Lxx, Lxy, Lxz, Lyx, Lyy, Lyz, Lzx, Lzy, Lzz ]

## Availability

SOLIDWORKS 2020 SP0 and later

## Examples

- [IMassProperty2](https://help.solidworks.com/2026/english/api/sldworksapi/SolidWorks.Interop.sldworks~SolidWorks.Interop.sldworks.IMassProperty2.html)

## See Also

- `IMassProperty2.PrincipalAxesOfInertia`
- `IMassProperty2.PrincipalMomentsOfInertia`
- `IMassPropertyOverrideOptions.SetOverrideMomentsOfInertiaValue`
- `IMassPropertyOverrideOptions.GetOverrideMomentsOfInertiaValue`
