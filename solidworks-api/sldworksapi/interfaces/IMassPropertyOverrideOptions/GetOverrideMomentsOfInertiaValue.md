---
type: method
interface: IMassPropertyOverrideOptions
member: GetOverrideMomentsOfInertiaValue
returns: System.Object
docset: sldworksapi
deprecated: false
since_version: 2020 SP0
categories: [documents]
---

# IMassPropertyOverrideOptions.GetOverrideMomentsOfInertiaValue

Gets the override moments of inertia.

## Signature

```csharp
System.Object GetOverrideMomentsOfInertiaValue(out System.Boolean IsReferenceFrameSet, out System.String CoordinateSystemName)
```

## Parameters

- `IsReferenceFrameSet` (System.Boolean): True if reference frame is set, false if not
- `CoordinateSystemName` (System.String): Name of coordinate system

## Return Value

Array of nine doubles: [ Lxx, Lxy, Lxz, Lyx, Lyy, Lyz, Lzx, Lzy, Lzz ]

## Availability

SOLIDWORKS 2020 FCS, Revision Number 28.0

## See Also

- `IMassPropertyOverrideOptions.SetOverrideMomentsOfInertiaValue`
- `IMassPropertyOverrideOptions.OverrideMomentsOfInertia`
- `IMassProperty2.GetMomentOfInertia`
