---
type: method
interface: IMassPropertyOverrideOptions
member: SetOverrideMomentsOfInertiaValue
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2020 SP0
categories: [documents]
---

# IMassPropertyOverrideOptions.SetOverrideMomentsOfInertiaValue

Overrides the calculated moments of inertia of the model currently being edited.

## Signature

```csharp
System.Boolean SetOverrideMomentsOfInertiaValue(System.Int32 ReferenceFrame, System.Object Value, System.String CoordinateSystemName)
```

## Parameters

- `ReferenceFrame` (System.Int32): Frame of reference as defined in swMomentsOfInertiaReferenceFrame_e
- `Value` (System.Object): Array of nine doubles: [ Lxx, Lxy, Lxz, Lyx, Lyy, Lyz, Lzx, Lzy, Lzz ]
- `CoordinateSystemName` (System.String): Name of coordinate system; valid only if ReferenceFrame = swMomentsOfInertiaReferenceFrame_e.swMomentsOfInertiaReferenceFrame_UserCoordinateSystem

## Return Value

True if the moments of inertia are successfully overridden, false if not

## Remarks

This method is valid only if IMassPropertyOverrideOptions::OverrideMomentsOfInertia is set to true.

## Availability

SOLIDWORKS 2020 FCS, Revision Number 28.0

## Examples

See the IMassProperty2 examples.

## See Also

- `IMassProperty2.GetMomentOfInertia`
