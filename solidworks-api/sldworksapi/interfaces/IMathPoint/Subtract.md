---
type: method
interface: IMathPoint
member: Subtract
returns: System.Object
docset: sldworksapi
deprecated: false
since_version: 2001 SP0
categories: [documents]
---

# IMathPoint.Subtract

Gets a math vector that describes the difference between the math point magnitude from the calling math point.

## Signature

```csharp
System.Object Subtract(System.Object PointObjIn)
```

## Parameters

- `PointObjIn` (System.Object): Math point by which to subtract this math point

## Return Value

Newly created math vector or NULL if the operation fails

## Availability

SOLIDWORKS 2001 FCS, Revision Number 9.0

## See Also

- `IMathPoint.ISubtract`
