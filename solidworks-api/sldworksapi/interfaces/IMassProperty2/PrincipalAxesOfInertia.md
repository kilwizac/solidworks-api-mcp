---
type: property
interface: IMassProperty2
member: PrincipalAxesOfInertia
returns: System.Object
docset: sldworksapi
deprecated: false
since_version: 2020 SP0
categories: [documents]
readonly: true
---

# IMassProperty2.PrincipalAxesOfInertia

Gets the principal axis of inertia for the specified axis.

## Signature

```csharp
System.Object PrincipalAxesOfInertia(System.Int32 Axis) {get;}
```

## Parameters

- `Axis` (System.Int32):

  - 0 = x axis
  - 1 = y axis
  - 2 = z axis

## Return Value

Zero-based array of size 3 (see Remarks)

## Remarks

This method returns:
- A vector that represents the specified Axis: lx, ly, or lz.
- Metric units unless explicitly specified otherwise.

If IMassPropertyOverrideOptions::OverrideMomentsOfInertia is true or IMassProperty2::IncludeHiddenBodiesOrComponents is reset, then call IMassProperty2::Recalculate before using this property.

## Availability

SOLIDWORKS 2020 FCS, Revision Number 28.0

## See Also

- `IMassPropertyOverrideOptions.SetOverridePrincipalAxesOrientation`
- `IMassProperty2.PrincipalMomentsOfInertia`
- `IMassProperty2.GetMomentOfInertia`
- `IMassPropertyOverrideOptions.GetOverridePrincipalAxesOrientation`
