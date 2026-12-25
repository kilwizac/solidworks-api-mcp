---
type: method
interface: IMassPropertyOverrideOptions
member: GetOverridePrincipalAxesOrientation
returns: System.Object
docset: sldworksapi
deprecated: false
since_version: 2020 SP0
categories: [documents]
---

# IMassPropertyOverrideOptions.GetOverridePrincipalAxesOrientation

Gets the override principal axis of inertia.

## Signature

```csharp
System.Object GetOverridePrincipalAxesOrientation(System.Int32 Axis)
```

## Parameters

- `Axis` (System.Int32):

  One of the following principal axes:
  - 0 = X axis
  - 1 = Y axis
  - 2 = Z axis

## Return Value

An array of three doubles of the x, y, and z coordinates of Axis

## Availability

SOLIDWORKS 2020 FCS, Revision Number 28.0

## See Also

- `IMassPropertyOverrideOptions.SetOverridePrincipalAxesOrientation`
- `IMassPropertyOverrideOptions.OverrideMomentsOfInertia`
- `IMassProperty2.PrincipalAxesOfInertia`
