---
type: method
interface: IModeler
member: IMakeManifoldBodies
returns: Body2
docset: sldworksapi
deprecated: false
since_version: 2006 SP0
categories: [documents]
---

# IModeler.IMakeManifoldBodies

Creates manifold bodies from the specified non-manifold body.

## Signature

```csharp
Body2 IMakeManifoldBodies(Body2 NonManifoldIn, System.Int32 Count)
```

## Parameters

- `NonManifoldIn` (Body2): Non-manifold bodies
- `Count` (System.Int32): Number of manifold bodies

## Return Value

Manifold bodies

## Remarks

Call IModeler::GetManifoldBodiesCount before calling this method to determine the size of the array for that method.

## Availability

SOLIDWORKS 2006 FCS, Revision Number 14.0

## See Also

- `IModeler.MakeManifoldBodies`
- `IModeler.GeneralTopology`
