---
type: method
interface: IMathPoint
member: IConvertToVector
returns: MathVector
docset: sldworksapi
deprecated: false
since_version: 2001 SP0
categories: [documents]
---

# IMathPoint.IConvertToVector

Converts a math point to a math vector by using the three coordinates of the math point for the components of the math vector.

## Signature

```csharp
MathVector IConvertToVector()
```

## Return Value

Newly created math vector or NULL if the operation fails

## Availability

SOLIDWORKS 2001 FCS, Revision Number 9.0

## See Also

- `IMathPoint.ConvertToVector`
