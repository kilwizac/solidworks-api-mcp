---
type: method
interface: IMathPoint
member: IScale
returns: MathPoint
docset: sldworksapi
deprecated: false
since_version: 2001 SP0
categories: [documents]
---

# IMathPoint.IScale

Scales a math point's magnitude.

## Signature

```csharp
MathPoint IScale(System.Double ValueIn)
```

## Parameters

- `ValueIn` (System.Double): Scale by which to multiply the magnitude of the math point

## Return Value

Newly created scaled math point or NULL if the operation fails

## Availability

SOLIDWORKS 2001 FCS, Revision Number 9.0

## See Also

- `IMathPoint.Scale`
