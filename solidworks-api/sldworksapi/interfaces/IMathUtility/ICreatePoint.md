---
type: method
interface: IMathUtility
member: ICreatePoint
returns: MathPoint
docset: sldworksapi
deprecated: false
since_version: 2001 SP0
categories: [documents]
---

# IMathUtility.ICreatePoint

Creates a new math point.

## Signature

```csharp
MathPoint ICreatePoint(ref System.Double ArrayDataIn)
```

## Parameters

- `ArrayDataIn` (System.Double): Array of doubles representing the coordinates (x,y,z) of the point

## Return Value

Newly created IMathPoint object or NULL if the operation fails

## Availability

SOLIDWORKS 2001 FCS, Revision Number 9.0

## See Also

- `IMathUtility.CreatePoint`
