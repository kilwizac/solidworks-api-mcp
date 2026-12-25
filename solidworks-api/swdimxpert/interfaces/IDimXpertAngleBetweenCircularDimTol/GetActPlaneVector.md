---
type: method
interface: IDimXpertAngleBetweenCircularDimTol
member: GetActPlaneVector
returns: System.Boolean
docset: swdimxpert
deprecated: false
since_version: 2026 SP2
categories: [documents]
---

# IDimXpertAngleBetweenCircularDimTol.GetActPlaneVector

Gets the actual plane vector for computing the angle of this DimXpert angle-between circular dimension tolerance.

## Signature

```csharp
System.Boolean GetActPlaneVector(out System.Double I, out System.Double J, out System.Double K)
```

## Parameters

- `I` (System.Double): I component of the direction vector
- `J` (System.Double): J component of the direction vector
- `K` (System.Double): K component of the direction vector

## Return Value

True if the method call is successful; false otherwise

## Availability

SOLIDWORKS 2026 SP02, Revision Number 34.2
