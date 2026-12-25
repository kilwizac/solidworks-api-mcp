---
type: method
interface: IDimXpertAngleBetweenDimTol
member: GetDirectionVector
returns: System.Boolean
docset: swdimxpert
deprecated: false
since_version: 2010 SP0
categories: [documents]
---

# IDimXpertAngleBetweenDimTol.GetDirectionVector

Gets the direction vector for computing the angle of this DimXpert angle-between dimension tolerance.

## Signature

```csharp
System.Boolean GetDirectionVector(out System.Double I, out System.Double J, out System.Double K)
```

## Parameters

- `I` (System.Double): I component of the direction vector
- `J` (System.Double): J component of the direction vector
- `K` (System.Double): K component of the direction vector

## Return Value

True if the method call is successful; false otherwise

## Availability

SOLIDWORKS 2010 FCS, Revision Number 18.0
