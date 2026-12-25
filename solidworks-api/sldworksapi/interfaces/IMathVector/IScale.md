---
type: method
interface: IMathVector
member: IScale
returns: MathVector
docset: sldworksapi
deprecated: false
since_version: 2001 SP0
categories: [documents]
---

# IMathVector.IScale

Scales this math vector's magnitude by a factor and returns a new math vector.

## Signature

```csharp
MathVector IScale(System.Double ValueIn)
```

## Parameters

- `ValueIn` (System.Double): Value by which to scale the math vector

## Return Value

Newly created math vector or NULL if the operation fails

## Availability

SOLIDWORKS 2001 FCS, Revision Number 9.0

## See Also

- `IMathVector.Scale`
