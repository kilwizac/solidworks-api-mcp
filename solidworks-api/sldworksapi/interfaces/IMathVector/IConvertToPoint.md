---
type: method
interface: IMathVector
member: IConvertToPoint
returns: MathPoint
docset: sldworksapi
deprecated: false
since_version: 2001 SP0
categories: [documents]
---

# IMathVector.IConvertToPoint

Converts this math vector to a point by using the three components of the math vector to be the coordinates of a new math point.

## Signature

```csharp
MathPoint IConvertToPoint()
```

## Return Value

Newly created IMathPoint object or NULL if the operation fails

## Availability

SOLIDWORKS 2001 FCS, Revision Number 9.0

## See Also

- `IMathVector.ConvertToPoint`
