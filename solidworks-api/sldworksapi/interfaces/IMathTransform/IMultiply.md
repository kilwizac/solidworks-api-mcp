---
type: method
interface: IMathTransform
member: IMultiply
returns: MathTransform
docset: sldworksapi
deprecated: false
since_version: 2001 SP0
categories: [documents]
---

# IMathTransform.IMultiply

Multiplies two matrices together.

## Signature

```csharp
MathTransform IMultiply(MathTransform TransformObjIn)
```

## Parameters

- `TransformObjIn` (MathTransform): Math transform by which to multiply the calling math transform

## Return Value

Newly created math transform object or null if the operation fails

## Remarks

The resulting transform is the result of transforming math transform with respect to the transformObjIn coordinate frame.

## Availability

SOLIDWORKS 2001 FCS, Revision Number 9.0

## See Also

- `IMathTransform.Multiply`
