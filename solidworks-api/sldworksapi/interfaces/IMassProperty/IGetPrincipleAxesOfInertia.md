---
type: method
interface: IMassProperty
member: IGetPrincipleAxesOfInertia
returns: System.Double
docset: sldworksapi
deprecated: false
since_version: 2003 SP2
categories: [documents]
---

# IMassProperty.IGetPrincipleAxesOfInertia

Gets the principal axes of inertia for this model.

## Signature

```csharp
System.Double IGetPrincipleAxesOfInertia(System.Int32 Axis)
```

## Parameters

- `Axis` (System.Int32):

  - 0 = X axis
  - 1 = Y axis
  - 2 = Z axis

## Return Value

- in-process, unmanaged C++: Pointer to an array of size 3 (see Remarks)

- VBA, VB.NET, C#, and C++/CLI: Not supported
  See In-process Methods for details about this type of method.

## Remarks

This method returns:
- a vector that represents the requested axis.
- metric units unless explicitly specified otherwise.

The return value is a 0-based array of doubles:

[ lx, ly, lz ]

## Availability

SOLIDWORKS 2003 SP2, Revision Number 11.2

## See Also

- `IMassProperty.GetMomentOfInertia`
- `IMassProperty.IGetMomentOfInertia`
- `IMassProperty.IGetPrincipleMomentsOfInertia`
- `IMassProperty.PrincipleAxesOfInertia`
- `IMassProperty.PrincipleMomentsOfInertia`
